import * as T from 'three';
import {dome,loft,fillet,joint,workshop,ring} from './sculpt.js';
import {addFleece} from './fleece.js';

const {sin,cos,PI}=Math,smooth=T.MathUtils.smoothstep;
const milk=new T.Color(0xffefcf),nut=new T.Color(0x954528),honey=new T.Color(0xe48842);
const cocoa=new T.Color(0x6b2c20),flax=new T.Color(0xeeb278);
const spots=[[-.194,.316,.014],[-.161,.342,.017],[-.125,.315,.016],[-.08,.356,.013],[-.064,.305,.013],[-.021,.335,.017],
             [.026,.35,.012],[-.169,.270,.011],[-.112,.283,.009],[-.026,.275,.008]];
function coat(c,x,y,z){
  c.copy(honey).lerp(nut,.57*smooth(y,.233,.39));
  c.lerp(milk,1-smooth(y,.171,.245));
  if(Math.abs(z)>.046)for(const [a,b,r] of spots){
    const d=Math.hypot(x-a,y-b);
    if(d<r+.007)c.lerp(milk,1-smooth(d,r*.58,r+.004));
  }
}
// Model the face in head coordinates. Forward is +X. All the details
// follow this same surface, including the eyelids during a blink.
const cx=.006,cy=.064,rx=.151,ry=.153,rz=.173;
const sq=x=>x*x;
const bell=(y,z,a,b)=>Math.exp(-sq(y/a)-sq(z/b));
function cheeks(y){return 1+.058*Math.exp(-sq((y-.015)/.061))}
function depth(y,z){
  return .054*bell(y-.009,z,.058,.078)+.012*bell(y-.019,Math.abs(z)-.10,.043,.044)
     -.005*bell(y-.061,Math.abs(z)-.084,.033,.034);
}
function front(y,z){
  const c=Math.sqrt(Math.max(0,1-sq((y-cy)/ry)-sq(z/(rz*cheeks(y)))));
  return cx+rx*c+depth(y,z)*smooth(c,0,.47);
}
function skull(){
  const g=new T.SphereGeometry(1,128,92),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const a=p.getX(i),y=cy+ry*p.getY(i),z=rz*p.getZ(i)*cheeks(y);
    p.setXYZ(i,cx+a*rx+depth(y,z)*smooth(a,0,.47),y,z);
  }
  g.computeVertexNormals();
  return g;
}
const peach=new T.Color(0xf58968),caramel=new T.Color(0xc07139),cream=new T.Color(0xffe4b5);
const whiteDot=new T.Color(0xfff5d7);
function face(c,x,y,z){
  const w=Math.abs(z);
  c.copy(honey).lerp(caramel,.88*smooth(y,.045,.21)).lerp(nut,.41*smooth(y,.121,.216));
  c.lerp(flax,.18*(1-smooth(y,.042,.117)));
  if(x<.005)return;
  const frontMask=smooth(x,.005,.119);
  // Warm fallow eye patches, a pale chin and a single soft muzzle.
  const mask=Math.hypot((y+.004)/.064,w/.09);
  const blaze=bell(y-.124,w,.081,.033);
  c.lerp(cream,(.46*blaze+.58*bell(y-.074,w-.084,.064,.062))*frontMask);
  c.lerp(milk,Math.min(1,1-smooth(mask,.81,1.18)+.92*(1-smooth(y,-.068,-.032)))*smooth(x,.012,.122));
  c.lerp(peach,frontMask*.54*bell(y-.018,w-.121,.017,.029));
  for(const [a,b,r] of [[0,.154,.009],[.033,.139,.0068],[.059,.126,.0047]]){
    const d=Math.hypot(w-a,(y-b)*.81);
    if(d<r+.006)c.lerp(whiteDot,frontMask*(1-smooth(d,r*.42,r+.004)));
  }
}
// The eye is a shallow, convex cap on the face. It closes along a curved
// line rather than shrinking a free-standing sphere into a black sliver.
function eyeCap(s){
  const positions=[],colors=[],index=[],closed=[];
  const rings=24,steps=64;
  const pupil=new T.Color(0x241519),iris=new T.Color(0x914623),ink=new T.Color(0x371c17);
  const c=new T.Color();
  for(let k=0;k<=rings;k++)for(let j=0;j<steps;j++){
    const a=j*2*PI/steps,r=k/rings,u=r*cos(a),v=r*sin(a);
    const z=s*(.084+u*.0275),y=.061+v*.0345+u*.002;
    const closedY=.056+.008*(1-u*u)+v*.0022+.001*u;
    positions.push(front(y,z)+.0016+.010*(1-r*r),y,z);
    closed.push(front(closedY,z)+.0027+.001*(1-r*r),closedY,z);
    c.copy(pupil).lerp(iris,.85*smooth(-v,.12,.96)*smooth(r,.30,.75));
    c.lerp(ink,smooth(r,.81,.97));
    colors.push(c.r,c.g,c.b);
    if(k===rings)continue;
    const i=k*steps+j,h=k*steps+(j+1)%steps;
    if(s<0)index.push(i,i+steps,h,h,i+steps,h+steps);
    else index.push(i,h,i+steps,h,h+steps,i+steps);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.morphAttributes.position=[new T.Float32BufferAttribute(closed,3)];
  g.setIndex(index);g.computeVertexNormals();
  return g;
}
const antlerTip=new T.Color(0xffce83);
function shadeHorn(c,x,y,z){
  c.set(0x99502b).lerp(antlerTip,smooth(y,.195,.386));
  c.multiplyScalar(.95+.028*sin(217*y+sin(120*x))+.019*cos(129*z));
}

export function fawnModel(parent,{pile=true}={}){
  const root=joint(parent,'Fawn'),body=joint(root,'Fallows');
  const head=joint(body,'Bramble',.166,.508,0),tail=joint(body,'CottonTail',-.206,.316,.001);
  const {place,finish}=workshop();
  const phong=(name,specular,shininess)=>new T.MeshPhongMaterial({name,vertexColors:true,specular,shininess});
  const fur=phong('Chestnut velvet',0x1b1010,7),soft=phong('Warm ivory',0x221515,11);
  const gloss=phong('Glazed umber',0x645061,62),metal=phong('Gold leaf',0xffde95,54);
  const wool=phong('Cranberry knit',0x451623,12);
  const catchlight=new T.MeshBasicMaterial({name:'Catchlight',vertexColors:true});
  const limbs=[],eyes=[],ears=[];
  const horizontal={axis:[1,0,0]},vertical={axis:[0,1,0]};
  // A rounded rump, lifted withers, tapering breastbone and neck.
  place(body,loft([
    [-.243,.282,0,.002,.002],[-.226,.283,0,.071,.067],[-.191,.278,0,.11,.096],
    [-.147,.276,0,.135,.122],[-.075,.269,0,.123,.114],[-.021,.273,0,.111,.104],
    [.041,.277,0,.117,.105],[.103,.288,0,.128,.111],[.148,.295,0,.111,.099],
    [.193,.296,0,.074,.079],[.214,.298,0,.004,.004]
  ],7,52,horizontal),fur,coat);
  place(body,loft([
    [.113,.189,0,.002,.009],[.127,.231,0,.071,.064],[.131,.301,0,.087,.105],
    [.137,.353,0,.091,.098],[.151,.414,0,.086,.081],[.164,.48,0,.086,.075],
    [.171,.534,0,.065,.059],[.175,.562,0,.002,.001]
  ],6,48,vertical),fur,(c,x,y,z)=>{
    c.copy(honey).lerp(nut,.53*(1-smooth(x,.048,.175)));
    c.lerp(milk,smooth(x,.126,.204)*(1-smooth(Math.abs(z),.041,.082))*smooth(y,.217,.28));
  });
  place(tail,loft([[.018,-.013,0,.009],[-.023,.011,0,.037],[-.068,.061,0,.043],[-.089,.087,0,.025],[-.111,.103,0,.001]],5,24),fur,
    (c,x,y,z)=>c.copy(milk).lerp(honey,.77*smooth(y+.84*x,.008,.057)));
  for(const s of [-1,1])for(const rear of [false,true]){
    const x=rear?-.146:.119,z=s*(rear?.063:.062);
    const leg=joint(body,(rear?'Haunch':'Fore')+(s>0?'L':'R'),x,.269,z);
    limbs.push({leg,rear,s});
    const foot=(rear?-.013:.001)+(rear?s:-s)*.021;
    const profile=rear?[
      [foot,-.249,.002*s,.018,.018],[foot,-.222,.002*s,.021,.021],
      [foot-.006,-.197,.004*s,.024,.021],[-.025,-.139,.008*s,.023,.02],
      [-.023,-.119,.007*s,.028,.024],[-.008,-.094,.006*s,.039,.035],
      [.001,-.063,.003*s,.051,.041],[.003,-.016,0,.064,.05],[-.008,.028,0,.061,.046],[-.01,.066,0,.019,.018]
    ]:[
      [foot,-.249,0,.019,.015],[foot,-.217,.001*s,.023,.02],[foot,-.196,.002*s,.019,.019],
      [.002,-.148,.004*s,.022,.021],[.007,-.13,.003*s,.026,.026],
      [.002,-.102,.003*s,.026,.024],[-.004,-.045,0,.042,.038],[-.009,.003,0,.056,.048],[0,.059,0,.024,.022]
    ];
    place(leg,loft(profile,5,26,vertical),fur,(c,u,y,v)=>{
      c.copy(cocoa).lerp(honey,smooth(y,-.218,-.069)).lerp(nut,smooth(y,-.051,.056)*.23);
      c.lerp(flax,.63*(1-smooth(Math.abs(y+.202),.002,.014)));
    });
    for(const toe of [-1,1]){
      place(leg,loft([[foot+.005,-.268,.013*toe,.028,.012],
         [foot+.008,-.262,.013*toe,.036,.014],[foot+.007,-.252,.012*toe,.035,.014],
         [foot-.002,-.233,.01*toe,.025,.0118],[foot-.002,-.222,.009*toe,.017,.009]
      ],4,20,vertical),gloss,0x402128);
    }
    place(leg,dome(foot-.024,-.231,0,.006,.011,.01,18,9),soft,0x492831);
  }
  place(head,skull(),fur,face);
  // Soft triangular button nose with a rounded lower point.
  const nose=dome(0,0,0,.021,.022,.036,48,32);
  const p=nose.attributes.position;
  for(let i=0;i<p.count;i++){
    const y=p.getY(i),z=p.getZ(i)*(1+.29*y/.022);
    p.setXYZ(i,.206+p.getX(i)-.088*y,y+.018,z);
  }
  nose.computeVertexNormals();
  place(head,nose,gloss,(c,x,y,z)=>c.set(0x3c2224).lerp(cocoa,.53*smooth(y,-.002,.041)));
  // Only the very centre of the muzzle has a mouth seam.
  const seam=(y,z)=>[front(y,z)+.0018,y,z];
  place(head,fillet([seam(.004,0),seam(-.005,0),seam(-.011,0)],.00175,12,8),soft,0x613125);
  for(const s of [-1,1]){
    const eye=joint(head,'DoeEye'+(s>0?'L':'R'));
    const eyeMesh=new T.Mesh(eyeCap(s),new T.MeshPhongMaterial({
      name:'Satin iris',vertexColors:true,specular:0x352c32,shininess:58
    }));
    eyeMesh.name=eye.name+' / iris';eye.add(eyeMesh);
    const shine=joint(eye,'Window lights');
    for(const [v,u,r] of [[.372,.28,.0064],[-.318,-.23,.0026]]){
      const z=s*.084+u*.0275,y=.061+v*.0345;
      const x=front(y,z)+.0019+.010*(1-u*u-v*v);
      place(shine,dome(x,y,z,r*.71,r,r*.9,24,16),catchlight,v>0?0xfffbf3:0xd4e6ff);
    }
    eyes.push({shine,eyeMesh});
    place(head,fillet([seam(-.011,0),seam(-.014,.006*s),seam(-.015,.014*s),
      seam(-.013,.022*s),seam(-.009,.029*s)],.00188,21,8),soft,0x683426);
    // Broad cupped ears. Both the rim and the inner velvet share a spine.
    const ear=joint(head,'LeafEar'+(s>0?'L':'R'),-.028,.137,s*.12);
    ears.push({ear,s});
    const leaf=[[-.002,-.012,-.014*s,.01,.008],[-.002,.001,.014*s,.033,.019],
      [-.007,.021,.05*s,.048,.024],[-.014,.048,.092*s,.045,.023],
      [-.018,.073,.121*s,.028,.016],[-.019,.093,.137*s,.010,.008],[-.019,.097,.138*s,.001,.001]];
    const shape={ref:[1,0,0]};
    place(ear,loft(leaf,7,40,shape),fur,(c,x,y,z)=>c.copy(honey).lerp(nut,.74*smooth(y,.025,.109)));
    const petal=leaf.map(([x,y,z,r,w],i)=>[x+.012+.011*sin(i*PI/6),y*.87+.006,z*.881,r*.69,w*.53]);
    place(ear,loft(petal,7,36,shape),soft,(c,x,y,z)=>c.set(0xe7997b).lerp(cream,.90*smooth(y,.015,.079)));
    // Rounded velvet antlers, swept outward above each ear.
    const antler=points=>place(head,loft(points.map(([x,y,z,r])=>[x,y,s*z,r]),6,24,{
      profile:(u,a)=>1+.025*sin(5*a+u*7)
    }),soft,shadeHorn);
    antler([[-.022,.17,.068,.023],[-.021,.209,.079,.023],[-.026,.242,.1,.019],
      [-.038,.259,.129,.018],[-.045,.283,.155,.0165],[-.047,.315,.166,.014],
      [-.047,.334,.165,.0115],[-.047,.342,.164,.007],[-.047,.345,.164,.001]]);
    antler([[-.027,.236,.097,.016],[-.009,.261,.095,.015],[.003,.289,.088,.012],
      [.005,.303,.085,.009],[.005,.308,.084,.0045],[.005,.309,.084,.001]]);
    antler([[-.044,.279,.151,.015],[-.058,.284,.177,.013],[-.07,.298,.201,.011],
      [-.075,.313,.211,.009],[-.076,.319,.214,.0045],[-.076,.32,.215,.001]]);
    place(head,ring(.0225,.0031,0,32,9).rotateX(.33*s).translate(-.021,.211,.079*s),metal,0xe6ae59);
  }
  // The cord, folded collar, gold piping and pendant all move with the chest.
  const collar=joint(body,'NeckWarmer',.151,.411,0);
  collar.rotation.z=-.197;
  const folds=[];
  for(let i=0;i<64;i++){
    const a=i*PI/32;folds.push([.093*cos(a),.008*sin(a*2+.7),.089*sin(a)]);
  }
  for(let j=0;j<3;j++){
    const strip=folds.map(([x,y,z])=>[x-.001*j,y+(j-1)*.019,z+.001*j]);
    place(collar,fillet(strip,.016,72,12,true),wool,j===1?0xb41029:0x9d0923);
    if(j!==1)place(collar,fillet(strip.map(([x,y,z])=>[x*1.143,y+(j-1)*.006,z*1.147]),.0025,72,8,true),metal,0xf5b565);
  }
  place(collar,loft([[-.041,.003,.081,.026,.015],[-.073,-.023,.094,.034,.012],
    [-.098,-.052,.103,.035,.012],[-.132,-.078,.118,.03,.011],[-.155,-.088,.123,.031,.007]],5,24),wool,0xb90e25);
  for(let j=0;j<6;j++)place(collar,fillet([[-.139+.003*j,-.063-j*.009,.124],[-.163+j*.003,-.074-j*.009,.13],
    [-.18+j*.003,-.088-j*.009,.123]],.0024,9,6),metal,0xf5ce83);
  const pendant=joint(collar,'SleighBell',.083,-.019,.073);
  place(pendant,ring(.014,.0032,0,32,8).rotateX(PI/2),metal,0xffca68);
  place(pendant,dome(0,-.046,0,.037,.037,.037),metal,0xffbc4a);
  place(pendant,ring(.037,.0028,-.046,54,8),metal,0xffe7aa);
  place(pendant,dome(.01,-.062,.031,.006,.006,.004),soft,0x5b2427);
  const parts=finish(),fibres=[];
  for(const {eyeMesh} of eyes)parts.push(eyeMesh);
  if(pile)for(const ob of parts)if(ob.material===fur){
    addFleece(ob,'fawn',ob.name,fibres);
  }
  function animate(t,age=100,detail=false){
    const u=Math.max(0,age);
    const arc=Math.max(0,Math.min(1,(u-.23)/.56));
    const jump=4*arc*(1-arc);
    const dip=.017*smooth(u,0,.138)*(1-smooth(u,.138,.23))
       +.013*smooth(u,.79,.865)*(1-smooth(u,.865,1.024));
    const nod=smooth(u,.88,1.23)*(1-smooth(u,1.32,1.96));
    const interest=smooth(u,.035,.4)*(1-smooth(u,1.78,2.73));
    const idle=sin(t*.793);
    body.position.y=.104*jump-dip;
    body.rotation.z=.041*jump*cos(PI*arc);
    head.rotation.order='YXZ';
    head.rotation.y=-.913-.07*idle-.177*interest;
    head.rotation.z=.023+.026*cos(t*1.47)+.063*jump-.262*nod;
    head.rotation.x=.042*sin(t*1.31)+.106*interest-.047*nod;
    head.position.y=.508+.0033*sin(t*1.93)-.013*nod;
    const wink=Math.max(0,cos(1.453*t+.167*sin(t*.71)))**168;
    const blink=Math.max(wink,smooth(u,1.06,1.19)*(1-smooth(u,1.38,1.51)));
    for(const {shine,eyeMesh} of eyes){
      eyeMesh.morphTargetInfluences[0]=blink;
      shine.visible=blink<.5;
      shine.scale.y=1-.97*smooth(blink,.02,.56);
      shine.position.y=.061*(1-shine.scale.y)-.004*blink;
    }
    for(const {ear,s} of ears){
      const flick=Math.max(0,sin(t*1.64+s))**27;
      ear.rotation.x=s*(.037*sin(t*1.63)+.206*flick-.174*jump+.101*nod);
      ear.rotation.z=-.076*flick+.105*interest;
    }
    tail.rotation.y=sin(t*3.1)*.094+interest*sin(12*u)*.483;
    tail.rotation.z=.071*cos(2.81*t)-.31*jump;
    for(const {leg,rear,s} of limbs){
      leg.rotation.z=(rear?-.297:.28)*jump*(1+s*.23);
      leg.scale.y=1-dip/.268;
    }
    pendant.rotation.z=.071*sin(t*1.97)+sin(u*12)*interest*.34;
    pendant.rotation.x=-.118-.31*jump;
    for(const g of fibres)g.setDrawRange(0,Math.floor(g.userData.follicles*(detail?1:.18))*9);
  }
  animate(0);
  return {root,body,head,parts,animate};
}
