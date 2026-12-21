import * as T from 'three';
import {texture} from './kit.js';
import {flake} from './crystal.js';
import {noiseGLSL} from './landscape.js';
import frostMap from './hoarfrost.jpg';
import {snowJewel} from './flakeGem.js';
import {iceDust} from './icedust.js';

// The film holds on the title. In the interactive version a tap ends that hold.
export const titleHold=1.8, localThaw=4.2, fullThaw=6.3;
export const revealEnd=titleHold+localThaw+fullThaw;
export const liveAt=.94;

function greeting(){
  const tex=texture(2048,384,(c,w,h)=>{
    c.textAlign='center';c.textBaseline='middle';
    c.font='italic 199px Georgia, "Times New Roman", serif';
    const gradient=c.createLinearGradient(0,88,0,298);
    gradient.addColorStop(0,'#d6f8ff');gradient.addColorStop(.51,'#fffeee');gradient.addColorStop(.94,'#a3d5ff');
    c.fillStyle=gradient;c.shadowColor='#80ceff';c.shadowBlur=31;
    c.fillText('Merry Christmas',w/2,193);
    c.shadowBlur=2;c.shadowColor='#dbfbff';c.fillText('Merry Christmas',w/2,193);
  });
  tex.colorSpace=T.NoColorSpace;return tex;
}
const vertexShader=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.5,1.);}`;
function screenPass(uniforms,source){
 const mesh=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms,vertexShader,
 fragmentShader:'varying vec2 v;uniform sampler2D original;uniform vec2 pixel;'+source}));
 mesh.frustumCulled=false;return mesh;
}
export function finish(renderer,env){
  const frost=new T.Texture();
  const image=new Image();image.src=frostMap;
  const ready=image.decode().then(()=>{frost.image=image;frost.needsUpdate=true});
  const snowflake=texture(384,384,c=>{
    c.shadowColor='#b6ffff';c.shadowBlur=12;flake(c,192,192,164,0,1,4);
    c.shadowBlur=0;flake(c,192,192,158,0,.8,4);
  });
  const uniforms={...env,pixel:{value:new T.Vector2()},original:{value:null},small:{value:null},frost:{value:frost},titleArt:{value:greeting()},progress:{value:-1},origin:{value:new T.Vector2(.5,.5)},flake:{value:snowflake},iceTime:{value:0}};
  const dust=iceDust(uniforms),gem=snowJewel(uniforms);
  dust.add(gem);
  const small=new T.WebGLRenderTarget(1,1,{depthBuffer:false,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true});
  const camera=new T.Camera();
  const iceField=new T.WebGLRenderTarget(1,1,{depthBuffer:false});
  uniforms.field={value:iceField.texture};
  const fieldPass=screenPass(uniforms,`
    uniform float aspect;
    ${noiseGLSL}
    void main(){
      vec2 q=(v-.5)*vec2(aspect,1.)/min(aspect,1.);
      gl_FragColor=vec4(fbm(q*5.8+.13),fbm(q*101.),fbm(q*19.2),1.);
    }`);
  const down=screenPass(uniforms,`
  void main(){
    vec2 d=pixel*.997;
    gl_FragColor=(texture2D(original,v-d)+texture2D(original,v+d)+texture2D(original,v+d*vec2(-1,1))+texture2D(original,v+d*vec2(1,-1)))*.25;
  }`);
  const post=screenPass(uniforms,`
  uniform sampler2D small,frost,titleArt,field,flake;
  uniform float time,aspect,progress,flare,iceTime,height;
  uniform vec2 origin;
  ${noiseGLSL}
  void main(){
    vec2 p=(v-.5)*vec2(aspect,1.);
    vec3 base=texture2D(original,v).rgb;
    vec3 mid=textureLod(small,v,1.5).rgb;
    vec3 soft=textureLod(small,v,3.2).rgb;
    vec3 col=base+(max(mid-.56,vec3(0.))*.21+max(soft-.51,vec3(0.))*.17)*(1.-base*.72);
    col=mix(col,mid,.034);
    float dist=length(p);
    col=mix(col,vec3(dot(col,vec3(.25,.58,.17))),.084)*vec3(.924,.984,1.052);
    col*=1.-.139*smoothstep(.45,1.09,dist);
    if(progress>=0.){
      float local=smoothstep(0.,1.,progress);
      float thaw=clamp(progress-1.,0.,1.);
      float spread=smoothstep(0.,1.,thaw)*(.61+.39*thaw);
      vec2 frame=vec2(aspect,1.);
      float scale=min(aspect,1.);
      vec2 q=p/scale;
      vec3 terrain=texture2D(field,v).rgb;
      float broad=terrain.r;
      float grain=hash(gl_FragCoord.xy);
      float speck=terrain.g;
      vec2 uv=aspect<1.?v.yx:v;
      float border=smoothstep(.21,.614,length(uv-.5));
      vec3 veins=texture2D(frost,uv).rgb;
      float crystals=veins.r*.49+veins.g*.31+veins.b*.20;
      float pulse=sin(iceTime*.62+q.x*6.1+q.y*2.4+terrain.b*2.16);
      float ray=.5+.5*cos(iceTime*.71+5.*q.x-2.3*q.y+.82*broad);
      float light=pow(ray,6.);
      float sheen=exp(-abs(.37+sin(iceTime*.49+3.4*q.x-1.73*q.y)+.49*terrain.b)*8.7);
      vec2 refraction=(terrain.br-.5)*.107*scale/frame;
      vec3 behind=textureLod(small,v+refraction,4.64).rgb;
      vec3 tint=mix(vec3(.009,.042,.154),vec3(.135,.41,.731),broad);
      vec3 ice=mix(tint,behind*vec3(.45,.747,1.18),.45);
      ice+=vec3(.012,.117,.156)*light+vec3(.048,.197,.237)*sheen*(.115+border);
      ice+=vec3(.083,.138,.206)*border+vec3(.124,.158,.175)*smoothstep(.62,.97,terrain.b)*border;
      ice*=1.-.462*exp(-dot(q,q)*8.);
      float glisten=pow(.5+.5*sin(14.*(q.x+q.y)+terrain.b*3.6-iceTime*1.17),6.);
      ice+=vec3(.453,.806,.987)*crystals*(.452+.31*speck+.136*pulse+.73*sheen+.31*light);
      ice+=vec3(.603,.816,.971)*veins.b*glisten*.52;
      ice+=vec3(.109,.124,.16)*(veins.g-veins.r);
      ice+=.012*(grain-.5)+.017*(speck-.5);
      ice+=vec3(.66,.94,1.)*smoothstep(.782,.97,speck)*(.39+.416*pulse);
      float logo=1.-smoothstep(.0,.39,progress);
      float emblemSize=min(1.,aspect*1.18);
      vec2 hub=p/emblemSize-vec2(0.,.106);
      float r=length(hub);
      float a=atan(hub.y,hub.x);
      float t=iceTime*.145+.071*sin(.631*iceTime)+.16;
      float outer=abs(r-.109);
      float fine=abs(r-.1153);
      float points=.5+.5*cos(60.*(a-t));
      float ornament=exp(-outer*674.)*(.071+.33*pow(points,8.));
      ornament+=.179*exp(-fine*1043.)*smoothstep(.55,.94,cos(6.*(a-t)));
      ornament+=exp(-abs(r-.087)*75.)*.049;
      float glint=0.;
      for(int k=0;k<6;k++){
        float angle=float(k)*1.04719755+t;
        vec2 d=abs(hub-.0952*vec2(-sin(angle),cos(angle)));
        float sparkle=.5+.5*sin(iceTime*2.01+2.62*float(k));
        glint+=sparkle*(exp(-length(d)*228.)+.6*exp(-min(d.x,d.y)*2126.-length(d)*126.));
      }
      ice+=logo*vec3(.682,.917,1.)*(ornament+glint);
      ice+=logo*vec3(.185,.555,.849)*exp(-r*r*154.)*(.57+.12*cos(iceTime*1.48));
      vec2 art=(p/emblemSize+vec2(0.,.068))*vec2(1.,2048./384.)/.758+.5;
      vec4 label=texture2D(titleArt,art);
      ice=mix(ice,label.rgb,label.a*logo);
      // The first pool stays misted. Grow in short-edge units so tapping a
      // corner on a phone gives the same initial radius as tapping the centre.
      vec2 delta=(v-origin)*frame/scale;
      float d=length(delta);
      float irregular=(broad-.5)*.23+(speck-.5)*.063+(grain-.5)*.009;
      float edge=d+irregular*smoothstep(0.,.15,d);
      float reach=length(max(origin,1.-origin)*frame)/scale;
      float radius=.216*(.32*progress+.68*local)+spread*(reach+.025-.285);
      float front=radius-edge;
      float open=smoothstep(-.061,.056,front)*smoothstep(0.,.28,progress);
      // During the second phase frost thins everywhere. Patches higher in
      // crystal density linger at the rim while the middle comes into focus.
      float patchTime=.23*(broad-.5)+.066*(speck-.5)-.06*crystals;
      float through=smoothstep(.22,1.,thaw+patchTime);
      open=mix(open,1.,max(through,smoothstep(.88,1.,thaw)));
      float focus=smoothstep(.015,.83,thaw)*smoothstep(-.09,.34,front+.48*spread);
      float blur=(1.-focus)*(1.-smoothstep(.8,1.,thaw));
      float lod=clamp(2.8+log2(scale/(pixel.y*900.))-.85*local-1.85*focus,0.,5.);
      vec2 warp=vec2(speck-.5,broad-.5)*.021*scale/frame;
      vec3 fog=textureLod(small,v+warp*blur,lod).rgb;
      fog=mix(fog,vec3(.56,.78,1.),.23-.15*local+.056*speck);
      float wet=4.*open*(1.-open)*(1.-spread*.83);
      col=mix(ice,mix(col,fog,blur),open);
      vec2 inward=delta/(d+.0003);
      float film=exp(-abs(front-.014)*127.)*smoothstep(.012,.16,progress)*(1.-through);
      float ripple=sin(147.*front+1.8*speck-iceTime*.82)*exp(-abs(front)*32.);
      float fleck=pow(.5+.5*sin(22.*atan(delta.y,delta.x)+speck*6.-iceTime),4.);
      col=mix(col,textureLod(small,v+warp+inward*.013*scale/frame,2.49).rgb,.126*film);
      col+=vec3(.166,.495,.738)*wet*(.151+.267*speck+.18*crystals+.113*ripple);
      col+=vec3(.523,.785,.927)*film*(.182+.29*fleck+.361*max(0.,dot(inward,vec2(-.5,.721))));
      col+=vec3(.09,.24,.31)*exp(-d*d*70.)*smoothstep(0.,.1,progress)*(1.-local);
    }
    gl_FragColor=vec4(col,1.);
  }`);
  let fieldDirty=true;
  function resize(w,h){
    const ratio=Math.min(1,1100/Math.max(w,h));
    iceField.setSize(Math.ceil(w*ratio),Math.ceil(h*ratio));fieldDirty=true;
    uniforms.original.value?.dispose();
    const tex=new T.FramebufferTexture(w,h);
    tex.minFilter=tex.magFilter=T.LinearFilter;
    uniforms.original.value=tex;
    uniforms.pixel.value.set(1/w,1/h);
    small.setSize(Math.ceil(w/4),Math.ceil(h/4));
    uniforms.small.value=small.texture;
  }
  return {resize,ready,draw(progress,origin,refresh,iceTime){
    if(progress>=0&&fieldDirty){
      renderer.setRenderTarget(iceField);renderer.render(fieldPass,camera);
      renderer.setRenderTarget(null);fieldDirty=false;
    }
    uniforms.progress.value=progress;
    uniforms.iceTime.value=iceTime;
    if(origin)uniforms.origin.value.copy(origin);
    if(refresh){
      renderer.copyFramebufferToTexture(uniforms.original.value);
      renderer.setRenderTarget(small);renderer.render(down,camera);renderer.setRenderTarget(null);
    }
    renderer.render(post,camera);
    gem.visible=progress>=0&&progress<.49;
    if(progress>=0&&progress<1.85){
      renderer.autoClear=false;renderer.render(dust,camera);renderer.autoClear=true;
    }
  }};
}
function smooth(a,b,x){
  const f=Math.max(0,Math.min(1,(x-a)/(b-a)));return f*f*(3-2*f);
}
export const duration=34;
export function sequence(t,origin,iceTime=t){
 const elapsed=Math.max(0,t-titleHold);
 const frost=t>=revealEnd?-1:elapsed<localThaw?elapsed/localThaw:1+(elapsed-localThaw)/fullThaw;
 const sceneTime=Math.max(t,titleHold+liveAt*localThaw);
 const g=(center,r)=>Math.exp(-(((sceneTime-center)/r)**2));
 // One continuous orbit. Ease at each end and coast at a constant speed.
 const s=Math.min(1,Math.max(0,(t-13.25)/19.1)),ramp=.16;
 const coast=u=>u<ramp?u*u/(2*ramp):u-ramp*.5;
 const orbit=s<.5?coast(s)/(1.-ramp):1.-coast(1.-s)/(1.-ramp);
 const angle=-.135+Math.PI*2*orbit;
 const storm=g(13.1,1.53)*.22+g(29.1,1.7)*.3;
 const wind=.52*smooth(10.1,15.6,t)+.8*smooth(26.5,31.8,t);
 const zoom=.992+.018*g(12.,3.9);
 return [sceneTime,angle,zoom,storm,wind,.062*Math.sin(.29*sceneTime),.18+.24*g(32.5,1.64),frost,origin,iceTime];
}

