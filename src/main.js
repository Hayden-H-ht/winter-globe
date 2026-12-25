import {progressBar} from './loading.js';
import {renderer,canOffload} from './renderer.js';
import {postcard} from './postcard.js';
import {stops} from './views.js';
import {setupPictures} from './pictures.js';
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
  const route=location.hash.slice(1);
  const bar=progressBar();
  let loadingIntro=true,thawing=false;
  const coarse=matchMedia('(pointer: coarse)').matches;
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const card=postcard($('sparks'),calm);
  let live=null,attempt=null,slowTimer,fadeTimer;
  const cover=$('cover'),arrival=$('arrival'),retry=$('retry');
  const still=$('still');
  const light=new URLSearchParams(location.search).get('lite')==='1';
  let frames=null,selected,enterScene;
  const entered=new Promise(resolve=>{enterScene=resolve});
  // A sharp render of this same front view sits behind the real, interactive
  // frost. Only fetch the matching orientation. Once live, no more posters.
  function selectFrame(){
    if(!frames||live)return;
    const [,frame,avif]=frames.find(([ratio])=>!ratio||matchMedia('(max-aspect-ratio:'+ratio+')').matches);
    if(frame===selected)return;
    selected=frame;
    if(avif)$('modern').srcset=avif;
    still.src=frame;
  }
  function postcardImage(){
    const loaded=still.naturalWidth>0;
    $('world').classList.toggle('postal',!loaded);
    still.style.visibility=loaded?'':'hidden';
  }
  function smallFrame(){
    frames=null;
    still.onerror=postcardImage;
    const source=cover.querySelector('source[data-srcset]');
    source.srcset=source.dataset.srcset;
    still.src=still.dataset.src;
  }
  function previewImage(full=false){
    if(!still.hasAttribute('src')){
      still.onload=postcardImage;
      if(full){
        frames=JSON.parse($('frames').textContent);
        still.onerror=()=>{
          if($('modern').hasAttribute('srcset')&&still.currentSrc.includes('.avif')){
            $('modern').removeAttribute('srcset');
            return;
          }
          smallFrame();
        };
        selectFrame();
      }else smallFrame();
    }else selectFrame();
    cover.hidden=false;
    cover.classList.remove('fading');
    postcardImage();
  }
  const album=setupPictures(manual,(i,url)=>live?.replace(i,url));
  const discovered=new Set(),lockSky=$('lockSky');
  const fireworks={
    get active(){return card.show.active},
    get theme(){return card.show.theme}
  };
  for(const name of ['start','stop','choose','aim']){
    fireworks[name]=(...args)=>{
      card.show[name](...args);
      live?.fireworks[name](...args);
      if(name==='stop')card.clear();
      wake();
    };
  }
  function activate(key,...args){
    if(key==='reset')card.reset();
    live?.activate(key,...args);
  }
  function pick(x,y,touch){
    if(live)return live.pick(x,y,touch);
    // Even without WebGL the sky and the photos on the globe are tappable.
    const tall=innerWidth/innerHeight<=.8;
    if(Math.hypot((x-.5)*innerWidth,(y-.49)*innerHeight)<(tall?.31*innerWidth:.35*innerHeight))return 0;
    return 'sky';
  }
  function size(){
    const w=innerWidth||1,h=innerHeight||1;
    const ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(2304000/(w*h)));
    return [Math.max(1,Math.round(w*ratio)),Math.max(1,Math.round(h*ratio)),ratio];
  }
  let previousSize,resizeTimer;
  function layout(){
    if(!live){card.resize();selectFrame();return}
    const dims=size();
    if(previousSize===dims.join())return;
    previousSize=dims.join();
    live.resize(...dims);
    // Resizing clears the canvas while the idle scene loop is asleep.
    if(waiting&&!thawing)live.draw(frontTime,-.135);
  }
  layout();
  window.addEventListener('resize',()=>{
    // A rotation or a moving browser toolbar fires a burst of resize events.
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(layout,90);
  });
  function message(text,action){
    if($('loading').textContent!==text)$('loading').textContent=text;
    $('scene-progress').hidden=!!action;
    if(!action){
      $('scene-progress').setAttribute('aria-valuenow',progress);
      $('scene-fill').style.width=progress+'%';
    }
    retry.hidden=!action;
    if(action)retry.textContent=action;
    arrival.hidden=waiting||!!live;
  }
  function fallback(error,owner){
    if(owner!==attempt||owner.signal.aborted)return;
    clearTimeout(slowTimer);clearTimeout(fadeTimer);
    live?.dispose();live=null;
    owner.abort();
    // An asset failure must never dismiss, reset or block the ice.
    previewImage();
    document.body.classList.add('postcard');
    canvas.removeAttribute('data-engine');
    card.resize();wake();
    if(inspecting){inspect(false);close=0}
    stopHold();fingers.clear();press=null;
    if(error.message.startsWith('asset:')){
      message('3D 未下载完成，可先看相片或放烟花','重试');
    }else if(workerMode&&error.message!=='context lost'){
      workerMode=false;
      message('当前为轻量模式','进入 3D');
    }else message('3D 暂不可用，可看相片或放烟花','重试');
    console.warn('3D',error.message);
  }
  let workerMode=canOffload,progress=0;
  function watchScene(owner){
    clearTimeout(slowTimer);
    if(waiting||live||!owner||owner.signal.aborted)return;
    slowTimer=setTimeout(()=>{
      if(!live&&owner===attempt)message('3D 加载较慢，可看相片或放烟花','重试');
    },12000);
  }
  async function beforeLocal(){
    if(waiting)await entered;
    // Deliver the first set of controls before doing main-thread scene work.
    await new Promise(done=>requestAnimationFrame(()=>setTimeout(done,0)));
  }
  async function load(){
    if(live)return;
    // If the background renderer stopped reporting after transfer, a manual
    // retry should try the full page renderer instead of repeating the stall.
    if(attempt&&!attempt.signal.aborted&&progress>=78)workerMode=false;
    progress=0;
    const owner=new AbortController(),old=attempt;
    attempt=owner;
    old?.abort();
    message('3D 雪景加载中');
    watchScene(owner);
    const report=(value,stage)=>{
      if(owner!==attempt||owner.signal.aborted||live)return;
      watchScene(owner);
      if(progress===value)return;
      progress=value;
      message((value<78?'3D 雪景':stage)+' · '+value+'%');
    };
    try{
      const scene=await renderer({measure:size,coarse,calm,beforeLocal},workerMode,error=>fallback(error,owner),owner.signal,report);
      if(owner!==attempt||owner.signal.aborted){scene.dispose();return}
      clearTimeout(slowTimer);
      live=scene;
      workerMode=scene.offloaded;
      previousSize=scene.initialSize.join();
      wake();
      layout();
      album.saved.forEach((url,i)=>{if(url)live.replace(i,url)});
      if(fireworks.active){
        live.fireworks.start(t);
        if(fireworks.theme)live.fireworks.choose(fireworks.theme,t);
      }
      if(inspecting&&!index)activate('bread',0,0,t);
      canvas.dataset.engine=workerMode?'worker':'page';
      progress=100;
      $('scene-progress').setAttribute('aria-valuenow','100');
      $('scene-fill').style.width='100%';
      // Keep the input plane, open album and all buttons mounted across the swap.
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(scene!==live)return;
        document.body.classList.remove('postcard');
        arrival.hidden=true;
        cover.classList.add('fading');card.clear();
        fadeTimer=setTimeout(()=>{cover.hidden=true},calm?0:215);
      }));
    }catch(error){fallback(error,owner)}
  }
  let openingAttempt=0;
  async function prepareOpening(){
    const ticket=++openingAttempt;
    bar.start();
    try{
      await dream.prepare(bar.update);
      if(!loadingIntro||ticket!==openingAttempt)return;
      bar.complete(()=>{
        loadingIntro=false;
        dream.arm();
      });
    }catch{
      bar.fail('冰霜未能启动，请重试');
    }
  }
  retry.onclick=load;
  $('load-retry').onclick=()=>{dream.finish();prepareOpening()};
  $('load-preview').onclick=()=>{
    if(!loadingIntro)return;
    loadingIntro=false;
    bar.hide();dream.finish();start();
  };
  function boot(){
    if(loadingIntro)prepareOpening();
    previewImage(!light&&!directView);
    if(light){message('轻量模式 · 可点夜空或相片','进入 3D');return}
    if(!directView&&$('engine').dataset.url&&!(still.complete&&still.naturalWidth)){
      // A high priority hint alone is not enough on throttled links. Let
      // the first visible frame have the connection before starting meshes.
      message('正在载入湖畔雪景');
      const beginDownload=()=>{
        clearTimeout(timer);
        still.removeEventListener('load',beginDownload);
        if(!attempt)load();
      };
      const timer=setTimeout(beginDownload,4400);
      still.addEventListener('load',beginDownload,{once:true});
    }else load();
  }
  let frame=0;
  let t=frontTime,angle=-.135,target=-.135,zoom=1,tilt=0,aim=0,desired=1;
  let waiting=true,shake=-30,wind=0,previous=0;
  const fingers=new Map();
  let press=null,gap=0,hold=null,nextWish=-1,ignoreClick=false;
  const sky=$('sky'),styles=$('fireworkStyles');
  const bear=$('bear');
  const detail=$('detail');
  let inspecting=false,close=0,index=0,touring=false,tourSpeed=0;
  let travel,view={...stops[0]};
  const hiddenTips=()=>{
    $('help').hidden=true;$('tips').setAttribute('aria-expanded','false');
  };
  function tour(on){
    if(touring&&!on)target=angle;
    touring=on;tourSpeed=0;
    toggle($('orbit'),on,on?'停止环绕':'缓慢环绕水晶球');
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
    desired=1;aim=0;
  }
  function choose(delta){
    if(waiting)return;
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
    if(waiting)return;
    manual();inspect(!inspecting);
  });
  function travelToStop(){
    if(!travel)return;
    const goal=stops[index],u=clamp((t-travel.since)/travel.duration,0,1);
    const f=u*u*(3-2*u);
    for(const key of ['x','y','z','w','h'])view[key]=travel.from[key]*(1-f)+goal[key]*f;
    view.id=f<.5?travel.from.id:goal.id;
    if(u===1)travel=null;
  }
  bear.title='轻点挥手、伸懒腰或打盹，点法棍接面包，长按许愿';
  bear.setAttribute('aria-label',bear.title+'，按 B 递面包，按 W 许愿');
  bear.setAttribute('aria-keyshortcuts','B W');
  function refreshSky(){
    const active=fireworks.active;
    styles.hidden=!active;
    toggle(sky,active,active?'停止烟花':'夜空，开启烟花秀');
    sky.title=active?'停止烟花（Esc）':'夜空 · 开启烟花秀（F）';
    for(let i=0;i<styles.children.length;i++){
      styles.children[i].setAttribute('aria-pressed',String(i===fireworks.theme));
    }
  }
  function toggleFireworks(){
    manual();
    if(fireworks.active){
      fireworks.stop(t);
      if(styles.contains(document.activeElement))sky.focus({preventScroll:true});
    }else{
      // Open up the sky from a close-up without turning the scene.
      if(inspecting){inspect(false);target=angle}
      fireworks.start(t);
      discover('sky');
    }
    refreshSky();
  }
  for(const [i,button] of [...styles.children].entries()){
    button.onclick=()=>{
      manual();
      fireworks.choose(i,t);
      refreshSky();
    };
  }
  function lightSky(x,y,heart){
    fireworks.aim(x,y,t,heart);
    refreshSky();
    discover('sky');
  }
  refreshSky();
  function stopHold(){
    if(hold)activate('cancel');
    hold=null;bear.classList.remove('charging');
  }
  function beginHold(e){
    if(hold||t<nextWish||!live)return;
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
  window.addEventListener('blur',()=>{stopHold();press=null;fingers.clear()});
  function show(){
    $('world').inert=waiting;
    $('controls').hidden=$('voyage').hidden=$('trail').hidden=waiting;
    arrival.hidden=waiting||!!live;
    document.body.classList.toggle('quiet',!waiting);
  }
  function start(){
    if(!waiting)return;
    waiting=false;thawing=false;previous=0;
    show();wake();enterScene();watchScene(attempt);
    if(!calm&&live)activate('greet',0,0,t);
  }
  begin.addEventListener('thaw',()=>{
    thawing=true;
    t=frontTime-dream.duration/1000;
    previous=0;wake();
  });
  begin.addEventListener('enter',start);
  const preview=history.state?.globePreview;
  const spot=stops.findIndex(s=>s.id===route);
  const directView=preview?.wasPlaying??(spot>=0||location.pathname==='/baker'||
    ['globe','fireworks','photos','baker'].includes(route));
  if(preview)history.replaceState(null,'');
  if(directView){
    loadingIntro=false;bar.hide();previewImage();dream.finish();start();
    if(preview?.close){
      inspect(true,Math.max(0,stops.findIndex(s=>s.label===preview.place)));angle=target;close=1;
    }else if(route==='baker'||location.pathname==='/baker'||spot>=0){
      inspect(true,Math.max(0,spot));angle=target;close=1;
    }else if(route==='fireworks')toggleFireworks();
    else if(route==='photos')album.open(0);
  }else show();
  play.addEventListener('click',()=>{
    if(waiting)return;
    inspect(false);close=0;
    waiting=true;t=frontTime;
    angle=target=-.135;zoom=desired=1;tilt=aim=wind=0;
    dream.hold();
    stopHold();nextWish=-1;ignoreClick=false;
    bear.classList.remove('sent');
    shake=-30;
    activate('reset');refreshSky();
    live?.draw(frontTime,-.135);
    discovered.clear();$('wish').disabled=true;
    for(const btn of $('trail').children)btn.classList.remove('lit');
    fingers.clear();press=null;
    show();
  });
  function manual(){
    hiddenTips();if(touring)tour(false);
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
    if(key==='sky'){lightSky(x,y,false);return}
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
    if(e.button!==0||waiting||fingers.size)return;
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
  for(const btn of $('trail').querySelectorAll(':scope > button'))btn.addEventListener('click',e=>{
    if(waiting||(btn===bear&&e.detail&&ignoreClick))return;
    if(btn===sky){toggleFireworks();return}
    manual();
    // Bring hidden ornaments back into view when using the shortcuts.
    if(inspecting&&['bells','lamp','bear'].includes(btn.id)){
      const dest=stops.findIndex(s=>s.id===btn.id);
      if(index!==dest)inspect(true,dest);
    }else if(btn.id!=='wish')faceFront();
    const wide=innerWidth/innerHeight>1.25;
    interact(btn.id,wide?.18+Math.random()*.08:.25+Math.random()*.12,wide?.325:.235);
  });
  function pinch(){
    const [a,b]=[...fingers.values()];return Math.max(5,Math.hypot(a.x-b.x,a.y-b.y));
  }
  canvas.addEventListener('pointerdown',e=>{
    if(waiting||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    manual();press={x:e.clientX,y:e.clientY,stamp:e.timeStamp};
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(fingers.size>1){stopHold();press=null;gap=pinch()}
    else{
      const current=press,downTime=t;
      current.hit=Promise.resolve(pick(e.clientX/innerWidth,e.clientY/innerHeight,e.pointerType==='touch'));
      current.hit.then(picked=>{
        if(press!==current)return;
        if(picked==='bear'){current.bear=true;beginHold(e)}
        if(picked==='sky'){current.sky=downTime;wake()}
      });
    }
  });
  canvas.addEventListener('contextmenu',e=>{if(press?.bear||press?.sky!=null||hold)e.preventDefault()});
  let hoverBusy=false,nextHover=null;
  async function hover(x,y){
    nextHover=[x,y];
    if(hoverBusy)return;
    hoverBusy=true;
    try{
      while(nextHover&&!waiting&&!fingers.size){
        const point=nextHover;nextHover=null;
        if(!calm)activate('look',...point,t);
        const key=await pick(...point);
        if(key==null||waiting||nextHover)continue;
        const hint=typeof key==='number'?'查看或更换相片':key==='snow'?'轻点扬雪，拖动环绕':
          key==='bread'?'点法棍，轻松熊会递给你一根面包':key==='bear'?'点轻松熊切换动作，长按许愿':({sky:fireworks.active?'轻点加放一朵，长按放爱心':'轻点开启烟花秀，长按放爱心',shore:'点对岸人家，亮起窗灯和烟花',deer:'点小鹿，看它睡眼惺忪地抬头',tree:'点亮树梢，切换灯串',house:'开关木门，让炉火亮起来',gift:'打开礼物盒',moon:'点月亮，变换月相',rose:'转动星盘，回到湖畔'})[key]||$(key)?.title||'轻点探索';
        if(canvas.title!==hint){
          canvas.title=hint;canvas.style.cursor=key==='snow'?'grab':'pointer';
        }
      }
    }finally{hoverBusy=false}
  }
  canvas.addEventListener('pointermove',e=>{
    const p=fingers.get(e.pointerId);
    if(!p){
      if(!waiting&&e.pointerType==='mouse')hover(e.clientX/innerWidth,e.clientY/innerHeight);
      return;
    }
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(fingers.size>1){
      if(!live)return;
      const distance=pinch();
      desired=clamp(desired*distance/gap,.72,1.67);gap=distance;
    }else{
      if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)<(press.bear?10:6))return;
      if(press?.bear)stopHold();
      if(!live){press=null;return}
      const scale=Math.min((inspecting?.86:1.18)/Math.min(innerWidth,innerHeight),1.65/innerHeight);
      target=angle=clamp(angle+dx*scale,inspecting?stops[index].left:-Infinity,inspecting?stops[index].right:Infinity);
      aim=tilt=clamp(tilt+dy*scale*1.18,inspecting?-.95:-.99,inspecting?1.82:3.02);
      press=null;
    }
  });
  function release(e){
    if(!fingers.delete(e.pointerId))return;
    if(hold?.id===e.pointerId)stopHold();
    const tap=press;press=null;
    if(!tap||e.type!=='pointerup')return;
    const x=e.clientX/innerWidth,y=e.clientY/innerHeight;
    const long=e.timeStamp-tap.stamp>=550;
    tap.hit.then(key=>{
      if(waiting||key==null||album.dialog.open)return;
      if(key==='sky')lightSky(x,y,long);
      else if(!long||key==='bear')interact(key,x,y);
    });
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,release);
  canvas.addEventListener('dblclick',async e=>{
    if(!waiting&&live&&await pick(e.clientX/innerWidth,e.clientY/innerHeight)==='snow')reset();
  });
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    if(waiting||!live)return;
    manual();
    desired=clamp(desired*Math.exp(-e.deltaY*(e.deltaMode===1?.031:.00092)),.72,1.67);
  },{passive:false});
  window.addEventListener('keydown',e=>{
    if(album.dialog.open||e.altKey||e.ctrlKey||e.metaKey)return;
    if(waiting||e.defaultPrevented)return;
    if(!live&&!['KeyF','Escape'].includes(e.code))return;
    if(e.key==='Escape'&&!$('help').hidden){hiddenTips();return}
    if(e.target===lockSky&&e.key===' ')return;
    if(!hold&&!e.repeat&&(e.code==='KeyF'||(e.key==='Escape'&&fireworks.active))){
      e.preventDefault();toggleFireworks();return;
    }
    if(e.key==='Escape'&&touring){tour(false);return}
    if(!e.repeat&&!hold&&['BracketLeft','BracketRight'].includes(e.code)){
      e.preventDefault();choose(e.code==='BracketLeft'?-1:1);return;
    }
    if(inspecting&&['Escape','Home','0'].includes(e.key)){e.preventDefault();reset();return}
    if(e.code==='KeyC'&&!e.repeat&&!hold){
      e.preventDefault();detail.click();return;
    }
    if(e.code==='KeyB'&&!e.repeat&&!hold){
      manual();faceFront();interact('bread');e.preventDefault();return;
    }
    if((e.target instanceof HTMLButtonElement&&e.code!=='KeyW')||e.repeat&&e.key===' ')return;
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
  function wake(){
    if((!waiting||thawing)&&!document.hidden&&!album.dialog.open&&!frame)frame=requestAnimationFrame(tick);
  }
  album.dialog.addEventListener('close',wake);
  document.addEventListener('visibilitychange',wake);
  function tick(ms){
    frame=0;
    if((waiting&&!thawing)||album.dialog.open||document.hidden){previous=0;return}
    const dt=previous?clamp((ms-previous)/1000,0,.14):0;
    previous=ms;
    t+=dt;
    if(hold)advanceHold();
    if(press?.sky!=null&&t-press.sky>=.55){
      lightSky(press.x/innerWidth,press.y/innerHeight,true);
      press=null;
    }
    if(t>nextWish&&bear.classList.contains('sent'))bear.classList.remove('sent');
    if(!live){
      card.draw(t);
      if(fireworks.active||press?.sky!=null)wake();
      else previous=0;
      return;
    }
    if(touring){
      tourSpeed+=(.055-tourSpeed)*(1-Math.exp(-dt*1.16));target+=tourSpeed*dt;
    }
    if(inspecting){
      travelToStop();
      target=clamp(target,stops[index].left,stops[index].right);
      desired=clamp(desired,.78,1.25);
      aim=clamp(aim,-.95,1.82);
    }
    close=calm?Number(inspecting):close+(Number(inspecting)-close)*(1-Math.exp(-dt*5.7));
    if(Math.abs(Number(inspecting)-close)<.0002)close=Number(inspecting);
    angle+=calm?target-angle:clamp((target-angle)*(1-Math.exp(-dt*8)),-dt*1.48,dt*1.48);
    if(Math.abs(target-angle)<.00001)angle=target;
    tilt+=(aim-tilt)*(1-Math.exp(-dt*10));
    if(Math.abs(aim-tilt)<.00001)tilt=aim;
    zoom+=(desired-zoom)*(1-Math.exp(-dt*11));
    if(Math.abs(desired-zoom)<.00001)zoom=desired;
    const elapsed=t-shake;
    const storm=(1-Math.exp(-elapsed*8.3))*Math.exp(-elapsed*.71)*1.72;
    wind+=dt*storm*1.61;
    live.draw(calm?frontTime+wind:t,angle,zoom,storm,wind,tilt,.43*storm,-1,null,t,t,close,view,lockSky.checked);
    wake();
  }
  $('world').classList.add('ready');
  // The controls do not depend on the 3D engine, its download or its first frame.
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});
  else boot();
}
init();
