import * as T from 'three';
import {add} from './kit.js';
import {horizon,skyShader,skyProjection} from './horizon.js';
import {valley} from './valley.js';
import {ornaments} from './ornaments.js';
export const noiseGLSL=`
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
 vec2 f=fract(p),i=floor(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float fbm(vec2 p){
 float a=.5,v=0.;
 for(int i=0;i<5;i++){
   v+=a*noise(p);p=mat2(1.68,1.22,-1.22,1.68)*p+3.17;a*=.5;
 }
 return v;
}`;

export async function landscape(scene,env,actions,renderer,stage){
  horizon(env);
  await stage(82);
  actions.moonIndex=0;actions.moon=-100;actions.lastPhase=.94;
  const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:env,depthWrite:false,depthTest:false,
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}`,
    fragmentShader:noiseGLSL+skyShader
  }));
  sky.frustumCulled=false;sky.renderOrder=-100;
  const drawValley=valley(scene,sky,env,renderer);
  await stage(83);

  const floorGeo=new T.PlaneGeometry(32,32,300,300);
  floorGeo.rotateX(-Math.PI/2);
  const pos=floorGeo.attributes.position;
  function hill(x,z){
    const r=Math.hypot(x,z),w=Math.min(1,Math.max(0,(r-1.69)*1.6));
    const drift=-2.265+w*(.047*Math.cos(z*2.1+x*1.33)+.072*Math.sin(x*2.41-Math.cos(z*2.95))+.011*Math.sin(x*8.31+z*3.8)+.009*Math.sin(x*13.+z*10.))
       + (.04+.027*Math.cos(7*Math.atan2(z,x)))*Math.exp(-((r-1.69)**2)*29)
       + .057*Math.exp(-((x+2.291)**2+(z-.855)**2)*5)
       + .164*Math.exp(-((x+.361)**2+(z-1.702)**2)*3.9)+.152*Math.exp(-((x-.884)**2+(z-1.678)**2)*4.3);
    const seat=Math.hypot(x+2.55,z-.16);
    return -2.224+(drift+2.224)*T.MathUtils.smoothstep(seat,.69,1.08);
  }
  for(let i=0;i<pos.count;i++)pos.setY(i,hill(pos.getX(i),pos.getZ(i)));
  floorGeo.computeVertexNormals();
  await stage(84);
  const {contact,animate}=ornaments(scene,hill,actions,env.lampTint.value);
  const ground=new T.ShaderMaterial({uniforms:{...env,contact:{value:contact}},transparent:true,
    vertexShader:`varying vec3 pt,n;void main(){pt=position;n=normal;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}`,
    fragmentShader:`
    varying vec3 pt,n;uniform float flare;uniform sampler2D contact;uniform vec3 lampTint;
    ${noiseGLSL}
    void main(){
      vec2 p=pt.xz;float r=length(p);
      float grain=hash(floor(p*236.));
      vec3 N=normalize(n+vec3(noise(p*12.)-.5,0.,noise(p*16.)-.5)*.12);
      vec3 col=mix(vec3(.223,.424,.706),vec3(.813,.912,1.),.17+.77*dot(N,normalize(vec3(-.74,1.,.29))));
      col+=vec3(.084,.052,0.)*(fbm(p*2.2)-.46)*1.8;
      col*=.30+.7*smoothstep(1.60,2.07,r);
      col+=vec3(.012,.039,.087)*exp(-pow(length(p-vec2(-1.81,.81))*.51,2.));
      col+=vec3(.015,.023,.043)*flare;
      col+=lampTint*.22*exp(-dot(p-vec2(2.59,-.37),p-vec2(2.59,-.37))*1.33);
      col+=.034*(grain-.5)+.19*step(.999,grain);
      col*=1.-.261*smoothstep(1.64,6.,r);
      float shadow=texture2D(contact,vec2(.5)+p/10.).a;
      col*=mix(vec3(1.),vec3(.19,.31,.54),shadow);
      float depth=dot(p,normalize(cameraPosition.xz));
      gl_FragColor=vec4(col,smoothstep(-5.5,-.91,depth));
    }`
  });
  add(scene,floorGeo,ground).renderOrder=-7;
  return {animateSnowbank(time){skyProjection(env,actions);animate(time)},drawValley};
}

