import * as T from 'three';

// Each follicle is sampled by surface area in the mesh's local coordinates.
// The same brush is used for the live model and for exporting the posed GLB.
const V=()=>new T.Vector3();
const ramp=T.MathUtils.smoothstep;
const cfg={
  coat: [8860,.051,.0044],
  muzzle:[7200,.012,.0032],
  custard:[6600,.015,.0037],
  cap:[4400,.015,.0036],
  cuff:[3300,.012,.0037],
  fawn:[15400,.015,.00235],
  pom:[32000,.031,.0036],
  wool:[5200,.006,.0015]
};
export function fleeceType(name,part=''){
  if(name.includes('Honey brown'))return 'coat';
  if(name.includes('Milk')&&part.startsWith('Muzzle'))return 'muzzle';
  if(name.includes('Custard'))return 'custard';
  if(name.includes('Vanilla velour'))return part.startsWith('Cap')?'cap':'cuff';
}
export function napGeometry(g,kind,part='',quality=1){
  return strands(g,kind,part,quality,false).next().value;
}

// The calculation and random sequence are identical in both paths. Without
// a graphics worker, periodically return control to touch and paint events.
function* strands(g,kind,part,quality,cooperative){
  let deadline=cooperative?performance.now()+14:0;
  const idx=g.index?.array,p=g.attributes.position,ns=g.attributes.normal;
  const [density,length,width]=cfg[kind];
  let seed=9840231+p.count;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const a=V(),b=V(),c=V(),u=V(),v=V(),n=V(),o=V(),t=V(),s=V(),d=V();
  const count=idx?.length||p.count,areas=new Float32Array(count/3);
  const vert=i=>idx?idx[i]:i;
  let area=0;
  for(let i=0;i<count;i+=3){
    a.fromBufferAttribute(p,vert(i));
    b.fromBufferAttribute(p,vert(i+1)).sub(a);
    c.fromBufferAttribute(p,vert(i+2)).sub(a);
    area+=areas[i/3]=u.crossVectors(b,c).length()*.5;
  }
  const head=part==='01 / Head',soft=kind==='coat';
  const compact=kind==='fawn'?1:part.includes('Body')?.14:part.includes('Arm')?.7:1;
  const rate=density*quality*compact;
  const capacity=Math.ceil(area*rate*1.11)+200;
  // Five vertices per curved, tapered fibre. Preallocate to avoid holding
  // millions of boxed numbers while opening a high-resolution portrait.
  const xyz=new Float32Array(capacity*15),normal=new Int8Array(capacity*15);
  const rgb=new Uint8Array(capacity*15),index=new Uint32Array(capacity*9);
  let used=0;
  for(let i=0;i<count;i+=3){
    if(cooperative&&i%768===0&&performance.now()>=deadline){
      yield;
      deadline=performance.now()+14;
    }
    const num=Math.floor(areas[i/3]*rate+rand());
    if(!num)continue;
    const A=vert(i),B=vert(i+1),C=vert(i+2);
    a.fromBufferAttribute(p,A);b.fromBufferAttribute(p,B);c.fromBufferAttribute(p,C);
    for(let j=0;j<num;j++){
      let l=rand(),h=rand();if(l+h>1){l=1-l;h=1-h}
      o.copy(a).multiplyScalar(1-l-h).addScaledVector(b,l).addScaledVector(c,h);
      n.fromBufferAttribute(ns,A).multiplyScalar(1-l-h).addScaledVector(u.fromBufferAttribute(ns,B),l).addScaledVector(v.fromBufferAttribute(ns,C),h).normalize();
      const {x,y,z}=o;
      let mask=1,ao=1;
      if(head&&z>.38){
        const eye=Math.hypot(Math.abs(x)-.467,y+.194);
        const muzzle=Math.hypot(x/.316,(y+.34)/.228);
        mask=(.17+.83*ramp(eye,.123,.198))*(.18+.82*ramp(muzzle,.96,1.22));
        ao*=.79+.21*ramp(eye,.121,.215);
        ao*=.74+.26*ramp(muzzle,.98,1.27);
        if(eye<.109||muzzle<.92)continue;
      }
      if(soft&&part.includes('Body')&&y>.5)continue;
      if(soft&&part.includes('Arm')&&y>1.12)continue;
      if(kind==='fawn'&&part.startsWith('Head')&&x>.12){
        // Keep the eyelids and mouth seam free of fibres in close-ups.
        const eyelid=Math.hypot((Math.abs(z)-.282)/.095,(y+.009)/.092);
        const muzzle=Math.hypot(z/.165,(y+.13)/.128);
        mask*=ramp(eyelid,.98,1.57)*(.074+.926*ramp(muzzle,.86,1.47));
        if(mask<.051)continue;
      }
      if(kind==='muzzle'){
        const snout=Math.hypot(x/.108,(y+.267)/.075);
        mask*=.17+.83*ramp(snout,.84,1.6);
        if(z<.77)continue;
      }
      if(soft&&part.startsWith('Ear')&&z>.065)mask*=.52;
      // Smooth locks bend together at two scales. Vary their tips separately.
      const lock=Math.sin(27*x+18*y+6*Math.sin(7*z+5*y))*.39+Math.sin(y*69-x*53+19*z)*.14;
      const swirl=Math.sin(13*x-18*y+22*z)*.48+Math.sin(x*91+z*68-y*37)*.19;
      t.set((head?x*.42:.06)+lock,-.85+swirl*.54,swirl+.12);
      t.addScaledVector(n,-t.dot(n));
      const loose=rand(),k=length*mask*(.58+.57*rand()+.4*loose**6);
      d.set(rand()-.5,rand()-.5,rand()-.5).multiplyScalar(.97);
      d.addScaledVector(n,-d.dot(n));
      t.add(d);
      const ed=width*(.65+.68*rand())*Math.sqrt(mask);
      s.set(rand()-.5,rand()-.5,rand()-.5).cross(n).normalize().multiplyScalar(ed);
      const tone=(soft?.743+.414*rand()+.113*loose**4:.91+.17*rand())*ao*(1+.13*lock+.09*swirl);
      if(used>=capacity)throw Error('Fibre allocation exceeded');
      const off=used*15,base=used*5,ix=used*9;
      for(let j=0;j<5;j++){
        const a=j<2?-.054:j<4?.49:.79;
        const b=j<2?0:j<4?.25:.94;
        const w=(j===4?0:(j<2?1:.56))*(j%2?-1:1);
        const offset=off+j*3;
        u.copy(o).addScaledVector(n,k*a).addScaledVector(t,k*b).addScaledVector(s,w);
        u.toArray(xyz,offset);
        v.copy(n).addScaledVector(d,.13+.35*b).addScaledVector(t,b*.097).normalize().multiplyScalar(127).toArray(normal,offset);
        const lum=tone*(soft?(j<2?.51:j<4?.856:1.24):(j<2?.87:j<4?.98:1.15));
        rgb[offset]=Math.min(255,142*lum);
        rgb[offset+1]=Math.min(255,(soft?110+23*lum:142)*lum);
        rgb[offset+2]=Math.min(255,(soft?94+28*lum:142)*lum);
      }
      if(kind==='fawn'&&g.attributes.color){
        const color=g.attributes.color;
        for(let channel=0;channel<3;channel++){
          const shade=color.getComponent(A,channel)*(1-l-h)+color.getComponent(B,channel)*l+color.getComponent(C,channel)*h;
          for(let j=0;j<5;j++){
            const at=off+3*j+channel;
            rgb[at]=Math.min(255,rgb[at]*shade*(.82+j*.099));
          }
        }
      }
      index[ix]=base;index[ix+1]=base+1;index[ix+2]=base+2;
      index[ix+3]=base+2;index[ix+4]=base+1;index[ix+5]=base+3;
      index[ix+6]=base+2;index[ix+7]=base+3;index[ix+8]=base+4;
      used++;
    }
  }
  // Mix fibres from the entire surface before limiting density at a distance.
  for(let k=used-1;k>0;k--){
    const i=Math.floor(rand()*(k+1))*9;
    for(let j=0;j<9;j++){const value=index[i+j];index[i+j]=index[k*9+j];index[k*9+j]=value}
  }
  const tufts=new T.BufferGeometry();
  tufts.setIndex(new T.BufferAttribute(index.subarray(0,used*9),1));
  for(const [key,buf] of [['position',xyz],['normal',normal],['color',rgb]]){
    tufts.setAttribute(key,new T.BufferAttribute(buf.subarray(0,used*15),3,key!=='position'));
  }
  tufts.userData.follicles=used;
  return tufts;
}

