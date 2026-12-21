import {texture,random as rand,TAU} from '../src/kit.js';

// Grown offline. Branches meet the main vein at 60 degrees and are repeated
// in opposite pairs. The three colour channels store ice, veins and facets.
export function frostPattern(){
  const tex=texture(2560,1440,(c,w,h)=>{
    c.fillStyle='#000';c.fillRect(0,0,w,h);c.lineCap='round';c.globalCompositeOperation='lighter';
    function needle(len,level,major){
      const width=Math.max(.51,len*(level>2?.021:.034)),length=len;
      c.beginPath();c.moveTo(0,0);c.lineTo(-width,-length*.29);c.lineTo(0,-length);c.closePath();
      c.fillStyle=major?'#c9f9e6':'#88adc9';c.fill();
      c.beginPath();c.moveTo(0,0);c.lineTo(width,-length*.29);c.lineTo(0,-length);c.closePath();
      c.fillStyle='#3160b4';c.fill();
      if(!level||len<6)return;
      const n=level===1?3:level===2?6:10;
      const step=rand(.79,.96)/n;
      for(let j=0;j<n;j++){
        const u=.09+(j+rand(.04,.43))*step;
        const fork=len*rand(.21,.55)*Math.max(.071,.97-u*.793);
        for(const s of [-1,1]){
          c.save();c.translate(0,-u*len);c.rotate(s*(TAU/6+rand(-.07,.07)));
          needle(fork*rand(.87,1.06),level-1,false);c.restore();
        }
      }
    }
    function flower(x,y,r,a,power,level=2){
      c.save();c.translate(x,y);c.rotate(a);
      c.globalAlpha=power;
      for(let k=0;k<6;k++){needle(r*rand(.84,1.08),level,true);c.rotate(TAU/6)}
      c.restore();
    }
    for(let n=0;n<240;n++){
      const horizontal=n%2;
      const x=horizontal?rand(0,w):(n%4===2?rand(-75,196):w-rand(-75,196));
      const y=horizontal?(n%4===1?rand(-84,101):h-rand(-84,101)):rand(0,h);
      const angle=Math.atan2(h/2-y,w/2-x);
      c.save();c.translate(x,y);c.rotate(angle+Math.PI/2+rand(-.8,.8));
      c.globalAlpha=rand(.18,.69);needle(rand(84,411),n%5===0?3:2,true);c.restore();
    }
    for(let i=0;i<205;i++){
      const x=rand(0,w),y=rand(0,h);
      const d=Math.min(1,Math.hypot(x/w-.5,y/h-.5)*2);
      if(d<.41)continue;
      flower(x,y,rand(13,142)*d,rand(0,TAU),d*d*rand(.12,.51),2);
    }
    for(const [x,y,r,a] of [[.036,.167,.184,.32],[.087,.891,.204,.52],[.84,-.06,.267,.04],[.976,.728,.222,.11],[.62,1.05,.17,.26],[.274,.017,.141,.123]]){
      flower(w*x,h*y,h*r,a,.76,3);
    }
  });
  return tex.image;
}


