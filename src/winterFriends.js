import {Batch,TAU,random,snow} from './kit.js';
import {rilakkuma} from './rilakkuma.js';
import {lantern} from './metalwork.js';

export function companions(scene,hill,shadow,actions){
  const bx=-2.76,bz=-.141,lx=2.592,lz=-.37;
  const teddy=rilakkuma(scene,bx,hill(bx,bz)-.018,bz);
  actions.ready=teddy.ready;
  actions.loafHits=teddy.loafHits;
  actions.plushHits=teddy.plushHits;
  const lamp=lantern(scene,lx,hill(lx,lz)-.012,lz);
  shadow(bx,bz,.816,.64,.95);shadow(bx+.046,bz+.2,.639,.403,.8);
  for(const side of [-1,1]){
    const x=bx+.223+side*.298,z=bz+.477-side*.14;
    shadow(x,z,.39,.48,.92);
    shadow(x+.032,z+.076,.238,.271,.99);
  }
  shadow(lx,lz,.694,.611,.86);shadow(lx,lz,.429,.485,.79);
  const ground=new Batch(scene);
  for(const [x,z,r] of [[bx,bz,.446],[lx,lz,.353]]){
    for(let i=0;i<33;i++){
      const a=i*TAU/33,px=x+r*Math.sin(a),pz=z+r*Math.cos(a);
      const width=random(.062,.137);
      if(x===lx)ground.oval(px,hill(px,pz),pz,width,width*.27,width*.76,0xe4f3ff,snow);
    }
  }
  ground.finish();
  return (t,actions,tint)=>{
    teddy.animate(t,actions,tint);
    lamp(t,actions.clock-Math.max(actions.lamp,actions.flash),tint);
  };
}

