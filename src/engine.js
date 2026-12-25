import {makeScene} from './globe.js';
import {bitmap,device} from './resources.js';

// This bundle runs in a dedicated worker whenever possible. Older browsers
// can opt into the same renderer on the page without losing the light view.
async function create(canvas,options){
  device(options.coarse);
  const scene=makeScene(canvas);
  const {draw,activate,resize,photos,pick,fireworks,renderer}=scene;
  resize(...options.size);
  fireworks.reducedMotion=options.calm;
  await photos.ready;
  async function replace(i,url){
    const image=await bitmap(url);
    try{photos.replace(i,image)}finally{image.close?.()}
  }
  // Compile and submit the first frame before the still is removed.
  draw(12.3,-.135);
  return {draw,activate,resize,pick,replace,fireworks,dispose:()=>renderer.dispose()};
}
if(typeof document!=='undefined'){
  // An older cached low-network shell expected this URL to start the entire
  // page. Reopen the new entry once, preserving the requested view.
  if(!document.getElementById('engine')&&document.getElementById('begin')){
    const url=new URL('./',location.href);
    url.search='?v=instant';url.hash=location.hash;
    location.replace(url);
  }else window.createWinterScene=create;
}else{
  let scene;
  function fail(error){
    postMessage({kind:'failed',message:error.message||String(error)});
  }
  self.onmessage=async({data:{kind,args,id}})=>{
    try{
      if(kind==='init'){
        const [canvas,options]=args;
        canvas.addEventListener('webglcontextlost',()=>fail(Error('context lost')));
        if(typeof createImageBitmap!=='function'||typeof canvas.getContext!=='function')throw Error('unsupported');
        scene=await create(canvas,options);
        postMessage({kind:'ready'});
      }else if(kind==='draw'){
        scene.draw(...args);
        postMessage({kind:'frame'});
      }else if(kind==='pick'){
        postMessage({kind,id,value:scene.pick(...args)});
      }else if(kind==='sky'){
        const [name,...values]=args;
        scene.fireworks[name](...values);
      }else if(kind==='replace'){
        await scene.replace(...args);
      }else scene[kind](...args);
    }catch(error){fail(error)}
  };
}
