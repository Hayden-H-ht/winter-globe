import * as T from 'three';
import {V,TAU,random as rand,texture,add,Batch,matte,shiny,brass,snow,group,wire} from './kit.js';
import {Foliage} from './fir.js';
import {twinBells} from './metalwork.js';
import {companions} from './winterFriends.js';

const satin=new T.MeshPhongMaterial({side:T.DoubleSide,vertexColors:true,shininess:31,specular:0xea666b});
const garnet=new T.Color(0xbe082a),thread=new T.Color(0xffc981),selvage=new T.Color(0x80152a);

// Sample the fabric across its width, including two narrow woven gold edges.
function ribbon(parent,steps,point){
  const p=[],c=[],idx=[];
  const across=[-1,-.948,-.939,-.889,-.88];
  for(let i=-10;i<=10;i++)across.push(i*.082);
  across.push(.88,.889,.939,.948,1);
  const stride=across.length;
  for(let i=0;i<=steps;i++){
    for(let j=0;j<stride;j++){
      const u=i/steps,v=across[j],edge=Math.abs(v);
      const [pos,tone]=point(u,v);
      const tint=edge>=.889&&edge<=.939?thread:edge>.94?selvage:garnet;
      p.push(...pos.toArray());c.push(...tint.clone().multiplyScalar(tone).toArray());
      if(i&&j){
        const k=i*stride+j;
        idx.push(k-1-stride,k-1,k,k,k-stride,k-1-stride);
      }
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(idx);g.computeVertexNormals();
  const fabric=add(parent,g,satin);fabric.castShadow=fabric.receiveShadow=true;
}

// Two returning loops narrow into creases at the knot. They are open along
// their hems, so the inside of each fold is visible in profile.
function bow(parent,x,y,z,scale,yaw,roll){
  const knot=group(parent,x,y,z);
  knot.rotation.set(-.6,yaw,roll,'YXZ');knot.scale.setScalar(scale);
  for(const side of [-1,1]){
    const shape=new T.CatmullRomCurve3([
      V(.025,0,.01),V(.195,.017,.109),V(.412,.03,.156),V(.546,.063,.087),
      V(.575,.078,-.044),V(.501,.091,-.17),V(.339,.067,-.207),V(.148,.027,-.122),V(.012,0,-.044)
    ]);
    ribbon(knot,68,(u,v)=>{
      const p=shape.getPoint(u),t=shape.getTangent(u);
      const f=Math.sin(Math.PI*u);
      const fold=Math.sin(v*5.7+.7+side*.63+u*2)*(.032-.017*f)+.031*(1-v*v);
      const depth=fold+.043*v*Math.sin(6*u+.42*side);
      p.x=side*(p.x-t.z*depth-.075*v*v*f+.021*v*f)*(side===1?.95:1.03);
      p.y+=v*(.076+.146*f)+.02*side*f-.026*Math.sin(6*u);
      p.z+=t.x*depth;
      return [p,.51+.52*f+.11*Math.cos(v*6+4*u)];
    });
  }
  ribbon(knot,56,(u,v)=>{
    const a=TAU*u,r=.122+.016*v*v+.006*Math.sin(8*v+a);
    return [V(v*.106+.018*Math.cos(a),r*Math.cos(a),r*Math.sin(a)),.96+.16*Math.cos(v*6+a)];
  });
  return knot;
}

function silkTails(scene,hill,shadow){
  const x=-2.48,z=1.65,y=hill(x,z)+.134;
  bow(scene,x,y,z,.765,.16,-.116);
  shadow(x,z-.035,.91,.41,.85);
  for(const side of [1,-1])shadow(x+.4*side,z+.1,.379,.359,.74);
  const trails=[
    [[x,y-.026,z],[-2.62,-2.145,1.72],[-2.84,-2.192,1.8],[-3.04,-2.124,1.79],
      [-3.32,-2.166,1.663],[-3.58,-2.256,1.65],[-3.85,-2.15,1.82],[-4.27,-2.265,1.639]],
    [[x,y-.02,z],[-2.26,-2.146,1.751],[-2.05,-2.252,1.869],[-1.79,-2.19,1.852],[-1.395,-2.25,2.048]]
  ];
  for(const [i,pts] of trails.entries()){
    const path=new T.CatmullRomCurve3(pts.map(a=>V(...a)));
    ribbon(scene,96,(u,v)=>{
      const t=u-(1-Math.abs(v))*Math.pow(u,8)*(i?.16:.076);
      const p=path.getPoint(t),dir=path.getTangent(t);dir.y=0;dir.normalize();
      const twist=i?-.21-.39*Math.sin(8*t):.86*Math.sin(t*15-.7)+.23*Math.cos(22*t);
      const width=(.118+.072*Math.sin(Math.PI*t*.7))*v;
      p.x+=dir.z*width*Math.cos(twist);p.z-=dir.x*width*Math.cos(twist);
      p.y+=width*Math.sin(twist)+.013*Math.cos(6*v+8*t);
      p.y=Math.max(p.y,hill(p.x,p.z)+.014+.009*(1-v*v));
      return [p,.69+.36*Math.sin(t*12+.9)+.1*Math.cos(4*v+3*u)];
    });
    for(let j=0;j<22;j++){
      const p=path.getPoint(j/21);
      shadow(p.x,p.z,.284,.257,i?.36:.27);
    }
  }
}

function holly(scene,hill,shadow){
  const b=new Batch(scene),leaf=new Foliage();
  const base=V(1.616,-2.134,.716);
  const tips=[[3.47,-.036,.074],[3.19,.563,.096],[2.873,1.06,.115],[2.729,1.398,.085],[2.502,.169,.208],[1.877,-.591,.102],[1.665,1.056,.087]];
  for(const [x,z,h] of tips){
    const end=V(x,hill(x,z)+h,z);
    const dir=end.clone().sub(base);dir.y=0;dir.normalize();
    const cross=V(-dir.z,0,dir.x);
    const branch=new T.CatmullRomCurve3([base,base.clone().lerp(end,.46).add(V(0,.014,0)),end]);
    wire(scene,branch.points,.021,0x593526,matte,18);
    for(let j=0;j<15;j++){
      const f=j/15,p=branch.getPoint(f);
      const d=.96-.46*f;
      shadow(p.x,p.z,.33,.32,.29);
      for(const side of [-1,1]){
        const q=p.clone().addScaledVector(dir,d*rand(.176,.342)).addScaledVector(cross,side*d*rand(.125,.296));
        if(q.x<2.479)q.z=Math.min(q.z,.997);
        q.y=Math.max(q.y+rand(.019,.138)*d,hill(q.x,q.z)+.072);
        const hue=[0x064234,0x0e5040,0x156351,0x154233,0x256c56][Math.floor(rand(0,5))];
        b.bar(p,q,.011,0x32533a,matte,true);
        leaf.twig(p,q,rand(.052,.085),64,hue);
        if(rand()<.44){
          const spot=p.clone().lerp(q,rand(.41,.84));spot.y+=.039;
          const az=Math.atan2(q.x-p.x,q.z-p.z);
          for(let k=0;k<6;k++){
            const r=rand(.019,.045),t=rand(-.064,.062);
            b.oval(spot.x+t*Math.sin(az),spot.y+rand(-.008,.016),spot.z+t*Math.cos(az),r,r*.59,r*1.32,0xe7f5ff,snow,[0,az,0]);
          }
        }
      }
    }
  }
  leaf.finish(scene);
  for(const [x,y,z,n] of [[1.792,-1.961,.805,5],[2.331,-1.94,.771,6],[2.822,-1.995,.894,4],[2.639,-2.015,1.292,3]]){
    for(let i=0;i<n;i++){
      const a=i*2.4,r=i===0?0:.119;
      const q=V(x+r*Math.cos(a),y+(i===0?.078:.054*Math.sin(a)),z+r*Math.sin(a));
      b.bar(V(x-.066,hill(x,z)-.02,z-.086),q,.009,0x69422b);
      const size=rand(.053,.073);
      b.bead(q.x,q.y,q.z,size,i%2?0xd90f2c:0x9d0822,shiny,true);
      b.bead(q.x+.019,q.y+size*.73,q.z+size*.59,.011,0x44142b);
      if(i%3===1)b.oval(q.x-.013,q.y+size*.9,q.z,size*.59,.016,size*.56,0xf4fbff);
    }
  }
  for(const [x,z] of [[1.91,1.365],[2.276,1.341]]){
    shadow(x,z,.185,.142,.99);
    for(let i=-3;i<=3;i++){
      const px=x+i*.032,pz=z+.041+rand(-.032,.032);
      b.oval(px,hill(px,pz),pz,.052,rand(.014,.028),.047,0xc5dbf5,snow);
    }
  }
  b.finish();
  const chime=twinBells(scene);
  shadow(1.797,1.47,.33,.36,.94);shadow(2.284,1.447,.366,.361,.94);
  const knot=bow(scene,2.014,-1.864,1.214,.447,.137,-.143);
  wire(scene,[V(1.729,-2.063,.895),V(1.921,-1.887,1.228),V(2.013,-1.86,1.176),V(2.186,-1.996,.89)],.015,0xa70b2d,matte);
  return age=>{
    chime(age);
    knot.rotation.z=-.143+.116*Math.sin(16*age)*Math.exp(-age*1.74);
    knot.position.y=-1.864+.063*Math.abs(Math.sin(16*age))*Math.exp(-age*1.98);
  };
}

export function ornaments(scene,hill,actions,tint){
  // Bake contact shading in ground coordinates so the shadows stay under
  // the fabric and the needles regardless of camera direction.
  let animate;
  const contact=texture(1024,1024,(c,w,h)=>{
    c.translate(w/2,h/2);c.scale(w/10,-h/10);
    const gradient=c.createRadialGradient(0,0,0,0,0,1);
    gradient.addColorStop(0,'#000');gradient.addColorStop(.44,'#000a');gradient.addColorStop(1,'#0000');
    const shadow=(x,z,sx,sz,opacity)=>{
      c.save();c.translate(x,z);c.scale(sx,sz);
      c.globalAlpha=opacity;c.fillStyle=gradient;c.fillRect(-1,-1,2,2);c.restore();
    };
    silkTails(scene,hill,shadow);
    const bells=holly(scene,hill,shadow);
    const friends=companions(scene,hill,shadow,actions);
    animate=t=>{
      bells(actions.clock-actions.bells);
      friends(t,actions,tint);
    };
  });
  return {contact,animate};
}
