import * as T from 'three';
import {V,TAU,random as rand,texture,add,shade,shiny,snow,group} from './kit.js';

// Periodic grain follows the lathe even at its seam. Grain lines flare around
// small knots, with shorter, fine pores running parallel to the fibres.
function walnut(){
  const map=texture(2048,256,(ctx,w,h)=>{
    const image=ctx.createImageData(w,h),pixels=image.data;
    const lattices=new Map();
    function noise(x,y,n){
      if(!lattices.has(n))lattices.set(n,Float32Array.from({length:n*256},()=>rand(-1,1)));
      const grid=lattices.get(n);
      const ix=Math.floor(x),iy=Math.floor(y),a=(ix+n)%n,b=(a+1)%n;
      const row=(iy&255)*n,next=((iy+1)&255)*n;
      let u=x-ix,v=y-iy;u*=u*(3-2*u);v*=v*(3-2*v);
      return (grid[row+a]*(1-u)+grid[row+b]*u)*(1-v)+(grid[next+a]*(1-u)+grid[next+b]*u)*v;
    }
    for(let x=0;x<w;x++){
      const u=x/w,angle=u*TAU;
      const bend=5*Math.sin(7*angle)+2.2*Math.cos(18*angle)+1.17*Math.sin(31*angle);
      for(let y=0;y<h;y++){
        const k=4*(y*w+x);
        const curve=y+bend+11*noise(u*12,y*.021,12)+2*noise(u*37,y*.064,37);
        const figure=curve+.77*noise(u*105,curve*.14,105);
        const line=Math.sin(figure*.54+1.4*noise(u*26,figure*.088,26));
        const pores=noise(u*92,figure*.69,92);
        const f=1+.155*line-.26*Math.pow(.5+.5*line,10)+.22*noise(u*18,curve*.125,18)
              +.15*pores+.06*Math.sin(figure*2.55)+rand(-.053,.053);
        pixels[k]=128*f;pixels[k+1]=68*f+5;pixels[k+2]=45*f+11;pixels[k+3]=255;
      }
    }
    ctx.putImageData(image,0,0);
  });
  map.wrapS=T.RepeatWrapping;
  return new T.MeshPhongMaterial({map,bumpMap:map,bumpScale:.012,specular:0x633c31,shininess:38});
}

const radius=1.496, center=-1.785, phase=.135, sectors=12;
const uvY=y=>(y+2.29)*.99;

