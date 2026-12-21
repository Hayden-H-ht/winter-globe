import * as T from 'three';
import {V,TAU,random as rand,pick,shiny,brass,matte,glow,snow,add,light,star,wire} from './kit.js';

export class Foliage {
  positions=[];colors=[];normals=[];
  twig(a,b,r,needles,c,twist=0){
    const tangent=b.clone().sub(a).normalize();
    const across=V(tangent.z,0,-tangent.x).normalize(), rise=across.clone().cross(tangent).negate();
    // Reuse working vectors across the needles to avoid a burst of GC on load.
    const base=new T.Color(c),col=new T.Color();
    const center=V(),offset=V(),norm=V(),p=V(),wing=V();
    for(let i=0;i<needles;i++){
      const f=i/needles;
      center.lerpVectors(a,b,f);
      const phase=i*2.4+twist;
      offset.copy(across).multiplyScalar(Math.cos(phase)).addScaledVector(rise,Math.sin(phase));
      norm.copy(offset).addScaledVector(tangent,-.5).normalize();
      p.copy(center).addScaledVector(tangent,rand(.35,1.15)*r).addScaledVector(offset,(1-f*.65)*rand(.6,1.3)*r);
      wing.crossVectors(tangent,offset).multiplyScalar(.125*r);
      col.copy(base).multiplyScalar(rand(.55,1.55)*(1+f*.5));
      this.positions.push(center.x+wing.x,center.y+wing.y,center.z+wing.z,p.x,p.y,p.z,
        center.x-wing.x,center.y-wing.y,center.z-wing.z);
      this.normals.push(norm.x,norm.y,norm.z,norm.x,norm.y,norm.z,norm.x,norm.y,norm.z);
      this.colors.push(col.r,col.g,col.b,col.r*1.75,col.g*1.75,col.b*1.75,col.r,col.g,col.b);
    }
  }
  finish(parent){
    const geo=new T.BufferGeometry();
    for(const [id,array] of [['position',this.positions],['normal',this.normals],['color',this.colors]])geo.setAttribute(id,new T.Float32BufferAttribute(array,3));
    const m=add(parent,geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));
    m.receiveShadow=true;
    this.positions=[];this.colors=[];this.normals=[];
  }
}

