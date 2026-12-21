import * as T from 'three';

// Each needle is a miniature cut prism. Front bevels, a central keel and two
// bevel widths give the sixfold crystal a moving highlight as it turns.
export function snowJewel(uniforms){
  const xyz=[],direction=[],facets=[],shade=[],axis=[];
  const tau=2*Math.PI;
  for(let branch=0;branch<6;branch++){
    const theta=branch*tau/6;
    const cs=Math.cos(theta),sn=Math.sin(theta);
    const rot=(x,y,z)=>[x*cs-y*sn,x*sn+y*cs,z];
    const triangle=(a,b,c,s)=>{
      const A=new T.Vector3(...a),B=new T.Vector3(...b),C=new T.Vector3(...c);
      const N=B.sub(A).cross(C.sub(A)).normalize();
      if(N.z<0)N.negate();
      for(const p of [a,b,c]){
        xyz.push(...p);direction.push(N.x,N.y,N.z);
        facets.push(s);axis.push(-sn,cs);
      }
    };
    function needle(x,y,u,v,width,z=.01,cut=.34){
      const length=Math.hypot(u-x,v-y);
      const dx=-(v-y)/length*width,dy=(u-x)/length*width;
      const a=rot(x,y,z),b=rot(u,v,z);
      const E=rot(x+(u-x)*cut,y+(v-y)*cut,z+width*1.23);
      const F=rot(x+(u-x)*.808,y+(v-y)*.808,z+width*.82);
      const rim=[];
      for(const side of [1,-1]){
        const edge=(k,r)=>rot(x+(u-x)*k+dx*side*r,y+(v-y)*k+dy*side*r,z);
        const A=edge(cut,1),B=edge(.81,.642);
        triangle(a,E,A,.88);triangle(E,A,B,1.04);triangle(E,B,F,.96);triangle(F,B,b,1.04);
        const lo=A.slice(),hi=B.slice();lo[2]-=width*.25;hi[2]-=width*.21;
        triangle(A,lo,hi,.51);triangle(A,hi,B,.55);
      }
    }
    // Hexagonal lattice, an openwork inner star, fine spurs and diamond tips.
    needle(0,.074,0,.978,.052,.014,.123);
    needle(0,.739,0,1.028,.052,.037,.55);
    needle(0,.942,0,1.098,.016,.031,.48);
    needle(0,.12,.111,.064,.024,.05,.43);
    needle(0,.246,.213,.123,.027,.024,.27);
    needle(0,.296,.252,.147,.009,.032,.4);
    for(const s of [-1,1]){
      needle(0,.222,s*.238,.435,.023,.016,.31);
      needle(s*.229,.415,s*.307,.536,.03,.025,.36);
      needle(s*.246,.445,s*.331,.458,.011,.02,.5);
      needle(0,.378,s*.15,.505,.019,.005,.19);
      needle(0,.467,s*.296,.767,.035,.021,.29);
      needle(s*.172,.647,s*.194,.793,.017,.024,.42);
      needle(s*.135,.618,s*.292,.625,.015,.016,.49);
      needle(0,.595,s*.178,.811,.025,.019,.34);
      needle(0,.704,s*.112,.855,.016,.018,.39);
      needle(s*.264,.739,s*.31,.78,.021,.032,.54);
    }
    const prong=rot(0,.135,.049);
    triangle(rot(0,0,.171),prong,rot(-.117,.0675,.049),1.14);
    triangle(rot(0,0,.121),prong,rot(-.117,.0675,.046),.9);
  }
  const g=new T.BufferGeometry();
  for(const [key,data,n] of [['position',xyz,3],['normal',direction,3],['facet',facets,1],['axis',axis,2]]){
    g.setAttribute(key,new T.Float32BufferAttribute(data,n));
  }
  const mat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,forceSinglePass:true,depthTest:false,depthWrite:false,uniforms,
    vertexShader:`
      attribute float facet;
      attribute vec2 axis;
      uniform float iceTime,progress,aspect;
      uniform vec2 origin;
      varying float power,alpha;
      varying vec3 N,P;
      mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      void main(){
        float t=iceTime;
        float fade=smoothstep(.014,.48,progress);
        float angle=.145*t+.071*sin(.631*t)+.16+fade*.413;
        float tilt=.14*cos(.77*t),rock=.105*sin(.634*t);
        vec3 p=position,n=normal;
        p.xy+=axis*.171*fade;
        p.xz=turn(tilt)*p.xz;p.yz=turn(rock)*p.yz;p.xy=turn(angle)*p.xy;
        n.xz=turn(tilt)*n.xz;n.yz=turn(rock)*n.yz;n.xy=turn(angle)*n.xy;
        float scale=min(1.,aspect*1.18);
        float size=.088*scale*(1.+.019*sin(t*1.63))*(1.-.34*fade);
        vec2 center=vec2(.5,.5+.106*scale);
        center=mix(center,origin,.37*fade*fade);
        gl_Position=vec4((center-.5)*2.+p.xy*2.*size/vec2(aspect,1.),-p.z,1.);
        power=facet;alpha=1.-fade;N=n;P=p;
      }`,
    fragmentShader:`
      varying float power,alpha;
      varying vec3 N,P;
      uniform float iceTime;
      void main(){
        float t=iceTime;
        vec3 n=normalize(N);
        vec3 incident=normalize(vec3(.66*cos(t*.57),.81*sin(t*.57),1.));
        vec3 other=normalize(vec3(-1.,.7,.5));
        float highlight=max(0.,dot(incident,n));
        float side=max(0.,dot(other,n));
        float sweep=exp(-abs(dot(P.xy,vec2(.88,-.41))+sin(.94*t)*1.36)*16.);
        vec3 base=mix(vec3(.277,.645,.931),vec3(.794,.957,1.),pow(abs(n.z),2.));
        base+=vec3(.8,.987,1.)*pow(highlight,9.)+vec3(.54,.46,.662)*pow(side,6.);
        base+=.721*sweep+.117*sin(t*1.41+P.y*4.);
        gl_FragColor=vec4(base*power,alpha*.963);
      }`
  });
  const mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;mesh.renderOrder=2;
  return mesh;
}
