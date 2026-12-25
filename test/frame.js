import {checkShore} from './checkShore.js';
import {stops} from '../src/views.js';
import * as film from '../src/film.js';
const {sequence}=film;
import {makeScene} from '../src/globe.js';
import {frostPattern} from './frost.js';
import {review} from './gripViews.js';
const log=(msg)=>fetch('/msg',{method:'POST',body:String(msg)});
console.error=(...a)=>log(a.join(' '));
// Hold the front view while moving in. Match both position and angular
// velocity on the way out so the camera never whips past the baker.
function filmAngle(t,angle,close){
  const leave=16.09,join=23.6;
  const portrait=s=>-.255+.063*(s-15.5);
  if(t<=leave)return -.135+(portrait(t)+.135)*close;
  if(t>=join)return angle;
  const span=join-leave,u=(t-leave)/span,ease=u*u*(3-2*u);
  const end=sequence(join)[1],speed=(sequence(join+.01)[1]-sequence(join-.01)[1])/.02;
  return portrait(leave)*(1-ease)+end*ease+
    span*u*(1-u)*(.063*(1-u)-speed*u);
}
async function render(){
  const {w,h,n,fps,start,turn}=await (await fetch('/options')).json();
  if(turn===100){
    const body=await new Promise(resolve=>frostPattern().toBlob(resolve));
    await fetch('/frame/0',{method:'POST',body});
    return log('ok');
  }
  const canvas=document.createElement('canvas');
  if(turn===96){
    await review(canvas,w,h,n,(i,body)=>fetch('/frame/'+i,{method:'POST',body}));
    return log('ok');
  }
  const globe=await makeScene(canvas,turn===99?film:null);const {draw,resize,renderer,photos,activate}=globe;await photos.ready;
  resize(w,h);
  const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
  await log(ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
  const events=[[12.38,'bear'],[14.17,'bells'],[14.36,'bread'],[15.35,'sky',.76,.24],[17.04,'bear'],[24.5,'sky',.17,.29],
    [27.04,'lamp'],[27.38,'bear'],[29.67,'lamp'],[30.74,'hold'],[31.64,'launch'],[32.15,'wish',.79,.245]];
  // Partial renders need the same static shadow map as a full run.
  if(turn===99&&start>0)draw(...sequence(0));
  for(let i=0;i<n;i++){
    const t=i/fps+start;
    if(turn===99)while(events.length&&events[0][0]<=t){
      const [time,key,x,y]=events.shift();
      activate(key,x,y,time);
    }
    if(turn===87){
      // Preview each theme in eight-second chapters, including transitions.
      if(!i){draw(12.3,-.135);globe.fireworks.start(0)}
      const theme=Math.floor(t/8)%4;
      if(theme!==globe.fireworks.theme)globe.fireworks.choose(theme,t);
      draw(12.3+t,-.135,1,0,0,0,0,-1,null,t,t);
    }else if(turn===88){
      checkShore(globe,w,h,i);
    }else if(turn===89){
      if(i===0){
        draw(t,-.135);
        for(const key of ['house','tree','gift','deer','lamp','bells'])activate(key,0,0,t-.58);
      }
      const stop=stops[[2,1,4,3,5,0][i]];
      draw(t,stop.yaw,1,0,0,0,0,-1,null,t,t,i===5?0:1,stop);
    }else if(turn===92||turn===91||turn===90){
      const k=turn===92?i:turn===91?1:start;
      const stop=stops[k];
      if(turn===91&&i===0)activate('deer',0,0,t-.11);
      const a=turn===92?stop.yaw:[stop.yaw,stop.left,stop.right,stop.yaw+.41,stop.yaw-.23,stop.yaw][i];
      draw(t,a,1,0,0,0,0,-1,null,t,t,1,stop);
    }else if(turn===95){
      if(i===0)draw(t,-.135);
      activate('sky',.806,.232,t-1.14);
      draw(t,-.135);
    }else if(turn===94){
      if(!i){draw(t,-.135);activate('wish',.793,.24,t-.14)}
      draw(t,-.135);
    }else if(turn===93){
      draw(14.11,-.135+Math.PI*2*i/n);
    }else if(turn===98){
      // Keep the camera stationary to compare the six poses side by side.
      const at=[12,13.13,15.5,18,20.84,24.1][i];
      if(i===5)activate('cancel');
      if(i>0)activate(i===4?'hold':i===5?'bread':'bear',0,0,[0,12.38,14.28,16.33,20,22.7][i]);
      draw(at,-.135,1,0,0,0,.18);
    }else if(turn===97){
      const a=[-.35,-.55,.25,1.24,-.35,-.35][i];
      if(i===4)activate('bread',0,0,t-1.3);
      if(i===5)activate('bear',0,0,t-.67);
      draw(t,a,1,0,0,0,.15,-1,null,t,t,1);
    }else if(turn===99){
      const frame=sequence(t);
      const ramp=u=>{const p=Math.max(0,Math.min(1,u));return p*p*(3-2*p)};
      const close=ramp((t-12.95)/1.96)*(1-ramp((t-16.09)/2.04));
      frame[1]=filmAngle(t,frame[1],close);
      draw(...frame,t,close);
    }else draw(t,turn);
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,n>1?'image/jpeg':'image/png',.965));
    await fetch('/frame/'+i,{method:'POST',body:blob});
    if(!i)await log(JSON.stringify(renderer.info.render));
  }
  await log('ok');
}
render().catch(e=>log('ERROR '+e.stack));
