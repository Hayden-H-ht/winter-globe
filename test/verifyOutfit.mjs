// Run with node test/verifyOutfit.mjs. No renderer or file writes required.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {AnimationMixer, LoopOnce, Vector3,Texture} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

async function readModel(path){
  const bytes=readFileSync(new URL(path,import.meta.url));
  // Node has no image element. Check packed PNG headers here; exercise
  // decoding and the fabric's actual appearance with the browser tests.
  const loader=new GLTFLoader().register(parser=>({
    name:'PackedTextureCheck',
    async loadTexture(i){
      const source=parser.json.images[parser.json.textures[i].source];
      const data=Buffer.from(await parser.getDependency('bufferView',source.bufferView));
      assert.equal(data.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
      assert(data.readUInt32BE(16)>=128&&data.readUInt32BE(20)>=128);
      return new Texture();
    }
  }));
  const gltf=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
  const meshes=new Map();
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse(o=>{
    if(!o.isMesh)return;
    const name=o.userData.name??o.name;
    assert(!meshes.has(name),'Duplicate mesh name: '+name);
    meshes.set(name,o);
  });
  return {...gltf,meshes};
}

// Compare each mesh in world coordinates before starting any clip. Mapping
// vertex positions to IDs cancels bind offsets and permits re-ordered buffers.
function compareMesh(ref,actual){
  const ids=new Map(),p=new Vector3();
  function triangles(mesh){
    const {index,attributes:{position}}=mesh.geometry;
    const verts=Array.from({length:position.count},(_,i)=>{
      p.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld);
      const key=[p.x,p.y,p.z].map(v=>Math.round(v*1e7)).join(',');
      if(!ids.has(key))ids.set(key,ids.size);
      return ids.get(key);
    });
    const at=i=>verts[index?index.getX(i):i];
    const faces=[];
    for(let i=0;i<(index?.count??position.count);i+=3){
      const a=at(i),b=at(i+1),c=at(i+2);
      faces.push(a<=b&&a<=c ? a+','+b+','+c : b<=c ? b+','+c+','+a : c+','+a+','+b);
    }
    return faces.sort();
  }
  const a=triangles(ref),b=triangles(actual);
  return a.length===b.length&&a.every((face,i)=>face===b[i]);
}

const original=await readModel('../../RilakkumaStudy/Rilakkuma.glb');
const {scene,meshes,animations}=await readModel('../Rilakkuma-Winter.glb');
// The GLB shows the idle grip before playback. Verify that pose first,
// then undo just those two joint rotations for the bind-space comparison.
const held=['PawL','Grip'].map(name=>{
  const joint=scene.getObjectByName(name);
  const track=animations.find(c=>c.name==='Idle').tracks.find(t=>t.name===name+'.quaternion');
  const rest=joint.quaternion.clone();
  assert(Math.abs(rest.dot(rest.clone().fromArray(track.values).normalize()))>1-1e-7,name+' default pose');
  joint.quaternion.identity();
  return {joint,rest};
});
scene.updateMatrixWorld(true);
assert.equal(original.meshes.size,210,'Unexpected reference sculpture');
const missing=[],changed=[];
for(const [name,ref] of original.meshes){
  if(!meshes.has(name))missing.push(name);
  else if(!compareMesh(ref,meshes.get(name)))changed.push(name);
}
const matched=original.meshes.size-missing.length-changed.length;
for(const {joint,rest} of held)joint.quaternion.copy(rest);
scene.updateMatrixWorld(true);
console.log(`Neutral geometry: ${matched}/210 reference meshes match, ${meshes.size-matched-changed.length} extra meshes`);
for(const [label,list] of [['Missing',missing],['Changed',changed]]){
  if(!list.length)continue;
  console.error(`${label} (${list.length}): ${list.slice(0,18).join(', ')}${list.length>18?' ...':''}`);
  process.exitCode=1;
}

// Exercise actual bindings and interpolated world transforms, including the
// final keyframe. Each gesture must move its main skeletal control.
const checks={Idle:['Torso',.005],Wave:['PawR',.5],Stretch:['PawR',.5],Doze:['Neck',.15],Wish:['Neck',.15],Offer:['PawL',.45]};
assert.deepEqual(animations.map(a=>a.name).sort(),Object.keys(checks).sort());
for(const clip of animations){
  assert(clip.duration>0&&Number.isFinite(clip.duration));
  assert(clip.validate(),clip.name+' failed track validation');
  for(const track of clip.tracks){
    assert(track.values.every(Number.isFinite)&&track.times.every(Number.isFinite),track.name+' has invalid keyframes');
    assert(scene.getObjectByName(track.name.split('.')[0]),'Unbound track '+track.name);
  }
  const [joint,threshold]=checks[clip.name],control=scene.getObjectByName(joint);
  assert(control,'Missing control '+joint);
  const mixer=new AnimationMixer(scene);
  const action=mixer.clipAction(clip).setLoop(LoopOnce,1);
  action.clampWhenFinished=true;
  action.play();
  const frames=Math.ceil(clip.duration*60);
  let start,excursion=0;
  for(let i=0;i<=frames;i++){
    mixer.setTime(clip.duration*i/frames);
    scene.updateMatrixWorld(true);
    scene.traverse(o=>{
      if(!o.matrixWorld.elements.every(Number.isFinite))assert.fail(`${clip.name} frame ${i}: invalid matrix for ${o.name}`);
    });
    const transform=joint==='Torso'?control.scale:control.quaternion;
    if(i===0)start=transform.clone();
    excursion=Math.max(excursion,joint==='Torso'?start.distanceTo(transform):start.angleTo(transform));
  }
  assert(excursion>threshold,`${clip.name}: insufficient movement on ${joint}`);
  console.log(`PASS ${clip.name}: ${clip.tracks.length} tracks, ${frames+1} samples, ${joint} movement ${excursion.toFixed(3)}`);
  mixer.stopAllAction();
  mixer.uncacheRoot(scene);
}
