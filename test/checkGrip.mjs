// Sample the actual exported mesh vertices in loaf space. Approximate the
// toasted cross sections, disregarding the tiny grooves of the three scores.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Euler,Matrix4,Texture,Vector3,AnimationMixer,LoopOnce} from 'three';
import grasp from '../plush/grip.json' with {type:'json'};
const study=process.argv.includes('--study');
const blob=readFileSync('Rilakkuma-Winter.glb');
const loader=new GLTFLoader().register(()=>({name:'SurfaceCheck',async loadTexture(){return new Texture()}}));
const {scene,animations}=await loader.parseAsync(blob.buffer.slice(blob.byteOffset,blob.byteOffset+blob.byteLength),'');
const part=name=>scene.getObjectByName(name);
const paw=part('PawL'),grip=part('Grip'),binding=part('GripBind');
const origin=new Vector3(...grasp.anchor),axis=new Vector3(...grasp.axis).normalize();
const wide=axis.clone().cross(new Vector3(0,0,1)).normalize(),front=wide.clone().cross(axis).normalize();
const local=new Matrix4().makeBasis(wide,front,axis).transpose().multiply(new Matrix4().makeTranslation(...origin.toArray().map(n=>-n)));
const watch=[];
const match=[
 ['paw',/^Arm \/ -1$/],['cuff',/^Sleeve -1/],['head',/^01 \/ Head|^Muzzle/],
 ['chest',/^Neckerchief|^Shirt|^Half apron/],['other',/^Arm \/ 1$|^Leg \/ |^Sleeve 1/]
];
scene.traverse(ob=>{
  if(!ob.isMesh)return;
  const group=match.find(([,pattern])=>pattern.test(ob.userData.name))?.[0];
  if(group)watch.push([group,ob]);
});
assert(match.every(([key])=>watch.some(([name])=>key===name)));
const p=new Vector3(),m=new Matrix4(),inverse=new Matrix4();
function readFit(skip){
  scene.updateMatrixWorld(true);
  inverse.copy(binding.matrixWorld).invert().premultiply(local);
  const result={paw:1,cuff:1,head:1,chest:1,other:1};
  for(const [group,o] of watch){
    const pos=o.geometry.attributes.position;
    m.multiplyMatrices(inverse,o.matrixWorld);
    let min=result[group];
    for(let i=0;i<pos.count;i+=skip){
      p.fromBufferAttribute(pos,i).applyMatrix4(m);
      const t=p.z;
      if(t<grasp.heel||t>grasp.tip||Math.abs(p.x)>.205||Math.abs(p.y)>.17)continue;
      const u=(t-grasp.heel)/(grasp.tip-grasp.heel);
      const radius=.164*Math.max(.0001,1-Math.abs(2*u-1)**6)**.487*(1+.025*Math.sin(10*t)+.046*(u-.5));
      const a=p.x-.025*Math.sin(t*Math.PI*1.6),b=(p.y-.019*Math.sin(t*Math.PI))/.775;
      min=Math.min(min,Math.sqrt(a*a+b*b)-radius);
    }
    result[group]=min;
  }
  const palm=new Vector3(...grasp.palm).applyMatrix4(part('PawLBind').matrixWorld);
  const d=p.copy(origin).applyMatrix4(binding.matrixWorld).sub(palm).multiplyScalar(10);
  return {...result,inward:d.x,rise:d.y,depth:d.z};
}
const variants=study?(await import('./gripViews.js')).variants:[[grasp.anchor,grasp.arm]];
const format=n=>Math.round(n*1000);
if(!study){
  const rest=readFit(1);
  assert(rest.inward>.175&&rest.depth<0&&rest.rise>.11&&rest.paw<0,'Invalid static grip');
}
for (const [anchor,arm] of variants){
  const overall={};
  for(const clip of animations){
    const range={};
    const mixer=new AnimationMixer(scene);
    const active=mixer.clipAction(clip).setLoop(LoopOnce,1);
    active.clampWhenFinished=true;active.play();
    const samples=Math.round(clip.duration*(study?7:30));
    for(let i=0;i<=samples;i++){
      mixer.setTime(clip.duration*i/samples);
      if(study){
        const q=paw.quaternion.clone().multiply(grip.quaternion);
        const angles=new Euler().setFromQuaternion(paw.quaternion,'ZYX');
        const [x,y,z]=arm.map((a,j)=>a+angles.toArray()[j]-grasp.arm[j]);
        paw.quaternion.setFromEuler(new Euler(x,y,z,'ZYX'));
        grip.position.fromArray(grasp.palm);
        binding.position.fromArray(anchor).sub(grip.position).sub(origin);
        grip.quaternion.copy(paw.quaternion).invert().multiply(q);
      }
      const found=readFit(study?8:1);
      for(const [key,value] of Object.entries(found)){
        for(const bucket of [range,overall]){
          if(!bucket[key])bucket[key]=[Infinity,-Infinity];
          bucket[key][0]=Math.min(bucket[key][0],value);
          bucket[key][1]=Math.max(bucket[key][1],value);
        }
      }
    }
    mixer.stopAllAction();
    if(!study||process.argv.includes('--detail'))console.log(clip.name,Object.entries(range).map(([k,v])=>k+'='+v.map(format).join('..')).join(' '));
  }
  console.log(anchor.join(','),Object.entries(overall).map(([k,v])=>k+'='+v.map(format).join('..')).join(' '));
  if(!study){
    assert(grip.position.distanceTo(new Vector3(...grasp.palm))<1e-6,'Incorrect Grip pivot');
    assert(overall.inward[0]>.175,'Loaf crosses to the outside of the hand');
    assert(overall.rise[0]>.1,'Loaf falls below the palm');
    assert(overall.paw[0]>-.1,'Loaf cuts too far into the paw');
    assert(overall.cuff[0]>-.003&&overall.chest[0]>-.003,'Loaf intersects the shirt or apron');
    assert(overall.paw[1]<.002,'Loaf loses contact with the paw');
    assert(overall.head[0]>=-.003,'Loaf passes through the face');
    assert(overall.other[0]>=-.003,'Loaf strikes the other limbs');
  }
}
