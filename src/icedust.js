import * as T from 'three';

// A single screen-space particle pass for defocused lights, sharp snow and
// tiny four-point glints. Motion is measured in seconds at any frame rate.
export function iceDust(uniforms){
  const geo=new T.BufferGeometry(),seeds=[];
  let seed=8233;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
  for(let i=0;i<371;i++)seeds.push(rand(),rand(),rand());
  geo.setAttribute('position',new T.Float32BufferAttribute(seeds,3));
  const material=new T.ShaderMaterial({
    uniforms,transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float height,aspect,iceTime,progress;
      varying float strength,phase;
      varying vec3 color;
      flat varying int kind;
      void main(){
        int id=gl_VertexID;
        kind=id<21?0:id<85?1:id<113?2:3;
        float t=iceTime,seed=position.z;
        float u=position.x+.024*sin(t*(.34+seed*.45)+position.y*23.);
        float speed=kind==0?.019:kind==1?.008:.045+seed*.079;
        float v=fract(position.y-t*speed);
        float size=min(aspect,1.)*height;
        float twinkle=.5+.5*sin(1.97*t+seed*134.);
        phase=4.*seed+.27*t;
        gl_Position=vec4(2.*u-1.,2.*v-1.,.5,1.);
        float d=length((vec2(u,v)-.5)*vec2(aspect,1.))/min(aspect,1.);
        float fade=mix(.12,1.,smoothstep(.13,.36,d));
        strength=fade*smoothstep(0.,.081,min(v,1.-v))*(1.-smoothstep(.26,1.82,progress));
        color=mix(vec3(.48,.94,1.),vec3(.99,.77,.67),pow(seed,4.));
        if(kind==0){
          gl_PointSize=size*(.021+.092*seed);strength*=.057+.088*twinkle;
        }else if(kind==1){
          gl_PointSize=size*(.019+.038*seed);strength*=.15+1.08*pow(twinkle,5.);
        }else if(kind==2){
          gl_PointSize=size*(.021+.068*seed);strength*=.393+.423*twinkle;
        }else{
          gl_PointSize=max(2.,size*(.003+.012*seed*seed));strength*=.43+.51*twinkle;
        }
      }`,
    fragmentShader:`
      uniform sampler2D flake;
      varying float strength,phase;
      varying vec3 color;
      flat varying int kind;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=length(p);
        if(r>1.)discard;
        float a=exp(-r*r*5.);
        if(kind==0)a=.53*(1.-smoothstep(.59,.93,r))+.34*exp(-abs(r-.68)*17.);
        if(kind==1)a+=exp(-min(abs(p.x),abs(p.y))*47.)*pow(1.-r,1.63);
        if(kind==2){
          vec2 uv=mat2(cos(phase),-sin(phase),sin(phase),cos(phase))*p*.5+.5;
          a=texture2D(flake,uv).a;
        }
        gl_FragColor=vec4(color,a*strength);
      }`
  });
  const dust=new T.Points(geo,material);
  dust.frustumCulled=false;
  return dust;
}
