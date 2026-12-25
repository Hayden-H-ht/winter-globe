import {bitmap} from './resources.js';
import * as T from 'three';
import {Batch,V,group,add,wire,matte,brass,shiny,texture} from './kit.js';
import dimples from './photos/05-Dimples.jpg';
import farewell from './photos/07-Farewell.jpg';
import guitar from './photos/06-Guitar.jpg';
import piano from './photos/01-Piano.jpg';

const originals=[dimples,farewell,guitar,piano];

export function keepsakes(world){
  const cards=[];

  const slots=[
    [-.686,.371,.647,.398,-.17,.178],
    [.009,-.041,.865,.36,.24,-.179],
    [-.255,.353,-.563,.38,2.898,.121],
    [-.784,-.037,-.669,.411,-2.66,-.145]
  ];
  for(const [x,y,z,w,yaw,angle] of slots){
    const top=group(world,x,y+w*.62,z);
    top.rotation.y=yaw;
    const hook=new Batch(top);
    const end=V((-.349-x)*.88,w*.49,(.107-z)*.88).applyAxisAngle(V(0,1,0),-yaw);
    wire(top,[V(0,.006,0),V(-.021,.137,-.067),end],.006,0xebe5c7,shiny,14);
    hook.bead(0,.001,0,.024,0xc0cde3,shiny);
    hook.finish();
    const paper=group(top);paper.rotation.z=angle;
    const b=new Batch(paper);
    const frame=add(paper,new T.BoxGeometry(1,1,.022),matte.clone());
    frame.material.color.setHex(0xeef3ff);
    b.box(0,-.013,.008,.043,.067,.029,0xb49769,brass,[0,0,.071]);
    b.finish();
    const map=texture(1,1,()=>{});
    const img=add(paper,new T.PlaneGeometry(),new T.MeshBasicMaterial({map}),0,0,.0125);
    const reverse=add(paper,img.geometry,img.material,0,0,-.0125);
    reverse.rotation.y=Math.PI;
    cards.push({map,img,paper,angle,reverse,frame,w});
  }
  function replace(i,source){
    const {map,img,reverse,frame,w}=cards[i];
    const width=source.naturalWidth||source.width,height=source.naturalHeight||source.height;
    const ratio=width/height,scale=Math.min(1,960/Math.max(width,height));
    const canvas=map.image;
    // Use a light texture for the tree and keep the full source for the album.
    map.dispose();
    canvas.width=Math.max(1,Math.round(width*scale));
    canvas.height=Math.max(1,Math.round(height*scale));
    const c=canvas.getContext('2d');
    c.imageSmoothingQuality='high';
    c.drawImage(source,0,0,canvas.width,canvas.height);
    map.needsUpdate=true;
    const pw=Math.min(w*1.053,w*.91*Math.sqrt(ratio),w*1.039*ratio);
    const ph=pw/ratio;
    const frameHeight=ph+w*.242;
    frame.scale.set(pw+w*.111,frameHeight,1);
    frame.position.y=-frameHeight*.5;
    for(const face of [img,reverse]){
      face.scale.set(pw,ph,1);
      face.position.y=-ph*.5-w*.065;
    }
  }
  const ready=Promise.all(originals.map(async (url,i)=>{
    const image=await bitmap(url);
    replace(i,image);
    image.close?.();
  }));
  return {ready,cards,replace,originals};
}
