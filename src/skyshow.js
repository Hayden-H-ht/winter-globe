import * as T from 'three';
import {bearing,projectedX,quay} from './shore.js';
import {fireworks} from './fireworks.js';
import {TAU} from './kit.js';

const sin=Math.sin,cos=Math.cos,exp=Math.exp,smooth=T.MathUtils.smoothstep;
const palettes=[
 [[1,.59,.165],[1,.83,.44],[1,.94,.72]],        // weeping willow
 [[.145,.75,1],[.64,.29,1],[.85,1,1]],          // tilted double rings
 [[.36,.45,1],[.97,.33,.51],[1,.67,.28]],       // peony and pistil
 [[.22,1,.714],[.05,.58,1],[.83,.96,1]],        // horsetail palms
 [[.67,.36,1],[.97,.48,.23],[1,.89,.56]],       // crackling stars
 [[1,.56,.17],[.18,.768,1],[1,.964,.82]],       // brocade
 [[1,.118,.295],[1,.547,.73],[1,.87,.58]],      // double heart
 [[.18,.65,1],[.477,.95,1],[.96,.99,1]]         // six-armed crystal
];
const themes=[null,
 [[1,.495,.083],[1,.773,.231],[1,.94,.704]],
 [[.087,.517,1],[.159,.932,.96],[.918,.95,1]],
 [[1,.097,.288],[1,.378,.625],[1,.79,.456]]
];
function rand(seed){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
}
// Store velocity, lifetime and branching once. Position is analytic, making
// the same firework reproducible at every frame rate and during video export.
function shell(mode){
  const r=rand(476815+mode*579),stars=[];
  const count=[107,141,171,116,109,177,162,198][mode];
  for(let j=0;j<count;j++){
    const z=2*(j+.5)/count-1,a=j*2.39996323+mode*.273;
    const f=Math.sqrt(1-z*z);
    let x=f*cos(a),y=f*sin(a),speed=.86+.22*r(),color=0,trail=13;
    let gravity=.053,lifetime=1.4+.65*r(),delay=r()*.052;
    let snap=0,scatter=r()*.022,wobble=r()*TAU;
    if(mode===0){
      speed*=.56+.56*r();gravity=.114;trail=29;lifetime=2.03+.79*r();
      y=y*.88+.14;color=r()<.23?2:0;
    }else if(mode===1){
      const outer=j<82,ang=outer?TAU*j/82:TAU*(j-82)/(count-82);
      x=cos(ang);y=sin(ang)*(outer?.62:.76);
      const b=outer?.625:-.63,dx=x;
      x=x*cos(b)-y*sin(b);y=dx*sin(b)+y*cos(b);
      speed=(outer?1:.859)*(.99+.024*r());delay=outer?0:.103;
      gravity=.034;color=outer?0:1;trail=7;scatter=.004;
    }else if(mode===2){
      color=j%4===0?2:j%3===0?0:1;
      if(color===2){delay+=.21;speed*=.436}
      gravity=.046;trail=12;lifetime*=.89;
    }else if(mode===3){
      const b=Math.floor(j/10)*TAU/12+.162;
      x=cos(b)+(r()-.5)*.131;y=sin(b)+(r()-.5)*.108;
      speed*=.61+.45*r();gravity=.107;trail=25;scatter=.024;
      color=j%10===1?2:(j%3===1?1:0);
    }else if(mode===4){
      trail=10;speed*=.81;color=0;gravity=.038;
      snap=.54+.49*r();lifetime=snap+.89;
    }else if(mode===6){
      // Parametric double heart, drawn from the cusp outwards.
      const outside=j<106,angle=outside?TAU*j/106:TAU*(j-106)/56;
      x=sin(angle)**3;
      y=(13*cos(angle)-5*cos(2*angle)-2*cos(3*angle)-cos(4*angle)+2)/16;
      speed=(outside?1:.6)*(.988+.027*r());
      delay=outside?.014:.178;trail=11;scatter=.004;
      color=outside?(j%6===0?1:0):2;
      gravity=.022;lifetime=1.83+.294*r();
    }else if(mode===7){
      // Six radial axes, each with two pairs of forked ice crystals.
      const ray=Math.floor(j/33)*TAU/6+.125,k=j%33;
      const branch=k-13,level=branch<10?.49:.72;
      const len=k<13?.078+k*.076:level+.038*(branch%5+1);
      const off=k<13?0:((branch%10)<5?-1:1)*.046*(branch%5+1);
      x=cos(ray)*len-sin(ray)*off;
      y=sin(ray)*len+cos(ray)*off;
      speed=1;delay=.05*len;trail=6;scatter=.003;
      color=k===12||k%5===1?2:k<13?0:1;
      gravity=.026;lifetime=1.46+.36*r();
    }else{
      const b=j*TAU/count;
      if(j%3===1){speed=.65+.12*r();x=cos(b);y=sin(b);color=1;delay+=.2}
      else if(j%3===2){speed=.34+.075*r();color=2;delay+=.32;}
      else {x=cos(b);y=sin(b);speed=1.08}
      trail=19;gravity=.064;
    }
    stars.push({x:x*speed,y:y*speed,color,gravity,lifetime,delay,trail,snap,scatter,wobble,seed:r()});
  }
  return stars;
}
const shells=palettes.map((_,i)=>shell(i));

