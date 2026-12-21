import {readFileSync,writeFileSync} from 'node:fs';
import {clips,pose} from './src/poses.js';
import grasp from './plush/grip.json' with {type:'json'};

// Preserve all of the original Blender mesh buffers. Put each part under a
// hinge and its inverse translation so that the neutral geometry is unchanged.
const file=readFileSync(new URL('./plush/Rilakkuma.glb',import.meta.url));
const end=20+file.readUInt32LE(12), doc=JSON.parse(file.subarray(20,end));
const data=[file.subarray(end+8)], nodes=doc.nodes, joints={};
const find=name=>nodes.findIndex(n=>n.name===name);
const root=doc.scenes[0].nodes[0],head=find('Head assembly');
function pivot(parent,name,translation,select){
  const parts=nodes[parent].children.filter(i=>select(nodes[i],i));
  if(!parts.length)throw Error('Missing '+name);
  const offset=nodes.push({name:name+'Bind',translation:translation.map(v=>-v),children:parts})-1;
  const index=nodes.push({name,translation,children:[offset]})-1;
  nodes[parent].children=nodes[parent].children.filter(i=>!parts.includes(i)).concat(index);
  joints[name]=index;
  return offset;
}
const torso=pivot(root,'Torso',[0,.24,0],n=>!n.name.startsWith('Leg /')&&!n.name.startsWith('Tail /'));
pivot(torso,'Neck',[0,1.75,.065],(_,i)=>i===head);
pivot(root,'Tail',[0,.344,-.50],n=>n.name==='Tail / pompom');
for(const s of [-1,1]){
  const label=s<0?'L':'R';
  const paw=pivot(torso,'Paw'+label,s<0?grasp.shoulder:[.56,1.36,.065],n=>
    n.name==='Arm / '+s||n.name.startsWith('Sleeve '+s+' /')||(s<0&&n.name.startsWith('Baguette / ')));
  if(s<0)pivot(paw,'Grip',grasp.palm,n=>n.name.startsWith('Baguette / '));
  pivot(root,'Heel'+label,[s*.39,.4,0],n=>n.name.startsWith('Leg / '+s));
  pivot(head,'Lid'+label,[s*.467,-.194,.75066936],n=>{
    if(!n.name.startsWith('Satin'))return n.name==='Eye / '+s;
    const acc=doc.meshes[n.mesh].primitives[0].attributes.POSITION;
    return Math.sign(doc.accessors[acc].min[0])===s;
  });
}
function accessor(array,type){
  const bytes=Buffer.from(Float32Array.from(array).buffer);
  const id=doc.bufferViews.push({buffer:0,byteOffset:doc.buffers[0].byteLength,byteLength:bytes.length})-1;
  doc.buffers[0].byteLength+=bytes.length;data.push(bytes);
  const size={VEC4:4,VEC3:3,SCALAR:1}[type];
  const a={type,componentType:5126,count:array.length/size,bufferView:id};
  if(size===1){a.min=[array[0]];a.max=[array.at(-1)]}
  return doc.accessors.push(a)-1;
}
// Viewers that do not autoplay clips should still show the cupped paw.
const rest=pose(0,'Idle',0);
for(const name of ['PawL','Grip'])nodes[joints[name]].rotation=rest[name].rotation;
doc.animations=[];
for(const [name,duration] of Object.entries(clips)){
  const times=Array.from({length:Math.round(30*duration)+1},(_,i)=>i/30);
  const input=accessor(times,'SCALAR'),curves=times.map(t=>pose(t*6/duration,name,t));
  const clip={name,samplers:[],channels:[]};
  for(const [joint,tracks] of Object.entries(curves[0])){
    for(const path of Object.keys(tracks)){
      const values=curves.flatMap(p=>p[joint][path]);
      const output=accessor(values,path==='rotation'?'VEC4':'VEC3');
      const sampler=clip.samplers.push({input,output,interpolation:'LINEAR'})-1;
      clip.channels.push({sampler,target:{node:joints[joint],path}});
    }
  }
  doc.animations.push(clip);
}
const json=Buffer.from(JSON.stringify(doc));
const padded=Buffer.alloc(Math.ceil(json.length/4)*4,32);json.copy(padded);
const bin=Buffer.concat(data);
const words=(...v)=>Buffer.from(Uint32Array.from(v).buffer);
writeFileSync('Rilakkuma-Winter.glb',Buffer.concat([words(0x46546C67,2,28+padded.length+bin.length,padded.length,0x4E4F534A),padded,words(bin.length,0x004E4942),bin]));
console.log('Rigged',doc.meshes.length,'meshes, clips:',doc.animations.map(a=>a.name));
