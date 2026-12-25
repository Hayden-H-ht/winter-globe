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
    width=canvas.width=Math.max(1,Math.round(innerWidth*ratio));
    height=Math.max(1,Math.round(innerHeight*ratio));
    canvas.height=Math.ceil(height*.53);
    const aspect=env.aspect.value=width/height;
    env.moon.value={x:(aspect<.8?-.315:-.312)*aspect,y:.829,z:.048,w:1};
    ctx=canvas.getContext('2d');
    if(ctx)ctx.globalCompositeOperation='lighter';
  }
  const colors=['#ffc77a','#96e5ff','#ff87b6','#c5aeff','#fff1bc','#70ffdc','#ff83af','#afe6ff'];
  function bloom(mode,x,y,age,r,power,instant,base){
    if(age>1.96||power<.02||!ctx)return;
    const radius=r*height;
    x=width*.5+x*height;y=(1-y)*height;
    ctx.lineWidth=Math.max(1,radius*.016);
    ctx.strokeStyle=colors[mode];
    ctx.globalAlpha=Math.min(.95,power);
    if(age<0){
      if(instant)return;
      const f=Math.min(1,-age/.61);
      const cx=x+(width*.5+base*height-x)*f,cy=y+f*f*(height*.49-y);
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx,cy+radius*.1);ctx.stroke();return;
    }
    const expansion=1-Math.exp(-age*3.2),drift=age*age*radius*.122;
    ctx.globalAlpha*=Math.max(0,1-age/1.96);
    ctx.beginPath();
    for(let i=0;i<52;i++){
      const theta=6.283185*i/52;
      const unit=radius*expansion*(mode===6||mode===7?1:.67+.33*Math.sin(i*93.71));
      let a=Math.sin(theta)*unit,b=Math.cos(theta)*unit;
      if(mode===6){
        a=unit*Math.sin(theta)**3;
        b=-unit*(13*Math.cos(theta)-5*Math.cos(2*theta)-2*Math.cos(3*theta)-Math.cos(4*theta))/16;
      }
      const length=mode===6?.93:.78+.19*expansion;
      ctx.moveTo(x+a*length,y+b*length+drift);
      ctx.lineTo(x+a,y+b+drift);
    }
    ctx.stroke();
    if(age<.19){
      ctx.fillStyle='#fff4cf';
      ctx.beginPath();ctx.arc(x,y,Math.max(1,(.19-age)*radius*.3),0,Math.PI*2);ctx.fill();
    }
  }
  function clear(){ctx?.clearRect(0,0,width,canvas.height)}
  function draw(t){
    if(!show.active||t-previous<.032)return;
    previous=t;
    clear();
    show.draw(t,bloom,.86);
  }
  function reset(){
    show.reset();clear();previous=-100;
  }
  return {draw,resize,clear,reset,show};
}
