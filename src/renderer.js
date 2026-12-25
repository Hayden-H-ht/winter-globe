const $=id=>document.getElementById(id);
export const canOffload=typeof Worker==='function'&&typeof OffscreenCanvas==='function'&&
  typeof HTMLCanvasElement.prototype.transferControlToOffscreen==='function';

function workerScene(url,surface,options,onLost,signal){
  return new Promise((resolve,reject)=>{
    const worker=new Worker(url);
    let serial=0,ready=false,busy=false,alive=true;
    const waiting=new Map();
    function dispose(){
      if(!alive)return;
      alive=false;
      worker.terminate();
      for(const done of waiting.values())done(null);
      waiting.clear();
    }
    function fail(error){
      if(!alive)return;
      dispose();
      if(ready)onLost(error);else reject(error);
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
      if(data.kind==='failed')fail(Error(data.message));
      else if(data.kind==='ready'){ready=true;resolve(scene)}
      else if(data.kind==='frame')busy=false;
      else if(data.kind==='pick'){
        waiting.get(data.id)?.(data.value);
        waiting.delete(data.id);
      }
    };
    try{
      const canvas=surface.transferControlToOffscreen();
      worker.postMessage({kind:'init',args:[canvas,options]},[canvas]);
    }catch(error){fail(error)}
  });
}
async function localScene(url,surface,options,onLost){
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
  return window.createWinterScene(surface,options);
}

export async function renderer(options,worker,onLost,signal){
  const surface=document.createElement('canvas');
  surface.id='rendered';
  surface.setAttribute('aria-hidden','true');
  $('cover').before(surface);
  const source=$('engine');
  const url=source.dataset.url||URL.createObjectURL(new Blob([source.textContent],{type:'text/javascript'}));
  try{
    const scene=await (worker?workerScene:localScene)(url,surface,options,onLost,signal);
    const dispose=scene.dispose;
    scene.dispose=()=>{dispose();surface.remove()};
    if(signal.aborted){scene.dispose();throw Error('aborted')}
    surface.dataset.engine=worker?'worker':'page';
    return scene;
  }catch(error){
    surface.remove();
    throw error;
  }finally{
    if(!source.dataset.url)URL.revokeObjectURL(url);
  }
}