export async function addFleece(ob,kind,part,fibres,quality=1){
  const work=strands(ob.geometry,kind,part,quality,typeof document!=='undefined');
  let result=work.next();
  while(!result.done){
    if(globalThis.scheduler?.yield)await globalThis.scheduler.yield();
    else await new Promise(resolve=>setTimeout(resolve,0));
    result=work.next();
  }
  const geometry=result.value;
  if(!geometry.index.count)return;
  const lit=ob.material;
  const m=new T.MeshLambertMaterial({color:lit.color.clone().multiplyScalar(1.99),vertexColors:true,
    side:T.DoubleSide,emissive:kind==='fawn'?0x120803:lit.color.clone().multiplyScalar(.066)});
  // Thread normals are from the original curved surface. Two-sided fibres
  // keep the same normals regardless of which edge is turned to the camera.
  m.customProgramCacheKey=()=>part==='01 / Head'?'velvet-head':'velvet';
  m.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 flockPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nflockPos=position;');
    s.fragmentShader='varying vec3 flockPos;\n'+s.fragmentShader
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif(!gl_FrontFacing)normal=-normal;')
      .replace('#include <opaque_fragment>',`
        float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
        outgoingLight+=vec3(.115,.097,.079)*edge*mix(.44,1.,smoothstep(-.4,.8,normal.y));
        ${part==='01 / Head'?`float brim=smoothstep(.185,.61,flockPos.y+.098*flockPos.z)
           *(1.-smoothstep(.55,.84,abs(flockPos.x)))*smoothstep(.16,.59,flockPos.z);
         outgoingLight*=1.-brim*vec3(.51,.58,.62);`:''}
        #include <opaque_fragment>`);
  };
  const mesh=new T.Mesh(geometry,m);
  mesh.name='Brushed pile / '+part;ob.add(mesh);fibres.push(geometry);
}

