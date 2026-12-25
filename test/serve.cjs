const http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const root=process.cwd();
const types={'.html':'text/html;charset=utf-8','.js':'text/javascript;charset=utf-8','.jpg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.glb':'model/gltf-binary','.png':'image/png'};
module.exports=(intercept=()=>false)=>new Promise(resolve=>{
  const server=http.createServer((request,response)=>{
    let file;
    try{
      const name=decodeURIComponent(new URL(request.url,'http://localhost/').pathname);
      if(intercept(name,response,request))return;
      if(name==='/favicon.ico'){response.writeHead(204).end();return}
      file=path.join(root,name==='/'?'index.html':name);
    }catch{response.writeHead(400).end();return}
    if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){
      response.writeHead(404).end();return;
    }
    response.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream'});
    fs.createReadStream(file).pipe(response);
  });
  server.listen(0,'127.0.0.1',()=>resolve({server,url:'http://127.0.0.1:'+server.address().port+'/'}));
});