// Sweep a gouged cross section along each scroll. The curved ground, cut
// shoulders and polished ridges use the same grain coordinates as the drum.
function carvings(parent,wood){
  const positions=[],indices=[],uv=[],colors=[];
  const ridges=[[-1,-.003,.21],[-.9,.009,.54],[-.69,.021,.99],[-.33,.038,1.34],
    [0,.045,1.7],[.28,.04,1.42],[.68,.023,1.1],[.91,.01,.58],[1,-.003,.24]];
  const leaves=[[-1,-.004,.25],[-.84,.014,.75],[-.49,.037,1.41],[-.17,.03,1.1],
    [0,.022,.77],[.17,.034,1.23],[.52,.043,1.66],[.86,.016,.8],[1,-.004,.21]];
  for(let j=0;j<sectors;j++){
    const axis=phase+j*TAU/sectors;
    for(const side of [-1,1]){
      function cut(coords,width,section=leaves,depth=1){
        const curve=new T.CatmullRomCurve3(coords.map(([x,y])=>V(x,y,0)));
        const steps=(coords.length-1)*5;
        for(let i=0;i<=steps;i++){
          const t=i/steps,p=curve.getPoint(t),dir=curve.getTangent(t);
          const bell=Math.pow(Math.sin(Math.PI*t),.61);
          const scale=section===leaves?.02+.98*bell:.29+.68*bell+.27*t;
          for(let k=0;k<section.length;k++){
            const [v,h,ao]=section[k],offset=v*scale*width;
            const angle=axis+side*(p.x-dir.y*offset)/radius;
            const y=center+p.y+dir.x*offset,rad=radius+h*depth*(.45+.55*scale);
            const id=positions.length/3;
            positions.push(rad*Math.sin(angle),y,rad*Math.cos(angle));
            uv.push(angle/TAU,uvY(y));
            colors.push(ao*1.28,ao*1.63,ao*1.64);
            if(i&&k){
              const prev=id-section.length;
              if(side===-1)indices.push(prev-1,prev,id,id,id-1,prev-1);
              else indices.push(prev-1,id,prev,prev-1,id-1,id);
            }
          }
        }
      }
      cut([[.006,-.146],[.131,-.129],[.263,-.086],[.335,.011],[.32,.098],[.252,.139],
           [.171,.116],[.143,.06],[.171,.009],[.232,.005],[.259,.044],[.235,.074],[.207,.058]],.035,ridges);
      cut([[.015,-.136],[.045,-.055],[.033,.065],[.002,.158]],.035);
      cut([[.042,-.115],[.105,-.027],[.097,.066]],.032);
      cut([[.058,-.12],[.165,-.074],[.228,-.048]],.031);
      cut([[.196,-.128],[.305,-.115],[.386,-.046]],.034);
      cut([[.368,.007],[.367,.089],[.314,.159]],.026);
      cut([[.046,.156],[.103,.113],[.14,.141]],.022,leaves,.77);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setIndex(indices);
  for(const [key,array,size] of [['position',positions,3],['color',colors,3],['uv',uv,2]]){
    geo.setAttribute(key,new T.Float32BufferAttribute(array,size));
  }
  geo.computeVertexNormals();
  const relief=wood.clone();relief.vertexColors=true;relief.specular.set(0x694433);relief.shininess=25;
  const mesh=add(parent,geo,relief);mesh.castShadow=mesh.receiveShadow=true;
}

function compass(parent,angle,gold,dark){
  const mount=group(parent,1.542*Math.sin(angle),center,1.542*Math.cos(angle));
  mount.rotation.y=angle;
  const face=add(mount,new T.CylinderGeometry(.178,.194,.058,64),dark);
  face.rotation.x=Math.PI/2;
  const enamel=new T.MeshPhongMaterial({color:0x17293b,specular:0x687590,shininess:57});
  add(mount,new T.SphereGeometry(.16,48,28),enamel,0,0,.021).scale.z=.205;
  for(const [r,d,z] of [[.177,.011,.032],[.151,.004,.04]]){
    add(mount,new T.TorusGeometry(r,d,8,64),gold,0,0,z);
  }
  const points=[],c=[];
  for(let i=0;i<16;i++){
    const ray=a=>{
      const r=a%2?.042:a%4?.093:.14;
      return [Math.sin(a*Math.PI/8)*r,Math.cos(a*Math.PI/8)*r,.054];
    };
    points.push(0,0,.091,...ray(i+1),...ray(i));
    for(const color of [0xffebb4,i%2?0x885024:0xffda86,i%2?0xbc7732:0xffedaf])c.push(...new T.Color(color).toArray());
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(points,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));
  g.computeVertexNormals();
  const rotor=add(mount,g,new T.MeshPhongMaterial({vertexColors:true,shininess:50,specular:0xffdf9e}));
  const dial=new T.InstancedMesh(new T.BoxGeometry(1,1,1),gold,60);
  const marker=new T.Object3D();
  for(let k=0;k<60;k++){
    const theta=k*TAU/60;
    marker.position.set(.14*Math.sin(theta),.14*Math.cos(theta),.041);
    marker.rotation.z=-theta;
    marker.scale.set(k%5?.0014:.003,k%5?.008:.019,.006);marker.updateMatrix();
    dial.setMatrixAt(k,marker.matrix);
  }
  mount.add(dial);
  add(mount,new T.SphereGeometry(.012,22,12),gold,0,0,.087);
  return {mount,rotor};
}

export function base(scene,b){
  const wood=walnut();
  const gold=new T.MeshPhongMaterial({color:0xe2ac64,specular:0xffe2ad,shininess:32});
  const dark=new T.MeshPhongMaterial({color:0x301922,specular:0x704534,shininess:26});
  const recess=wood.clone();recess.color.set(0x92665c);recess.specular.set(0x241720);
  function lathe(points,m){
    const g=new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),192);
    if(m.map)for(let i=0;i<g.attributes.uv.count;i++){
      g.attributes.uv.setY(i,uvY(g.attributes.position.getY(i)));
    }
    const p=add(scene,g,m);p.receiveShadow=true;return p;
  }
  function ring(r,y,thickness,m){
    const o=add(scene,new T.TorusGeometry(r,thickness,10,192),m,0,y,0);
    o.rotation.x=Math.PI/2;return o;
  }
  lathe([[.001,-2.285],[1.52,-2.285],[1.613,-2.236],[1.628,-2.219],[1.621,-2.198],
         [1.663,-2.177],[1.677,-2.145],[1.666,-2.115],[1.626,-2.091],[1.565,-2.064],
         [1.555,-2.049],[1.56,-2.03],[1.54,-2.015],[1.51,-2.006],[1.49,-1.967]],wood);
  lathe([[radius,-2.003],[radius,-1.572]],recess);
  lathe([[1.49,-1.602],[1.516,-1.574],[1.553,-1.559],[1.578,-1.535],[1.569,-1.514],
         [1.546,-1.502],[1.55,-1.476],[1.586,-1.452],[1.601,-1.419],[1.593,-1.379],
         [1.567,-1.348],[1.529,-1.32],[.001,-1.31]],wood);
  for(const [r,y,w,m] of [[1.625,-2.214,.011,gold],[1.637,-2.195,.012,dark],[1.65,-2.105,.009,dark],
    [1.572,-2.065,.012,gold],[1.54,-2.017,.014,dark],[1.514,-1.993,.012,gold],
    [1.504,-1.96,.01,wood],[1.504,-1.61,.01,wood],[1.514,-1.577,.012,gold],[1.559,-1.554,.009,dark],
    [1.56,-1.497,.013,dark],[1.56,-1.47,.009,gold],[1.557,-1.333,.014,gold],[1.527,-1.312,.012,dark]])ring(r,y,w,m);
  carvings(scene,wood);
  const dials=Array.from({length:4},(_,j)=>compass(scene,phase+j*TAU/4,gold,dark));
  // A turned collet holds the rolled lip of the glass above the carved drum.
  lathe([[1.486,-1.339],[1.532,-1.333],[1.552,-1.32],[1.55,-1.306],[1.539,-1.298],
    [1.535,-1.29],[1.515,-1.288],[1.508,-1.304]],gold);
  ring(1.548,-1.303,.004,dark);ring(1.534,-1.293,.005,gold);
  for(let i=0;i<sectors*24;i++){
    const a=i*TAU/(sectors*24)+phase;
    for(const y of [-1.977,-1.594])b.bead(1.509*Math.sin(a),y,1.509*Math.cos(a),.0115,0xcf9c5f,shiny);
    if(i%24===12)b.bead(1.51*Math.sin(a),center,1.51*Math.cos(a),.021,0xe1ad65,shiny);
  }
  const island=lathe([[0,-1.313],[1.45,-1.313],[1.521,-1.297],[1.564,-1.242],[1.52,-1.165],[1.398,-1.119],[1.21,-1.098],[.34,-1.097],[0,-1.097]],snow);
  island.castShadow=false;
  const drift=new T.SphereGeometry(1,18,10);
  for(let i=0;i<111;i++){
    const a=rand(0,TAU),r=rand(1.16,1.476);
    b.place(drift,snow,0xf4f7ff,r*Math.sin(a),-1.154-(r-1.13)*.147,r*Math.cos(a),
      rand(.089,.214),rand(.036,.084),rand(.082,.157),[0,a,0]);
  }
  for(let i=0;i<200;i++){
    const a=rand(0,TAU);
    b.bead(1.543*Math.sin(a),rand(-1.34,-1.286),1.543*Math.cos(a),rand(.002,.014),0xffeece,shiny);
  }
  shade(scene,-.454,-1.087,.04,2.22,1.63,.54);
  shade(scene,.31,-1.085,.73,1.23,.56,.18,0xe6a073);
  return dials;
}

