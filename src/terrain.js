import {bitmap} from './resources.js';
import * as T from 'three';
import heights from './relief.png';
import snow from './crags.jpg';
import {arm,coast,eye} from './shore.js';

const turns=24,arc=Math.PI*2/turns;
// A short section of a mountain ring. Sectors share their grids and can be
// culled independently. The GPU displaces the vertices along all three ranges.
function strip(far,near,cols,rows){
  const g=new T.PlaneGeometry(1,1,cols,rows);
  const p=g.attributes.position,uv=g.attributes.uv;
  for(let i=0;i<p.count;i++){
    const t=uv.getX(i)/turns,d=1-uv.getY(i);
    const r=T.MathUtils.lerp(far,near,d),a=t*Math.PI*2;
    p.setXYZ(i,Math.sin(a)*r,0,-Math.cos(a)*r);
    uv.setXY(i,t,d);
  }
  g.computeBoundingBox();
  g.boundingBox.max.y=far*.28;
  g.boundingBox.min.y=-3;
  g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());
  return g;
}

export async function ranges(scene){
  const [elevation,stone]=await Promise.all([heights,snow].map(async url=>{
    const texture=new T.Texture(await bitmap(url,true));
    texture.needsUpdate=true;
    return texture;
  }));
  for(const texture of [elevation,stone]){
    texture.flipY=false;
    texture.colorSpace=T.NoColorSpace;
    texture.wrapS=T.RepeatWrapping;
  }
  elevation.minFilter=T.LinearFilter;
  elevation.generateMipmaps=false;
  stone.anisotropy=4;
  const layers=[[81,58,85,64],[61,39,170,127],[43,30,170,85]];
  layers.forEach(([far,near,w,h],layer)=>{
    const g=strip(far,near,w,h);
    const m=new T.ShaderMaterial({
      uniforms:{relief:{value:elevation},crags:{value:stone},layer:{value:layer},
        lens:{value:new T.Vector3(arm,coast,eye)}},
      side:T.DoubleSide,
      vertexShader:`
        uniform sampler2D relief;
        uniform float layer;
        uniform vec3 lens;
        varying vec2 st;
        varying float altitude;
        void main(){
          float a=atan(-modelMatrix[2].x,modelMatrix[2].z);
          float u=.5+a/6.2831853+uv.x;
          vec2 address=vec2(u+.5/4080.,(layer*128.+.5+127.*uv.y)/384.);
          float height=texture2D(relief,address).r*805.8;
          float distance=length(position.xz)+lens.x;
          // Heights are stored in the units of the original cylindrical lens.
          float y=height*(.57/1480.)*distance+lens.z*(1.-distance/(lens.x+lens.y));
          altitude=y;
          st=vec2(u+.5/8160.,(layer+.008+.984*uv.y)/3.);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x,y,position.z,1.);
        }`,
      fragmentShader:`
        uniform sampler2D crags;
        varying vec2 st;
        varying float altitude;
        void main(){
          if(altitude<0.)discard;
          vec3 rock=texture2D(crags,st,-.34).rgb;
          rock*=vec3(.84,.88,.945);
          vec3 blue=mix(vec3(.15,.273,.47),rock,.81+.19*smoothstep(.6,4.5,altitude));
          gl_FragColor=vec4(blue,1.);
        }`
    });
    for(let i=0;i<turns;i++){
      const sector=new T.Mesh(g,m);
      sector.rotation.y=-i*arc;
      sector.name='Alpine relief '+layer+' / '+i;
      scene.add(sector);
    }
  });
}
