import {createServer} from 'node:http';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {buildPage} from './build.js';

process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const port=Number(process.env.GLOBE_PORT||41938);
const clients=new Set(),movie='圣诞水晶球.mp4';
let revision=Date.now(),page,previous,timer,busy=false,again=false;
// Insert the live connection only in local HTTP responses. Remove its script
// from the document so saving a photo album still produces a standalone file.
function connect(version){
  document.currentScript.remove();
  const events=new EventSource('/events');
  let changedPhotos=false;
  document.getElementById('pick').addEventListener('change',()=>{changedPhotos=true});
  events.onmessage=({data})=>{
    if(+data===version)return;
    // Do not reload a visitor's own pictures or an open file picker.
    if(changedPhotos||document.querySelector('#album[open]'))return;
    events.close();
    const detail=document.getElementById('detail');
    const wasPlaying=document.getElementById('begin').hidden;
    history.replaceState({globePreview:{
      wasPlaying,place:document.getElementById('location')?.textContent,close:detail.getAttribute('aria-pressed')==='true'
    }},'');
    location.reload();
  };
  addEventListener('pagehide',()=>events.close(),{once:true});
}
async function rebuild(){
  if(busy){again=true;return}
  busy=true;
  try{
    const html=await buildPage();
    if(html!==previous){
      previous=html;revision++;
      const client='<script>('+connect.toString()+')('+revision+')</script>';
      page=Buffer.from(html.replace('<!-- local preview -->',()=>client));
      for(const r of clients)r.write('data: '+revision+'\n\n');
      console.log('Built',revision,'for',clients.size,'viewers');
    }
  }catch(err){
    if(!page)throw err;
    console.error(err.message);
  }finally{
    busy=false;
    if(again){again=false;schedule()}
  }
}
function schedule(){
  clearTimeout(timer);timer=setTimeout(rebuild,220);
}
await rebuild();
fs.watch('src',schedule);
fs.watch('.',(_,name)=>{if(name==='Rilakkuma-Winter.glb')schedule()});
fs.watch('plush',(_,name)=>{if(name==='grip.json')schedule()});
const server=createServer((req,res)=>{
  const path=req.url.split('?')[0];
  res.setHeader('Cache-Control','no-store');
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end()}
  if(path==='/events'&&req.method==='GET'){
    res.writeHead(200,{'Content-Type':'text/event-stream','Connection':'keep-alive'});
    clients.add(res);
    res.on('close',()=>clients.delete(res));
    res.write('data: '+revision+'\n\n');return;
  }
  if(path==='/favicon.ico'){res.writeHead(204);return res.end()}
  if(path==='/'+encodeURIComponent(movie)&&fs.existsSync(movie)){
    const size=fs.statSync(movie).size;
    const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
    const start=range?Number(range[1]):0,end=range?.[2]?Math.min(size-1,Number(range[2])):size-1;
    if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end()}
    if(range)res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size);
    res.writeHead(range?206:200,{'Content-Type':'video/mp4','Content-Length':end-start+1,'Accept-Ranges':'bytes'});
    if(req.method==='HEAD')return res.end();
    const stream=fs.createReadStream(movie,{start,end});
    res.on('close',()=>stream.destroy());stream.on('error',()=>res.destroy());stream.pipe(res);return;
  }
  if(!['/','/index.html','/baker'].includes(path)){res.writeHead(404);return res.end()}
  res.writeHead(200,{'Content-Type':'text/html;charset=utf-8','Content-Length':page.length});
  res.end(page);
});
server.listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port+'/baker'));
