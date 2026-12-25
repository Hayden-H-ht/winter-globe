import {makeScene} from './globe.js';
import {bitmap,device} from './resources.js';

// This bundle runs in a dedicated worker whenever possible. Older browsers
// can opt into the same renderer on the page without losing the light view.
async function create(canvas,options,report,signal){
  const local=typeof document!=='undefined';
  async function stage(percent){
    if(percent!=null)report(percent,percent<85?'正在搭建雪山与村庄':percent<92?'正在布置小鹿与木屋':'正在点亮湖畔灯火');
    // Between CPU-heavy stages let older browsers render the bar and act on taps.
    if(local)await new Promise(done=>requestAnimationFrame(()=>setTimeout(done,0)));
    if(signal?.aborted)throw Error('aborted');
  }
  device(options.coarse,options.files);
  await stage(80);
  const scene=await makeScene(canvas,null,stage);
  const {draw,activate,resize,photos,pick,fireworks,renderer}=scene;
  resize(...options.size);
  fireworks.reducedMotion=options.calm;
  await photos.ready;
  await stage(92);
  if(local)await scene.prime();
  async function replace(i,url){
    const image=await bitmap(url);
    try{photos.replace(i,image)}finally{image.close?.()}
  }
  // Compile and submit the first frame before the still is removed.
  draw(12.3,-.135);
  const gl=renderer.getContext();
  // Wait for completion of the first real GPU frame without blocking input.
  const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  if(fence){
    gl.flush();
    await new Promise((resolve,reject)=>{
      function check(){
        const status=gl.clientWaitSync(fence,0,0);
        if(status===gl.TIMEOUT_EXPIRED&&!signal?.aborted){setTimeout(check,16);return}
        gl.deleteSync(fence);
        if(signal?.aborted)reject(Error('aborted'));
        else if(status===gl.WAIT_FAILED||gl.isContextLost())reject(Error('context lost'));
        else resolve();
      }
      check();
    });
  }
  report(99,'正在显示 3D 雪景');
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
  let scene,canvas;
  function fail(error){
    postMessage({kind:'failed',message:error.message||String(error)});
  }
  self.onmessage=async({data:{kind,args,id}})=>{
    try{
      if(kind==='check'){
        [canvas]=args;
        // Some embedded browsers expose an OffscreenCanvas with only a 2D
        // context. Check before asking the page for ownership of the files.
        if(typeof createImageBitmap!=='function'||
            // Match Three's RGBA buffer so the postprocessing pass can copy it.
            !canvas.getContext('webgl2',{antialias:true,alpha:true,powerPreference:'high-performance'}))throw Error('unsupported');
        postMessage({kind:'supported'});
      }else if(kind==='init'){
        canvas.addEventListener('webglcontextlost',()=>fail(Error('context lost')));
        scene=await create(canvas,args[0],(value,stage)=>postMessage({kind:'progress',value,stage}));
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
