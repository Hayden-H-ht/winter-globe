import {prepareFiles} from './loading.js';
const $=id=>document.getElementById(id);
export const canOffload=typeof Worker==='function'&&typeof OffscreenCanvas==='function'&&
  typeof HTMLCanvasElement.prototype.transferControlToOffscreen==='function';

function workerScene(url,surface,options,onLost,signal,report){
  return new Promise((resolve,reject)=>{
    let worker;
    try{worker=new Worker(url)}catch{return resolve(null)}
    let serial=0,ready=false,busy=false,alive=true,transferred=false;
    const probe=setTimeout(()=>fail(Error('worker unavailable')),5500);
    const waiting=new Map();
    function dispose(){
      if(!alive)return;
      alive=false;clearTimeout(probe);
      worker.terminate();
      for(const done of waiting.values())done(null);
      waiting.clear();
    }
    function fail(error){
      if(!alive)return;
      dispose();
      if(ready)onLost(error);
      else if(!transferred&&!signal.aborted)resolve(null);
      else reject(error);
    }
    signal.addEventListener('abort',()=>fail(Error('aborted')),{once:true});
    worker.onerror=e=>{e.preventDefault();fail(Error(e.message||'asset: worker'))};
    const send=(kind,...args)=>{if(alive)worker.postMessage({kind,args})};
    // Only one outstanding render request. A slow GPU must never build up a
    // queue of obsolete frames in front of the next tap or camera move.
    const scene={
      dispose,
      resize:(...args)=>send('resize',...args),
      replace:(...args)=>send('replace',...args),
      activate:(...args)=>send('activate',...args),
      draw(...args){if(!busy){busy=true;send('draw',...args)}},
      pick(...args){
        if(!alive)return null;
        return new Promise(done=>{
          const id=++serial;
          waiting.set(id,done);
          worker.postMessage({kind:'pick',id,args});
        });
      },
      fireworks:{}
    };
    for(const name of ['start','stop','choose','aim','reset']){
      scene.fireworks[name]=(...args)=>send('sky',name,...args);
    }
    worker.onmessage=({data})=>{
      if(!alive)return;
      if(data.kind==='supported'){
        clearTimeout(probe);
        const transfer=Object.values(options.files).filter(file=>file instanceof ArrayBuffer);
        try{
          worker.postMessage({kind:'init',args:[options]},transfer);
          transferred=true;
        }catch(error){fail(error)}
      }else if(data.kind==='progress')report(data.value,data.stage);
      else if(data.kind==='failed')fail(Error(data.message));
      else if(data.kind==='ready'){ready=true;resolve(scene)}
      else if(data.kind==='frame')busy=false;
      else if(data.kind==='pick'){
        waiting.get(data.id)?.(data.value);
        waiting.delete(data.id);
      }
    };
    try{
      const canvas=surface.transferControlToOffscreen();
      worker.postMessage({kind:'check',args:[canvas]},[canvas]);
    }catch(error){fail(error)}
  });
}
async function localScene(url,surface,options,onLost,signal,report){
  if(!window.createWinterScene){
    const script=document.createElement('script');
    await new Promise((resolve,reject)=>{
      script.onload=resolve;
      script.onerror=()=>reject(Error('asset: script'));
      script.src=url;
      document.head.append(script);
    }).finally(()=>script.remove());
  }
  surface.addEventListener('webglcontextlost',()=>onLost(Error('context lost')),{once:true});
  const scene=await window.createWinterScene(surface,options,report,signal);
  // Older WebKit can stop presenting a WebGL layer on its first resize even
  // though the context still delivers valid pixels. Keep the scene and only
  // switch presentation layers on a real rotation/resize in those browsers.
  if(typeof OffscreenCanvas==='undefined'&&'WebKitCSSMatrix' in window){
    const {resize,draw,dispose}=scene;
    let output;
    scene.resize=(w,h,ratio)=>{
      if(w!==surface.width||h!==surface.height){
        const view=surface.cloneNode(false);
        view.width=w;view.height=h;
        const copy=view.getContext('2d',{alpha:false});
        if(copy){
          (output?.canvas||surface).replaceWith(view);
          output=copy;
        }
      }
      resize(w,h,ratio);
    };
    scene.draw=(...args)=>{
      draw(...args);
      output?.drawImage(surface,0,0);
    };
    scene.dispose=()=>{output?.canvas.remove();dispose()};
  }
  return scene;
}

export async function renderer({measure,coarse,calm,beforeLocal},worker,onLost,signal,report){
  const {code,files}=await prepareFiles(signal,report);
  if(signal.aborted)throw Error('aborted');
  // A tablet can rotate before the last byte arrives.
  const options={size:measure(),coarse,calm,files};
  report(78,'正在准备光影');
  let surface=document.createElement('canvas');
  surface.id='rendered';
  surface.setAttribute('aria-hidden','true');
  $('cover').before(surface);
  const url=URL.createObjectURL(code);
  try{
    let scene;
    if(worker){
      scene=await workerScene(url,surface,options,onLost,signal,report);
      if(!scene){
        // A transferred canvas cannot be reused on the page. Its files can.
        const fresh=surface.cloneNode(false);
        surface.replaceWith(fresh);surface=fresh;
      }
    }
    const offloaded=!!scene;
    if(!scene){
      // Embedded WebKit may have to build geometry on the UI thread. Keep
      // it out of the tap and melt window; the downloads still run in parallel.
      await beforeLocal();
      if(signal.aborted)throw Error('aborted');
      options.size=measure();
      scene=await localScene(url,surface,options,onLost,signal,report);
    }
    const dispose=scene.dispose;
    scene.dispose=()=>{dispose();surface.remove()};
    if(signal.aborted){scene.dispose();throw Error('aborted')}
    scene.offloaded=offloaded;
    scene.initialSize=options.size;
    surface.dataset.engine=offloaded?'worker':'page';
    return scene;
  }catch(error){
    surface.remove();
    throw error;
  }finally{
    URL.revokeObjectURL(url);
  }
}
