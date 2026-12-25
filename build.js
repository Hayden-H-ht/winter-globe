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
function assets(external,sizes){
  return {name:'winter-assets',setup(builder){
    builder.onLoad({filter:/\.(glb|jpg|png)$/},args=>{
      let file=path.relative(process.cwd(),args.path).replaceAll('\\','/');
      // The default scene uses the original meshes, terrain and four photos.
      // In the standalone page the catalog already contains the full photos.
      if(!external&&file.endsWith('.glb'))return {contents:fs.readFileSync(file),loader:'binary'};
      const index=names.indexOf(path.basename(file,'.jpg'));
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
  const worker=external?' data-url="圣诞水晶球.js?v='+version(engine)+'"':'';
  if(external)sizes['圣诞水晶球.js?v='+version(engine)]=Buffer.byteLength(engine);
  const html=text('src/shell.html')
    .replace('/* welcome */',()=>text('src/welcome.css'))
    .replace('<!-- welcome -->',()=>text('src/welcome.html'))
    .replace('@tall',()=>media('src/quick/tall.webp',external))
    .replace('@wide',()=>media('src/quick/wide.webp',external))
    .replace('<!-- opening -->',()=>'<script>'+opening+'</script>')
    .replace('<!-- main -->',()=>[
      '<script id="catalog" type="application/json">'+JSON.stringify(catalog)+'</script>',
      '<script id="files" type="application/json">'+JSON.stringify(sizes)+'</script>',
      '<script>'+ui+'</script>',
      preview?'<style>#world.postal{background:center/cover url("'+preview.wide+'")}@media(max-aspect-ratio:4/5){#world.postal{background-image:url("'+preview.tall+'")}}</style>':'',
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
