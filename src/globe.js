import {fawnModel} from './fawn.js';
import {stops} from './views.js';
import {keepsakes} from './keepsakes.js';
import {atVillage} from './shore.js';
import {winterSky} from './skyshow.js';
import {wishingStar} from './bearDetails.js';
import {finish} from './finish.js';
import * as T from 'three';
import {Batch,group,resetSeed,snow,add} from './kit.js';
import {fir,Foliage} from './fir.js';
import {cottage,decorations} from './village.js';
import {base} from './base.js';
import {landscape} from './landscape.js';
import {glass,snowfield} from './crystal.js';
import grasp from '../plush/grip.json' with {type:'json'};

export async function makeScene(canvas,film=null,stage=()=>{}){
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(29,1,.1,65);
  let env={};
  for(const key of ['aspect','height','time','pan','turn','storm','wind','flare','pitch'])env[key]={value:0};
  resetSeed();
  const palette=[0xffb04b,0x38deff,0xff60ac].map(c=>new T.Color(c));
  const tint=palette[0].clone(),from=tint.clone();
  const actions={clock:0,bear:-100,lamp:-100,bells:-100,color:0,launch:-100,charging:false,hold:-100,
    gaze:new T.Vector2(),lookTime:-100,gesture:'Idle',next:0,flash:-100};
  env.clock={value:0};env.lampTint={value:tint};
  const {animateSnowbank,drawValley}=await landscape(scene,env,actions,renderer,stage);
  await stage(85);
  const finishing=(film?.finish??finish)(renderer,env);
  const world=group(scene);
  const b=new Batch(world),leaf=new Foliage(),twinkles=[];
  const dials=base(world,b);
  await stage();
  actions.tree=actions.rose=actions.gift=actions.house=-100;
  actions.doors=0;actions.opened=0;actions.prior=0;actions.lights=0;actions.box=0;
  // Keep the village and its lights independent of changes to the foreground.
  resetSeed(2663083667);
  const {spark:star,crown}=fir(world,b,leaf,-.349,-1.12,.107,2.38,.837,true,twinkles);
  await stage();
  for(const [x,z,h,w] of [[-1.185,-.444,1.653,.356],[.711,-.851,1.722,.377],[-.316,-1.04,1.292,.329],[1.295,-.317,.792,.215]]){
    fir(world,b,leaf,x,-1.122,z,h,w,false);
  }
  leaf.finish(world);
  await stage(86);
  const home=cottage(world),gifts=decorations(world,b);
  b.finish();
  const hemi=new T.HemisphereLight(0xd8edff,0x9daede,1.19);
  world.add(hemi);
  function sun(color,power,x,y,z){
    const l=new T.DirectionalLight(color,power);
    l.position.set(x,y,z);world.add(l);world.add(l.target);return l;
  }
  const key=sun(0xd2eaff,1.78,-3,6,4.2);
  key.castShadow=true;
  Object.assign(key.shadow.camera,{near:.7,far:14,top:2.96,bottom:-3.15,left:-3,right:3});
  key.shadow.mapSize.set(2048,2048);key.shadow.normalBias=.012;key.shadow.bias=-.00025;key.shadow.radius=3;
  sun(0x81beff,2.16,2,3,-4.81);
  const fill=new T.DirectionalLight(0xb0cfff,.65);fill.position.set(-2,1,4.3);scene.add(fill);
  scene.add(new T.HemisphereLight(0x9bcaff,0x994f75,.412));
  const crystal=glass(scene,env);snowfield(scene,env,Boolean(film));
  await stage(87);
  const deer=fawnModel(world),photos=keepsakes(world);
  deer.root.position.set(-.756,-1.099,1.018);deer.root.rotation.y=-.67;
  // Level a single snow drift under the curled body and tucked hooves.
  const drift=snow.clone();
  drift.vertexColors=true;
  const bed=add(deer.root,new T.SphereGeometry(1,64,32),drift,-.038,-.08,0);
  bed.scale.set(.509,.093,.291);
  bed.receiveShadow=true;
  // Bake the contact into the drift so a flat shadow never cuts the fur.
  const bank=bed.geometry.attributes.position;
  const tones=new Float32Array(3*bank.count);
  for(let i=0;i<bank.count;i++){
    const x=bank.getX(i),z=Math.abs(bank.getZ(i));
    const body=Math.hypot((x+.074)/.85,z/.92);
    const legs=Math.hypot((x-.329)/.44,(z-.56)/.39);
    const ao=1-T.MathUtils.smoothstep(Math.min(body,legs),.53,1.02);
    tones.set([1-.79*ao,1-.72*ao,1-.52*ao],i*3);
  }
  bed.geometry.setAttribute('color',new T.BufferAttribute(tones,3));
  actions.deer=-100;
  // Each completed asset group contributes one measured step, in whichever
  // order the browser finishes decoding the four groups.
  let completed=87;
  const groups=[photos.ready,deer.ready,actions.ready,env.horizonReady];
  photos.ready=Promise.all([finishing.ready,...groups.map(async job=>{
    await job;
    await stage(++completed);
  })]);
  const burst=winterSky(scene,env,renderer,Boolean(film));
  const starFlight=wishingStar(scene,cam,burst);
  const anchor=new T.Vector3();
  function activate(key,x,y,now=actions.clock){
    if(key==='reset'){
      actions.bear=actions.lamp=actions.bells=actions.launch=actions.lookTime=actions.flash=-100;
      actions.gesture='Idle';actions.next=0;actions.charging=false;actions.gaze.set(0,0);
      actions.deer=actions.tree=actions.rose=actions.gift=actions.house=-100;
      actions.doors=actions.opened=actions.prior=actions.lights=actions.box=0;
      actions.color=0;tint.copy(palette[0]);from.copy(tint);
      burst(0,0,null);
      actions.moonIndex=0;actions.moon=-100;actions.lastPhase=.94;
    }else if(key==='house'){
      actions.house=now;actions.prior=actions.opened;actions.doors=1-actions.doors;
    }else if(key==='tree'){
      actions.tree=now;actions.lights=(actions.lights+1)%3;
    }else if(key==='rose'){
      actions.rose=now;
    }else if(key==='gift'){
      actions.gift=now;actions.box=actions.pointBox??0;
    }else if(key==='deer'){
      if(now-actions.deer>3.38)actions.deer=now;
    }else if(key==='moon'){
      actions.moon=now;actions.lastPhase=env.phase.value;
      actions.moonIndex=(actions.moonIndex+1)%5;
    }else if(key==='look'){
      anchor.copy(zones[0][1].center).project(cam);
      actions.gaze.set(Math.tanh((2*x-1-anchor.x)*cam.aspect*1.8),Math.tanh((2*y-1+anchor.y)*2.8));
      actions.lookTime=now;
    }else if(key==='bread'){
      actions.bear=now;actions.gesture='Offer';
    }else if(key==='greet'){
      actions.bear=now;actions.gesture='Wave';
    }else if(key==='hold'){
      actions.charging=true;actions.hold=now;actions.bear=-100;
    }else if(key==='cancel')actions.charging=false;
    else if(key==='launch'){
      actions.charging=false;actions.launch=now;
    }else if(key==='shore'){
      burst.shore(x,now);
    }else if(key==='sky'||key==='wish')burst(x,y,now,key==='wish');
    else if(key==='bear'||key==='bells'||key==='lamp'){
      actions[key]=now;
      if(key==='bear'){
        actions.gesture=['Wave','Stretch','Doze'][actions.next++%3];
      }
      if(key==='lamp'){
        from.copy(tint);
        actions.color=(actions.color+1)%palette.length;
      }
    }
  }
  const bulbs=[[0xffc451,0xff9527,0xffef97],[0x59f2ff,0x798cff,0xbbabff],[0xff3770,0x42ffab,0xffcb68]]
    .map(a=>a.map(c=>new T.Color(c)));
  renderer.shadowMap.needsUpdate=true;
  let frozen=false,orbit=0;
  let pixelRatio=1;
  function resize(w,h,ratio=1){
    pixelRatio=ratio;
    frozen=false;
    renderer.setSize(w,h,false);crystal.resize(w,h);finishing.resize(w,h);env.aspect.value=cam.aspect=w/h;env.height.value=h;
  }
  function draw(time,angle=-.13,zoom=1,storm=0,wind=0,tilt=0,flare=0,progress=-1,origin,iceTime=time,clock=time,close=0,focus=stops[0],lockSky=false){
    const covered=film&&progress>=0&&progress<film.liveAt;
    if(covered&&frozen){
      finishing.draw(progress,origin,false,iceTime);
      return;
    }
    frozen=covered;
    env.clock.value=actions.clock=clock;
    tint.lerpColors(from,palette[actions.color],T.MathUtils.smoothstep(clock-actions.lamp,0,.48));
    actions.portrait=focus.id==='bear'?close:0;

    // Orbit the fixed model, foreground, snow and lights with one camera.
    const sin=Math.sin(angle),cos=Math.cos(angle);
    deer.animate(time,clock-actions.deer,close>.51&&focus.id==='deer');
    actions.opened=T.MathUtils.lerp(actions.prior,actions.doors,T.MathUtils.smoothstep(clock-actions.house,0,1.02));
    home.animate(time,clock,actions.opened);
    gifts.forEach((g,i)=>g.animate(i===actions.box?clock-actions.gift:99));
    for(const d of dials)d.rotor.rotation.z=-Math.PI*2*T.MathUtils.smoothstep(clock-actions.rose,0,1.385);
    photos.cards.forEach(({paper,angle},i)=>{paper.rotation.z=angle+.046*Math.sin(time*1.68+i*3.03);paper.rotation.x=.045*Math.cos(time*1.9+i)});
    env.time.value=time;env.pan.value=sin;
    // Keep sky projection, village hit targets and fireworks in one frame.
    // Foreground hit tests always use the true orientation of the camera.
    orbit=angle+.135;
    // Freezing the view should never snap a turned camera back to the front.
    if(!lockSky){
      env.turn.value=Math.atan2(Math.sin(orbit),Math.cos(orbit));
      env.pitch.value=tilt;
    }
    env.storm.value=storm;env.wind.value=wind;env.flare.value=flare;
    animateSnowbank(time);
    // Leave room for the foreground as it comes toward the lens.
    const side=sin*sin;
    const wide=Math.max(5.80*(1+.063*side),6.85/cam.aspect);
    const detail=Math.max(focus.h,focus.w/cam.aspect);
    const view=T.MathUtils.lerp(wide,detail,close)/zoom;
    cam.fov=2*Math.atan(view/21.2)*180/Math.PI;
    // Move both the lens and its target so the baker stays in the frame
    // during a close inspection of the hat, the loaf and the apron.
    const x=focus.x*close,z=focus.z*close;
    const y=T.MathUtils.lerp(-.244-.105*side,focus.y,close);
    cam.position.set(x-10.6*sin,y+.998+.105*side+tilt+.35*close,z+10.6*cos);
    cam.lookAt(x,y,z);cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    starFlight(actions,env.height.value);burst.draw();drawValley();
    const age=clock-actions.tree;
    for(let i=0;i<twinkles.length;i++){
      const [p,phase,speed]=twinkles[i];
      const pulse=Math.exp(-(((age-i/twinkles.length*1.51)/.24)**2));
      p.material.opacity=.71+.34*Math.sin(time*speed+phase)+pulse*1.81;
      p.material.color.copy(bulbs[actions.lights][i%3]);
      p.scale.setScalar((.174+.041*(1+Math.sin(phase)))*(1+pulse*1.02));
    }
    crown.rotation.y=Math.PI*2*T.MathUtils.smoothstep(age,0,1.68);
    crown.scale.setScalar(1+.325*Math.max(0,Math.sin(age*2))*Math.exp(-age*.86));
    star.material.color.copy(bulbs[actions.lights][1]);
    for(const [p,x,y,k] of crystal.glints){
      const u=x-.164*sin, z=Math.sqrt(4-u*u-y*y)+.026;
      p.position.set(u*cos-z*sin,y,u*sin+z*cos);
      p.material.opacity=k*(1.04+.084*Math.sin(time*1.23)+flare*.29);
    }
    star.material.opacity=.743+.31*Math.sin(time*2.1)+flare*.28;
    renderer.render(scene,cam);finishing.draw(progress,origin,true,iceTime);
  }
  const caster=new T.Raycaster();
  const deerZone=new T.Sphere(new T.Vector3(-.756,-.741,1.018),.62);
  // Intersect in depth order, so a prop behind the pedestal stays hidden.
  const zones=[
    ['bear',-2.735,-1.085,-.092,.695],['bear',-2.69,-1.81,.03,.54],
    ['bear',-3.181,-.699,.05,.207],['bear',-2.321,-.699,-.35,.207],
    ['bear',-2.23,-2.035,.245,.25],['bear',-2.827,-2.035,.53,.25],
    ['lamp',2.592,-1.22,-.37,.42],['lamp',2.592,-1.75,-.37,.438],
    ['bells',1.869,-2.02,1.366,.355],['bells',2.188,-2.0,1.327,.355],
    ['snow',0,0,0,1.98],['snow',0,-1.78,0,1.53]
  ].map(([key,x,y,z,r])=>[key,new T.Sphere(new T.Vector3(x,y,z),r)]);
  const point=new T.Vector3();
  const dials3D=dials.map(({mount})=>new T.Sphere(mount.position.clone(),.222));
  const presents=gifts.map(({g,w,d,h})=>new T.Box3().setFromCenterAndSize(
    g.position.clone().add(new T.Vector3(0,.615*h,0)),new T.Vector3(w+.015,h*1.249,d+.021)));
  const walls=[
    new T.Box3(new T.Vector3(.212,-1.108,-.434),new T.Vector3(1.366,-.402,.631)),
    new T.Box3(new T.Vector3(.461,-.42,-.416),new T.Vector3(1.176,-.079,.614)),
    new T.Box3(new T.Vector3(1.014,-.338,-.251),new T.Vector3(1.283,.227,.082))];
  const firZones=[[-.349,1.431,.107,.221],[-.349,1.069,.107,.287],[-.349,.655,.107,.462],
    [-.349,.156,.107,.654],[-.349,-.389,.107,.836]].map(([x,y,z,r])=>new T.Sphere(new T.Vector3(x,y,z),r));
  const axis=new T.Vector3(...grasp.axis).normalize();
  const alongLoaf=d=>new T.Vector3(...grasp.anchor).addScaledVector(axis,d);
  const tip=alongLoaf(grasp.tip-.058),baseEnd=alongLoaf(grasp.heel+.08);
  const loafTip=new T.Vector3(),loafBase=new T.Vector3(),pointer=new T.Vector2();
  function nearLoaf(u,v){
    // A little touch padding for small screens. The segment follows the
    // bread's actual grip, not the original seated position of the bear.
    const grip=actions.loafHits[0]?.parent;
    if(!grip)return false;
    loafTip.copy(tip).applyMatrix4(grip.matrixWorld).project(cam);
    loafBase.copy(baseEnd).applyMatrix4(grip.matrixWorld).project(cam);
    const w=canvas.clientWidth||canvas.width/pixelRatio,h=canvas.clientHeight||canvas.height/pixelRatio;
    const dx=(loafTip.x-loafBase.x)*w*.5,dy=(loafTip.y-loafBase.y)*h*.5;
    pointer.set((u-.5-loafBase.x*.5)*w,(.5-v-loafBase.y*.5)*h);
    const f=T.MathUtils.clamp((pointer.x*dx+pointer.y*dy)/Math.max(1,dx*dx+dy*dy),0,1);
    return f>.12&&Math.hypot(pointer.x-dx*f,pointer.y-dy*f)<11;
  }
  function pick(u,v,touch=false){
    caster.setFromCamera(new T.Vector2(u*2-1,1-v*2),cam);
    let range=Infinity,key=v<.55?'sky':'snow';
    for(const [id,zone] of zones){
      if(!caster.ray.intersectSphere(zone,point))continue;
      const distance=point.distanceTo(cam.position);
      if(distance<range){key=id;range=distance}
    }
    const moon=env.moon.value;
    if(key==='sky'&&Math.hypot((u-.5)*cam.aspect-moon.x,1-v-moon.y)<moon.z*1.19)return 'moon';
    if(actions.loafHits.length){
      const loaf=caster.intersectObjects(actions.loafHits,false)[0];
      if(loaf&&(key==='bear'||loaf.distance<range)){
        // A paw can cover the heel. Only deliver bread through its exposed
        // surface, never through the paw, head or the back of the plush.
        const blocked=caster.intersectObjects(actions.plushHits.filter(o=>o.visible),false)[0];
        if(!blocked||blocked.distance>=loaf.distance)return 'bread';
        return 'bear';
      }
      if(touch&&(key==='bear'||!Number.isFinite(range))&&Math.cos(orbit)>.72&&nearLoaf(u,v))return 'bread';
    }
    if(!Number.isFinite(range)&&atVillage(env,u,v,touch))return 'shore';
    if(key!=='snow')return key;
    const cards=photos.cards.flatMap(c=>[c.img,c.reverse]);
    const hit=caster.intersectObjects(cards,false)[0];
    // Use depth ordering for solid objects and generous volumes for tiny
    // details. The photo on the visible face has priority over pine needles.
    let near=Infinity;
    const offer=(name,distance)=>{
      if(distance<near){near=distance;key=name;return true}
      return false;
    };
    if(hit)offer(Math.floor(cards.indexOf(hit.object)/2),hit.distance);
    for(const dial of dials3D)if(caster.ray.intersectSphere(dial,point)&&point.dot(cam.position)>0){
      offer('rose',cam.position.distanceTo(point));
    }
    if(caster.ray.intersectsSphere(deerZone)){
      const touched=caster.intersectObjects(deer.parts.filter(ob=>ob.visible),false)[0];
      if(touched)offer('deer',touched.distance);
    }
    for(const wall of walls)if(caster.ray.intersectBox(wall,point))offer('house',point.distanceTo(cam.position));
    for(let i=0;i<presents.length;i++){
      if(caster.ray.intersectBox(presents[i],point)&&offer('gift',cam.position.distanceTo(point)))actions.pointBox=i;
    }
    for(const tree of firZones)if(caster.ray.intersectSphere(tree,point)){
      offer('tree',point.distanceTo(cam.position)+.145);
    }
    return key;
  }
  async function prime(){
    // Separate shader compilation, the static reflected landscape and the
    // foreground's first draw. Reuse all of them when the ice opens.
    await renderer.compileAsync(scene,cam);
    await stage(93);
    env.clock.value=actions.clock=12.3;
    animateSnowbank(12.3);
    drawValley();
    await stage(94);
  }
  return {draw,resize,renderer,photos,pick,activate,prime,fireworks:burst.show};
}
