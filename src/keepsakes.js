import * as T from 'three';
import {Batch,V,group,add,wire,matte,brass,shiny,texture} from './kit.js';
import album from './album.png';

export function keepsakes(world){
  const cards=[];
  const atlas=new Image();atlas.src=album;
  const slots=[
    [-.686,.371,.647,.398,-.17,.178],
    [.009,-.041,.865,.36,.24,-.179],
    [-.255,.353,-.563,.38,2.898,.121],
    [-1.032,-.107,-.339,.35,-2.08,-.173]
  ];
  for(const [i,[x,y,z,w,yaw,angle]] of slots.entries()){
    const top=group(world,x,y+w*.62,z);
    top.rotation.y=yaw;
    const hook=new Batch(top);
    const end=V((-.349-x)*.88,w*.49,(.107-z)*.88).applyAxisAngle(V(0,1,0),-yaw);
    wire(top,[V(0,.006,0),V(-.021,.137,-.067),end],.006,0xebe5c7,shiny,14);
    hook.bead(0,.001,0,.024,0xc0cde3,shiny);
    hook.finish();
    const paper=group(top);paper.rotation.z=angle;
    const b=new Batch(paper);
    b.box(0,-w*.57,0,w,w*1.15,.022,0xeef3ff,matte,null,false);
    b.box(0,-.013,.008,.043,.067,.029,0xb49769,brass,[0,0,.071]);
    b.finish();
    const map=texture(640,640,(c,w,h)=>{c.fillStyle='#c9ebff';c.fillRect(0,0,w,h)});
    const img=add(paper,new T.PlaneGeometry(w*.897,w*.897),new T.MeshBasicMaterial({map}),0,-w*.50,.0125);
    const reverse=add(paper,img.geometry,img.material,0,-w*.503,-.0125);
    reverse.rotation.y=Math.PI;
    cards.push({map,img,paper,angle,reverse});
  }
  function paint(i,source,quadrant){
    const {map}=cards[i],c=map.image.getContext('2d');
    const w=source.naturalWidth||source.width,h=source.naturalHeight||source.height;
    if(quadrant!==undefined)c.drawImage(source,w/2*(quadrant%2)+5,h/2*Math.floor(quadrant/2)+5,w/2-10,h/2-10,0,0,640,640);
    else{
      const l=Math.min(w,h);c.drawImage(source,(w-l)/2,(h-l)/2,l,l,0,0,640,640);
    }
    map.needsUpdate=true;
  }
  const ready=atlas.decode().then(()=>{[0,2,1,3].forEach((v,i)=>paint(i,atlas,v))});
  function replace(i,source){paint(i,source)}
  return {ready,cards,replace};
}
