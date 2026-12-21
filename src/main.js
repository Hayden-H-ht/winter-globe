import wideScene from './shore-wide.jpg';
import tallScene from './shore-tall.jpg';
import {stops} from './views.js';
import {setupPictures} from './pictures.js';
import {makeScene} from './globe.js';
import {sampleRate,score} from './music.js';

const canvas=document.getElementById('scene');
const $=id=>document.getElementById(id);
const play=$('play'),music=$('music'),full=$('full');
const begin=$('begin'),dream=begin.dream;
const frontTime=12.3;
const clamp=(x,l,h)=>Math.min(h,Math.max(l,x));
function toggle(btn,active,title){
  btn.setAttribute('aria-pressed',String(active));
  btn.setAttribute('aria-label',title);btn.title=title;
}
function unavailable(){
  if(canvas.hidden)return;
  if(audible){audible=false;audio?.suspend()}
  $('controls').hidden=$('voyage').hidden=$('trail').hidden=true;
  // Use the current shoreline inside the very same opening on non-WebGL devices.
  const cover=$('cover'),still=$('still'),source=cover.querySelector('source');
  source.srcset=tallScene;
  still.src=wideScene;still.alt='雪地上的水晶球，湖对岸亮着暖窗，烟花在山谷上空绽放。';
  cover.hidden=false;canvas.hidden=true;
  const ready=still.decode().catch(()=>{}).then(dream.ready);
  const done=()=>{
    document.body.classList.remove('melting');
    $('failure').hidden=false;
  };
  const reveal=()=>{if(dream.advance())done();else requestAnimationFrame(reveal)};
  if(!begin.hidden){
    const start=point=>{
      if(begin.hidden)return;
      begin.hidden=true;
      ready.then(()=>{dream.enter(point);requestAnimationFrame(reveal)});
    };
    begin.onclick=e=>start(e.detail?{x:e.clientX/innerWidth,y:1-e.clientY/innerHeight}:{x:.5,y:.5});
    if(begin.earlyTap)start(begin.earlyTap);
  }else if(document.body.classList.contains('melting'))requestAnimationFrame(reveal);
  else ready.then(done);
}
let audio,volume,source,buffer,audible=false;
function resumeAudio(){
  if(!audio){
    audio=new AudioContext();
    volume=audio.createGain();volume.gain.value=0;
    volume.connect(audio.destination);
  }
  audio.resume();
}
function ring(){
  if(!window.AudioContext)return;
  resumeAudio();
  for(const [freq,delay] of [[1046.5,0],[1318.5,.18],[1568,.38]]){
    for(const [ratio,level] of [[1,.059],[2.01,.021],[3.27,.007]]){
      const tone=audio.createOscillator(),amp=audio.createGain(),at=audio.currentTime+delay;
      tone.frequency.value=freq*ratio;
      amp.gain.setValueAtTime(0,at);
      amp.gain.linearRampToValueAtTime(level,at+.008);
      amp.gain.exponentialRampToValueAtTime(.00001,at+1.69/Math.sqrt(ratio));
      tone.connect(amp);amp.connect(audio.destination);tone.start(at);tone.stop(at+1.74);
    }
  }
}
function startMusic(){
  resumeAudio();
  if(!buffer){
    const channels=score();
    buffer=audio.createBuffer(2,channels[0].length,sampleRate);
    channels.forEach((a,i)=>buffer.copyToChannel(a,i));
  }
  source?.stop();
  source=audio.createBufferSource();source.buffer=buffer;source.loop=true;
  source.connect(volume);source.start();
  volume.gain.setTargetAtTime(.72,audio.currentTime,.2);
}
music.addEventListener('click',()=>{
  audible=!audible;
  if(audible)startMusic();
  else {
    volume.gain.setTargetAtTime(0,audio.currentTime,.064);
    setTimeout(()=>{if(!audible){source?.stop();source=null}},450);
  }
  toggle(music,audible,audible?'关闭音乐':'开启音乐');
});
if(!document.fullscreenEnabled)full.hidden=true;
full.addEventListener('click',async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{full.title='当前窗口不支持全屏'}
});
document.addEventListener('fullscreenchange',()=>toggle(full,!!document.fullscreenElement,document.fullscreenElement?'退出全屏':'全屏'));