export function fir(parent,b,leaf,x,y,z,height,width,main,twinkles){
  const rows=main?13:8;
  const h=height/2.52;
  b.bar(V(x,y-.09,z),V(x,y+height,z),.071*h,0x533129,matte,true);
  const point=(az,dist,v)=>V(x+Math.sin(az)*dist,y+v,z+Math.cos(az)*dist);
  const green=[0x0c4535,0x154831,0x074436,0x214f37,0x0f372e];
  for(let i=0;i<rows;i++){
    const t=i/rows,Y=height*(.10+.90*t),L=width*(1-.917*t);
    const count=Math.floor((main?17:10)*(1-t*.66));
    for(let j=0;j<count;j++){
      const a=TAU*(j+rand(-.22,.22))/count+i*1.21;
      const len=L*rand(.77,1.06), rise=h*rand(-.055,.064);
      const end=point(a,len,Y+rise+.05*h),start=point(a,.006,Y+.079*h);
      b.bar(start,end,h*(main?.034:.061),0x173926,matte,true);
      leaf.twig(start,end,.085*h*(main?1:1.47),main?62:30,pick(green));
      const n=main?7:5;
      for(let k=0;k<n;k++){
        const s=k/n;
        const root=point(a,len*(s*.8+.06),Y+(.072-.11*s)*h+s*rise);
        for(const side of [1,-1]){
          const off=(main?1:1.44)*(1-s*.58)*rand(.15,.31)*h*(1-.52*t*t);
          const p=root.clone().add(V(Math.sin(a+side*.76)*off,h*rand(.01,.109),Math.cos(a+side*.76)*off));
          leaf.twig(root,p,h*rand(.041,.074)*(main?1:1.69),main?33:16,pick(green));
          if(k%2===0)b.bar(root,p,.024*h,0x193e2b,matte,true);
        }
      }
      if(rand()<.79){
        const snowStart=rand(.19,.60);
        for(let k=0;k<5;k++){
          const s=snowStart+(1-snowStart)*(k/5);
          const breadth=h*(main?1:1.2)*(1-.43*s)*rand(.057,.14)*(1-.32*t*t);
          const p=point(a,len*s,Y+(.131-.148*s+.124*s*s)*h+s*rise+rand(-.016,.018)*h);
          b.oval(p.x,p.y,p.z,breadth,breadth*rand(.277,.5),breadth*1.66,0xfbfaff,snow,[.09,a,0]);
        }
      }
    }
  }
  if(!main)return;
  const garland=[];
  for(let j=0;j<=280;j++){
    const t=j/280,a=TAU*4.7*t+.7;
    const p=point(a,width*(1.02-.92*t),.233+t*2.09+Math.cos(5*a)*.029);
    garland.push(p);
    if(j%2===0){
      b.bead(p.x,p.y,p.z,.0135,0xffec94,glow);
      const sprite=light(parent,p.x,p.y,p.z+.008,rand(.149,.282),pick([0xff9e19,0xffcb50,0xffb526]),.88);
      twinkles.push([sprite,rand(0,TAU),rand(1.3,3.1)]);
    }
  }
  wire(parent,garland,.006,0xc38325,brass,440);
  for(let k=0;k<10;k++){
    const t=k/10,dist=width*(.975-.908*t),count=Math.round(12-9*t);
    for(let j=0;j<count;j++){
      const a=(j+rand(-.15,.15))*TAU/count+k*1.86;
      const v=.274+t*2.072+rand(-.048,.07),p=point(a,dist*rand(.86,1.04),v);
      const size=rand(.046,.083)*(1-.31*t);
      const col=pick([0xe6051e,0xf61022,0xb8080d,0xff9917,0xffd358,0xffc341,0xff251e]);
      b.bead(p.x,p.y,p.z,size,col,shiny,true);
      b.bar(p.clone().add(V(0,size*.9,0)),p.clone().add(V(0,size*1.32,0)),size*.27,0xffc357,brass);
      b.bead(p.x-size*.34,p.y+size*.53,p.z+size*.71,size*.13,0xffebce,glow);
    }
  }
  // Dried orange slices, sugar canes and tiny brass stars.
  for(const [a,v] of [[-.17,.73],[1.4,1.2],[-1.3,1.65],[2.6,.63],[3.7,1.47]]){
    const p=point(a,width*(1.104-.395*v),v);
    const normal=V(Math.sin(a),0,Math.cos(a)),right=V(Math.cos(a),0,-Math.sin(a));
    b.bar(p.clone().addScaledVector(normal,-.016),p,.104,0xff9214);
    b.bar(p,p.clone().addScaledVector(normal,.006),.094,0xffd67e);
    const pt=p.clone().addScaledVector(normal,.008);
    b.bar(pt,pt.clone().addScaledVector(normal,.002),.083,0xfc8625);
    for(let i=0;i<9;i++){
      const t=TAU*i/9;
      b.bar(pt,pt.clone().addScaledVector(right,.086*Math.cos(t)).add(V(0,Math.sin(t)*.086,0)),.004,0xffdd90);
    }
  }
  for(const [a,v] of [[-.75,1.21],[.68,.51],[.31,1.77],[2.2,1.03],[-2.6,1.55]]){
    const p=point(a,width*(1.09-.385*v),v);
    star(parent,p.x,p.y,p.z,.069).rotation.y=a;
  }
  for(const [a,v] of [[-.96,.57],[.7,1.4],[-.38,1.92],[2.8,1.21],[-2,.9]]){
    const p=point(a,width*(1.06-.37*v),v);
    let last=p;
    for(let i=1;i<=19;i++){
      const ang=Math.max(0,(i-10)*Math.PI/9);
      const end=p.clone().add(V(.003*i+.038*(1-Math.cos(ang)),Math.min(i,10)*.016+.038*Math.sin(ang),0));
      b.bar(last,end,.014,i%4<2?0xfff5eb:0xe71b2d,shiny);last=end;
    }
  }
  const top=y+height+.176;
  b.bar(V(x,top-.26,z),V(x,top,z),.016,0xf2b83b,brass);
  const crown=star(parent,x,top,z,.18);
  light(parent,x,top,z+.09,.57,0xff9508,.87);
  light(parent,x,top,z,1.22,0xff9026,.63);
  const spark=light(parent,x,top,z+.085,.183,0xffed86,.9);
  return {spark,crown};
}
