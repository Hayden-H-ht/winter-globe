import {build} from 'esbuild';
import fs from 'node:fs';
export async function bundle(entry){
 const js=(await build({entryPoints:[entry],loader:{".png":"dataurl",".jpg":"dataurl",".glb":"binary"},bundle:true,minify:true,write:false,legalComments:'none',target:'es2020'})).outputFiles[0].text;
 return js.replace(/<\/script/gi,'<\\/script');
}
async function buildArtifacts(){
  // The independently animated veil paints before the model and terrain bundle is parsed.
  const opening=fs.readFileSync('src/dream.js','utf8');
  const source=fs.readFileSync('src/shell.html','utf8')
    .replace('<!-- opening -->',()=>'<script>\n'+opening+'\n</script>');
  const js=await bundle('src/main.js');
  // Keep both MIT notices in the standalone page when stripping bundle comments.
  const license=fs.readFileSync(new URL('../LICENSE',import.meta.resolve('three')),'utf8')
    .replace('three.js authors','three.js authors\nCopyright (C) 2016-2024, by Arseny Kapoulkine (meshoptimizer)');
  return {source,js,license};
}
export async function buildPage(options={}){
  const {source,js,license}=await buildArtifacts();
  const main=options.external
    ? '<script defer src="圣诞水晶球.js"></script>'
    : '<script>/*\n'+license+'\n*/\n'+js+'</script>';
  return source.replace('<!-- main -->',()=>main);
}
if(process.argv[1]?.endsWith('build.js')){
  const {source,js,license}=await buildArtifacts();
  const html=source.replace('<!-- main -->',()=>'<script>/*\n'+license+'\n*/\n'+js+'</script>');
  const low=source.replace('<!-- main -->',()=>'<script defer src="圣诞水晶球.js"></script>');
  fs.writeFileSync('圣诞水晶球.html',html);
  fs.writeFileSync('圣诞水晶球.js','/*\n'+license+'\n*/\n'+js);
  fs.writeFileSync('圣诞水晶球-低网.html',low);
  console.log('Standalone HTML',Buffer.byteLength(html),'bytes');
  console.log('Low-network shell',Buffer.byteLength(low),'bytes, deferred bundle',Buffer.byteLength(js),'bytes');
}
