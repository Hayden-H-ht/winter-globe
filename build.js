import {build} from 'esbuild';
import fs from 'node:fs';
export async function bundle(entry){
 const js=(await build({entryPoints:[entry],loader:{".png":"dataurl",".jpg":"dataurl",".glb":"binary"},bundle:true,minify:true,write:false,legalComments:'none',target:'es2020'})).outputFiles[0].text;
 return js.replace(/<\/script/gi,'<\\/script');
}
export async function buildPage(){
 // The independently animated veil paints before the model and atlas bundle is parsed.
 const opening=fs.readFileSync('src/dream.js','utf8');
 const src=fs.readFileSync('src/shell.html','utf8')
   .replace('<!-- opening -->',()=>'<script>\n'+opening+'\n</script>');
 const js=await bundle('src/main.js');
 const license=fs.readFileSync(new URL('../LICENSE',import.meta.resolve('three')),'utf8');
 return src.replace('<!-- main -->',()=>'<script>/*\n'+license+'\n*/\n'+js+'</script>');
}
if(process.argv[1]?.endsWith('build.js')){
 const html=await buildPage();
 fs.writeFileSync('圣诞水晶球.html',html);
 console.log('Standalone HTML',Buffer.byteLength(html),'bytes');
}