function starfield(scene,env,renderer){
  const max=56000,geo=new T.BufferGeometry();
  const vertices=new T.BufferAttribute(new Float32Array(max*3),3).setUsage(T.DynamicDrawUsage);
  const colors=new T.BufferAttribute(new Float32Array(max*4),4).setUsage(T.DynamicDrawUsage);
  geo.setAttribute('position',vertices);geo.setAttribute('tint',colors);
  const mat=new T.ShaderMaterial({
    uniforms:env,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float height,aspect;
      attribute vec4 tint;varying vec4 v;
      void main(){
        gl_PointSize=max(1.,height*position.z*mix(.745,1.,smoothstep(.43,1.,aspect)));
        gl_Position=vec4(2.*position.x/aspect,position.y*2.-1.,.999,1.);
        v=tint;
      }`,
    fragmentShader:`
      varying vec4 v;
      void main(){
        vec2 q=gl_PointCoord-.5;
        float r2=dot(q,q);
        gl_FragColor=vec4(v.rgb,v.a*(.76*exp(-24.*r2)+.32*exp(-12.*r2)));
      }`
  });
  const points=new T.Points(geo,mat);points.frustumCulled=false;
  // Keep the sparks separate from the stationary landscape. The same light
  // pass supplies both the full-resolution sky and a broken reflection.
  const lights=new T.Scene(),camera=new T.Camera();
  lights.add(points);
  const texture=new T.WebGLRenderTarget(1,1,{depthBuffer:false,
    minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true});
  const layer=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{fire:{value:texture.texture},waterline:env.waterline,aspect:env.aspect,
      height:env.height,skyNoise:env.skyNoise,moon:env.moon},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.999,1.);}`,
    fragmentShader:`
      uniform sampler2D fire,skyNoise;
      uniform float waterline,aspect,height;
      uniform vec4 moon;
      varying vec2 v;
      void main(){
        float depth=waterline-v.y;
        vec3 c;
        if(depth<0.){
          vec3 stars=textureLod(fire,v,0.).rgb;
          vec3 fringe=textureLod(fire,v,1.65).rgb;
          vec3 halo=textureLod(fire,v,3.36).rgb;
          c=stars+fringe*.43+halo*.62;
          c/=1.+.21*c;
        }else{
          // Frozen capillary ripples split the reflected light into short
          // horizontal streaks. Only the light animates, never the water.
          float span=depth/moon.w;
          if(span>.142)discard;
          vec2 p=vec2(v.x*aspect*29.,log(1.+span*19.)*62.);
          float bands=textureLod(skyNoise,p/256.,0.).r;
          float sparkle=textureLod(skyNoise,(p*vec2(2.9,1.71)+17.)/256.,0.).r;
          float ripple=.71*bands+.29*sparkle;
          vec2 uv=vec2(v.x+(sparkle-.5)*.018/aspect,
            waterline+.067*moon.w+span*3.66+(ripple-.5)*.184);
          float lod=clamp(log2(height*.006),1.3,4.);
          vec3 reflection=textureLod(fire,uv,lod).rgb;
          vec3 haze=textureLod(fire,uv,lod+1.5).rgb;
          c=(reflection*1.43+haze*.65)*(.175+1.06*smoothstep(.31,.84,ripple));
          c*=smoothstep(.002,.012,span)*(1.-smoothstep(.061,.141,span));
        }
        gl_FragColor=vec4(c,1.);
      }`
  }));
  layer.frustumCulled=false;layer.renderOrder=-14;
  scene.add(layer);
  let used=0;
  return {
    dot(x,y,r,c,alpha){
      if(alpha<.007||used===max)return;
      vertices.setXYZ(used,x,y,r);colors.setXYZW(used++,c[0],c[1],c[2],alpha);
    },
    flush(){
      geo.setDrawRange(0,used);layer.visible=used>0;
      if(used){
        for(const a of [vertices,colors]){
          a.clearUpdateRanges();a.addUpdateRange(0,used*a.itemSize);a.needsUpdate=true;
        }
        const h=env.height.value;
        texture.setSize(Math.round(h*env.aspect.value),h);
        const target=renderer.getRenderTarget(),shadows=renderer.shadowMap.enabled;
        renderer.shadowMap.enabled=false;
        renderer.setRenderTarget(texture);
        renderer.render(lights,camera);
        renderer.setRenderTarget(target);
        renderer.shadowMap.enabled=shadows;
      }
      used=0;
    }
  };
}

