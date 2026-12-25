import {bearing,projectedX} from './shore.js';

const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const mix=(a,b,t)=>a+(b-a)*t;

// Mirrored banks, alternating fans, then a double volley. Times are seconds
// from the first launch. The sign selects a bank and the number a launch lane.
const score=[
  [0,1,2],[.13,-1,0],[.34,2,5],[.55,-3,3],[.81,-2,4],
  [1.08,3,1],[1.41,-4,2],[1.64,4,0],[1.98,-1,5],
  [2.26,2,3],[2.39,-2,1],[2.71,1,4],[2.99,-3,0],
  [3.21,4,5],[3.44,-4,3],[3.75,3,2],[4.01,-2,5],
  [4.34,1,0],[4.63,-1,2],[4.86,2,4],[5.14,-3,1],
  [5.45,4,2],[5.67,-4,0],[5.94,3,3],[6.19,-2,4],
  [6.45,2,5],[6.72,-1,3],[6.88,1,2],[7.12,-4,5],
  [7.25,4,5],[7.48,-3,0],[7.57,3,0]
];
const loop=8.0;
// Each lane is [x, height, radius] on wide and portrait screens. Keep
// launches to the sides of the globe, or up above it in a tall viewport.
const lanes=[
  [.135,.713,.127, .206,.782,.143],
  [.282,.827,.096, .377,.875,.105],
  [.071,.805,.077, .131,.906,.085],
  [.241,.673,.078, .383,.726,.097]
];
const programmes=[
  [0,1,2,3,4,5],   // mixed
  [0,4,5,0,3,0],   // gold
  [7,1,3,7,4,5],   // ice
  [6,2,6,4,6,5]    // hearts
];
const focus=[2,0,7,6];

// Advance on the scene clock, not on timers. Pausing to view a photo or
// switching tabs therefore never queues a backlog of launches.
export function fireworks(env){
  let running=false,style=0,startTime=0,stopped=-100,beat=0,cycle=0;
  let reduced=false,serial=0,accent=0,lastAccent=-100;
  const shots=[];
  function light(a,y,mode,radius,power,at,theme,instant,featured=false){
    if(shots.length>=24)shots.shift();
    shots.push({a,y,mode,radius,power,at,theme,instant,featured});
  }
  function clearMoon(u,y,radius){
    const aspect=env.aspect.value,moon=env.moon.value;
    const span=radius*Math.min(1,aspect*1.14);
    const space=moon.z+span*.98;
    const dx=(u-.5)*aspect-moon.x;
    if(Math.abs(dx)>=space)return y;
    const dy=Math.sqrt(space*space-dx*dx);
    const top=moon.y-.032*env.pitch.value;
    if(Math.abs(y-top)>=dy)return y;
    return y>top&&top+dy+span<.965?top+dy:top-dy;
  }
  function launch(cue,at){
    const [delay,signed,index]=cue,lane=Math.abs(signed)-1;
    const aspect=env.aspect.value,wide=clamp((aspect-.73)/.84,0,1);
    const side=Math.sign(signed)*(cycle%2?-1:1);
    const seat=lanes[lane];
    // Small, deterministic variations prevent successive choruses from
    // landing on exactly the same stars.
    const n=serial++,seed=n*2.39996+cycle*.371+delay*.51;
    let u=mix(seat[3],seat[0],wide)+.016*Math.sin(seed*2.44);
    if(side>0)u=1-u;
    const radius=mix(seat[5],seat[2],wide)*(.955+.089*Math.cos(seed));
    const y=clearMoon(u,mix(seat[4],seat[1],wide)+.017*Math.sin(seed),radius);
    const id=(index+cycle*5)%6;
    const mode=programmes[style][id];
    light(bearing(env,u),y,mode,radius,lane===0?1.06:lane===1?.95:.86,at,style,false);
  }
  function start(now){
    if(running)return;
    running=true;startTime=now;stopped=-100;
    beat=cycle=serial=accent=0;lastAccent=-100;shots.length=0;
  }
  function stop(now){
    if(!running)return;
    running=false;stopped=now;
  }
  function reset(){
    shots.length=0;style=0;running=false;stopped=lastAccent=-100;
  }
  function aim(u,v,now,heart=false){
    start(now);
    if(!heart&&now-lastAccent<.12)return;
    lastAccent=now;
    const theme=heart?3:style;
    const mode=heart?6:style?focus[style]:[5,2,1,4,7,6,0,3][accent++%8];
    const y=clamp(1-v-.032*env.pitch.value,.59,.887);
    light(bearing(env,clamp(u,.058,.942)),y,mode,heart?.151:.131,1.18,now+.035,theme,true,true);
  }
  function choose(theme,now){
    if(!running||!programmes[theme])return;
    // Ease out the previous palette, so a new motif has a clear silhouette.
    for(const s of shots)s.retire??=now;
    style=theme;
    const tall=env.aspect.value<1;
    for(const dir of [1,-1]){
      const u=.5+dir*(tall?.222:.326);
      light(bearing(env,u),clearMoon(u,tall?.785:.717,.13),focus[theme],.13,1.11,
        now+(dir>0?.14:.53),style,dir>0,true);
    }
  }
  function draw(now,bloom,foreground){
    const tempo=reduced?1.54:1;
    if(running){
      while(true){
        const cue=score[beat],at=startTime+(cycle*loop+cue[0])*tempo;
        if(at>now)break;
        if(now-at<4)launch(cue,at+(cycle===0&&beat===0?.31:.61));
        if(++beat===score.length){cycle++;beat=0}
      }
    }
    const fade=running?1:clamp(1-(now-stopped)/.52,0,1);
    if(!fade){shots.length=0;return}
    const aspect=env.aspect.value;
    const size=Math.min(1,aspect*1.14);
    for(let i=shots.length-1;i>=0;i--){
      const s=shots[i],age=now-s.at;
      const old=s.retire===undefined?0:clamp((now-s.retire)/.64,0,1);
      if(age>3.55||(!running&&s.at>stopped)||old===1){shots.splice(i,1);continue}
      const x=projectedX(env,s.a),r=size*s.radius;
      if(Math.abs(x)>.5*aspect+1.42*r)continue;
      const y=clamp(s.y+.032*env.pitch.value,env.waterline.value+.082,.977-r*.73);
      let level=fade*(1-old)*(1-old);
      // Keep a tap or a theme's opening pair legible among the scheduled shells.
      if(!s.featured){
        for(const focus of shots){
          const dt=now-focus.at;
          if(!focus.featured||focus.retire!==undefined||dt<-.12||dt>1.7)continue;
          const d=Math.hypot(x-projectedX(env,focus.a),s.y-focus.y);
          const room=clamp(1.21-d/(r+size*focus.radius),0,1);
          const strength=clamp((dt+.12)/.31,0,1)*clamp((1.7-dt)/.77,0,1);
          level*=1-.92*strength*room;
        }
      }
      const power=s.power*level*(reduced?.77:1)*(s.featured?1:foreground);
      bloom(s.mode,x,y,age,r,power,s.instant,x-Math.sign(x)*.31*r,s.theme);
    }
  }
  return {
    start,stop,reset,aim,choose,draw,
    set reducedMotion(value){reduced=!!value},
    get active(){return running},get theme(){return style}
  };
}
