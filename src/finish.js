import * as T from 'three';
// The same scene color pass runs under the introduction and after it.
const vertexShader=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.5,1.);}`;
function screenPass(uniforms,source){
 const mesh=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms,vertexShader,
 fragmentShader:'varying vec2 v;uniform sampler2D original;uniform vec2 pixel;'+source}));
 mesh.frustumCulled=false;return mesh;
}

export function finish(renderer,env){
  const uniforms={...env,pixel:{value:new T.Vector2()},original:{value:null},small:{value:null}};
  const small=new T.WebGLRenderTarget(1,1,{depthBuffer:false,minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true});
  const camera=new T.Camera();

  const down=screenPass(uniforms,`
  void main(){
    vec2 d=pixel*.997;
    gl_FragColor=(texture2D(original,v-d)+texture2D(original,v+d)+texture2D(original,v+d*vec2(-1,1))+texture2D(original,v+d*vec2(1,-1)))*.25;
  }`);
  const post=screenPass(uniforms,`

  uniform sampler2D small;uniform float aspect;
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

    gl_FragColor=vec4(col,1.);
  }`);
  function resize(w,h){
    uniforms.original.value?.dispose();
    const tex=new T.FramebufferTexture(w,h);
    tex.minFilter=tex.magFilter=T.LinearFilter;
    uniforms.original.value=tex;
    uniforms.pixel.value.set(1/w,1/h);
    small.setSize(Math.ceil(w/4),Math.ceil(h/4));
    uniforms.small.value=small.texture;
  }

  function draw(){
    renderer.copyFramebufferToTexture(uniforms.original.value);
    renderer.setRenderTarget(small);renderer.render(down,camera);renderer.setRenderTarget(null);
    renderer.render(post,camera);
  }
  return {resize,draw};
}
