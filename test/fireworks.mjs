// Deterministic checks for launch timing and retention without WebGL.
import assert from 'node:assert/strict';
import {fireworks} from '../src/fireworks.js';
import {bearing,projectedX} from '../src/shore.js';

for(const aspect of [16/9,390/844,1]){
  const env={
    aspect:{value:aspect},turn:{value:0},pitch:{value:0},waterline:{value:aspect<1?.509:.414},
    moon:{value:{x:-Math.min(.56,.312*aspect),y:.82,z:Math.min(.055,.074*aspect),w:aspect<1?.62:1}}
  };
  const display=fireworks(env);
  function draw(time){
    const visible=[];
    display.draw(time,(mode,x,y,age,span,power,instant,origin,style)=>{
      assert([x,y,age,span,power,origin].every(Number.isFinite));
      assert(span>0&&power>=0&&power<=1.2);
      visible.push({mode,x,y,age,span,power,instant,origin,style});
    },1);
    return visible;
  }
  assert.deepEqual(draw(0),[]);
  display.start(0);
  let low=99,high=0,peak=0;
  const seen=new Set();
  for(let i=0;i<30*65;i++){
    const t=i/30;
    const frame=draw(t);
    const open=frame.filter(shot=>shot.age>=.15&&shot.age<=1.48);
    if(t>1.36)low=Math.min(low,open.length);
    high=Math.max(high,open.length);
    for(const shot of open)seen.add(shot.mode);
    peak=Math.max(peak,frame.length);
    assert(frame.length<=24,'expired firework was retained');
  }
  assert(low>=3,'unexpected break in display');
  assert(high>=6);
  assert.equal(seen.size,6);
  for(const style of [1,2,3,0]){
    const time=68;
    display.choose(style,time);
    const focused=draw(time+.7).filter(shot=>shot.style===style&&shot.instant);
    assert(focused.some(shot=>shot.mode===[2,0,7,6][style]));
    display.reset();display.start(68);
  }
  display.aim(.79,.24,71,true);
  const first=draw(71.6).find(s=>s.instant);
  assert.equal(first.mode,6);
  assert(Math.abs(.5+first.x/aspect-.79)<1e-5);
  const anchored=bearing(env,.79);
  env.turn.value=.094;
  const second=draw(71.7).find(s=>s.instant);
  assert(Math.abs(second.x-projectedX(env,anchored))<1e-6);
  for(let i=0;i<80;i++)display.choose(i%4,71.8+.01*i);
  assert(draw(73).length<=24);
  display.choose(2,73);
  display.stop(73);assert(!display.active);
  assert(draw(73.2).every(shot=>shot.age>=.2-1e-6),'a new shell burst after stop');
  assert.equal(draw(73.6).length,0);
  display.reset();assert.equal(display.theme,0);
  display.reducedMotion=true;
  display.start(82);
  assert(draw(84).length>1);
  assert(draw(84).every(shot=>shot.power<1));
  console.log('PASS aspect',aspect.toFixed(3),'overlapping blooms',low,high,'peak retained',peak);
}
