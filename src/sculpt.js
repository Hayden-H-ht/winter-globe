import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const PI=Math.PI;
export const pt=(...p)=>new T.Vector3(...p);
export function joint(parent,name,x=0,y=0,z=0){
  const bone=new T.Group();bone.name=name;bone.position.set(x,y,z);parent.add(bone);
  return bone;
}
export function ring(radius,tube,y=0,sections=96,sides=10){
  return new T.TorusGeometry(radius,tube,sides,sections).rotateX(-PI/2).translate(0,y,0);
}
export function dome(x,y,z,a,b=a,c=b,w=32,h=20,rot=null){
  const g=new T.SphereGeometry(1,w,h).scale(a,b,c);
  if(rot)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot)));
  return g.translate(x,y,z);
}
export function spun(profile,segments=128){
  return new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),segments);
}
// Cubic interpolation of a chain of position and radius samples. Each
// cross-section keeps its orientation by parallel transport along the spine.
export function loft(guide,step=5,sides=24,params={}){
  const {axis,ref=[0,0,1],profile,roll=0}=params;
  const n=(guide.length-1)*step;
  const center=[],size=[];
  const a=pt(),t=pt();
  for(let i=0;i<=n;i++){
    const j=Math.min(Math.floor(i/step),guide.length-2),u=i/step-j;
    const row=guide[j].map((v,k)=>{
      const p=guide[Math.max(0,j-1)][k],q=guide[j+1][k],r=guide[Math.min(guide.length-1,j+2)][k];
      return v+.5*u*((q-p)+u*((2*p-5*v+4*q-r)+u*(3*(v-q)+r-p)));
    });
    center.push(pt(row[0],row[1],row[2]));
    size.push([Math.max(row[3],.00006),Math.max(row[4]??row[3],.00006)]);
  }
  const xyz=[],uv=[],tri=[],U=pt(),V=pt(),orient=pt(...ref).normalize();
  const prior=pt(),transport=new T.Quaternion();
  for(let i=0;i<=n;i++){
    if(axis)t.set(...axis).normalize();
    else t.subVectors(center[Math.min(n,i+1)],center[Math.max(0,i-1)]).normalize();
    if(!i){
      if(Math.abs(orient.dot(t))>.98)orient.set(1,0,0);
      U.crossVectors(orient,t).normalize().applyAxisAngle(t,roll);
    }else U.applyQuaternion(transport.setFromUnitVectors(prior,t)).normalize();
    V.crossVectors(t,U).normalize();prior.copy(t);
    for(let j=0;j<sides;j++){
      const angle=j*PI*2/sides;
      const factor=profile?profile(i/n,angle):1;
      a.copy(center[i]).addScaledVector(U,size[i][0]*Math.cos(angle)*factor)
        .addScaledVector(V,size[i][1]*Math.sin(angle)*factor);
      xyz.push(a.x,a.y,a.z);uv.push(j/sides,i/n);
      if(i===n)continue;
      const k=i*sides+j,l=i*sides+(j+1)%sides;
      tri.push(k,l,k+sides,l,l+sides,k+sides);
    }
  }
  for(let j=1;j<sides-1;j++){
    const k=n*sides;
    tri.push(0,j+1,j,k,k+j,k+j+1);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(tri);g.computeVertexNormals();return g;
}
export function fillet(path,radius,steps=30,sides=9,closed=false){
  return new T.TubeGeometry(new T.CatmullRomCurve3(path.map(p=>pt(...p)),closed),steps,radius,sides,closed);
}
export function tint(g,paint){
  const p=g.attributes.position,c=new T.Color(),rgb=new Float32Array(p.count*3);
  if(typeof paint!=='function')c.set(paint);
  for(let i=0;i<p.count;i++){
    if(typeof paint==='function')paint(c,p.getX(i),p.getY(i),p.getZ(i),i);
    c.toArray(rgb,i*3);
  }
  g.setAttribute('color',new T.BufferAttribute(rgb,3));return g;
}
// Emit one mesh per material on each independently articulated part.
export function workshop(){
  const bins=new Map();
  function place(parent,g,mat,color=0xffffff){
    if(!bins.has(parent))bins.set(parent,new Map());
    const list=bins.get(parent);
    if(!list.has(mat))list.set(mat,[]);
    if(mat.vertexColors)tint(g,color);
    list.get(mat).push(g);
  }
  function finish(){
    const result=[];
    for(const [parent,list] of bins)for(const [mat,parts] of list){
      const geometry=parts.length===1?parts[0]:mergeGeometries(parts);
      const ob=new T.Mesh(geometry,mat);
      ob.castShadow=ob.receiveShadow=!mat.transparent&&!mat.isMeshBasicMaterial;
      ob.name=parent.name+' • '+mat.name;
      parent.add(ob);result.push(ob);
    }
    bins.clear();return result;
  }
  return {place,finish};
}
