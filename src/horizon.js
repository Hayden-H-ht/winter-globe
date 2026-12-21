import * as T from 'three';
import range from './chain.jpg';
import ridge from './ridgeline.png';
import harbor from './harbor.png';

// Rows are opposite half-circles of the same 16,320 px panorama. Sixteen
// pixels overlap each end, so even the lower mip levels have a valid edge.
export function horizon(env){
  const loader=new T.TextureLoader();
  const ready=[['chain',range],['ridgeline',ridge],['harbor',harbor]].map(async ([key,url])=>{
    const uniform=env[key]={value:null};
    const map=await loader.loadAsync(url);
    map.flipY=false;
    map.colorSpace=T.NoColorSpace;
    uniform.value=map;
  });
  // A private noise lookup keeps this independent of object placement.
  let state=919335;
  const random=()=>((state=Math.imul(state,1664525)+1013904223)>>>0)/4294967296;
  const field=new Uint8Array(256*256);
  for(let i=0;i<field.length;i++)field[i]=random()*256;
  const flow=new T.DataTexture(field,256,256,T.RedFormat);
  flow.magFilter=T.LinearFilter;flow.minFilter=T.LinearMipmapLinearFilter;
  flow.generateMipmaps=true;flow.wrapS=flow.wrapT=T.RepeatWrapping;flow.needsUpdate=true;
  env.skyNoise={value:flow};
  // Lunar maria and impact basins, in normalized disc space. Pack albedo and
  // surface gradients; phase and earthshine can then change continuously.
  const n=512,albedo=new Float32Array(n*n),height=new Float32Array(n*n);
  const data=new Uint8Array(n*n*4);
  function noise(x,y){
    const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j;
    const l=i&255,r=(i+1)&255,b=(j&255)*256,t=((j+1)&255)*256;
    return ((field[b+l]*(1-fx)+field[b+r]*fx)*(1-fy)+(field[t+l]*(1-fx)+field[t+r]*fx)*fy)/255;
  }
  const basins=[[-.31,.43,.32,.26],[-.57,.13,.27,.41],[-.11,.15,.21,.14],[.3,.34,.19,.17],
    [.43,.1,.21,.18],[.74,.26,.12,.115],[.61,-.12,.13,.16],[.18,-.12,.1,.1],[-.48,-.26,.16,.157]];
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=i/n*2-1,y=j/n*2-1;
    const k=i+j*n;
    const f=noise(i/57,j/57)*.43+noise(i/19,j/19)*.29+noise(i/7,j/7)*.161+random()*.119-.5;
    let m=2;
    for(const [a,b,w,h] of basins)m=Math.min(m,((x-a)/w)**2+((y-b)/h)**2);
    const sea=1-T.MathUtils.smoothstep(m+f*2.13,.59,1.46);
    albedo[k]=.87-.29*sea+f*.5;height[k]=f*(sea?.93:1.51)-.51*sea;
  }
  for(let i=0;i<3800;i++){
    const cx=random()*n,cy=random()*n,r=1+random()**6*11;
    const radius=1.67*r;
    for(let y=Math.max(0,Math.floor(cy-radius));y<Math.min(n,cy+radius);y++){
      for(let x=Math.max(0,Math.floor(cx-radius));x<Math.min(n,cx+radius);x++){
        const d=Math.hypot(x-cx,y-cy)/r,idx=x+n*y;
        const wall=Math.exp(-((d-1)**2)*27);
        height[idx]+=r*.206*(.67*wall-1.42*Math.max(0,1-d*d));
        albedo[idx]+=.103*wall-.037*Math.max(0,1-d);
      }
    }
  }
  for(let i=0;i<n*n;i++){
    data[i*4]=Math.min(255,albedo[i]*255);
    data[i*4+1]=T.MathUtils.clamp(128+(height[i-1]-height[i+1])*94,0,255);
    data[i*4+2]=T.MathUtils.clamp(128+(height[i-n]-height[i+n])*94,0,255);
    data[i*4+3]=255;
  }
  const moon=new T.DataTexture(data,n,n);
  moon.magFilter=T.LinearFilter;moon.minFilter=T.LinearMipmapLinearFilter;
  moon.generateMipmaps=true;moon.needsUpdate=true;
  env.waterline={value:0};
  env.shoreGlow={value:new T.Vector4()};
  env.wake={value:new T.Vector2(0,-100)};
  env.lunar={value:moon};
  env.moon={value:new T.Vector4()};
  env.phase={value:.94};
  return Promise.all(ready);
}