function init(){
  const {draw,resize,photos,pick,activate}=makeScene(canvas);
  const discovered=new Set();
  const album=setupPictures(photos,()=>{manual();if(inspecting||Math.abs(angle)>.8)reset()});
  let quality=1;
  function layout(){
    if(canvas.hidden)return;
    const w=innerWidth||1,h=innerHeight||1;
    const ratio=Math.min(devicePixelRatio||1,1.7,Math.sqrt(1690000/(w*h)))*quality;
    resize(Math.max(1,Math.round(w*ratio)),Math.max(1,Math.round(h*ratio)));
  }
  layout();
  window.addEventListener('resize',layout);
  canvas.addEventListener('webglcontextlost',unavailable);
  let t=frontTime-dream.duration/1000,angle=-.135,target=-.135,zoom=1,tilt=0,aim=0,desired=1,velocity=0;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let waiting=true,showing=false,sceneReady=false,shake=-30,wind=0;
  let previous=0,slow=0,frames=0;
  let lastBackdrop=-Infinity;
  const melting=()=>showing;
  const fingers=new Map();
  let press=null,gap=0,hold=null,nextWish=-1,ignoreClick=false;
  const bear=$('bear');
  const detail=$('detail');
  let inspecting=false,close=0,index=0,touring=false,tourSpeed=0;
  let travel,view={...stops[0]};
  const hiddenTips=()=>{
    $('help').hidden=true;$('tips').setAttribute('aria-expanded','false');
  };
  function tour(on){
    touring=on;tourSpeed=0;
    toggle($('orbit'),on,on?'停止环绕':'缓慢环绕雪山');
    $('orbit').querySelector('span').textContent=on?'停止':'环绕';
  }
  function inspect(on,which=0){
    hiddenTips();stopHold();tour(false);
    const change=inspecting&&on&&which!==index;
    if(on)index=which;
    const stop=stops[index];
    if(change&&!calm)travel={from:{...view},since:t,duration:.658+.111*Math.abs(view.x-stop.x)};
    else{travel=null;if(on)view={...stop}}
    inspecting=on;
    $('closeTools').hidden=!on;$('horizonTools').hidden=on;
    $('number').textContent=String(index+1).padStart(2,'0');
    $('location').textContent=stop.label;$('locationHint').textContent=stop.hint;
    $('spot').title=stop.hint;$('spot').setAttribute('aria-label',stop.label+'，'+stop.hint);
    toggle(detail,on,on?'返回水晶球全景':'近看轻松熊');
    detail.querySelector('span').textContent=on?'全景':'近看';
    angle=Math.atan2(Math.sin(angle),Math.cos(angle));
    target=on?stop.yaw:-.135;
    desired=1;aim=0;velocity=0;
  }
  function choose(delta){
    if(waiting||melting())return;
    manual();inspect(true,inspecting?(index+delta+stops.length)%stops.length:delta>0?0:stops.length-1);
  }
  $('north').onclick=()=>{reset();activate('rose',0,0,t)};
  $('orbit').onclick=()=>{
    const on=!touring;manual();tour(on);
    if(on){desired=1;aim=0}
  };
  $('tips').onclick=()=>{
    const show=$('help').hidden;
    manual();$('help').hidden=!show;$('tips').setAttribute('aria-expanded',String(show));
  };
  $('priorView').onclick=()=>choose(-1);$('nextView').onclick=()=>choose(1);
  $('spot').onclick=()=>{manual();interact(stops[index].id,.5,.5)};
  detail.addEventListener('click',()=>{
    if(waiting||melting())return;
    manual();inspect(!inspecting);
  });
  function travelToStop(){
    if(!travel)return;
    const goal=stops[index],u=clamp((t-travel.since)/travel.duration,0,1);
    const f=u*u*(3-2*u);
    for(const key of ['x','y','z','w','h'])view[key]=travel.from[key]*(1-f)+goal[key]*f;
    const arc=Math.sin(Math.PI*f)*Math.min(2.46,.51+.44*Math.abs(goal.x-travel.from.x));
    view.h+=arc;view.w+=arc*.79;view.y+=arc*.085;
    view.id=f<.5?travel.from.id:goal.id;
    if(u===1)travel=null;
  }
  bear.title='轻点挥手、伸懒腰或打盹，点法棍接面包，长按许愿';
  bear.setAttribute('aria-label',bear.title+'，按 B 递面包，按 W 许愿');
  bear.setAttribute('aria-keyshortcuts','B W');
  function stopHold(){
    if(hold)activate('cancel');
    hold=null;bear.classList.remove('charging');
  }
  function beginHold(e){
    if(hold||t<nextWish)return;
    hold={id:e.pointerId,start:t,x:e.clientX,y:e.clientY,button:e.currentTarget===bear};
  }
  function advanceHold(){
    const age=t-hold.start;
    if(age>=.14&&!hold.active){
      hold.active=true;
      activate('hold',0,0,hold.start);
      bear.classList.add('charging');
    }
    if(age<.9)return;
    const button=hold.button;
    stopHold();
    if(button)ignoreClick=true;
    else press=null;
    nextWish=t+1.44;
    activate('launch',0,0,t);
    bear.classList.add('sent');
    discover('bear',true);
  }
  window.addEventListener('blur',()=>{stopHold();press=null;fingers.clear();velocity=0});
  function show(value){
    showing=value;
    $('controls').hidden=waiting||showing;
    $('voyage').hidden=waiting||showing;
    $('trail').hidden=waiting||showing;
    begin.hidden=!waiting;
    document.body.classList.toggle('melting',melting());
    document.body.classList.remove('quiet');
    if(showing){velocity=0;aim=0;desired=1}
    else {if(!waiting)dream.finish();target=angle;aim=tilt;desired=zoom}
  }
  // A separate full-screen button consumes the opening gesture. A tap over a
  // photo must not also select it or interrupt the reveal.
  function start(point){
    if(!waiting)return;
    if(!sceneReady){begin.earlyTap??=point;dream.prime(begin.earlyTap);return}
    waiting=false;begin.earlyTap=null;
    previous=0;
    dream.enter(point);show(true);
  }
  begin.onclick=e=>start(e.detail?{x:e.clientX/innerWidth,y:1-e.clientY/innerHeight}:{x:.5,y:.5});
  // A direct preview link opens at the baker. Ordinary launches and
  // replays always keep the tap-to-thaw opening.
  const preview=history.state?.globePreview;
  const direct=location.hash.slice(1),spot=stops.findIndex(s=>s.id===direct);
  if(preview){
    history.replaceState(null,'');
    if(preview.wasPlaying){
      waiting=false;t=frontTime;
      if(preview.close){inspect(true,Math.max(0,stops.findIndex(s=>s.label===preview.place)));angle=target;close=1}
      show(false);
    }
  }else if(direct==='globe'){
    waiting=false;t=frontTime;show(false);
  }else if(direct==='baker'||location.pathname==='/baker'||spot>=0){
    waiting=false;
    t=frontTime;
    inspect(true,Math.max(0,spot));angle=target;close=1;
    show(false);
    if(!index)activate('bread',0,0,t);
  }
  if(waiting)show(false);
  play.addEventListener('click',()=>{
    if(waiting||showing)return
    inspect(false);close=0;
    waiting=true;
    t=frontTime-dream.duration/1000;lastBackdrop=-Infinity;
    angle=target=-.135;zoom=desired=1;tilt=aim=velocity=wind=0;
    begin.earlyTap=null;dream.hold();
    stopHold();nextWish=-1;ignoreClick=false;
    bear.classList.remove('sent');
    shake=-30;
    activate('reset');
    discovered.clear();$('wish').disabled=true;
    for(const btn of $('trail').children)btn.classList.remove('lit');
    fingers.clear();press=null;
    show(false);
    begin.focus({preventScroll:true});
  });
  function manual(){
    hiddenTips();if(touring)tour(false);
    if(showing)show(false);
    velocity=0;
  }
  function reset(){
    manual();stopHold();
    if(inspecting)inspect(false);
    target=-.135+Math.round((angle+.135)/(2*Math.PI))*2*Math.PI;
    desired=1;aim=0;
  }
  function swirl(){
    shake=t;
  }
  function wishShow(){
    const wide=innerWidth/innerHeight>1.25;
    activate('wish',wide?.798:.54,wide?.268:.174,t);
  }
  function interact(key,x,y){
    if(typeof key==='number'){album.open(key);return}
    if(key==='snow'){swirl();return}
    if(key==='rose'){activate(key,x,y,t);reset();return}
    if(key==='bread'){activate('bread',0,0,t);discover('bear');return}
    if(key==='wish'){wishShow();return}
    activate(key,x,y,t);
    if(key==='bells')ring();
    discover(key==='shore'?'sky':key);
  }
  function discover(key,fromHold=false){
    if(!['bear','sky','bells','lamp'].includes(key)||discovered.has(key))return;
    discovered.add(key);$(key).classList.add('lit');
    if(discovered.size===4){
      $('wish').disabled=false;
      if(!fromHold)wishShow();
    }
  }
  function faceFront(){
    if(inspecting&&index!==0){inspect(true,0);return}
    if(Math.cos(angle+.135)<.87||zoom>1.13||Math.abs(tilt)>.7){
      angle=target=-.135;aim=tilt=0;desired=zoom=1;
    }
  }
  bear.addEventListener('contextmenu',e=>e.preventDefault());
  bear.addEventListener('pointerdown',e=>{
    if(e.button!==0||waiting||melting()||fingers.size)return;
    ignoreClick=false;manual();faceFront();
    bear.setPointerCapture(e.pointerId);
    beginHold(e);
  });
  bear.addEventListener('pointermove',e=>{
    if(hold?.id===e.pointerId&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>16){
      stopHold();ignoreClick=true;
    }
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])bear.addEventListener(type,e=>{
    if(hold?.id===e.pointerId)stopHold();
  });
  for(const btn of $('trail').children)btn.addEventListener('click',e=>{
    if(waiting||melting()||(btn===bear&&e.detail&&ignoreClick))return;
    manual();
    // Bring hidden ornaments back into view when using the shortcuts.
    if(inspecting&&['bells','lamp','bear'].includes(btn.id)){
      const dest=stops.findIndex(s=>s.id===btn.id);
      if(index!==dest)inspect(true,dest);
    }else if(!['sky','wish'].includes(btn.id))faceFront();
    const wide=innerWidth/innerHeight>1.25;
    interact(btn.id,wide?.18+Math.random()*.08:.25+Math.random()*.12,wide?.325:.235);
  });
  function pinch(){
    const [a,b]=[...fingers.values()];return Math.max(5,Math.hypot(a.x-b.x,a.y-b.y));
  }
  canvas.addEventListener('pointerdown',e=>{
    if(waiting||melting()||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    manual();press={x:e.clientX,y:e.clientY,stamp:e.timeStamp};
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp});
    if(fingers.size>1){stopHold();press=null;gap=pinch()}
    else{
      const picked=pick(e.clientX/innerWidth,e.clientY/innerHeight,e.pointerType==='touch');
      if(picked==='bear'){press.bear=true;beginHold(e)}
      if(picked==='bread')press.bread=true;
    }
  });
  canvas.addEventListener('contextmenu',e=>{if(press?.bear||hold)e.preventDefault()});
  canvas.addEventListener('pointermove',e=>{
    const p=fingers.get(e.pointerId);
    if(!p){
      if(!waiting&&!melting()&&e.pointerType==='mouse'){
        if(!calm)activate('look',e.clientX/innerWidth,e.clientY/innerHeight,t);
        const key=pick(e.clientX/innerWidth,e.clientY/innerHeight);
        const hint=typeof key==='number'?'查看或更换相片':key==='snow'?'轻点扬雪，拖动环绕':
          key==='bread'?'点法棍，轻松熊会递给你一根面包':key==='bear'?'点轻松熊切换动作，长按许愿':({shore:'点对岸人家，亮起窗灯和烟花',deer:'点小鹿，看它蹦跳鞠躬',tree:'点亮树梢，切换灯串',house:'开关木门，让炉火亮起来',gift:'打开礼物盒',moon:'点月亮，变换月相',rose:'转动星盘，回到湖畔'})[key]||$(key)?.title||'轻点探索';
        if(canvas.title!==hint){
          canvas.title=hint;canvas.style.cursor=key==='snow'?'grab':'pointer';
        }
      }
      return;
    }
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp});
    if(fingers.size>1){
      const distance=pinch();
      desired=clamp(desired*distance/gap,.72,1.67);gap=distance;
    }else{
      if(press?.bear&&Math.hypot(e.clientX-press.x,e.clientY-press.y)<10)return;
      if(press?.bear)stopHold();
      const scale=3.36/Math.min(innerWidth,innerHeight);
      target+=dx*scale;
      aim=clamp(aim+dy*scale*1.63,-.99,3.02);
      velocity=clamp(dx*scale*1000/Math.max(10,e.timeStamp-p.t),-1.45,1.45);
      if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>6)press=null;
    }
  });
  function release(e){
    const point=fingers.get(e.pointerId);if(!point)return;
    fingers.delete(e.pointerId);
    if(hold?.id===e.pointerId)stopHold();
    if(e.timeStamp-point.t>76||e.type!=='pointerup')velocity=0;
    if(press&&e.type==='pointerup'&&(press.bear||e.timeStamp-press.stamp<550)){
      const x=e.clientX/innerWidth,y=e.clientY/innerHeight;
      interact(press.bear?'bear':press.bread?'bread':pick(x,y,e.pointerType==='touch'),x,y);
      velocity=0;
    }
    press=null;
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,release);
  canvas.addEventListener('dblclick',e=>{
    if(!waiting&&!melting()&&pick(e.clientX/innerWidth,e.clientY/innerHeight)==='snow')reset();
  });
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    if(waiting||melting())return;
    manual();
    desired=clamp(desired*Math.exp(-e.deltaY*(e.deltaMode===1?.031:.00092)),.72,1.67);
  },{passive:false});
  window.addEventListener('keydown',e=>{
    if(canvas.hidden||album.dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
    if(waiting){
      if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)begin.click()}
      return;
    }
    if(e.key==='Escape'&&!$('help').hidden){hiddenTips();return}
    if(e.key==='Escape'&&touring){tour(false);return}
    if(!melting()&&!e.repeat&&!hold&&['BracketLeft','BracketRight'].includes(e.code)){
      e.preventDefault();choose(e.code==='BracketLeft'?-1:1);return;
    }
    if(e.key==='Escape'&&showing){e.preventDefault();show(false);return}
    if(inspecting&&['Escape','Home','0'].includes(e.key)){e.preventDefault();reset();return}
    if(!melting()&&e.code==='KeyC'&&!e.repeat&&!hold){
      e.preventDefault();detail.click();return;
    }
    if(!melting()&&e.code==='KeyB'&&!e.repeat&&!hold){
      manual();faceFront();interact('bread');e.preventDefault();return;
    }
    if(melting()||(e.target instanceof HTMLButtonElement&&e.code!=='KeyW')||e.repeat&&e.key===' ')return;
    switch(e.key){
      case 'w':case 'W':
        if(!e.repeat&&t>=nextWish&&!hold){
          manual();faceFront();hold={start:t,button:false};
        }
        break;
      case 'ArrowLeft':manual();target-=.19;break;
      case 'ArrowRight':manual();target+=.19;break;
      case 'ArrowUp':manual();aim=clamp(aim+.24,-.99,3.02);break;
      case 'ArrowDown':manual();aim=clamp(aim-.24,-.99,3.02);break;
      case 'Home':case '0':reset();break;
      case ' ':manual();swirl();break;
      default:return;
    }
    e.preventDefault();
  });
  document.addEventListener('visibilitychange',()=>{
    previous=0;
    if(audio&&audible)document.hidden?audio.suspend():audio.resume();
  });
  function tick(ms){
    // A lost WebGL context can still have a frame queued. Leave the
    // shoreline preview visible and stop submitting work to that context.
    if(canvas.hidden)return;
    const dt=previous?clamp((ms-previous)/1000,0,.14):0;
    previous=ms;
    if(album.dialog.open){requestAnimationFrame(tick);return}
    t+=dt;
    if(hold)advanceHold();
    if(t>nextWish&&bear.classList.contains('sent'))bear.classList.remove('sent');
    if(showing&&dream.advance()){
      show(false);
      document.body.classList.add('quiet');
      if(!calm)activate('greet',0,0,t);
    }
    // Keep the same camera, simulation and renderer during and after the reveal.
    // Behind the opaque veil the blurred world only needs occasional updates.
    if(waiting&&sceneReady&&ms-lastBackdrop<80){requestAnimationFrame(tick);return}
    if(waiting)lastBackdrop=ms;
    if(!waiting&&!showing){
      if(!fingers.size){
        target+=velocity*dt;velocity*=Math.exp(-5.1*dt);
      }
      if(touring){
        tourSpeed+=(.147-tourSpeed)*(1-Math.exp(-dt*1.16));target+=tourSpeed*dt;
      }
      if(inspecting){
        travelToStop();
        target=clamp(target,stops[index].left,stops[index].right);
        desired=clamp(desired,.78,1.25);
        aim=clamp(aim,-.95,1.82);
      }
      close=calm?Number(inspecting):close+(Number(inspecting)-close)*(1-Math.exp(-dt*5.7));
      if(Math.abs(Number(inspecting)-close)<.0002)close=Number(inspecting);
      angle+=clamp((target-angle)*(1-Math.exp(-dt*(fingers.size?25:8))),-dt*2.14,dt*2.14);
      tilt+=(aim-tilt)*(1-Math.exp(-dt*10));
      zoom+=(desired-zoom)*(1-Math.exp(-dt*11));
    }
    const elapsed=t-shake;
    const storm=(1-Math.exp(-elapsed*8.3))*Math.exp(-elapsed*.71)*1.72;
    wind+=dt*storm*1.61;
    draw(calm?frontTime+wind:t,angle,zoom,storm,wind,tilt,.43*storm,-1,null,t,t,close,view);
    if(!sceneReady){
      sceneReady=true;dream.ready();$('cover').hidden=true;
      if(waiting&&begin.earlyTap)start(begin.earlyTap);
    }
    frames++;
    if(frames>15&&dt>.047)slow++;
    if(frames%84===0&&quality>.68){
      if(slow>43){quality*=.83;layout()}
      slow=0;
    }
    requestAnimationFrame(tick);
  }
  album.ready.then(()=>tick(performance.now())).catch(unavailable);
}
// Paint the actual intro first, before building the live scene below it.
requestAnimationFrame(()=>requestAnimationFrame(()=>{
  try{init()}catch(err){unavailable();console.error(err)}
}));
