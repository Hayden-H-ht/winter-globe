import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export const TAU = Math.PI*2;
export const V = (x,y,z)=>new T.Vector3(x,y,z);
let seed=382733;
export function resetSeed(value=382733){seed=value}
export const random=(a=0,b=1)=>a+(b-a)*((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
export const pick=arr=>arr[Math.floor(random()*arr.length)];
const cube=new T.BoxGeometry(), softCube=new RoundedBoxGeometry(1,1,1,1,.07),
  orb=new T.SphereGeometry(1,16,12), lump=new T.IcosahedronGeometry(1,1),
  ball=new T.SphereGeometry(1,10,7), trunk=new T.CylinderGeometry(1,1,1,10),
  taper=new T.CylinderGeometry(.012,1,1,7);
export const matte=new T.MeshPhongMaterial({specular:0x15101a,shininess:8});
export const shiny=new T.MeshPhongMaterial({specular:0xffdeb0,shininess:48});
export const snow=new T.MeshPhongMaterial({specular:0x787d99,shininess:16});
export const brass=new T.MeshPhongMaterial({specular:0xffcb88,shininess:18});
export const glow=new T.MeshBasicMaterial();
const scratch=new T.Object3D(), color=new T.Color();
const up=V(0,1,0);
export function add(parent,geo,mat,x=0,y=0,z=0) {
  const obj=new T.Mesh(geo,mat);
  obj.position.set(x,y,z);parent.add(obj);return obj;
}
export function group(parent,x=0,y=0,z=0){
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
}
// Each batch uses shared geometry and per-instance transforms for small repeated details.
export class Batch {
  constructor(parent){this.root=parent;this.bins=new Map()}
  place(geometry,material,c,x,y,z,w,h,d,rot) {
    const key=geometry.id+':'+material.id;
    if(!this.bins.has(key))this.bins.set(key,{geometry,material,mats:[],cols:[]});
    const bin=this.bins.get(key);
    scratch.position.set(x,y,z);scratch.scale.set(w,h,d);
    if(rot?.isQuaternion)scratch.quaternion.copy(rot);
    else scratch.rotation.set(...(rot||[0,0,0]));
    scratch.updateMatrix();
    bin.mats.push(...scratch.matrix.elements);bin.cols.push(...color.set(c).toArray());
  }
  box(x,y,z,w,h,d,c,m=matte,rot,rounded=true){this.place(rounded?softCube:cube,m,c,x,y,z,w,h,d,rot)}
  bead(x,y,z,r,c,m=matte,detail=false){this.place(detail?orb:ball,m,c,x,y,z,r,r,r)}
  oval(x,y,z,w,h,d,c,m=snow,rot){this.place(lump,m,c,x,y,z,w,h,d,rot)}
  bar(a,b,r,c,m=matte,conical=false){
    const delta=b.clone().sub(a),l=delta.length();
    this.place(conical?taper:trunk,m,c,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,r,l,r,new T.Quaternion().setFromUnitVectors(up,delta.normalize()));
  }
  finish(){
    for(const {geometry,material,mats,cols} of this.bins.values()){
      const obj=new T.InstancedMesh(geometry,material,mats.length/16);
      obj.instanceMatrix.array.set(mats);
      obj.instanceColor=new T.InstancedBufferAttribute(new Float32Array(cols),3);
      obj.castShadow=obj.receiveShadow=material!==glow;
      this.root.add(obj);
    }
    this.bins.clear();
  }
}
export function wire(parent,coords,radius,c,mat=brass,segments=40,closed=false){
  const curve=new T.CatmullRomCurve3(coords,closed);
  const m=mat.clone();m.color.set(c);
  return add(parent,new T.TubeGeometry(curve,segments,radius,6,closed),m);
}
export function texture(w,h,paint){
  const cn=typeof document==='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas');
  cn.width=w;cn.height=h;
  paint(cn.getContext('2d'),w,h);
  const tex=new T.CanvasTexture(cn);tex.colorSpace=T.SRGBColorSpace;
  tex.anisotropy=4;
  return tex;
}
const halo=texture(128,128,ctx=>{
  const gr=ctx.createRadialGradient(64,64,0,64,64,64);
  for(const [t,v] of [[0,1],[.06,.94],[.15,.58],[.3,.23],[.6,.054],[1,0]])gr.addColorStop(t,'rgba(255,255,255,'+v+')');
  ctx.fillStyle=gr;ctx.fillRect(0,0,128,128);
});
export function light(parent,x,y,z,size,color,alpha=1){
  const sprite=new T.Sprite(new T.SpriteMaterial({map:halo,color,depthWrite:false,transparent:true,opacity:alpha,blending:T.AdditiveBlending}));
  sprite.position.set(x,y,z);sprite.scale.setScalar(size);sprite.renderOrder=4;parent.add(sprite);return sprite;
}
const shadeMap=texture(128,128,ctx=>{
  const gr=ctx.createRadialGradient(64,64,2,64,64,64);
  gr.addColorStop(0,'#fff');gr.addColorStop(.56,'#ffffffaa');gr.addColorStop(1,'#ffffff00');
  ctx.fillStyle=gr;ctx.fillRect(0,0,128,128);
});
export function shade(parent,x,y,z,w,d,alpha=.6,color=0x322442) {
  const m=new T.MeshBasicMaterial({map:shadeMap,transparent:true,color,depthWrite:false,opacity:alpha});
  const p=add(parent,new T.PlaneGeometry(w,d),m,x,y,z);
  p.rotation.x=-Math.PI/2;return p;
}
export function star(parent,x,y,z,r){
  const pos=[],colors=[];
  for(let side of [1,-1]){
    for(let j=0;j<10;j++){
      pos.push(0,0,side*r*.43);
      for(let i of [j,j+1]){
        const a=i*Math.PI/5, radius=i%2?r*.49:r;
        pos.push(Math.sin(a)*radius,Math.cos(a)*radius,0);
      }
      for(const c of [0xffffbf,j%2?0xff9606:0xffea54,j%2?0xff7606:0xffb117])colors.push(...new T.Color(c).toArray());
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  return add(parent,geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),x,y,z);
}
