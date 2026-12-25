// No frame loop or WebGL dependency. The first touch can close this overlay
// before the browser has even received the rest of the page.
(()=>{
  const get=id=>document.getElementById(id);
  const begin=get('begin'),veil=get('intro-overlay');
  const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration=calm?80:matchMedia('(pointer: coarse), (max-width: 720px)').matches?320:460;
  veil.style.setProperty('--thaw',duration+'ms');
  let timer;
  function finish(){
    clearTimeout(timer);
    veil.hidden=begin.hidden=true;
    veil.classList.remove('revealing');
    get('world').classList.remove('is-intro');
  }
  function hold(){
    clearTimeout(timer);
    begin.earlyTap=null;
    veil.classList.remove('revealing');
    get('world').classList.add('is-intro');
    veil.hidden=begin.hidden=false;
  }
  function enter(point){
    if(begin.hidden)return;
    begin.hidden=true;
    begin.earlyTap=point;
    veil.style.setProperty('--tap-x',point.x*100+'%');
    veil.style.setProperty('--tap-y',(1-point.y)*100+'%');
    veil.classList.add('revealing');
    get('arrival').hidden=false;
    timer=setTimeout(finish,duration+16);
    begin.dispatchEvent(new Event('enter'));
  }
  begin.dream={finish,hold,enter,duration};
  // Slight finger movement can cancel click. Consume the touch at release so
  // a compatibility mouse click cannot reach a button underneath the veil.
  begin.addEventListener('touchend',e=>{
    e.preventDefault();
    const point=e.changedTouches[0];
    if(point&&!e.touches.length)enter({x:point.clientX/innerWidth,y:1-point.clientY/innerHeight});
  },{passive:false});
  begin.onclick=e=>enter(e.detail?{x:e.clientX/innerWidth,y:1-e.clientY/innerHeight}:{x:.5,y:.5});
  window.addEventListener('keydown',e=>{
    if(begin.hidden||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat)begin.click()}
  });
})();