export function winterSky(scene,env,renderer,ambientShow=false){
  const {dot,flush}=starfield(scene,env,renderer);
  const show=fireworks(env);
  const white=[1,.96,.82],ice=[.38,.78,1],gold=[1,.46,.117];
  const taps=[];
  let next=0,finale=-100;
  function burst(x,y,t,finish=false,ignited=false){
    if(t===null){show.reset();taps.length=0;next=0;finale=-100;response=null;env.wake.value.set(0,-100);return}
    if(!finish&&!ambientShow){show.aim(x,y,t);return}
    if(finish)finale=t;
    const a=bearing(env,x);
    taps.push({a,y:Math.max(.586,Math.min(.889,1-y)),born:t+(ignited?0:.42),mode:finish?5:next++%6,ignited});
    if(taps.length>6)taps.shift();
  }
  // A tap lights the selected houses. Track the launch site in the same
  // angular space as the roofs, including during touch rotation.
  let response=null;
  burst.shore=(x,now)=>{
    const a=bearing(env,x);
    response={a,start:now,inwards:x>.5?-1:1};
    env.wake.value.set(a,now);
  };
  function overVillage(a,mode,age,radius,level,altitude,offset){
    if(age<-.66||age>3.55)return;
    const x=projectedX(env,a);
    if(Math.abs(x)>.5*env.aspect.value+radius*1.6)return;
    const m=env.moon.value;
    const cx=x+offset;
    // Leave the moon unobscured even when a narrow screen puts it above
    // the left-hand village. Use the lunar bearing, so the apex stays fixed.
    const apex=altitude+.032*env.pitch.value;
    const room=m.z+radius*1.18;
    const dx=Math.abs(m.x-cx);
    const cy=dx<room?Math.min(apex,m.y-Math.sqrt(room*room-dx*dx)):apex;
    bloom(mode,cx,cy,age,radius,level,false,x);
    const strength=level*(.81*exp(-Math.abs(age-.06)*5)+.47*smooth(age,-.09,.18)*(1-smooth(age,.32,1.81)));
    const tint=palettes[mode][0],shine=env.shoreGlow.value;
    if(strength>Math.max(shine.x,shine.y,shine.z))shine.set(tint[0]*strength,tint[1]*strength,tint[2]*strength,a);
  }
  function bloom(mode,cx,cy,age,span,level,ignited=false,baseX=cx+(cx<0?1:-1)*.34*span,theme=0){
    if(age<-.62||age>3.55)return;
    const colors=themes[theme]||palettes[mode];
    if(!ignited&&age<.34){
      for(let j=0;j<73;j++){
        const k=j/72,t=age-k*.327;
        if(t<-.61||t>0)continue;
        const f=-t/.61;
        const x=cx+(baseX-cx)*f+span*(.017*sin(f*16.)+k*.068*sin(j*47.));
        const y=cy-(cy-env.waterline.value-.011)*f*(.36+.64*f);
        dot(x,y,j===0?.011:.0044,gold,level*(1-k)*(.48+.47*cos(j*28.7))*1.32);
        if(j===0){dot(x,y,.029,gold,.36*level);dot(x,y,.008,white,1.5*level)}
      }
    }
    if(age<0)return;
    dot(cx,cy,span*(.91+age*.39),colors[0],level*.285*exp(-age*4.3));
    dot(cx,cy,.041+age*.052,white,level*1.07*exp(-age*10));
    const visible=level*smooth(age,0,.125);
    const sparks=shells[mode];
    for(let j=0;j<sparks.length;j++){
      const s=sparks[j],u=age-s.delay;
      if(u<0||u>s.lifetime+.28)continue;
      const c=colors[s.color];
      const tail=mode===0?.932:mode>=6?.182:mode===1?.264:mode===3?.679:.513;
      const decay=1-smooth(u,s.lifetime*.36,s.lifetime+.19);
      const alpha=visible*decay*(.77+.27*s.seed);
      if(alpha<.004)continue;
      const ember=c;
      for(let k=0;k<s.trail;k++){
        const v=k/s.trail,t=u-v*tail;
        if(t<0||t>s.lifetime)continue;
        if(s.snap&&t>s.snap)continue;
        const travel=1-exp(-2.76*t);
        const stir=s.scatter*v*sin(j+t*17+k*2);
        const x=cx+span*(travel*s.x+.044*t*t+stir+.009*sin(t*5.+s.wobble));
        const y=cy+span*(travel*s.y-s.gravity*t*t*2.23-stir*.53);
        const shimmer=.737+.263*sin(s.wobble*8.+t*16.+k);
        const color=k===0&&j%9===0?white:ember;
        const gain=k===0?1.86:k===1?.84:.537*(1-v)*(1-v*.89);
        dot(x,y,k===0?.0055+.0013*s.seed:.0043-.0015*v,color,gain*alpha*shimmer*smooth(t,0,.080));
        if(k===0&&j%4===0)dot(x,y,.018,c,alpha*.168);
      }
      if(s.snap&&u>s.snap){
        const since=u-s.snap,travel=1-exp(-2.76*s.snap);
        const dx=travel*s.x+.044*s.snap*s.snap,dy=travel*s.y-s.gravity*s.snap*s.snap*2.23;
        for(let k=0;k<8;k++){
          const v=since-.016*k;
          if(v<0)continue;
          const a=k*2.4+s.wobble,r=.19*(1-exp(-5*v));
          const strength=visible*(1-smooth(v,.11,.69))*(.71+.4*cos(21*v+j));
          dot(cx+span*(dx+cos(a)*r),cy+span*(dy+sin(a)*r-.15*v*v),
            .0054,k%3?colors[1]:colors[2],strength);
        }
      }
    }
  }

  function meteor(t,index){
    const duration=index?1.37:1.61,u=t/duration;
    if(u<0||u>1.78)return;
    const aspect=env.aspect.value;
    const span=index?.77:1.16,width=index?.0033:.008;
    const center=index===1?.08:index===2?-.18:0;
    const top=index===1?1.021:index===2?.983:.968;
    const fall=(index===2?.21:index===1?.282:.372)*Math.min(1,aspect*.86);
    const count=index?222:610,shrink=index?.52:1;
    for(let j=0;j<count;j++){
      const f=j/count;
      const v=u-.69*f;
      if(v<0||v>1.02)continue;
      const x=aspect*(center+span*(.5-v));
      const y=top-fall*(.77*v+.23*v*v);
      const power=(1-smooth(v,.78,1.02))*smooth(v,.005,.138);
      const bend=.0039*f*f*cos(f*33.-t);
      const alpha=(1-f)**2*power*shrink;
      dot(x,y+bend,width*(1-.85*f),f<.067?white:ice,1.2*alpha);
      dot(x,y+bend,width*(4.6-3.35*f),ice,.119*alpha);
      if(j%3===0){
        const seed=Math.sin(833.19*j);
        const d=seed*f*(index?.017:.044)-.031*f*f;
        dot(x+.013*f*cos(j*7),y+d,.0026+.0022*(1-f),j%9?ice:white,
          (1-f)*power*shrink*(.64+.43*sin(t*27+j)));
      }
      if(!j){
        dot(x,y,.114*shrink,ice,.93*power);
        dot(x,y,.041*shrink,white,1.97*power);
        dot(x,y,.014*shrink,white,2.1*power);
        for(let k=1;k<21;k++){
          for(const side of [-1,1]){
            dot(x+side*k*.00047*shrink,y+side*k*.00167*shrink,.0038,white,(1-k/21)**2*power);
          }
        }
      }
    }
  }
  burst.draw=()=>{
    const aspect=env.aspect.value,time=env.time.value,now=env.clock.value,age=now-finale;
    const ratio=Math.min(1,aspect*.987),wide=smooth(aspect,.69,1.39);
    // Give the wishing star room while the automatic display continues softly.
    const quiet=age<0?1:smooth(age,3.27,4.2);
    env.shoreGlow.value.set(0,0,0,0);
    const elapsed=response?now-response.start:Infinity;
    if(elapsed>5)response=null;
    if(ambientShow&&quiet>.005){
      const active=Math.floor((time+1.58)/4.16);
      const ambient=quiet*(1-smooth(elapsed,0,.41)+smooth(elapsed,3.55,4.64));
      for(let n=active-1;n<=active;n++){
        const r=rand(49106+n*283533142);
        const side=n%2?1:-1;
        const site=quay(env,side,(r()-.5)*.023);
        const altitude=(side<0?.688:.747)+r()*.04+.041*(1-wide);
        const size=(side<0?.092:.119)+.024*r();
        overVillage(site,[2,4,3,0,1,5][((n%6)+6)%6],time+.93-n*4.16,
          size*ratio,.763*ambient,altitude,-side*.018*ratio);
      }
    }
    if(response&&quiet>.005){
      const {a,inwards}=response;
      const room=Math.min(1,aspect);
      overVillage(a,0,elapsed-.68,.104*room,quiet*1.04,.729,.029*room*inwards);
      overVillage(a,2,elapsed-1.38,.075*room,quiet*.88,.803,.103*room*inwards);
    }
    for(let i=taps.length-1;i>=0;i--){
      const shot=taps[i],elapsed=now-shot.born;
      if(elapsed>3.55){taps.splice(i,1);continue}
      const x=projectedX(env,shot.a);
      if(Math.abs(x)>aspect*.5+.29)continue;
      bloom(shot.mode,x,shot.y,elapsed,.147*Math.min(1,aspect*1.3),1.135,shot.ignited);
    }
    // Wishes still cross the sky above a quieter chorus.
    show.draw(now,bloom,.42+.58*quiet);
    if(age>.84&&age<5){
      meteor(age-.91,0);meteor(age-1.58,1);meteor(age-2.02,2);
    }
    flush();
  };
  burst.show=show;
  return burst;
}
