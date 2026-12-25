import * as T from 'three';

// Static star field, polar lights and lunar relief above the 3D landscape.
export function horizon(env){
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
uniform float aspect,turn,pitch,phase,height;
uniform float waterline;
uniform vec3 lampTint;
uniform vec4 moon;
uniform sampler2D lunar,skyNoise;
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
  float blink=.75+.15*cos(rank*3541.);
  float g=exp(-r*47.)+.127*exp(-r*11.);
  if(freq<25.)g+=.42*exp(-min(d.x,d.y)*168.-r*11.);
  vec3 frost=mix(vec3(.62,.79,1.),vec3(1.,.87,.69),pow(hash(cell+73.),3.));
  return frost*g*blink*smoothstep(threshold,1.,rank);
}
vec3 northern(float az,float y,float layer){
  float drift=layer*17.44;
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

void main(){
  vec2 p=vec2((v.x-.5)*aspect,v.y);
  float angle=atan(.57*p.x/moon.w);
  float az=turn+angle;
  az=atan(sin(az),cos(az));
  float y=p.y-pitch*.032;
  float horizon=waterline-pitch*.032;
  vec2 plane=vec2(az*1.75,y);
  float milky=exp(-abs(y-.82-.305*cos(az*4.-.92))*9.);
  float cloud=veils(vec2(az*7.,y*5.6));
  vec3 col=mix(vec3(.013,.031,.088),vec3(.123,.298,.498),1.-smoothstep(.42,1.,y+.091*(cloud-.5)));
  col+=vec3(.118,.142,.188)*exp(-abs(y-horizon-.086)*8.);
  col+=vec3(.044,.063,.105)*(cloud-.35)*2.;
  col+=vec3(.068,.089,.135)*milky*veils(plane*vec2(29.,57.));
  col+=stars(plane,17.,.87)*1.54+stars(plane,51.,.61)*.931+stars(plane,116.,.66)*(.35+.69*milky);
  col+=(northern(az,y,0.)+northern(az+.19,y,1.))*.48;
  float atmosphericHaze=exp(-abs(y-(horizon+.061))*30.);
  col=mix(col,vec3(.105,.205,.286),atmosphericHaze*.12);
  col=moonlight(col,p);
  gl_FragColor=vec4(col+hash(gl_FragCoord.xy)*.004,1.);
}`;
