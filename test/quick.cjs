// Rebuild the small delivery copies from the existing scene stills and photos.
// Run with sharp on NODE_PATH. The source JPEGs remain the album originals.
const fs=require('node:fs'),sharp=require('sharp');
async function pack(input,output,limit,quality){
  const file='src/quick/'+output+'.webp';
  const result=await sharp('src/'+input+'.jpg').resize({
    width:limit,height:limit,fit:'inside',withoutEnlargement:true
  }).webp({quality,effort:6}).toFile(file);
  console.log(file,result.width,result.height,result.size);
}
(async()=>{
  fs.mkdirSync('src/quick',{recursive:true});
  await pack('shore-tall','tall',844,72);
  await pack('shore-wide','wide',1080,72);
  for(const name of ['05-Dimples','07-Farewell','06-Guitar','01-Piano']){
    await pack('photos/'+name,name,420,78);
  }
  await pack('crags','crags',4080,85);
  // A small first look for the moment between receiving HTML and images.
  const small={};
  for(const name of ['wide','tall','05-Dimples','07-Farewell','06-Guitar','01-Piano']){
    const size=name==='wide'?256:name==='tall'?272:128;
    const bytes=await sharp('src/quick/'+name+'.webp')
      .resize(size,size,{fit:'inside'}).webp({quality:35,effort:6}).toBuffer();
    small[name]='data:image/webp;base64,'+bytes.toString('base64');
  }
  fs.writeFileSync('src/quick/first-look.json',JSON.stringify(small,null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});
