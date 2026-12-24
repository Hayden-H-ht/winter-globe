import * as T from 'three';
import {dome,loft,fillet,joint,workshop,ring} from './sculpt.js';
import {addFleece} from './fleece.js';

const {sin,cos,PI}=Math,smooth=T.MathUtils.smoothstep;
const milk=new T.Color(0xfff4dc),nut=new T.Color(0x8b371b),honey=new T.Color(0xf58b3e);
const cocoa=new T.Color(0x57251d),flax=new T.Color(0xffbc71);
const spots=[[-.214,.319,.010],[-.177,.361,.014],[-.128,.373,.011],[-.074,.352,.014],
  [-.018,.351,.010],[.042,.364,.011],[-.186,.296,.016],[-.137,.325,.019],
  [-.088,.305,.013],[-.037,.313,.016],[-.151,.273,.010],[-.057,.269,.009]];
function coat(c,x,y,z){
  c.copy(honey).lerp(nut,.81*smooth(y,.249,.428));
  c.lerp(milk,1-smooth(y-.025*x,.185,.244));
  c.lerp(flax,.3*smooth(Math.abs(z),.075,.122));
  if(Math.abs(z)>.046)for(const [a,b,r] of spots){
    const d=Math.hypot(x-a,(y-b)*1.06);
    if(d<r+.004)c.lerp(milk,1-smooth(d,r-.004,r+.003));
  }
}
// Model the face in head coordinates. Forward is +X. All the details
// follow this same surface, including the eyelids during a blink.
const cx=.004,cy=.071,rx=.151,ry=.158,rz=.172;
const sq=x=>x*x;
const bell=(y,z,a,b)=>Math.exp(-sq(y/a)-sq(z/b));
function cheeks(y){
  return .87+.13*smooth(y,-.012,.115)+.139*Math.exp(-sq((y-.022)/.051));
}
function depth(y,z){
  // Continuous nose bridge, cheek pads and eye sockets in the same mesh.
  return .082*bell(y-.003,z,.063,.076)+.014*bell(y-.033,Math.abs(z)-.112,.041,.043)
    -.009*bell(y-.068,Math.abs(z)-.092,.039,.036);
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
const peach=new T.Color(0xff8463),cream=new T.Color(0xffdfae);
const browSpots=[[.024,.174,.009],[.056,.159,.0075],[.077,.143,.0055]];
function face(c,x,y,z){
  const w=Math.abs(z);
  c.copy(honey).lerp(nut,.78*smooth(y,.064,.231));
  c.lerp(flax,.37*(1-smooth(y,.016,.113)));
  const mask=smooth(x,0,.088);
  const pale=bell(y-.081,w-.095,.068,.061);
  const blaze=bell(y-.102,w,.082,.021);
  c.lerp(cream,mask*(.57*pale+.80*blaze));
  const muzzle=Math.hypot((y+.009)/.066,w/.084);
  c.lerp(milk,mask*Math.max(1-smooth(muzzle,.89,1.09),1-smooth(y,-.051,-.02)));
  c.lerp(peach,mask*.82*bell(y-.021,w-.121,.014,.026));
  for(const [a,b,r] of browSpots){
    const d=Math.hypot(w-a,(y-b)*.88);
    if(d<r+.005)c.lerp(milk,mask*(1-smooth(d,r-.003,r+.003)));
  }
}
// The eye is a shallow, convex cap on the face. It closes along a curved
// line rather than shrinking a free-standing sphere into a black sliver.
function eyeCap(s){
  const positions=[],colors=[],index=[],closed=[];
  const rings=24,steps=64;
  const pupil=new T.Color(0x190e12),iris=new T.Color(0xb76129),ink=new T.Color(0x371c17);
  const c=new T.Color();
  for(let k=0;k<=rings;k++)for(let j=0;j<steps;j++){
    const a=j*2*PI/steps,r=k/rings,u=r*cos(a),v=r*sin(a);
    const z=s*(.092+u*.031),y=.068+v*.037*(1-.12*u*u)+u*.004;
    const closedY=.061+.008*(1-u*u)+v*.0023+.004*u;
    positions.push(front(y,z)+.002+.013*(1-r*r),y,z);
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
const antlerTip=new T.Color(0xffdf95);
function shadeHorn(c,x,y,z){
  c.set(0xa65320).lerp(antlerTip,smooth(y,.21,.37));
  c.multiplyScalar(.95+.028*sin(217*y+sin(120*x))+.019*cos(129*z));
}

export function fawnModel(parent,{pile=true}={}){
  const root=joint(parent,'Fawn'),body=joint(root,'Fallows');
  const head=joint(body,'Bramble',.187,.556,0),tail=joint(body,'CottonTail',-.227,.346,0);
  const {place,finish}=workshop();
  const phong=(name,specular,shininess)=>new T.MeshPhongMaterial({name,vertexColors:true,specular,shininess});
  const fur=phong('Chestnut velvet',0x1b1010,7),soft=phong('Warm ivory',0x221515,11);
  const gloss=phong('Glazed umber',0x645061,62),metal=phong('Gold leaf',0xffde95,54);
  const wool=phong('Cranberry knit',0x451623,12);
  const catchlight=new T.MeshBasicMaterial({name:'Catchlight',vertexColors:true});
  fur.emissive.set(0x301000);
  wool.emissive.set(0x330008);
  const limbs=[],eyes=[],ears=[],contacts=[];
  const horizontal={axis:[1,0,0]},vertical={axis:[0,1,0]};
  // Elevated haunch, tucked belly and a narrower ribcage.
  place(body,loft([
    [-.265,.304,0,.002,.002],[-.251,.305,0,.066,.062],[-.212,.299,0,.112,.099],
    [-.157,.291,0,.133,.125],[-.097,.284,0,.123,.118],[-.039,.289,0,.107,.105],
    [.031,.291,0,.106,.104],[.095,.295,0,.124,.112],[.16,.305,0,.111,.098],
    [.205,.309,0,.078,.071],[.225,.307,0,.002,.002]
  ],12,100,horizontal),fur,coat);
  place(body,loft([
    [.115,.191,0,.005,.01],[.133,.249,0,.077,.073],[.143,.314,0,.09,.1],
    [.153,.367,0,.089,.091],[.163,.427,0,.078,.075],[.177,.496,0,.068,.066],
    [.185,.551,0,.074,.068],[.191,.604,0,.002,.001]
  ],6,48,vertical),fur,(c,x,y,z)=>{
    c.copy(honey).lerp(nut,.69*(1-smooth(x,.068,.17)));
    c.lerp(milk,smooth(x,.153,.212)*(1-smooth(Math.abs(z),.036,.078)));
  });
  place(tail,loft([[.022,-.015,0,.005],[-.018,.006,0,.033],[-.066,.045,0,.05],
    [-.088,.078,0,.031],[-.101,.119,0,.001]],6,32),fur,
    (c,x,y)=>c.copy(milk).lerp(honey,.94*smooth(y+.93*x,-.013,.014)));
  for(const s of [-1,1])for(const rear of [false,true]){
    const x=rear?-.157:.128,z=s*(rear?.067:.063);
    const leg=joint(body,(rear?'Haunch':'Fore')+(s>0?'L':'R'),x,.284,z);
    limbs.push({leg,rear,s});
    // The far foreleg is flexed at the carpus. Stagger the other three
    // hooves so both hocks remain readable from the front of the globe.
    const raised=!rear&&s<0,foot=rear?-.016-s*.028:raised?.052:-.015;
    const profile=rear?[
      [foot,-.256,0,.017,.016],[foot,-.215,0,.019,.017],
      [foot-.019,-.165,.004*s,.022,.018],[-.037,-.136,.008*s,.023,.021],
      [-.03,-.108,.007*s,.03,.025],[.005,-.078,.006*s,.043,.034],
      [.009,-.049,.003*s,.063,.042],[.002,.001,0,.076,.055],[-.008,.048,0,.055,.041],[-.01,.071,0,.019,.018]
    ]:raised?[
      [foot,-.19,0,.018,.017],[.061,-.161,0,.019,.018],[.087,-.126,0,.022,.02],
      [.086,-.105,0,.026,.023],[.058,-.075,0,.031,.028],[.022,-.038,0,.04,.038],
      [0,.002,0,.051,.046],[-.011,.06,0,.021,.02]
    ]:[
      [foot,-.256,0,.018,.016],[foot-.004,-.213,0,.018,.017],
      [-.005,-.155,.002*s,.02,.019],[.001,-.137,.003*s,.024,.022],
      [-.001,-.108,.003*s,.022,.021],[-.005,-.051,0,.036,.035],
      [-.006,.001,0,.053,.045],[-.01,.059,0,.024,.022]
    ];
    const lift=raised?.066:0;
    place(leg,loft(profile,6,28,vertical),fur,(c,u,y)=>{
      c.copy(cocoa).lerp(honey,smooth(y-lift,-.219,-.067)).lerp(nut,smooth(y,-.05,.05)*.23);
      c.lerp(cream,.84*(1-smooth(Math.abs(y-lift+.224),.008,.016)));
    });
    const hoof=joint(leg,'Cloven hoof',foot,-.243+lift,0);
    if(raised)hoof.rotation.z=-.54;
    else contacts.push(new T.Vector3(x+foot+.005,0,z));
    for(const toe of [-1,1]){
      place(hoof,loft([[.006,-.04,.013*toe,.03,.012],
        [.007,-.034,.013*toe,.035,.013],[.006,-.024,.012*toe,.034,.013],
        [-.001,-.004,.01*toe,.024,.012],[0,.006,.008*toe,.018,.01]
      ],4,20,vertical),gloss,0x412126);
    }
  }
  place(head,skull(),fur,face);
  // Soft triangular button nose with a rounded lower point.
  const nose=dome(0,0,0,.018,.018,.03,48,32);
  const p=nose.attributes.position;
  for(let i=0;i<p.count;i++){
    const y=p.getY(i),z=p.getZ(i)*(1+.31*y/.018);
    p.setXYZ(i,.228+p.getX(i)-.13*y,y+.014,z);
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
    for(const [v,u,r] of [[.38,.22,.008],[-.34,-.28,.0034]]){
      const z=s*.092+u*.031,y=.068+v*.037+u*s*.004;
      const x=front(y,z)+.0023+.013*(1-u*u-v*v);
      place(shine,dome(x,y,z,r*.71,r,r*.9,24,16),catchlight,v>0?0xfffbf3:0xd4e6ff);
    }
    eyes.push({shine,eyeMesh});
    place(head,fillet([seam(-.011,0),seam(-.014,.006*s),seam(-.015,.014*s),
      seam(-.013,.022*s),seam(-.009,.029*s)],.00188,21,8),soft,0x683426);
    const brow=[[-.019,.114],[-.005,.119],[.008,.12],[.019,.117]];
    place(head,fillet(brow.map(([u,y])=>[front(y,s*(.092+u))+.003,y,s*(.092+u)]),.0034,16,8),soft,0x8f4520);
    // A single folded leaf surface runs continuously from the outer edge
    // into the recessed pink bowl, with a narrow band of pale down.
    const ear=joint(head,'LeafEar'+(s>0?'L':'R'),-.024,.14,s*.114);
    ears.push({ear,s});
    const sides=64;
    const leaf=loft([[0,-.016,-.005*s,.012,.01],[0,.009,.025*s,.042,.026],
      [-.01,.036,.074*s,.059,.034],[-.014,.069,.121*s,.055,.03],
      [-.012,.102,.153*s,.034,.021],[-.006,.132,.169*s,.013,.009],
      [0,.146,.174*s,.001,.001]],8,sides,{ref:[1,0,0]});
    const vertices=leaf.attributes.position;
    const bowl=i=>{
      const u=Math.floor(i/sides)/48,side=sin(2*PI*(i%sides)/sides);
      return smooth(u,.07,.34)*(1-smooth(u,.71,.93))*smooth(side,.52,1);
    };
    for(let i=0;i<vertices.count;i++)vertices.setX(i,vertices.getX(i)-.029*bowl(i));
    leaf.computeVertexNormals();
    place(ear,leaf,fur,(c,x,y,z,i)=>{
      c.copy(honey).lerp(nut,.88*smooth(y,.04,.14));
      c.lerp(cream,smooth(bowl(i),.03,.24)).lerp(peach,.88*smooth(bowl(i),.25,.88));
    });
    const antler=path=>place(head,loft(path.map(([x,y,z,r])=>[x,y,s*z,r]),6,24,{
      ref:[1,0,0],profile:(u,a)=>1+.022*sin(5*a+7*u)
    }),soft,shadeHorn);
    antler([[-.018,.181,.067,.022],[-.021,.227,.075,.022],[-.027,.269,.096,.018],
      [-.042,.291,.129,.017],[-.045,.309,.153,.016],[-.046,.35,.169,.014],
      [-.039,.387,.17,.012],[-.038,.396,.169,.008],[-.037,.4,.168,.001]]);
    antler([[-.027,.26,.094,.016],[-.008,.281,.089,.014],[.008,.312,.081,.013],
      [.015,.342,.069,.011],[.016,.35,.068,.008],[.016,.354,.068,.001]]);
    antler([[-.046,.303,.149,.014],[-.056,.311,.184,.014],[-.062,.33,.209,.012],
      [-.062,.351,.221,.009],[-.062,.357,.223,.006],[-.062,.359,.224,.001]]);
    place(head,ring(.022,.003,0,32,9).rotateX(.32*s).translate(-.02,.225,.076*s),metal,0xffc461);
  }
  // A small holly pin at the base of the near antler.
  const pin=joint(head,'Holly',.055,.194,.089);
  for(const [y,z] of [[.054,.016],[.035,.071],[-.003,.072]]){
    place(pin,loft([[0,0,0,.002,.002],[.004,.43*y,.43*z,.016,.006],
      [.007,.74*y,.74*z,.012,.005],[.007,y,z,.0005,.0005]],6,22,{
      ref:[1,0,0],profile:(u,a)=>1-.17*sin(PI*u*6)**2*cos(a)**2
    }),soft,(c,x)=>c.set(x>.008?0x36a170:0x076348));
    place(pin,fillet([[.009,0,0],[.011,.51*y,.51*z],[.008,y,z]],.0011,12,6),soft,0x89c16a);
  }
  for(const [x,y,z] of [[.006,.013,-.004],[.009,.005,.018],[.012,-.011,.002]]){
    place(pin,dome(x,y,z,.014),gloss,0xec1634);
  }
  // Knitted scarf with a ribbed hem and two layers of tasseled fabric.
  const collar=joint(body,'NeckWarmer',.166,.447,0);
  collar.rotation.z=-.176;
  function band(height,radius){
    return Array.from({length:80},(_,i)=>{
      const a=i*PI/40;
      return [radius*cos(a),height+.007*sin(2*a+.6)-.008*cos(a),radius*sin(a)];
    });
  }
  for(const j of [-1,0,1]){
    place(collar,fillet(band(j*.021,.084),.018,96,16,true),wool,j===0?0xe9132c:0xbb0920);
    if(j)place(collar,fillet(band(j*.026,.101),.0026,96,8,true),soft,0xffd38b);
  }
  for(const [x,y,z] of band(0,.102)){
    place(collar,fillet([[x-.029*z,y+.009,z+.029*x],[x+.002*x,y-.006,z+.002*z],
      [x+.029*z,y+.009,z-.029*x]],.00165,7,6),wool,0xff5950);
  }
  for(const j of [0,1]){
    const end=-.161+.062*j,h=-.079-.052*j,d=.119+.013*j;
    const scarf=loft([[-.027,0,.081,.026,.014],[-.059,-.02,.099,.034,.013],
      [-.081,-.049,d,.032,.012],[end+(j?.006:.028),h+(j?.033:.013),d+.008,.032,.011],
      [end,h,d+.01,.032,.009]],9,32);
    place(collar,scarf,wool,(c,x,y,z,i)=>{
      const row=Math.floor(i/32);
      c.set(row===30||row===33?0xffce7b:j?0xde072b:0xad1022);
    });
    for(let i=-3;i<=3;i++){
      const x=end+i*(j?.008:.004),y=h-i*(j?.0015:.008);
      place(collar,fillet([[x,y,d+.01],[x-(j?.002:.011),y-.009,d+.013],[x-(j?.005:.023),y-(j?.023:.011),d+.01]],.0027,10,7),wool,0xffdfa2);
    }
  }
  const pendant=joint(collar,'SleighBell',.09,-.024,.055);
  place(pendant,ring(.015,.0034,0,32,8).rotateX(PI/2),metal,0xffca68);
  place(pendant,dome(0,-.052,0,.041,.041,.041),metal,0xffb331);
  place(pendant,ring(.041,.003,-.052,54,8),metal,0xffe7aa);
  for(const s of [-1,1]){
    place(pendant,dome(.015+s*.012,-.071,.033-s*.005,.0055),soft,0x532116);
  }
  place(pendant,fillet([[.003,-.071,.038],[.015,-.073,.033],[.027,-.071,.026]],.0025,14,8),soft,0x532116);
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
    head.rotation.y=-1.047-.031*idle-.146*interest;
    head.rotation.z=.023+.026*cos(t*1.47)+.063*jump-.262*nod;
    head.rotation.x=.052+.025*sin(t*1.31)+.106*interest-.047*nod;
    head.position.y=.556+.0021*sin(t*1.62)-.013*nod;
    const wink=Math.max(0,cos(1.453*t+.167*sin(t*.71)))**168;
    const blink=Math.max(wink,smooth(u,1.06,1.19)*(1-smooth(u,1.38,1.51)));
    for(const {shine,eyeMesh} of eyes){
      eyeMesh.morphTargetInfluences[0]=blink;
      shine.visible=blink<.5;
      shine.scale.y=1-.97*smooth(blink,.02,.56);
      shine.position.y=.068*(1-shine.scale.y)-.004*blink;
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
      leg.scale.y=1-dip/.284;
    }
    pendant.rotation.z=.071*sin(t*1.97)+sin(u*12)*interest*.34;
    pendant.rotation.x=-.118-.31*jump;
    for(const g of fibres)g.setDrawRange(0,Math.floor(g.userData.follicles*(detail?1:.18))*9);
  }
  animate(0);
  return {root,body,head,parts,animate,contacts};
}
