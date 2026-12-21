import {Euler,Quaternion,MathUtils} from 'three';
import grasp from '../plush/grip.json' with {type:'json'};

const smooth=MathUtils.smoothstep;
const pulse=(t,a,b,c,d)=>smooth(t,a,b)*(1-smooth(t,c,d));
const rot=(x,y,z)=>new Quaternion().setFromEuler(new Euler(x,y,z,'ZYX')).toArray();
export const clips={Idle:6,Wave:2.4,Stretch:3.2,Doze:5.2,Wish:3.4,Offer:3.1};

// The clip exporter and the live player share the same joint coordinates.
// The sitting surface stays fixed while the upper body breathes and nods.
export function pose(t,gesture,age,lookX=0,lookY=0,chime=0,peek=0,baker=true){
  const swing=t*Math.PI/3, phase=((t%6)+6)%6;
  const breathe=Math.sin(swing*2);
  const blink=pulse(phase,.82,.934,.966,1.086)+pulse(phase,4.55,4.64,4.68,4.83);
  const wave=gesture==='Wave'?pulse(age,0,.49,1.72,2.4):0;
  const reach=gesture==='Stretch'?pulse(age,.28,1.14,1.91,3.2):0;
  const shy=gesture==='Stretch'?pulse(age,0,.27,.32,.79):0;
  const nap=gesture==='Doze'?pulse(age,.06,1.22,4.15,5.2):0;
  const drowsy=gesture==='Doze'?pulse(age,0,.8,4.12,4.7):0;
  const gather=gesture==='Wish'?pulse(age,.04,.84,.9,1.36):0;
  const toss=gesture==='Wish'?pulse(age,.78,1.09,1.18,1.86):0;
  const follow=gesture==='Wish'?pulse(age,.83,1.44,2.32,3.4):0;
  const offer=baker&&gesture==='Offer'?pulse(age,.22,.97,1.98,3.1):0;
  const tuck=baker&&gesture==='Offer'?pulse(age,0,.23,.24,.64):0;
  const nod=nap*(.24+.052*Math.cos(4.6*age))+.102*tuck-.047*offer;
  const lean=(baker?-.093:.085)*wave+.13*nap-.128*offer;
  const eyes=Math.max(blink*(1-wave),drowsy,reach*.95,gather*.98);
  const out={
    Torso:{scale:[1,1+.011*breathe-.012*nap,1]},
    Neck:{rotation:rot(-.039+.021*breathe+.14*lookY+nod-.235*reach+.14*shy+.105*gather-.41*follow,
      .029*Math.sin(swing)+.26*lookX+.30*peek-.17*follow+(baker ? .094 : -.106)*wave-.18*tuck,
      .028*Math.sin(swing)+lean+.087*chime+.056*reach*Math.sin(age*3.1))},
    Tail:{rotation:rot(0,.28*Math.sin(swing*2)+.57*wave*Math.sin(age*11.),0)}
  };
  for(const side of [-1,1]){
    const id=side<0?'L':'R';
    const hello=side===(baker?1:-1)?wave:0;
    const wink=hello*pulse(age,.41,.64,.87,1.1);
    const closed=Math.max(wink,eyes);
    out['Lid'+id]={scale:[1,1-.91*closed,1]};
    // Raise forward before swinging out, leaving the cheeks clear.
    const flap=hello*Math.sin((age-.48)*9.7);
    out['Paw'+id]={rotation:rot(-hello*1.13-.17*flap-1.08*reach-.27*gather-.54*toss+.07*nap,
        side*(.965*hello+.30*flap+1.21*reach+.21*toss-.055*gather),
        side*(.073*hello+.31*reach+.053*shy+.01*breathe))};
    if(side<0){
      // The heel is tucked inside the paw. Lift from the shoulder while
      // the wrist rolls the scored face of the loaf toward the viewer.
      const [ax,ay,az]=grasp.arm,[cx,cy,cz]=grasp.cradle;
      if(baker)out.PawL.rotation=rot(
        ax-.038*wave-.665*reach-.191*gather-.397*toss+.035*nap-.509*offer+.028*tuck,
        ay-.014*breathe-.395*reach+.135*gather+.078*toss+.047*offer-.071*tuck,
        az-.081*reach+.012*breathe+.042*offer);
      const cradle=rot(cx+.012*breathe+.255*reach+.409*offer+.04*nap+.06*gather,
        cy-.104*offer,cz+.01*breathe-.047*reach+.048*nap-.049*offer+.038*wave);
      out.Grip={rotation:new Quaternion().fromArray(out.PawL.rotation).invert()
        .multiply(new Quaternion().fromArray(cradle)).toArray()};
    }
    out['Heel'+id]={rotation:rot(-(.028*wave+.1*reach)*(.59+.41*Math.sin(age*8+side*1.6)),.055*reach*side,0)};
  }
  return out;
}
