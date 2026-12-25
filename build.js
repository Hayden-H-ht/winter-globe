import {build} from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';

const version=bytes=>createHash('sha256').update(bytes).digest('hex').slice(0,12);
const text=file=>fs.readFileSync(file,'utf8');
const names=['05-Dimples','07-Farewell','06-Guitar','01-Piano'];
const license=text(new URL('../LICENSE',import.meta.resolve('three')))
  .replace('three.js authors','three.js authors\nCopyright (C) 2016-2024, by Arseny Kapoulkine (meshoptimizer)');

export async function bundle(entry,plugins=[]){
  const js=(await build({entryPoints:[entry],loader:{'.png':'dataurl','.jpg':'dataurl','.glb':'binary'},
    bundle:true,minify:true,write:false,legalComments:'none',target:'es2020',plugins})).outputFiles[0].text;
  return js.replace(/<\/script/gi,'<\\/script').replace(/[ \t]+(?=\r?\n)/g,'');
}
function media(file,external){
  const bytes=fs.readFileSync(file);
  if(external)return file+'?v='+version(bytes);
  const type=path.extname(file)==='.jpg'?'jpeg':path.extname(file).slice(1);
  return 'data:image/'+type+';base64,'+bytes.toString('base64');
}
// Web delivery keeps the full mesh topology, snow textures and the tree's
// 960px prints. The album and standalone edition keep all original JPEGs.
function delivery(file,photo){
  if(file==='Rilakkuma-Winter.glb')return 'src/quick/winter.glb';
  if(file==='src/Snowdrop.glb')return 'src/delivery/Snowdrop.glb';
  if(file==='src/relief.png')return 'src/delivery/relief.webp';
  if(file==='src/crags.jpg')return 'src/delivery/crags.webp';
  if(photo>=0)return 'src/delivery/'+names[photo]+'.webp';
  return file;
}
function assets(external,sizes){
  return {name:'winter-assets',setup(builder){
    builder.onLoad({filter:/\.(glb|jpg|png)$/},args=>{
      let file=path.relative(process.cwd(),args.path).replaceAll('\\','/');
      // In the standalone page the catalog already contains the full photos.
      if(!external&&file.endsWith('.glb'))return {contents:fs.readFileSync(file),loader:'binary'};
      const index=names.indexOf(path.basename(file,'.jpg'));
      if(external)file=delivery(file,index);
      const url=!external&&index>=0?'photo:'+index:media(file,external);
      if(external)sizes[url]=fs.statSync(file).size;
      return {contents:'export default '+JSON.stringify(url),loader:'js'};
    });
  }};
}
async function artifacts(external){
  const sizes={};
  const [opening,ui,js]=await Promise.all([
    bundle('src/dream.js'),bundle('src/main.js'),bundle('src/engine.js',[assets(external,sizes)])
  ]);
  const engine='/*\n'+license+'\n*/\n'+js;
  const preview=external?JSON.parse(text('src/quick/first-look.json')):null;
  const catalog={
    small:preview?names.map(n=>preview[n]):undefined,
    originals:names.map(n=>media('src/photos/'+n+'.jpg',external)),
    thumbs:names.map(n=>media('src/quick/'+n+'.webp',external))
  };
  const frames=JSON.parse(text('src/first/frames.json')).map(([name,,,ratio])=>
    [ratio,media('src/first/'+name+'.webp',external),external?media('src/first/'+name+'.avif',true):null]);
  const frameList='<script id="frames" type="application/json">'+JSON.stringify(frames)+'</script>';
  const preload=external?frameList+`<script>
    if(!location.hash&&new URLSearchParams(location.search).get('lite')!=='1'){
      const list=JSON.parse(document.getElementById('frames').textContent);
      const first=document.createElement('link');
      first.rel='preload';first.as='image';first.type='image/avif';first.fetchPriority='high';
      first.href=list.find(([r])=>!r||matchMedia('(max-aspect-ratio:'+r+')').matches)[2];
      document.head.append(first);
    }
  </script>`:'';
  // Use AVIF for the full-resolution mountains only after the browser has
  // decoded an AVIF of the actual scene. Other browsers keep the WebP path.
  const mountain='src/delivery/crags.avif';
  const alternatives=external?{
    [media('src/delivery/crags.webp',true)]:[media(mountain,true),fs.statSync(mountain).size]
  }:{};
  const worker=external?' data-url="圣诞水晶球.js?v='+version(engine)+'"':'';
  if(external)sizes['圣诞水晶球.js?v='+version(engine)]=Buffer.byteLength(engine);
  const html=text('src/shell.html')
    .replace('<!-- first frame -->',()=>preload)
    .replace('/* welcome */',()=>text('src/welcome.css'))
    .replace('<!-- welcome -->',()=>text('src/welcome.html'))
    .replace('@tall',()=>media('src/quick/tall.webp',external))
    .replace('@wide',()=>media('src/quick/wide.webp',external))
    .replace('<!-- opening -->',()=>'<script>'+opening+'</script>')
    .replace('<!-- main -->',()=>[
      '<script id="catalog" type="application/json">'+JSON.stringify(catalog)+'</script>',
      '<script id="files" type="application/json">'+JSON.stringify(sizes)+'</script>',
      '<script id="alternatives" type="application/json">'+JSON.stringify(alternatives)+'</script>',
      '<script>'+ui+'</script>',
      preview?'<style>#world.postal{background:center/cover url("'+preview.wide+'")}@media(max-aspect-ratio:4/5){#world.postal{background-image:url("'+preview.tall+'")}}</style>':'',
      external?'':frameList,
      '<script id="engine" type="text/plain"'+worker+'>'+(external?'':engine)+'</script>'
    ].join('\n'));
  return {html,engine};
}
export async function buildPage({external=false}={}){
  return (await artifacts(external)).html;
}
if(process.argv[1]?.endsWith('build.js')){
  const [web,offline]=await Promise.all([artifacts(true),artifacts(false)]);
  for(const file of ['index.html','圣诞水晶球-低网.html'])fs.writeFileSync(file,web.html);
  fs.writeFileSync('圣诞水晶球.js',web.engine);
  fs.writeFileSync('圣诞水晶球.html',offline.html);
  console.log('Standalone HTML',Buffer.byteLength(offline.html),'bytes');
  console.log('Interactive shell',Buffer.byteLength(web.html),'bytes, engine',Buffer.byteLength(web.engine),'bytes');
}
