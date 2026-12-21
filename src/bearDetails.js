import * as T from 'three';
import {group,light,star,V,TAU} from './kit.js';

// Project the star at takeoff. Its destination stays fixed in the sky even if
// the visitor turns the globe or pinches to zoom while it flies.
export function wishingStar(scene,cam,burst){
  const flight=group(scene),gem=star(flight,0,0,0,1);
  light(flight,0,0,.1,4.8,0xffbb44,.92);
  const count=170,xyz=new Float32Array(count*3),geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(xyz,3));
  const material=new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false,
    uniforms:{px:{value:1}},
    vertexShader:`uniform float px; varying float alpha;
    void main(){alpha=position.z;gl_Position=vec4(position.xy*2.-1.,0.,1.);
      gl_PointSize=max(1.,px*alpha*(gl_VertexID%11==0?1.9:1.));}`,
    fragmentShader:`varying float alpha;void main(){vec2 p=gl_PointCoord-.5;
      gl_FragColor=vec4(1.,.72,.27,alpha*exp(-14.*dot(p,p)));}`
  });
  const dust=new T.Points(geometry,material);dust.frustumCulled=false;dust.renderOrder=22;scene.add(dust);
  flight.traverse(o=>{if(o.material){o.material.depthTest=false;o.material.depthWrite=false;o.material.transparent=true;o.renderOrder=23}});
  let started=-100,landed=true,sign=1;
  const start=new T.Vector2(),end=new T.Vector2(),p=new T.Vector2(),origin=V();
  function along(u){
    const v=u*u*(3-2*u);
    p.lerpVectors(start,end,v);
    p.x+=sign*Math.sin(u*Math.PI)*.124*Math.min(1,1/cam.aspect);
    p.y+=.063*Math.sin(u*TAU);
  }
  return (actions,height)=>{
    const age=actions.clock-actions.launch,duration=1.28;
    if(actions.launch!==started){
      started=actions.launch;landed=started<0;
      if(!landed){
        actions.present.getWorldPosition(origin).project(cam);
        start.set(.5+.5*origin.x,.5+.5*origin.y);
        sign=start.x>.5?1:-1;
        end.set(cam.aspect>1.18?(sign<0?.236:.764):.5,cam.aspect>1.18?.69:.787);
      }
    }
    if(!landed&&age>=duration){
      landed=true;burst(end.x,1-end.y,actions.launch+duration,true,true);
      actions.flash=actions.clock;
    }
    flight.visible=age>=0&&age<duration;
    dust.visible=age>=0&&age<duration+.65;
    if(!dust.visible)return;
    const t=age/duration;
    if(flight.visible){
      along(t);
      flight.position.set(p.x*2-1,p.y*2-1,.4).unproject(cam);
      flight.quaternion.copy(cam.quaternion);
      gem.rotation.z=.145+TAU*t;gem.rotation.y=.42*Math.sin(TAU*t);
      const span=2*flight.position.distanceTo(cam.position)*Math.tan(cam.fov*Math.PI/360);
      flight.scale.setScalar(span*Math.min(1,cam.aspect)*.029*(1+.16*Math.sin(Math.PI*t))*(1-T.MathUtils.smoothstep(t,.89,1)));
    }
    material.uniforms.px.value=Math.min(height,height*cam.aspect)*.011;
    for(let i=0;i<count;i++){
      const lag=(i+.5)/count,u=t-lag*.48,s=Math.sin(i*777.37);
      along(Math.min(1,Math.max(0,u)));
      xyz[i*3]=p.x+.043*s*lag/cam.aspect;xyz[i*3+1]=p.y+.042*Math.cos(i*49.2)*lag-.064*lag*lag;
      xyz[i*3+2]=u<0||u>1?0:(1-lag)*(.72+.28*Math.sin(54*t+i));
    }
    geometry.attributes.position.needsUpdate=true;
  };
}