export function combed(s){
  s.vertexShader='varying vec3 plushNormal;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nplushNormal=normal;');
  s.fragmentShader=`varying vec3 plushNormal;
   float fleeceHash(vec3 a){
     vec3 p=fract(a*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
   }
   float napNoise(vec3 q){
     vec3 k=floor(q),u=fract(q);u=u*u*(3.-2.*u);
     return mix(mix(mix(fleeceHash(k),fleeceHash(k+vec3(1,0,0)),u.x),
       mix(fleeceHash(k+vec3(0,1,0)),fleeceHash(k+vec3(1,1,0)),u.x),u.y),
       mix(mix(fleeceHash(k+vec3(0,0,1)),fleeceHash(k+vec3(1,0,1)),u.x),
       mix(fleeceHash(k+vec3(0,1,1)),fleeceHash(k+1.),u.x),u.y),u.z);
   }\n`+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
       vec3 flow=plushPos*vec3(1.,.51,1.);
       flow.x+=.013*sin(plushPos.y*21.+sin(plushPos.z*36.));
       float bundles=napNoise(flow*39.);
       float hairs=napNoise(flow*149.+bundles*1.7);
       diffuseColor.rgb*=.70+.30*bundles+.30*hairs;
       diffuseColor.rgb*=1.-.18*max(0.,-plushNormal.y);
     `);
}
