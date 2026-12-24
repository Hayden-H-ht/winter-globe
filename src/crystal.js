import * as T from 'three';
import {TAU,random as rand,texture,add,light,V} from './kit.js';

export function glass(scene,env){
  // A turned glass shell. The inner radius and the rolled lower lip share
  // the same meridian as the outer wall, including at grazing incidence.
  const r=2,inside=1.966,cut=-1.303,steps=142,segments=288;
  const outer=[],inner=[];
  for(let i=0;i<=steps;i++){
    const u=i/steps,theta=(1-u)*Math.acos(cut/r);
    outer.push(new T.Vector2(r*Math.sin(theta),r*Math.cos(theta)));
    const phi=u*Math.acos((cut+.014)/inside);
    inner.push(new T.Vector2(inside*Math.sin(phi),inside*Math.cos(phi)));
  }
  const end=inner.at(-1).x,start=outer[0].x;
  const profile=outer.concat(inner,[new T.Vector2(end+.001,cut-.006),
    new T.Vector2((end+start)/2,cut-.012),new T.Vector2(start-.002,cut-.006),outer[0]]);
  const wall=new T.LatheGeometry(profile,segments);
  const pass={...env,sourceGlass:{value:null},screen:{value:new T.Vector2(1,1)},lens:{value:1}};
  function resize(w,h){
    pass.sourceGlass.value?.dispose();
    const buffer=new T.FramebufferTexture(w,h);
    buffer.magFilter=buffer.minFilter=T.LinearFilter;
    pass.sourceGlass.value=buffer;pass.screen.value.set(w,h);
  }
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:pass,
    vertexShader:`
      varying vec3 wp,N;
      void main(){wp=position;N=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader:`
      varying vec3 wp,N;
      uniform float time,pan,flare,lens,aspect;
      uniform vec2 screen;
      uniform sampler2D sourceGlass,chain,ridgeline;
      float square(float a){return a*a;}
      float lobes(vec2 p,vec2 center,vec2 width,float a){
        float c=cos(a),s=sin(a);
        vec2 d=mat2(c,s,-s,c)*(p-center)/width;
        return exp(-dot(d,d));
      }
      vec3 reflectWorld(vec3 d){
        float angle=atan(d.x,-d.z)+.135;
        float u=fract(.5+angle/6.2831853)*2.;
        vec2 st=vec2((16.+8160.*fract(u))/8192.,
          .5*(floor(u)+clamp(1.-abs(d.y)*2.49,.007,.99)));
        float alpha=textureLod(ridgeline,st,2.9).r;
        vec3 ridge=textureLod(chain,st,2.9).rgb;
        vec3 sky=mix(vec3(.195,.338,.557),vec3(.055,.114,.243),smoothstep(.03,.75,d.y));
        sky+=vec3(.087,.391,.325)*exp(-abs(d.y-.44-.14*sin(8.*angle)-.06*sin(18.*angle))*7.);
        sky=mix(sky,ridge,alpha);
        return mix(sky,vec3(.52,.739,.979),smoothstep(.014,.28,-d.y));
      }
      void main(){
        vec3 ray=normalize(wp-cameraPosition),n=normalize(wp);
        float f=clamp(-dot(n,ray),0.,1.);
        bool rear=dot(wp,N)<0.;
        if(rear||wp.y< -1.3033)discard;
        vec2 uv=gl_FragCoord.xy/screen;
        // Enter the glass, intersect the inner sphere, then return to air.
        // A centre-plane reprojection keeps the face and photos legible.
        vec3 b=refract(ray,n,1./1.493);
        float halfB=dot(wp,b);
        float t=-halfB-sqrt(max(0.,halfB*halfB-dot(wp,wp)+1.966*1.966));
        vec3 hit=wp+b*t;
        vec3 exitRay=refract(b,normalize(hit),1.493);
        float total=1.-smoothstep(.13,.225,f);
        vec3 trace=hit+mix(exitRay,ray,total)*1.16;
        vec3 proj=(viewMatrix*vec4(trace,1.)).xyz;
        vec2 screenUV=.5-.5*proj.xy*lens/(vec2(aspect,1.)*proj.z);
        vec2 normal=(viewMatrix*vec4(n,0.)).xy;
        // Limit refraction near the rim so a roof or mountain cannot
        // stretch into a streak when seen through the curved glass.
        vec2 bend=(screenUV-uv)*vec2(aspect,1.)*.39-normal*.001;
        bend*=.004/(.004+length(bend));
        vec2 sampleUV=uv+bend/vec2(aspect,1.);
        vec3 transmitted=texture2D(sourceGlass,sampleUV).rgb;
        if(f>.31){
          vec2 pixel=1./screen;
          vec2 dx=vec2(pixel.x,0.),dy=vec2(0.,pixel.y);
          vec3 adjacent=texture2D(sourceGlass,sampleUV-dx).rgb+texture2D(sourceGlass,sampleUV+dx).rgb+
             texture2D(sourceGlass,sampleUV-dy).rgb+texture2D(sourceGlass,sampleUV+dy).rgb;
          transmitted+=clamp(transmitted-adjacent*.25,-.113,.118)*.37;
        }
        vec3 reflected=reflectWorld(reflect(ray,n));
        float fres=.038+.962*pow(1.-f,4.);
        float edge=exp(-square((f-.194)*34.));
        float lower=1.-smoothstep(-1.38,-.65,wp.y);
        vec3 tint=mix(vec3(.50,.783,1.),vec3(.98,.79,.68),lower);
        float angle=atan(normal.y,normal.x);
        float band=.69+.225*cos(5.*angle-1.)+.103*sin(12.*angle+pan);
        float caustic=exp(-square((f-.131)*44.))*.776+
                       exp(-square((f-.058)*62.))*.84+
                       exp(-square((f-.255)*39.))*.365;
        float thin=exp(-square((f-.292)*142.))*.19;
        vec3 col=transmitted*mix(vec3(.99,1.,1.),vec3(.71,.91,.996),pow(1.-f,3.));
        col=mix(col,reflected*1.08,.017+fres*.8+total*.104);
        col+=tint*(band*(caustic*.96+thin+.21*edge)+fres*.236);
        col+=vec3(.154,.303,.595)*(.019+.617*exp(-square((f-.273)*7.36)));
        col+=vec3(.293,.146,.064)*lower*lower*(.24+.16*flare);
        vec2 p=normal+vec2(.077*pan,0.);
        // Curved softboxes and fine secondary highlights on the far wall.
        float a=atan(p.y,p.x);
        float strip=exp(-pow(abs((length(p-vec2(-.02,.016))-.857)*47.),1.63))*exp(-pow(abs((a-2.433)*3.1),4.));
        float strip2=exp(-pow(abs((length(p)-.921)*111.),1.42))*exp(-pow(abs((a-.727)*3.74),4.));
        vec2 w=mat2(.78,.626,-.626,.78)*(p-vec2(.49,.649));
        w.y+=.74*w.x*w.x;
        float box=(1.-smoothstep(.132,.159,abs(w.x)))*(1.-smoothstep(.076,.093,abs(w.y)));
        float bars=smoothstep(.003,.008,abs(w.y+.007))*smoothstep(.002,.007,abs(abs(w.x)-.058));
        col+=vec3(.52,.77,1.)*(.48*strip+.65*strip2+.174*box*(.18+.82*bars)+.119*lobes(p,vec2(.48,.65),vec2(.171,.159),.68));
        col+=vec3(.769,.9,1.)*lobes(p,vec2(-.70,.478),vec2(.057,.045),-.614)*(.77+.27*flare);
        col+=vec3(.459,.606,.992)*lobes(p,vec2(-.71,.49),vec2(.18,.17),0.)*.218;
        col+=vec3(.55,.787,1.)*lobes(p,vec2(-.78,-.151),vec2(.022,.219),-.177)*.193;
        col+=vec3(.825,.955,1.)*lobes(p,vec2(.804,-.187),vec2(.016,.127),.18)*.255;
        float lip=exp(-abs(wp.y+1.266)*63.);
        col+=mix(tint,vec3(1.),.45)*lip*.305;
        gl_FragColor=vec4(col,1.);
      }`
  });
  const dome=add(scene,wall,material);
  dome.name='Clear glass • 34 mm double wall';dome.renderOrder=8;
  dome.onBeforeRender=(renderer,scene,cam)=>{
    pass.lens.value=cam.projectionMatrix.elements[5];
    renderer.copyFramebufferToTexture(pass.sourceGlass.value);
  };
  const glints=[];
  for(const [x,y,size,c,k] of [[-1.34,1.102,.483,0xb4dcff,.51],[.96,1.2,.297,0xc0deff,.35],[-.718,1.68,.193,0xdef5ff,.64]]){
    const p=light(scene,x,y,Math.sqrt(4-x*x-y*y)+.026,size,c,k);
    p.renderOrder=9;glints.push([p,x,y,k]);
  }
  return {glints,resize};
}
export function flake(c,x,y,r,rot,alpha=1,levels=3){
  c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha=alpha;c.strokeStyle='#e1faff';
  c.lineCap='round';c.lineWidth=Math.max(.52,r*.035);
  c.beginPath();
  for(let i=0;i<6;i++){
    c.moveTo(0,0);c.lineTo(0,r);
    for(let n=0;n<levels;n++){
      const v=.26+n*(.58/levels);
      const j=r*(.238-.099*n/levels);
      c.moveTo(-j,v*r+j*.886);c.lineTo(0,v*r);c.lineTo(j,v*r+j*.886);
    }
    c.rotate(Math.PI/3);
  }
  c.stroke();c.restore();
}
export function snowfield(scene,env,film=false){
  // Outside snow layers are reserved for the scripted fly-through.
  for(const kind of (film?[0,1,2,3]:[1])){
    const interior=kind===1,far=kind===0;
    const count=film?[5630,1480,623,22][kind]:870;
    const positions=[],other=[];
    for(let i=0;i<count;i++){
      positions.push(rand(),rand(),rand());
      other.push(rand(),rand(),rand());
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.setAttribute('params',new T.Float32BufferAttribute(other,3));
    const flakeTex=texture(128,128,(c)=>flake(c,64,64,60,0,1,4));
    const mat=new T.ShaderMaterial({
      uniforms:{...env,kind:{value:kind},crystal:{value:flakeTex}},
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`
      attribute vec3 params; uniform float time,storm,wind,height,kind,aspect;
      varying float alpha,spin,soft;
      void main(){
        float t=time,seed=params.z;
        float s=position.y;
        vec3 p;
        float size;
        soft=0.;
        if(kind==1.){
          float r=1.905*sqrt(position.x);
          float a=position.z*6.283+sin(seed*43.+t*.83)*.108+wind*(1.34+seed)+t*.056;
          float margin=sqrt(1.96*1.96-r*r),limit=min(1.102,margin);
          float f=fract(s-t*(.026+.047*params.y)+storm*.23+wind*.13);
          p=vec3(r*sin(a),mix(-limit,margin,f),r*cos(a));
          alpha=(.22+.71*seed)*smoothstep(0.,.113,f)*(1.-smoothstep(.9,1.,f));
          size=(.0053+.011*pow(params.x,3.))*(1.+storm*.39);
        }else{
          // Cylindrical fields remain continuous across full revolutions.
          float r=kind==0.?mix(6.8,13.,position.z):mix(2.31,6.65,position.z);
          float phi=6.2831853*position.x;
          float f=fract(s-t*(kind==0.?.012+.048*seed:.039+.081*seed)-.12*wind);
          float drift=.15*sin(t*.51+seed*12.)+.033*t*(1.+seed)+wind*.21;
          phi+=drift/r;
          float ratio=kind==0.?1.83:.85;
          p=vec3(sin(phi)*r,(f-.5)*8.*ratio-.32,cos(phi)*r);
          vec2 forward=normalize(cameraPosition.xz);
          // World space for near snow, softer parallax for distant flakes.
          if(kind==0.){
            p.xz=mat2(forward.y,-forward.x,forward.x,forward.y)*p.xz;
            p.x-=forward.x*1.1*forward.y;
            p.z+=forward.x*forward.x*1.1;
          }
          float depth=dot(p.xz,forward);
          size=(.007+pow(params.x,2.7)*(kind==0.?.029:.072))*ratio;
          alpha=(.29+.62*params.y)*(.79+.21*sin(t*1.9+seed*212.))*smoothstep(2.,2.21,length(p));
          alpha*=smoothstep(0.,.075,min(f,1.-f));
          if(kind==0.)alpha*=.85*(1.-smoothstep(-4.,-1.,depth));
          if(kind==2.){
            soft=position.z*.84;alpha*=.57;
          }
          if(kind==3.){
            alpha*=.62;size=(.19+.32*params.x)*ratio;
            alpha*=.12+.88*smoothstep(1.42,2.1,length(cross(normalize(cameraPosition),p)));
          }
        }
        spin=seed*63.+t*(.56-seed);
        if(kind==3.&&gl_VertexID==0){
          float drift=mod(t+1.,16.);
          vec2 uv=vec2(-min(2.37,aspect*2.)+.315*sin(t*1.16),2.77-.234*drift);
          p.xz=vec2(uv.x*.664+.477,3.59);
          p.y=uv.y*.664-.01;
          size=.33;alpha=.49*smoothstep(0.,.7,drift)*(1.-smoothstep(3.2,5.1,drift));spin=.27*t;
        }
        vec4 mv=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp(size*height*projectionMatrix[1][1]*.5/(-mv.z),1.05,183.);
      }`,
      fragmentShader:`
        uniform sampler2D crystal;uniform float kind;varying float alpha,spin,soft;
        void main(){
          vec2 uv=gl_PointCoord-.5;
          float d=length(uv)*2.;
          float a=mix(1.-smoothstep(.37,1.,d),exp(-d*d*4.96),soft);
          if(kind==3.)a=texture2D(crystal,mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*uv+.5).a;
          gl_FragColor=vec4(.849,.937,1.,a*alpha);
        }`
    });
    const field=new T.Points(geo,mat);
    field.frustumCulled=false;field.renderOrder=far?-9:interior?5:12;scene.add(field);
  }
}
