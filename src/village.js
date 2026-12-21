import * as T from 'three';
import {TAU,V,group,random as rnd,pick,Batch,shiny,brass,matte,glow,snow,light,wire,shade,star,texture} from './kit.js';
const cedar=0x702b18, timber=0x51221c, gold=0xffb738, red=0xbe1721, cream=0xffefd2;
const stones=[0xb0b2c8,0xe2d7c9,0x9c96a4,0xddd1c1,0xb9abb1,0xc5bbbc];
function windowFrame(parent,b,x,y,z,w,h,arched=false){
  b.box(x,y,z,w+.052,h+.052,.041,timber);
  b.box(x,y,z+.017,w,h,.034,0xff8419,glow);
  for(let s of [-1,1])for(let v of [-1,1])
    b.box(x+s*w*.245,y+v*h*.245,z+.036,w*.42,h*.425,.009,v===-1?0xffc977:0xffe3a8,glow);
  b.box(x,y,z+.041,.014,h,.014,cedar);
  b.box(x,y,z+.041,w,.014,.014,cedar);
  for(const s of [-1,1]){
    b.box(x+s*(w/2+.014),y,z+.028,.028,h+.038,.051,cedar);
    if(!arched){
      b.box(x+s*(w/2+.057),y,z+.012,.05,h+.035,.024,0xa0381b);
      for(let i=-1;i<=1;i++)b.box(x+s*(w/2+.057),y+i*h*.34,z+.028,.052,.011,.012,timber);
    }
  }
  b.box(x,y-h/2-.016,z+.036,w+.105,.034,.095,cedar);
  b.oval(x-.027,y-h/2+.002,z+.07,w*.61,.015,.032,0xfff5ed);
  b.box(x,y+h/2+.012,z+.036,w+.077,.028,.068,cedar);
  b.oval(x,y+h/2+.033,z+.044,w*.68,.021,.038,0xfffffa);
  const s=light(parent,x,y,z+.098,w*2.78,0xff9b3a,.65);
  s.scale.y*=1.36;
}
export function cottage(parent){
  const house=group(parent,.797,-1.128,.086);
  house.rotation.y=-.16;
  const b=new Batch(house);
  const r=.525,d=.426;
  b.box(0,.349,0,r*2-.025,.699,d*2-.025,0x995d46,matte,null,false);
  for(let row=0;row<11;row++){
    const halfWidth=Math.min(.52,(1.101-row*.096)*1.13);
    const cy=.05+.096*row;
    if(halfWidth<=0)continue;
    const count=Math.max(1,Math.ceil(halfWidth*9)+(row%2));
    for(const s of [1,-1]){
      for(let i=0;i<count;i++){
        const wid=halfWidth*2/count;
        b.box(-halfWidth+(i+.5)*wid,cy,s*(d-.025),wid-.002,.095,rnd(.055,.07),pick(stones));
      }
      if(row>6)continue;
      for(let i=0;i<4+row%2;i++){
        const w=d*2/(4+row%2);
        b.box(s*(r-.024),cy,-d+(i+.5)*w,rnd(.05,.068),.094,w-.005,pick(stones));
      }
    }
  }
  for(const s of [-1,1]){
    b.box(s*.496,.029,0,.102,.084,.902,0x905245);
    b.box(0,.036,s*d,1.04,.066,.062,0xb47755);
    // Overlapping timber fascia, roof and a thick curved snow line.
    const theta=-s*.695;
    b.box(s*.302,.865,0,.828,.102,1.096,cedar,matte,[0,0,theta]);
    b.box(s*.302,.935,0,.839,.105,1.102,0xfffaff,snow,[0,0,theta]);
    for(let i=0;i<17;i++){
      const z=-.547+i*.068;
      b.oval(s*.612,.673,z,.052,rnd(.039,.061),.069,0xf3f6ff,snow,[0,0,theta]);
      b.oval(s*.302,.949,z,.418,rnd(.036,.069),.072,0xf7fbff,snow,[0,0,theta]);
      if(i%2===0)b.bar(V(s*.608,.649,z),V(s*.608,rnd(.51,.605),z),rnd(.008,.018),0xd7f2ff,snow,true);
    }
    for(let i=0;i<21;i++){
      const u=i/20;
      b.oval(s*u*.614,1.184-u*.508,.529,.06,rnd(.044,.069),.061,0xfffcfc,snow,[0,0,theta]);
      b.oval(s*u*.614,1.19-u*.508,-.529,.064,.057,.061,0xf6f7ff,snow);
      if(i%2===0){
        const v=1.064-u*.51;
        b.bead(s*u*.614,v,.545,.016,0xffdf63,glow);
        light(house,s*u*.614,v,.556,.118,0xff9514,.93);
      }
    }
    b.box(s*.305,.835,.532,.82,.052,.058,0x892d14,matte,[0,0,theta]);
    const side=group(house,s*r,.007,0);
    side.rotation.y=s*Math.PI/2;
    const sideBatch=new Batch(side);
    windowFrame(side,sideBatch,0,.342,0,.222,.259);
    sideBatch.finish();
    windowFrame(house,b,.31*s,.318,d+.01,.166,.204);
  }
  b.oval(0,1.185,0,.1,.079,.588,0xfffeff);
  windowFrame(house,b,0,.803,d+.011,.144,.175,true);
  const rear=group(house,0,0,-d-.009);rear.rotation.y=Math.PI;
  const back=new Batch(rear);
  windowFrame(rear,back,0,.796,0,.147,.154,true);
  for(const s of [-1,1])windowFrame(rear,back,s*.217,.316,0,.193,.266);
  back.finish();
  for(let i=0;i<6;i++) {
    const y=.835+i*.083;
    b.box(.325,y,-.195,.184,.082,.194,0x7b4030);
    for(let j=0;j<2;j++)b.box(.28+j*.094,y,-.102,.089,.078,.03,i%2?0xb8694a:0xd59672);
  }
  b.box(.325,1.296,-.195,.231,.057,.229,timber);
  b.oval(.325,1.331,-.19,.148,.053,.15,0xf7f5ff);
  b.oval(0,.366,.459,.137,.138,.035,timber,matte);
  b.box(0,.2,.458,.272,.367,.068,timber);
  b.box(0,.203,.492,.209,.355,.021,0xffda80,glow);
  const hinge=group(house,-.106,.204,.504);
  const door=new Batch(hinge);
  door.box(.106,0,.009,.213,.358,.019,0x772b17);
  for(let i=-2;i<=2;i++)door.box(.106+i*.04,0,.021,.037,.345,.014,i%2?0x97261c:0xb03419);
  door.bead(.172,-.002,.049,.018,gold,shiny);
  door.bead(.172,-.002,.03,.016,0x7c3e10,brass);
  for(const s of [-1,1]){
    b.box(.122*s,.248,.514,.018,.394,.018,0xdf8138);
    door.box(.106,s*.12,.028,.201,.018,.012,0x742d1a);
    door.box(.028,s*.115,.036,.048,.012,.009,0xeebb67,brass);
    door.bead(.047,s*.115,.04,.006,0xffca61,brass);
  }
  door.finish();
  for(let i=0;i<22;i++){
    const a=i/22*TAU;
    const x=.089*Math.cos(a),y=.492+.089*Math.sin(a);
    b.bead(x,y,.522,.029,pick([0x145736,0x236234,0x103a2a]));
    if(i%3===0)b.bead(x,y,.549,.014,i%2?red:gold,shiny);
  }
  for(const s of [-1,1])b.oval(.032*s,.577,.562,.045,.024,.023,red,matte,[0,0,s*.47]);
  for(let j=0;j<3;j++){
    b.box(0,.056-j*.027,.555+j*.079,.361+j*.056,.052,.119,0x875142);
    b.oval(-.117,.081-j*.026,.556+j*.079,.091,.013,.063,0xf6f1ef);
  }
  const lamp=new T.PointLight(0xffaf61,.41,1.35,1.8);lamp.position.set(0,.48,1.015);house.add(lamp);
  b.finish();
  shade(parent,.787,-1.091,.162,1.82,1.55,.54);
  const lamps=[],glowing=[];
  house.traverse(ob=>{
    if(ob.isSprite)lamps.push([ob,ob.material.opacity]);
    if(ob.isInstancedMesh&&ob.material===glow){
      // Each wall is independent so window light can pass across the house.
      ob.material=glow.clone();glowing.push(ob.material);
    }
  });
  const hearth=light(house,.024,.201,.561,.916,0xffad4b,0);
  const steamMap=texture(96,96,c=>{
    const cloud=c.createRadialGradient(48,48,0,48,48,47);
    cloud.addColorStop(0,'#ffffffdb');cloud.addColorStop(.5,'#ffffff69');
    cloud.addColorStop(1,'#ffffff00');c.fillStyle=cloud;c.fillRect(0,0,96,96);
  });
  const fumes=Array.from({length:11},()=>{
    const cloud=new T.Sprite(new T.SpriteMaterial({color:0xb3c8df,transparent:true,depthWrite:false,map:steamMap}));
    house.add(cloud);cloud.renderOrder=3;return cloud;
  });
  const winter=new T.Color(0x234697),fire=new T.Color(0xffebbf);
  function animate(t,now,opened){
    hinge.rotation.y=-1.45*opened;
    hearth.material.opacity=opened*.97;
    lamp.intensity=.294+.463*opened+.053*Math.cos(t*3.187);
    for(let i=0;i<glowing.length;i++){
      glowing[i].color.lerpColors(winter,fire,.67+.31*opened+.041*Math.sin(t*2.05+i));
    }
    for(let j=0;j<lamps.length;j++){
      const [sprite,a]=lamps[j];
      sprite.material.opacity=a*(.73+.51*opened+.091*Math.sin(3*t+j*1.12));
    }
    for(let j=0;j<fumes.length;j++){
      const u=(t*.277+j/fumes.length)%1;
      const plume=fumes[j];
      plume.position.set(.325+.23*u*u+.054*u*Math.sin(now*1.76-u*8.2),1.361+u*.552,-.195+.057*u*Math.sin(9*u+t));
      plume.material.opacity=(.109+.21*opened)*Math.sin(Math.PI*u)**1.2;
      plume.scale.setScalar(.047+.241*u);
    }
  }
  return {house,animate};
}
function present(parent,x,z,w,h,d,color,ribbon,rot){
  const g=group(parent,x,-1.101,z);g.rotation.y=rot;
  const b=new Batch(g);
  b.box(0,h*.429,0,w,h*.856,d,color);
  b.box(0,h*.86,0,w*.963,.004,d*.936,0xffdd75,glow);
  
  const lid=group(g,0,h*.94,-.5*d),top=new Batch(lid);
  top.box(0,0,.5*d,w+.018,h*.185,d+.018,color);
  b.box(0,h*.425,0,w*.147,h*.86,d+.024,ribbon,brass);
  top.box(0,0,.5*d,w*.147,h*.199,d+.028,ribbon,brass);
  b.box(0,h*.425,0,w+.023,h*.865,d*.172,ribbon,brass);
  top.box(0,0,.5*d,w+.029,h*.218,d*.172,ribbon,brass);
  for(let s of [1,-1]){
    const pts=[V(0,h*1.11,0),V(s*w*.27,h*1.36,0),V(s*w*.31,h*1.19,0),V(0,h*1.113,0)];
    wire(lid,pts.map(v=>v.add(V(0,-h*.94,d*.5))),w*.029,ribbon,brass,22);
  }
  top.bead(0,h*.211,d*.5,.029,ribbon,brass);b.finish();top.finish();
  shade(parent,x,-1.088,z,w*1.96,d*1.9,.42);
  const sparkle=group(g,0,h,0);
  star(sparkle,0,0,0,w*.251);light(sparkle,0,0,.031,w*2.1,0xffb324,.98);
  const shine=light(g,0,h,.084,w*2.43,0xffad29,0);
  return {g,w,h,d,animate(age){
    const opening=T.MathUtils.smoothstep(age,0,.49)*(1-T.MathUtils.smoothstep(age,1.86,2.56));
    lid.rotation.x=-1.931*opening;
    sparkle.visible=opening>.05;
    shine.material.opacity=opening;
    sparkle.rotation.set(0,age*3.69,.21*Math.cos(age*5));
    sparkle.position.set(.046*Math.sin(4*age),h+(.258+.043*Math.sin(age*6))*opening,.033);
    sparkle.scale.setScalar(opening);
  }};
}
export function decorations(parent,b){
  const y=-1.1,gifts=[];
  gifts.push(present(parent,-.238,.925,.401,.236,.28,0xdb0b28,gold,.05));
  gifts.push(present(parent,-.66,.773,.285,.319,.257,0xffbf32,red,-.16));
  gifts.push(present(parent,.046,1.08,.208,.17,.206,0x08654b,cream,-.15));
  gifts.push(present(parent,-.107,.651,.24,.348,.24,0xfcf0d7,red,.23));
  // Rails follow the curve of the island.
  for(let [start,n] of [[-1.468,3],[1.97,6],[-2.74,5]]){
    for(let j=0;j<n;j++){
      const a=start+j*.273,x=1.343*Math.sin(a),z=1.343*Math.cos(a);
      b.box(x,y+.181,z,.077,.39,.08,0x8f4523,matte,[0,a,0]);
      b.oval(x,y+.38,z,.067,.027,.069,0xfff9ff);
      if(j){
        const u=a-.1365;
        for(const Y of [.123,.285])b.box(1.327*Math.sin(u),y+Y,1.327*Math.cos(u),.362,.043,.046,0x813921,matte,[0,u,0]);
        b.oval(1.327*Math.sin(u),y+.317,1.327*Math.cos(u),.185,.019,.038,0xfff9ff,snow,[0,u,0]);
      }
    }
  }
  for(let [x,z] of [[1.148,.768],[.295,.857]]){
    b.bar(V(x,y,z),V(x,y+.362,z),.018,0x21232c,shiny);
    b.bar(V(x,y,z),V(x,y+.12,z),.05,0x24212d,matte,true);
    b.box(x,y+.376,z,.068,.112,.068,0xffd054,glow);
    for(const l of [-1,1])for(const k of [-1,1])b.bar(V(x+.034*l,y+.32,z+.034*k),V(x+.04*l,y+.44,z+.04*k),.007,0x181622);
    b.bar(V(x,y+.441,z),V(x,y+.51,z),.082,0x151622,matte,true);
    b.box(x,y+.313,z,.102,.022,.101,0x181827);
    b.oval(x,y+.483,z,.057,.023,.058,0xfffaff);
    light(parent,x,y+.38,z+.044,.48,0xff9e28,1.2);
  }
  return gifts;
}
