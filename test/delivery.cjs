// The album still points at the original JPEGs. The tree uses 960px prints,
// exactly the same dimensions as those produced at runtime by keepsakes.js.
const sharp=require('sharp'),fs=require('node:fs');
const {execFileSync}=require('node:child_process'),assert=require('node:assert/strict');
const pack=process.argv[2]||'gltfpack';
const dir='src/delivery/';
function shape(file){
  const bytes=fs.readFileSync(file);
  const scene=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
  const parts=scene.meshes.flatMap(m=>m.primitives);
  return {
    vertices:parts.reduce((n,p)=>n+scene.accessors[p.attributes.POSITION].count,0),
    triangles:parts.reduce((n,p)=>n+scene.accessors[p.indices].count/3,0),
    shapes:parts.reduce((n,p)=>n+(p.targets?.length||0),0),
    nodes:scene.nodes.map(n=>n.name).sort(),
    materials:scene.materials.map(m=>m.name).sort(),
    animations:scene.animations?.length||0
  };
}
(async()=>{
  fs.mkdirSync(dir,{recursive:true});
  const args=['-i','src/Snowdrop.glb','-o',dir+'Snowdrop.glb','-cc','-kn','-km','-vp','16','-vpf','-vn','12','-vt','15'];
  if(pack.endsWith('.js'))execFileSync(process.execPath,[pack,...args],{windowsHide:true});
  else execFileSync(pack,args,{windowsHide:true});
  for(const [source,target] of [['src/Snowdrop.glb',dir+'Snowdrop.glb'],['Rilakkuma-Winter.glb','src/quick/winter.glb']]){
    const mesh=shape(target);
    assert.deepEqual(mesh,shape(source),'topology, rig or morph targets changed');
    console.log(target,mesh.vertices,mesh.triangles);
  }
  for(const name of ['05-Dimples','07-Farewell','06-Guitar','01-Piano']){
    await sharp('src/photos/'+name+'.jpg').resize({width:960,height:960,fit:'inside',withoutEnlargement:true})
      .webp({quality:87,effort:6,smartSubsample:true}).toFile(dir+name+'.webp');
  }
  // Preserve every elevation sample and the full 8160×1152 texture grid.
  const map=sharp('src/relief.png');
  await map.clone().webp({lossless:true,effort:6}).toFile(dir+'relief.webp');
  assert((await map.raw().toBuffer()).equals(await sharp(dir+'relief.webp').raw().toBuffer()));
  await sharp('src/crags.jpg').webp({quality:74,effort:6,smartSubsample:true}).toFile(dir+'crags.webp');
  await sharp('src/crags.jpg').avif({quality:51,effort:6,chromaSubsampling:'4:2:0'}).toFile(dir+'crags.avif');
  for(const name of fs.readdirSync(dir))console.log(name,fs.statSync(dir+name).size);
})().catch(e=>{console.error(String(e).slice(0,420));process.exitCode=1});
