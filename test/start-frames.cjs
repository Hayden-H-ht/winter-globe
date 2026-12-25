// Export the actual first 3D frame at commonly used screen ratios. The
// background is visible through the frost until the live renderer is ready.
const {execFileSync}=require('node:child_process');
const sharp=require('sharp'),fs=require('node:fs');
const frames=require('../src/first/frames.json');
(async()=>{
  fs.mkdirSync('src/first',{recursive:true});
  for(const [name,w,h] of frames){
    const prefix='opening-'+name;
    if(!process.argv.includes('--reuse'))execFileSync(process.execPath,['render.js',prefix,w,h,1,24,12.3,-.135],{windowsHide:true,stdio:'inherit'});
    const result=await sharp('test/'+prefix+'.png').webp({quality:89,effort:6,smartSubsample:true})
      .toFile('src/first/'+name+'.webp');
    const avif=await sharp('test/'+prefix+'.png').avif({quality:59,effort:5,chromaSubsampling:'4:2:0'})
      .toFile('src/first/'+name+'.avif');
    console.log('Frame',name,w,h,result.size,avif.size);
  }
})().catch(e=>{console.error(e);process.exitCode=1});
