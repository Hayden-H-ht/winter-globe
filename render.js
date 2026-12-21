import fs from 'node:fs';
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {bundle} from './build.js';
import {resolve} from 'node:path';
import {once} from 'node:events';
const [prefix='view',w=1440,h=900,n=1,fps=24,start=0,turn=-.13]=process.argv.slice(2);
const opts={w:+w,h:+h,n:+n,fps:+fps,start:+start,turn:+turn};
const code=await bundle('test/frame.js');
// Stream full films straight into the encoder. Only keep poster frames on disk.
const stream=process.env.GLOBE_FFMPEG&&opts.n===1020&&opts.fps===30&&opts.turn===99;
const encoder=stream&&spawn(process.env.GLOBE_FFMPEG,[
  '-v','error','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0',
  '-f','s16le','-ar','32000','-ac','2','-i','test/bells.pcm','-map','0:v','-map','1:a',
  '-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p',
  '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',
  '-c:v','libx264','-preset','fast','-threads','8','-crf','16','-c:a','aac','-ar','48000',
  '-b:a','192k','-movflags','+faststart','-y','test/'+prefix+'.mp4'
],{stdio:['pipe','inherit','inherit'],windowsHide:true});
if(encoder)encoder.on('close',code=>{if(code!==0)process.exitCode=1});
let job,done=0;
const server=createServer(async (req,res)=>{
  const reply=(str,type='text/plain')=>{res.writeHead(200,{'Content-Type':type});res.end(str)};
  if(req.url==='/')return reply('<!doctype html><meta charset=utf-8><title>Offscreen Render</title><script>'+code+'</script>','text/html');
  if(req.url==='/options')return reply(JSON.stringify(opts),'application/json');
  const parts=[];
  for await(const chunk of req)parts.push(chunk);
  const bytes=Buffer.concat(parts);
  if(req.url==='/msg'){
    const msg=bytes.toString();console.log(msg);
    if(/Shader Error|not compiled|VALIDATE_STATUS false/.test(msg))process.exitCode=1;
    if(msg==='ok'||msg.startsWith('ERROR')){
      reply('');server.close();job.kill();
      if(msg!=='ok'||done!==opts.n)process.exitCode=1;
      return;
    }
  }else if(req.url.startsWith('/frame/')){
    const id=+req.url.split('/').pop();
    if(opts.n>1)fs.mkdirSync('test/'+prefix,{recursive:true});
    if(encoder&&!encoder.stdin.write(bytes))await once(encoder.stdin,'drain');
    if(!encoder||[0,395,465,975].includes(id))fs.writeFileSync(opts.n>1?'test/'+prefix+'/'+String(id).padStart(4,'0')+'.jpg':'test/'+prefix+'.png',bytes);
    done++;if(done%60===0)console.log(done,Date.now());
  }
  reply('');
});
server.listen(0,'127.0.0.1',()=>{
 const chrome=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(s=>fs.existsSync(s));
 const args=['--headless=new','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-background-networking','--enable-gpu','--user-data-dir='+resolve('test/.rendercache'),'http://127.0.0.1:'+server.address().port];
 job=spawn(chrome,args,{windowsHide:true,stdio:'ignore'});
 job.on('exit',()=>{
   if(encoder)encoder.stdin.end();
   if(done<opts.n){server.close();console.error('Incomplete frames');process.exitCode=1}
 });
});
