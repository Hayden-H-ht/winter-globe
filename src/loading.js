const $=id=>document.getElementById(id);
const unfinished=new Set();

// Use decoded byte counts from the build. With gzip or Brotli the fetch
// stream is decoded, while Content-Length describes the compressed response.
export async function prepareFiles(signal,report){
  const source=$('engine');
  const engine=source.dataset.url;
  if(!engine){
    const originals=JSON.parse($('catalog').textContent).originals;
    const files=Object.fromEntries(originals.map((url,i)=>['photo:'+i,url]));
    const code=new Blob([source.textContent],{type:'text/javascript'});
    report(77,'离线资源已就绪');
    return {files,code};
  }
  const sizes=JSON.parse($('files').textContent);
  const first=$('still');
  const preferAvif=first.naturalWidth>0&&first.currentSrc.includes('.avif?');
  const alternatives=preferAvif?JSON.parse($('alternatives').textContent):{};
  const work=Object.entries(sizes).map(([key,bytes])=>{
    const candidate=alternatives[key];
    // Keep a single key for the renderer, even when a smaller wire format
    // is available. On retry after an interrupted AVIF, use the WebP.
    if(candidate&&!unfinished.has(candidate[0]))return [candidate[0],candidate[1],key];
    return [key,bytes,key];
  }).sort((a,b)=>b[1]-a[1]);
  const total=work.reduce((sum,[,n])=>sum+n,0);
  let received=0,code;
  const files={};
  function advance(n){
    received+=n;
    report(4+Math.floor(73*Math.min(1,received/total)),'正在载入雪景');
  }
  async function next(){
    while(work.length){
      const [url,expected,key]=work.shift();
      // Every URL has a per-file content version. Keep completed assets
      // across retries and visits, including on a metered connection.
      // An interrupted 200 or a cached server error must be bypassed on retry.
      const cache=unfinished.has(url)?'reload':'force-cache';
      unfinished.add(url);
      const response=await fetch(url,{signal,cache,priority:'low'});
      if(!response.ok||response.headers.get('Content-Type')?.includes('text/html'))throw Error('asset: '+response.status);
      const chunks=[];
      // Write complete model and image streams straight into transferable
      // memory. Avoid a second full copy on low-memory devices.
      const buffer=url===engine?null:new Uint8Array(expected);
      let bytes=0;
      if(response.body?.getReader){
        const reader=response.body.getReader();
        for(;;){
          const {done,value}=await reader.read();
          if(done)break;
          if(buffer)buffer.set(value,bytes);
          else chunks.push(value);
          bytes+=value.byteLength;
          advance(value.byteLength);
        }
      }else{
        const data=await response.arrayBuffer();
        bytes=data.byteLength;
        if(buffer)buffer.set(new Uint8Array(data));
        else chunks.push(data);
        advance(bytes);
      }
      // A truncated mesh or image must never be marked ready.
      if(bytes<expected||(buffer&&bytes!==expected))throw Error('asset: incomplete');
      unfinished.delete(url);
      if(url===engine)code=new Blob(chunks,{type:'text/javascript'});
      else if(key===url)files[key]=buffer.buffer;
      else files[key]={
        avif:new Blob([buffer],{type:'image/avif'}),
        // Blob workers have no hierarchical base for relative image URLs.
        fallback:new URL(key,document.baseURI).href
      };
    }
  }
  try{
    await Promise.all(Array.from({length:4},next));
    if(!code)throw Error('asset: missing engine');
    return {files,code};
  }catch(error){
    if(signal.aborted||error.message.startsWith('asset:'))throw error;
    throw Error('asset: network');
  }
}

// The first meter reports just the ice. The scene has its own byte counter
// and GPU milestones, and can never block the first gesture.
export function progressBar(){
  const layer=$('prelude'),meter=$('load-track'),fill=$('load-fill'),label=$('load-stage');
  const number=$('load-percent'),actions=$('load-options'),retry=$('load-retry');
  clearTimeout(layer.firstWait);
  $('load-preview').hidden=false;
  let percent=-1,help,stall,fade,done=false;
  function options(allowRetry){
    actions.hidden=false;
    retry.hidden=!allowRetry;
  }
  function update(value,stage){
    if(done||value<percent)return;
    if(value!==percent){
      percent=value;
      number.textContent=value+'%';
      meter.setAttribute('aria-valuenow',value);
      fill.style.width=value+'%';
    }
    if(label.textContent!==stage)label.textContent=stage;
    clearTimeout(stall);
    if(!retry.hidden)retry.hidden=true;
    if(value<100)stall=setTimeout(()=>{
      label.textContent='开场准备较慢，可重试';
      options(true);
    },14000);
  }
  function start(){
    clearTimeout(help);clearTimeout(stall);clearTimeout(fade);
    done=false;percent=-1;
    layer.hidden=false;layer.classList.remove('departing');
    actions.hidden=retry.hidden=true;
    update(12,'正在点亮冰晶');
    help=setTimeout(()=>{if(actions.hidden)options(false)},4800);
  }
  function fail(message){
    clearTimeout(help);clearTimeout(stall);clearTimeout(fade);
    label.textContent=message;
    options(true);
  }
  function hide(){
    clearTimeout(help);clearTimeout(stall);clearTimeout(fade);
    done=true;
    layer.hidden=true;layer.classList.remove('departing');
  }
  function complete(next){
    clearTimeout(help);clearTimeout(stall);
    actions.hidden=true;
    update(100,'冰霜已就绪');
    done=true;
    fade=setTimeout(()=>{
      layer.classList.add('departing');
      next();
      fade=setTimeout(hide,495);
    },155);
  }
  return {start,update,hide,complete,fail};
}
