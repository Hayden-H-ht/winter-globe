import {fireworks} from './fireworks.js';

// The lightweight view uses exactly the same cue sheet and touch coordinates
// as the 3D lake. Only the top of the still needs a small transparent canvas.
export function postcard(canvas,calm){
  const env={moon:{value:{w:1}},turn:{value:0},pitch:{value:0},waterline:{value:.5},aspect:{value:1}};
  const show=fireworks(env);
  show.reducedMotion=calm;
  let ctx,width,height,previous=-100;
  function resize(){
    const ratio=Math.min(devicePixelRatio||1,1.35,1120/innerWidth);
    width=Math.max(1,Math.round(innerWidth*ratio));
    height=Math.max(1,Math.round(innerHeight*ratio));
    const aspect=env.aspect.value=width/height;
    env.moon.value={x:(aspect<.8?-.315:-.312)*aspect,y:.829,z:.048,w:1};
    if(ctx){
      canvas.width=width;
      canvas.height=Math.ceil(height*.53);
      ctx.globalCompositeOperation='lighter';
      ctx.lineCap='round';
    }
  }
  const colors=['#ffc77a','#96e5ff','#ff87b6','#c5aeff','#fff1bc','#70ffdc','#ff83af','#afe6ff'];
  // Compute each silhouette once on demand. A short wide translucent stroke
  // behind the hot centre gives a visible halo without full-screen blur.
  const shapes=[];
  function outline(mode){
    const points=[];
    for(let i=0;i<54;i++){
      const angle=2*Math.PI*i/54;
      const a=Math.sin(angle),b=Math.cos(angle);
      const len=i%3===0?1:.625+.26*Math.sin(i*2.4);
      if(mode===6){
        points.push([a**3,-(13*b-5*Math.cos(2*angle)-2*Math.cos(3*angle)-Math.cos(4*angle))/16]);
      }else if(mode===7){
        const arm=2*Math.PI*Math.floor(i/9)/6,d=.17+.094*(i%9);
        points.push([d*Math.sin(arm),d*Math.cos(arm)]);
      }else points.push([len*a,len*b]);
    }
    return points;
  }
  function stroke(color,strength,size){
    ctx.strokeStyle=color;ctx.globalAlpha=Math.min(1,strength);
    ctx.lineWidth=size;ctx.stroke();
  }
  function bloom(mode,x,y,age,r,power,instant,base,theme){
    if(age>1.96||power<.02||!ctx)return;
    const radius=r*height;
    x=width*.5+x*height;y=(1-y)*height;
    const color=theme===1?'#ffc66b':theme===2?'#93e5ff':theme===3?'#ff89bb':colors[mode];
    const size=Math.max(1.7,radius*.033);
    if(age<0){
      if(instant)return;
      const f=Math.min(1,-age/.61);
      const cx=x+(width*.5+base*height-x)*f,cy=y+f*f*(height*.49-y);
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx,cy+radius*(.045+.19*f));
      stroke(color,.21*power,3*size);stroke('#fff3d4',power,size*.81);
      return;
    }
    const expansion=1-Math.exp(-age*3.7);
    const drift=age*age*radius*(theme===1?.29:.102);
    const strength=power*Math.min(1,age*13)*Math.max(0,1-age*age*.26);
    const points=shapes[mode]??(shapes[mode]=outline(mode));
    const length=mode>=6?.983:theme===1?.80:.76+.19*expansion;
    ctx.beginPath();
    for(let i=0;i<points.length;i++){
      const [dx,dy]=points[i];
      const a=dx*radius*expansion,b=dy*radius*expansion;
      const fall=drift*(.92+.08*Math.sin(i*17));
      ctx.moveTo(x+a*length,y+b*length+fall*length);
      ctx.lineTo(x+a,y+b+fall);
    }
    stroke(color,strength*.21,size*3.2);
    stroke(color,strength,size*1.25);
    stroke('#fff9e7',strength*.83,size*.46);
    if(age<.33){
      ctx.globalAlpha=strength*(1-age/.33);
      ctx.fillStyle='#fff4cf';
      ctx.beginPath();ctx.arc(x,y,Math.max(1,(.33-age)*radius*.37),0,Math.PI*2);ctx.fill();
    }
  }
  function clear(){ctx?.clearRect(0,0,width,canvas.height)}
  function draw(t){
    if(!show.active||t-previous<.032)return;
    if(!ctx){ctx=canvas.getContext('2d');resize()}
    previous=t;
    clear();
    show.draw(t,bloom,.86);
  }
  function reset(){
    show.reset();clear();previous=-100;
  }
  return {draw,resize,clear,reset,show};
}