export function skyProjection(env,actions){
  const aspect=env.aspect.value;
  const scale=.62+.38*T.MathUtils.smoothstep(aspect,.48,1.4);
  const t=env.turn.value;
  const m=env.moon.value;
  const axis=Math.atan(Math.min(.56,.312*aspect)*.57/scale);
  const delta=Math.atan2(Math.sin(-axis-t),Math.cos(-axis-t));
  m.x=Math.abs(delta)<1.48?Math.tan(delta)*scale/.57:10+aspect;
  m.y=.82+.035*(1-scale)+.032*env.pitch.value;
  m.z=Math.min(.055,.074*aspect);
  m.w=scale;
  env.waterline.value=.414+.251*(1-scale)+.032*env.pitch.value;
  env.phase.value=T.MathUtils.lerp(actions.lastPhase,[.94,-.05,-1.03,-2.29,2.38][actions.moonIndex],
    T.MathUtils.smoothstep(actions.clock-actions.moon,0,1.83));
}

export const skyShader=`
varying vec2 v;
uniform float time,aspect,turn,pitch,flare,phase,height,clock;
uniform float waterline;
uniform vec4 shoreGlow;
uniform vec2 wake;
uniform vec3 lampTint;
uniform vec4 moon;
uniform sampler2D chain,ridgeline,lunar,skyNoise,harbor;
const float TAU=6.28318530718;
float mist(vec2 uv){return texture2D(skyNoise,(uv+.5)/256.).r;}
float veils(vec2 p){
  mat2 r=mat2(1.62,1.20,-1.20,1.62);
  float a=mist(p)*.52;p=r*p;
  a+=.267*mist(p);p=r*p;
  return a+.14*mist(p)+.073*mist(r*p);
}
vec3 stars(vec2 pos,float freq,float threshold){
  vec2 cell=floor(pos*freq);
  float rank=hash(cell);
  vec2 center=.16+.68*vec2(hash(cell+89.),hash(cell-31.));
  vec2 d=abs(fract(pos*freq)-center);
  float r=length(d);
  float blink=.76+.24*cos(rank*3541.+time*(.68+hash(cell-55.)));
  float g=exp(-r*47.)+.127*exp(-r*11.);
  if(freq<25.)g+=.42*exp(-min(d.x,d.y)*168.-r*11.);
  vec3 frost=mix(vec3(.62,.79,1.),vec3(1.,.87,.69),pow(hash(cell+73.),3.));
  return frost*g*blink*smoothstep(threshold,1.,rank);
}
vec3 northern(float az,float y,float layer){
  // The lower lip hangs in place. A slow change in excitation shimmers
  // along the vertical magnetic field lines without moving the camera.
  float drift=time*.024+layer*17.44;
  float a=az+(y-.75)*(.042+.058*sin(3.*az))+.012*layer;
  float meander=.067*sin(8.*a+.071*sin(drift))+.038*cos(18.*a-1.+layer)+.014*sin(36.*a+.39*layer);
  float fold=.009*sin(a*47.+.22*sin(drift))+.005*cos(a*78.+.39*layer);
  float road=.715+meander+fold+layer*.055;
  float h=y-road;
  float spot=.61+.23*sin(az*17.+drift*.26)+.14*cos(az*7.-drift);
  float silk=.35+.33*mist(vec2(a*123.+drift,layer*6.+drift*.22))+.27*mist(vec2(a*342.-drift,y*1.4+8.*layer));
  silk+=.17*mist(vec2(a*916.+drift,y*.9));
  float lift=.117+.105*mist(vec2(a*19.+drift*.14,drift*.34));
  float ray=exp(-max(0.,h)*1.8/lift)*smoothstep(-.023,.041,h);
  float lip=exp(-abs(h-.009)*46.)*smoothstep(-.022,.004,h);
  float air=exp(-abs(h-.046)*10.5);
  vec3 emerald=mix(vec3(.022,.463,.39),vec3(.067,.315,.492),lampTint.b);
  emerald=mix(emerald,vec3(.52,.19,.49),lampTint.b*lampTint.r*1.4);
  vec3 color=mix(emerald,vec3(.30,.157,.485),smoothstep(.056,.18,h));
  return ((color*(ray+lip*.48)+vec3(.05,.125,.133)*air)*silk*spot)
    *(1.-layer*.49);
}
vec3 moonlight(vec3 col,vec2 p){
  vec2 q=(p-moon.xy)/moon.z;
  float r=length(q);
  col+=vec3(.113,.227,.35)*exp(-r*.62)+vec3(.121,.199,.24)*exp(-max(0.,r-1.)*1.9);
  col+=vec3(.017,.025,.036)*exp(-abs(r-3.82)*2.8);
  if(r<1.094){
    vec3 tex=textureLod(lunar,q*.5+.5,clamp(log2(256./(moon.z*height)),0.,6.)).rgb;
    vec3 N=normalize(vec3(q+(.5-tex.gb)*.44,sqrt(max(0.,1.-r*r))));
    vec3 L=vec3(-sin(phase)*.946,-sin(phase)*.325,cos(phase));
    float lambert=dot(N,L),d=smoothstep(-.036,.11,lambert);
    vec3 glow=vec3(.962,.983,1.)*pow(max(lambert,0.),.24)*.937+.117;
    vec3 shade=vec3(.116,.192,.324)+vec3(.06,.078,.088)*(1.-N.z);
    vec3 disc=mix(shade,glow,d)*(.27+.893*tex.r);
    float aa=max(.008,.8/(height*moon.z));
    col=mix(col,disc,1.-smoothstep(1.-aa,1.+aa,r));
  }
  return col;
}

vec4 mountains(float az,float y,float lod){
  float u=fract(az/TAU+.5)*2.;
  vec2 uv=vec2((16.+8160.*fract(u))/8192.,(floor(u)+clamp(1.-y*1480./768.,.005,.996))*.5);
  return vec4(textureLod(chain,uv,lod).rgb,textureLod(ridgeline,uv,lod).r);
}
void main(){
  vec2 p=vec2((v.x-.5)*aspect,v.y);
  float angle=atan(.57*p.x/moon.w);
  float az=turn+angle;
  az=atan(sin(az),cos(az));
  float y=p.y-pitch*.032;
  float horizon=waterline-pitch*.032;
  float bank=(p.y-waterline)/moon.w;
  float t=time*.02;
  vec2 plane=vec2(az*1.75,y);
  float milky=exp(-abs(y-.82-.305*cos(az*4.-.92))*9.);
  float cloud=veils(vec2(az*7.+t*.15,y*5.6));
  vec3 col=mix(vec3(.013,.031,.088),vec3(.123,.298,.498),1.-smoothstep(.42,1.,y+.091*(cloud-.5)));
  col+=vec3(.118,.142,.188)*exp(-abs(y-horizon-.086)*8.);
  col+=vec3(.044,.063,.105)*(cloud-.35)*2.;
  col+=vec3(.068,.089,.135)*milky*veils(plane*vec2(29.,57.));
  col+=stars(plane,17.,.87)*1.54+stars(plane,51.,.61)*.931+stars(plane,116.,.66)*(.35+.69*milky);
  col+=(northern(az,y,0.)+northern(az+.19,y,1.))*.48;
  float atmosphericHaze=exp(-abs(y-(horizon+.061))*30.);
  col=mix(col,vec3(.105,.205,.286),atmosphericHaze*.22);
  col=moonlight(col,p);
  // The lower slopes remain fully opaque all the way to the quays.
  // The atlas contains two overlapping halves. Explicit LOD avoids a
  // derivative discontinuity where they join in the centre of the frame.
  float lod=clamp(log2(1460./(height*moon.w))-.22,0.,4.);
  if(bank<.53){
    float sx=(az*16320./TAU+.5)/3072.+.5;
    float line=bank*1480.;
    float heave=1.8*sin(az*19.)+1.1*sin(53.*az+1.)+.8*cos(89.*az);
    float depth=(heave-line)/1480.;
    float shoreWidth=1.26/(height*moon.w);
    bool harborZone=abs(az)<.573;
    float pulse=0.;
    if(harborZone){
      float k=clock-wake.y-abs(az-wake.x)*4.7;
      pulse=smoothstep(0.,.47,k)*(1.-smoothstep(1.35,3.9,k))*exp(-abs(az-wake.x)*4.6);
    }
    vec3 land=vec3(.05,.12,.21);
    if(depth<shoreWidth){
      vec4 rock=mountains(az,bank,lod);
      float fog=.068+.158*exp(-abs(bank-.116)*15.);
      vec3 surface=mix(rock.rgb*vec3(.779,.8,.839),vec3(.37,.493,.654),fog);
      // Lit windows and smoke are registered to their individual houses.
      // Only smoke is advected, the roofs and trees never slide.
      if(harborZone && line<190.){
        vec2 port=vec2(sx,(line+.5)/192.);
        float windowLight=textureLod(harbor,port,lod).r;
        float flicker=mist(vec2(az*556.,time*.44+bank*98.));
        surface+=vec3(1.,.618,.238)*windowLight*(.61+.22*flicker+.94*pulse);
        surface+=vec3(.119,.054,.021)*pulse*exp(-abs(bank-.022)*34.);
        vec2 gust=vec2(az*115.,bank*68.-time*.23);
        float smoke=textureLod(harbor,port+vec2((mist(gust)-.5)*.00275,0.),lod+.28).g;
        surface=mix(surface,vec3(.634,.736,.839),smoke*(.097+.21*mist(gust*2.6)));
      }
      surface+=shoreGlow.rgb*exp(-abs(az-shoreGlow.w)*14.)*.076;
      surface+=vec3(.022,.042,.062)*exp(-abs(p.x-moon.x)*5.8);
      land=mix(col,surface,rock.a);
    }
    col=land;
    if(depth> -shoreWidth){
      float d=max(depth,0.);
      float spread=1.-exp(-d*21.);
      // Capillary ripples are shorter and more densely packed in the distance.
      // The blue channel stores only the integrated light at this azimuth.
      vec2 flow=vec2(az*68.,log(1.+d*16.)*58.+time*.29);
      float wind=mist(flow*vec2(.69,.144)+time*.051);
      float ripple=mist(flow+vec2(wind*1.73,time*.14));
      float glint=mist(flow*vec2(2.78,1.7)+vec2(time*.11,wind*3.));
      float speck=.54*ripple+.46*glint;
      vec3 lake=mix(vec3(.052,.118,.199),vec3(.224,.397,.59),spread);
      lake+=vec3(.054,.082,.112)*(wind-.37)+vec3(.089,.127,.157)*pow(ripple,5.);
      lake+=shoreGlow.rgb*exp(-abs(az-shoreGlow.w)*28.)*pow(speck,3.)*.89;
      float moonpath=exp(-abs(p.x-moon.x)*12.)*pow(ripple,3.);
      lake+=vec3(.386,.545,.704)*moonpath*(.64+.46*glint);
      if(harborZone && d<.148){
        float dx=(speck-.5)*(.006+.026*spread)+.004*(wind-.5);
        float light=textureLod(harbor,vec2(sx+dx,(d*1350.+.5)/192.),lod).b;
        float broken=.087+1.17*smoothstep(.37,.78,speck)*(.4+glint);
        lake+=vec3(1.,.641,.294)*light*broken*exp(-d*31.)*(.96+1.36*pulse);
      }
      // A narrow margin of wind-polished ice gives way to the original snow
      // mesh. Keep this edge fixed even when the wave field moves.
      float inlet=.012*sin(az*21.)+.004*cos(az*42.+1.)+.018*(mist(vec2(az*12.,31.))-.5);
      float frost=smoothstep(.041,.151,d+inlet);
      lake=mix(lake,vec3(.431,.636,.837),frost);
      col=mix(land,lake,smoothstep(-shoreWidth,shoreWidth,depth));
    }
  }
  col+=vec3(.216,.109,.07)*flare*exp(-dot(p-vec2(-.29,.29),p-vec2(-.29,.29))*7.);
  col*=1.-.223*smoothstep(.45,1.24,length(p-vec2(0.,.49)));
  gl_FragColor=vec4(col+hash(gl_FragCoord.xy)*.005,1.);
}`;

