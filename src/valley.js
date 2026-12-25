import * as T from 'three';
import {arm,coast,eye} from './shore.js';
import {ranges} from './terrain.js';
import {settlements} from './settlements.js';

function lake(env,mirror,midline,size){
  const surface=new T.ShaderMaterial({
    uniforms:{...env,mirror:{value:mirror.texture},midline,size},
    vertexShader:`
      varying vec3 point;
      void main(){
        point=position;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 point;
      uniform sampler2D mirror,skyNoise;
      uniform float midline,waterline,aspect;
      uniform vec2 size;
      uniform vec4 moon,shoreGlow;
      float noise2d(vec2 p){return texture2D(skyNoise,(p+.5)/256.).r;}
      void main(){
        vec2 uv=gl_FragCoord.xy/size;
        float r=length(point.xz);
        float az=atan(point.x,-point.z);
        float d=max(.0,(waterline-uv.y)/moon.w);
        // Ripples are anchored to the water surface. Their displacement has
        // no time component, even during a foreground snow shower.
        float depth=max(0.,(1./(r+${arm})-1./${arm+coast})*${(eye/.57).toFixed(5)});
        vec2 field=vec2(az*47.,log(1.+depth*21.)*23.);
        float wave=noise2d(field*vec2(.59,.264));
        float bands=noise2d(field*vec2(1.14,1.06)+wave*.61);
        float flecks=noise2d(field*vec2(3.44,2.86)+bands*.68);
        float shimmer=.55*bands+.45*flecks;
        float spread=1.-exp(-d*27.);
        vec2 delta=vec2((shimmer-.5)*(.0012+.0034*spread)/aspect,
          (.19*wave+.81*bands-.50)*(.0019+.029*spread));
        vec2 coord=vec2(uv.x,2.*midline-uv.y);
        vec3 view=texture2D(mirror,coord+delta,-.13).rgb;
        vec3 light=texture2D(mirror,coord+delta*vec2(.81,1.38),.96).rgb;
        vec3 water=mix(vec3(.035,.097,.177),vec3(.179,.342,.544),spread);
        vec3 col=mix(water,view*vec3(.82,.882,.966),.65-.49*spread);
        float gold=max(light.r-light.b*.93,0.);
        col+=vec3(1.,.547,.164)*gold*(.31+smoothstep(.36,.74,shimmer));
        col+=vec3(.045,.072,.106)*(wave-.44)+vec3(.087,.138,.174)*pow(bands,5.);
        float moonpath=exp(-abs((uv.x-.5)*aspect-moon.x)*12.);
        col+=vec3(.355,.494,.637)*moonpath*pow(shimmer,3.)*(.65+.38*flecks);
        col+=shoreGlow.rgb*exp(-abs(az-shoreGlow.w)*21.)*pow(shimmer,3.)*.89;
        float inlet=.007*sin(az*21.)+.004*cos(az*42.+1.)+.012*(noise2d(point.xz*.6)-.5);
        float frost=smoothstep(.052,.15,d+inlet);
        col=mix(col,vec3(.422,.624,.837),frost);
        gl_FragColor=vec4(col,1.);
      }`
  });
  const shape=new T.CircleGeometry(coast+3,144);
  shape.rotateX(-Math.PI/2);
  return new T.Mesh(shape,surface);
}

// Render the entire landscape at presentation resolution. Reuse that render
// until the camera, an explicit light cue, the moon or the viewport changes.
export function valley(scene,sky,env,renderer){
  const world=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.25,135);
  const still=new T.WebGLRenderTarget(1,1,{samples:Math.min(4,renderer.capabilities.maxSamples)});
  const reflected=new T.WebGLRenderTarget(1,1,{minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true});
  const midline={value:0},size={value:new T.Vector2()};
  const water=lake(env,reflected,midline,size);
  world.add(water,sky);
  const cube=new T.WebGLCubeRenderTarget(256,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
  env.alpineMirror={value:cube.texture};
  const capture=new T.CubeCamera(.25,135,cube);
  capture.position.y=eye;
  settlements(world,env);
  env.horizonReady=ranges(world);
  const plate=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthWrite:false,depthTest:false,
    uniforms:{view:{value:still.texture},aspect:env.aspect,flare:env.flare},
    vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}`,
    fragmentShader:`
      varying vec2 v;
      uniform sampler2D view;
      uniform float aspect,flare;
      void main(){
        vec2 p=vec2((v.x-.5)*aspect,v.y);
        vec3 c=texture2D(view,v).rgb;
        c+=vec3(.216,.109,.07)*flare*exp(-dot(p-vec2(-.29,.29),p-vec2(-.29,.29))*7.);
        gl_FragColor=vec4(c*(1.-.223*smoothstep(.45,1.24,length(p-vec2(0.,.49)))),1.);
      }`
  }));
  plate.frustumCulled=false;plate.renderOrder=-100;
  scene.add(plate);
  let last;
  return ()=>{
    const h=env.height.value,aspect=env.aspect.value,w=Math.round(h*aspect);
    const turn=env.turn.value;
    const lit=env.shoreGlow.value,light=env.lampTint.value,wake=env.wake.value;
    const age=env.clock.value-wake.y;
    const state=[w,h,turn,env.pitch.value,env.phase.value,light.r,light.g,light.b,
      lit.x,lit.y,lit.z,lit.w,age>=0&&age<6.8?age:-1,wake.x];
    if(last&&state.every((v,i)=>v===last[i]))return;
    const target=renderer.getRenderTarget(),shadow=renderer.shadowMap.enabled;
    renderer.shadowMap.enabled=false;
    const focal=env.moon.value.w/.57;
    midline.value=env.waterline.value+focal*eye/(arm+coast);
    cam.aspect=aspect;
    cam.fov=2*Math.atan(.5/focal)*180/Math.PI;
    cam.rotation.y=-turn;
    cam.updateProjectionMatrix();
    // An off-axis lens keeps the horizon level through a full rotation.
    cam.projectionMatrix.elements[9]=1-2*midline.value;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
    if(w!==size.value.x||h!==size.value.y){
      size.value.set(w,h);
      still.setSize(w,h);
      reflected.setSize(Math.ceil(w*.72),Math.ceil(h*.72));
    }
    water.visible=false;
    if(!last){
      // Use the real mountain meshes in the glass, not a second landscape.
      sky.visible=false;
      const alpha=renderer.getClearAlpha();
      renderer.setClearAlpha(0);
      capture.update(renderer,world);
      renderer.setClearAlpha(alpha);
      sky.visible=true;
    }
    cam.position.set(-arm*Math.sin(turn),-eye,arm*Math.cos(turn));
    renderer.setRenderTarget(reflected);
    renderer.render(world,cam);
    water.visible=true;
    cam.position.y=eye;
    renderer.setRenderTarget(still);
    renderer.render(world,cam);
    renderer.setRenderTarget(target);
    renderer.shadowMap.enabled=shadow;
    last=state;
  };
}
