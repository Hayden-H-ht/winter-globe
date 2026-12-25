import * as T from 'three';
import {coast,hamlets} from './shore.js';

const tau=2*Math.PI, sin=Math.sin,cos=Math.cos;
const smooth=T.MathUtils.smoothstep;
const xz=(angle,r)=>[r*sin(angle),-r*cos(angle)];
const angleDiff=(a,b)=>Math.atan2(sin(a-b),cos(a-b));
const edge=a=>coast+.135*sin(a*24)+.052*cos(a*61)+.038*sin(a*104);
function terrain(a,r){
  const d=r-edge(a);
  const valley=1+.63*smooth(Math.abs(a),.62,1.18);
  const rolling=.87+.225*sin(a*13+1.3)+.13*cos(a*27-.74)+.082*sin(a*67);
  const drift=.02*sin(83*a+2*d)+.015*sin(117*a-5*d);
  return -.08+.188*smooth(d,-.19,.17)+drift+
    (.17+.044*sin(21*a))*smooth(d,.12,.91)+.243*smooth(d,.94,1.83)
    +valley*rolling*(.30*smooth(d,1.65,3.8)+.86*smooth(d,3.2,6.95));
}

// Layered boughs with individually drooping tips and snow on the upper face.
function spruce(rand){
  const vertices=[],colors=[];
  for(let tier=0;tier<5;tier++){
    const base=.052+.166*tier,reach=.178-.027*tier;
    const ring=[];
    for(let j=0;j<14;j++){
      const a=tau*j/14+tier*1.56;
      const length=reach*(j%2?.65:1)*rand(.87,1.12);
      ring.push([sin(a)*length,base+(j%2?.064:0)+rand(-.039,.029),cos(a)*length]);
    }
    for(let j=0;j<ring.length;j++){
      vertices.push(...ring[j],...ring[(j+1)%ring.length],0,base+.389-.027*tier,0);
      const c=rand(.79,1.21);
      colors.push(.51*c,.57*c,.71*c, .56*c,.62*c,.75*c,1.6*c,1.43*c,1.22*c);
    }
  }
  // A short trunk holds the lowest branches clear of the snow.
  for(let i=0;i<4;i++){
    const a=i*tau/4,b=(i+1)*tau/4;
    vertices.push(.021*cos(a),-.14,.021*sin(a),.021*cos(b),-.14,.021*sin(b),0,.29,0);
    colors.push(.35,.36,.38,.35,.36,.38,.62,.62,.63);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  return g;
}

const lightField=`
  uniform float clock;
  uniform vec2 wake;
  uniform vec4 shoreGlow;
  float gap(float a){return abs(atan(sin(a),cos(a)));}
  float lightUp(float az){
    float d=gap(az-wake.x);
    float k=clock-wake.y-d*3.63;
    return smoothstep(0.,.42,k)*(1.-smoothstep(1.34,3.9,k))*exp(-d*3.52);
  }
`;

function scenery(env){
  const uniforms={clock:env.clock,wake:env.wake,shoreGlow:env.shoreGlow};
  const material=new T.ShaderMaterial({
    uniforms,vertexColors:true,side:T.DoubleSide,
    vertexShader:`
      varying vec3 tint;
      varying vec3 wp;
      varying float lamp;
      ${lightField}
      void main(){
        vec3 c=color;
        vec3 n=normal;
        vec4 p=vec4(position,1.);
        #ifdef USE_INSTANCING
          p=instanceMatrix*p;
          mat3 m=mat3(instanceMatrix);
          n/=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
          n=normalize(m*n);
          c*=instanceColor;
        #endif
        wp=p.xyz;
        vec3 radial=normalize(vec3(-wp.x,.0001,-wp.z));
        vec3 west=vec3(-radial.z,0.,radial.x);
        float side=dot(west,n);
        float illumination=clamp(.47*side+.85*n.y+.24*dot(n,radial),-.45,1.);
        float az=atan(wp.x,-wp.z);
        lamp=step(.798,c.r)*step(.39,c.g);
        vec3 dry=c*(.72+.46*illumination);
        float lit=lightUp(az);
        tint=mix(dry,c*(.989+lit*.67),lamp);
        tint+=vec3(.143,.061,.022)*lit*exp(-max(0.,wp.y)*1.42);
        tint+=shoreGlow.rgb*exp(-gap(az-shoreGlow.a)*10.)*.116;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader:`
      varying vec3 tint;
      varying vec3 wp;
      varying float lamp;
      void main(){
        if(wp.y<-.002)discard;
        float fog=smoothstep(26.,34.,length(wp.xz))*.41;
        vec3 col=mix(tint,vec3(.255,.417,.626),fog*(1.-lamp));
        gl_FragColor=vec4(col,1.);
      }`
  });
  return {material,uniforms};
}

function bank(scene,mat){
  const cols=2048,rows=[-.3,.024,.126,.31,.67,.93,1.24,1.66,1.96,2.38,2.97,3.82,4.94,6.8,9.4,12.8];
  const geo=new T.PlaneGeometry(1,1,cols,rows.length-1);
  const p=geo.attributes.position,color=new T.Color();
  const rgb=new Float32Array(3*p.count);
  for(let i=0;i<p.count;i++){
    const a=((i%(cols+1))/cols-.5)*tau;
    const d=rows[Math.floor(i/(cols+1))],r=edge(a)+d;
    const [x,z]=xz(a,r);
    const shade=d<.09?0x1f334c:d<.33?0x728fbc:d<2.01?0x4b6992:d<3.22?0x203e60:0x1b3455;
    color.setHex(shade,T.LinearSRGBColorSpace).multiplyScalar(.95+.069*cos(57*a+11*d)+.06*sin(231*a));
    color.toArray(rgb,3*i);
    p.setXYZ(i,x,terrain(a,r),z);
  }
  geo.setAttribute('color',new T.BufferAttribute(rgb,3));
  geo.computeVertexNormals();
  const normals=geo.attributes.normal;
  for(let i=0;i<normals.count;i++)normals.setXYZ(i,-normals.getX(i),-normals.getY(i),-normals.getZ(i));
  const mesh=new T.Mesh(geo,mat);
  mesh.name='Snow terraces';
  scene.add(mesh);
}

function timber(){
  const g=new T.BufferGeometry();
  // A triangular prism fills both gables below the sloping roof panels.
  const p=[-.5,0,.5, .5,0,.5, 0,1,.5, -.5,0,-.5, .5,0,-.5, 0,1,-.5];
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setIndex([0,1,2,3,5,4,0,2,5,0,5,3,1,4,5,1,5,2]);
  const solid=g.toNonIndexed();
  solid.computeVertexNormals();
  return solid;
}

function lamps(scene,points,uniforms,env){
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3));
  const mat=new T.ShaderMaterial({
    uniforms:{...uniforms,height:env.height,moon:env.moon},
    depthWrite:false,transparent:true,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float height;
      uniform vec4 moon;
      varying float pulse;
      ${lightField}
      void main(){
        vec4 p=viewMatrix*vec4(position,1.);
        float a=atan(position.x,-position.z);
        pulse=lightUp(a);
        gl_PointSize=clamp((.604+.232*pulse)*height*moon.w/max(.1,-p.z),2.,42.);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying float pulse;
      void main(){
        vec2 d=gl_PointCoord-.5;
        float r=dot(d,d);
        gl_FragColor=vec4(1.,.574,.195,
           (.83*exp(-r*116.)+.364*exp(-r*19.))*(.79+pulse*1.06));
      }`
  });
  scene.add(new T.Points(geo,mat));
}

export function settlements(scene,env){
  let state=118231;
  const rand=(lo=0,hi=1)=>lo+(hi-lo)*((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const {material,uniforms}=scenery(env);
  const box=new T.BoxGeometry(),gable=timber(),spire=new T.ConeGeometry(1,1,4);
  const tree=spruce(rand),points=[];
  const obj=new T.Object3D(),color=new T.Color();
  bank(scene,material);
  // Sector batches let the far shore and its reflection share the same
  // culling, geometry and material, with no draw call per house or pine.
  const bins=new Map();
  function place(shape,x,y,z,w,h,d,c,yaw=0,roll=0){
    const index=shape.id+':'+Math.floor(Math.atan2(x,-z)*16/Math.PI);
    if(!bins.has(index))bins.set(index,{shape,matrices:[],colors:[]});
    const {matrices,colors}=bins.get(index);
    obj.rotation.set(0,yaw,roll,'YXZ');
    obj.position.set(x,y,z);obj.scale.set(w,h,d);
    obj.updateMatrix();
    matrices.push(...obj.matrix.elements);
    colors.push(...color.setHex(c,T.LinearSRGBColorSpace).toArray());
  }
  function pine(a,r,h,c){
    const [x,z]=xz(a,r);
    const w=h*rand(.74,1.21);
    place(tree,x,terrain(a,r)-.037,z,w,h,w,c,rand(0,tau));
  }
  for(const [dist,count,low,high,c] of [
    [6.54,2048,.39,1.01,0x1b385b],[4.34,1670,.45,1.04,0x112d4a],
    [2.91,1330,.36,.97,0x14334d],[2.26,937,.27,.71,0x1a3651],
    [1.14,931,.28,.92,0x153551],[.49,554,.26,.743,0x183757]
  ]){
    for(let j=0;j<count;j++){
      const a=(j+rand())*tau/count-Math.PI;
      if(dist<2&&hamlets.some(h=>Math.abs(angleDiff(a,h.center))<h.radius+.004))continue;
      const clusters=.82+.18*sin(a*39+dist)+.22*cos(73*a+1.25*dist);
      if(dist<1.6&&rand()>clusters+.135)continue;
      const r=edge(a)+.116+dist*rand(.54,1.28);
      pine(a,r,rand(low,high)*(.93+.18*sin(51*a+dist)+.095*cos(31*a)),c);
    }
  }
  function site(a,r,yaw=-a){
    const [x,z]=xz(a,r),y=terrain(a,r)-.021;
    const u=cos(yaw),v=sin(yaw);
    const world=(dx,dy,dz)=>[x+dx*u+dz*v,y+dy,z-dx*v+dz*u];
    const block=(dx,dy,dz,w,h,d,col,roll=0,shape=box,angle=0)=>
      place(shape,...world(dx,dy,dz),w,h,d,col,yaw+angle,roll);
    const glow=(dx,dy,dz)=>points.push(...world(dx,dy,dz));
    return {block,glow};
  }
  function house(a,r,w,levels){
    const {block,glow}=site(a,r,-a+rand(-.69,.734));
    const d=w*rand(.82,1.17),floor=rand(.41,.56)*w;
    const h=floor*levels,brow=w*rand(.282,.488);
    const facade=[0x776666,0x555d72,0x675764,0x798594,0x775e55,0x515c6f][Math.floor(rand(0,6))];
    block(0,h*.5-.076,0,w,h+.152,d,facade);
    block(0,h,0,w,brow,d,facade,0,gable);
    const pitch=Math.atan2(brow,w*.5);
    for(const sign of [-1,1]){
      const roll=-sign*pitch,l=w*.61/cos(pitch);
      block(sign*.282*w,h+.442*brow,0,l,.076*w,1.212*d,0x2b344b,roll);
      block(sign*.282*w,h+.521*brow,0,l,.095*w,1.228*d,0x85a4d0,roll);
      block(sign*.456*w,h*.49,d*.507,w*.045,h,.032,0x2d3547);
    }
    const glowColor=()=>rand()<.52?0xffb24e:0xffd68c;
    for(let j=0;j<levels;j++){
      const y=(.53+j)*floor;
      for(const side of [-1,1]){
        const x=side*.277*w;
        block(x,y,.514*d,w*.216,w*.244,.025,0x252737);
        if(rand()>.22){
          block(x,y,.539*d,w*.136,w*.176,.024,glowColor());
          block(x,y,.566*d,.011,w*.189,.012,0x513736);
          glow(x,y,.589*d);
        }
        if(rand()>.32){
          block(side*.51*w,y,.13*d,.025,.197*w,.152*d,glowColor());
          glow(side*.554*w,y,.13*d);
        }
      }
      if(j)block(0,j*floor,d*.548,1.04*w,.029,.111*d,0x2a2a3a);
    }
    block(0,.153*w,.518*d,.15*w,.306*w,.028,0x332d3b);
    if(rand()>.42){
      block(0,h+.298*brow,d*.523,w*.121,w*.112,.025,glowColor());
      glow(0,h+.298*brow,d*.58);
    }
    if(rand()>.23){
      block(.262*w,h+.718*brow,-d*.261,.117*w,.78*brow,.156*w,0x50424b);
      block(.262*w,h+1.12*brow,-d*.261,.155*w,.061*w,.188*w,0x9fb8da);
    }
  }

  function tower(a,r){
    const {block,glow}=site(a,r,-a-.24);
    block(0,.421,0,.286,1.04,.302,0x98959a);
    block(0,.732,0,.336,.048,.346,0x392f42);
    block(0,.96,0,.356,.075,.36,0x93aaca);
    block(0,1.222,0,.246,.539,.246,0x637da4,0,spire,Math.PI*.25);
    block(0,1.48,0,.018,.19,.018,0xf8cb77);
    block(0,1.546,0,.092,.022,.022,0xffda85);
    glow(0,1.56,0);
    block(0,.566,.162,.119,.125,.029,0xffda87);
    glow(0,.566,.211);
    for(const side of [-1,1]){
      block(.063*side,.854,.16,.045,.126,.024,0xffc069);
      block(side*.153,.854,.04,.019,.119,.048,0xffca72);
      glow(.063*side,.854,.19);
    }
  }
  function jetty(a){
    const [x,z]=xz(a,edge(a)+.15);
    const {block,glow}=site(a,edge(a)+.15);
    const deck=.061-terrain(a,Math.hypot(x,z));
    block(0,deck,.273,.237,.045,.73,0x655b5f);
    for(const s of [-1,1]){
      block(.1*s,deck-.037,.548,.03,.189,.03,0x342e3b);
      block(.1*s,deck+.054,.55,.042,.018,.046,0x8da3bd);
    }
    block(.087,deck+.106,.113,.019,.237,.019,0x191d32);
    block(.087,deck+.238,.113,.045,.063,.045,0xffc755);
    glow(.087,deck+.238,.157);
  }
  for(const {center,radius,top} of hamlets){
    const length=radius*coast*2;
    const rows=top>.048?3:top>.037?2:1;
    for(let row=rows-1;row>=0;row--){
      const span=length*(1-row*.174);
      const n=Math.max(2,Math.round(span/.657)),spacing=span/n;
      for(let j=0;j<n;j++){
        const offset=(j+.5-n*.5)*spacing;
        const a=center+(offset+rand(-.048,.048))/coast;
        const r=edge(a)+.407+row*.712+rand(-.128,.177);
        if(top>.08&&row===1&&j===Math.floor(n/2)){tower(a,r);continue}
        house(a,r,Math.min(.51,spacing*rand(.54,.805)),(row===1?rand()>.32:rand()<.26)?2:1);
        if(rand()<.79)pine(a+.51*spacing/coast,r-.142,rand(.241,.643),0x244362);
      }
    }
    if(length>1.68)jetty(center-radius*.59);
    const count=Math.floor(length/.558);
    for(let i=0;i<count;i++){
      const a=center+radius*((i+.5)*2/count-1);
      const {block,glow}=site(a,edge(a)+.155);
      block(0,.045,0,.021,.148,.021,0x232735);
      block(0,.124,0,.041,.047,.038,0xffc865);
      glow(0,.124,.034);
    }
  }
  for(const {shape,matrices,colors} of bins.values()){
    const mesh=new T.InstancedMesh(shape,material,matrices.length/16);
    mesh.instanceMatrix.array.set(matrices);
    mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(colors),3);
    scene.add(mesh);
  }
  lamps(scene,points,uniforms,env);
}
