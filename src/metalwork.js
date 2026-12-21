import * as T from 'three';
import {TAU,add,light,texture} from './kit.js';
import {spun,dome,loft,ring,fillet,workshop,joint} from './sculpt.js';

const {sin,cos,PI,exp}=Math;
const brass=0xebad4b,bright=0xffda88,bronze=0x9a481d,blue=0x143048,indigo=0x07131e;
const material=(name,specular,shininess)=>new T.MeshPhongMaterial({name,vertexColors:true,specular,shininess});
const gilt=material('Burnished brass',0xfcc56a,85),lacquer=material('Midnight enamel',0x698499,78);
const recess=material('Chased bronze',0x95552c,28);
const frost=material('First snowfall',0x8295bc,25);
const matte=material('Beeswax',0x45241b,16);
const jewel=material('Alpine tourmaline',0x7effec,73);
const ice=new T.MeshPhongMaterial({vertexColors:true,name:'Icicles',transparent:true,opacity:.72,
  depthWrite:false,shininess:109,specular:0xabc8ff,emissive:0x102031});
gilt.customProgramCacheKey=()=> 'polishedGold';
gilt.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 R=reflect(-normalize(vViewPosition),normal);
    float h=R.y+.081;
    float soft=.27+.61*smoothstep(.017,.34,abs(h))+.092*sin(16.*h)+.052*sin(36.*h);
    float streak=pow(max(0.,dot(R,normalize(vec3(-.53,.45,.83)))),31.);
    float rim=pow(max(0.,dot(R,normalize(vec3(.84,.5,-.21)))),9.);
    float bar=1.-smoothstep(.018,.14,abs(R.x+.39));
    float left=1.-smoothstep(.012,.095,abs(R.x-.646));
    float edge=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
    vec3 base=diffuseColor.rgb;
    outgoingLight*=soft;
    outgoingLight+=base*(.131+.49*bar+.296*left+.184*edge);
    outgoingLight+=vec3(1.,.868,.543)*(1.09*streak+.69*rim+.101*bar+.084*left);
    #include <opaque_fragment>`);
};
lacquer.customProgramCacheKey=()=> 'enamelSilver';
lacquer.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 R=reflect(-normalize(vViewPosition),normal);
    float lit=smoothstep(.01,.16,abs(R.y+.13));
    float bar=1.-smoothstep(.017,.135,abs(R.x+.67));
    outgoingLight+=lit*vec3(.009,.021,.047)+bar*vec3(.092,.122,.169);
    #include <opaque_fragment>`);
};
const polar=(a,r,y)=>[sin(a)*r,y,cos(a)*r];
const turnedHex=profile=>spun(profile,6).rotateY(PI/6);
const shifted=(g,angle,r,h)=>g.translate(0,h,r).rotateY(angle);
function glaze(){
  // Draw fine etched branches and minuscule ice flecks directly in each
  // pane. The unetched centre remains clear over the wick.
  const tex=texture(512,1024,(c,w,h)=>{
    let k=11615;
    function r(){return ((k=Math.imul(k,1664525)+1013904223)>>>0)/4294967296}
    const edge=c.createLinearGradient(0,0,w,0);
    for(const [t,v] of [[0,.76],[.06,.21],[.22,.051],[.8,.057],[.94,.21],[1,.74]])edge.addColorStop(t,'rgba(180,227,255,'+v+')');
    c.fillStyle=edge;c.fillRect(0,0,w,h);
    const foot=c.createLinearGradient(0,0,0,h);
    for(const [t,v] of [[0,.55],[.14,.014],[.75,.009],[1,.52]])foot.addColorStop(t,'rgba(201,235,255,'+v+')');
    c.fillStyle=foot;c.fillRect(0,0,w,h);
    function floret(x,y,b,a){
      c.save();c.translate(x,y);c.rotate(a);c.lineWidth=Math.max(1.5,b*.036);
      c.strokeStyle='#dffbffc9';c.lineCap='round';c.beginPath();
      for(let i=0;i<6;i++){
        c.moveTo(0,0);c.lineTo(0,b);
        for(let j=1;j<=3;j++){
          const d=b*(.186+j*.154),l=b*(.27-.029*j);
          c.moveTo(-l,d+l);c.lineTo(0,d);c.lineTo(l,d+l);
        }
        c.rotate(PI/3);
      }
      c.stroke();c.restore();
    }
    floret(253,271,59,.12);
    for(const s of [0,1]){
      floret(s?417:95,740,56,.19);
      floret(s?374:138,849,27,.46);
    }
    for(let i=0;i<4100;i++){
      const x=r()*w,y=r()*h,k=Math.min(x/w,1-x/w,y/h,1-y/h);
      if(k>.26*r()**1.9)continue;
      const b=.65+2.63*r()**4;c.fillStyle='rgba(226,253,255,'+(.11+.76*r())+')';c.fillRect(x,y,b,b*1.61);
    }
  });
  return new T.MeshPhongMaterial({name:'Etched crystal',map:tex,transparent:true,depthWrite:false,side:T.DoubleSide,shininess:63,specular:0xacccdd,emissive:0x07101c});
}

export function lantern(parent,x,y,z){
  const root=joint(parent,'Solstice lantern',x,y,z);
  root.rotation.y=.025;
  const {place,finish}=workshop();
  const shell=(path,c,m=lacquer)=>place(root,turnedHex(path),m,c);
  const turn=(path,c,m=gilt)=>place(root,spun(path,92),m,c);
  const cord=(p,r,c,m=gilt,steps=20)=>place(root,fillet(p,r,steps,8),m,c);
  shell([[.001,.005],[.327,.005],[.362,.016],[.369,.042],[.367,.054],[.35,.065],[.34,.098],
    [.316,.13],[.313,.171],[.332,.174],[.329,.193],[.288,.205],[0,.204]],blue);
  for(const [r,h,d,c] of [[.371,.046,.012,brass],[.349,.084,.007,bright],[.318,.135,.006,brass],[.334,.17,.009,bronze],[.333,.192,.008,bright]]){
    shell([[r-.007,h-d],[r,h-d*.63],[r+.001,h+d*.52],[r-.007,h+d]],c,gilt);
  }
  turn([[.001,.201],[.218,.201],[.23,.219],[.182,.222],[.165,.244],[.145,.249],[0,.246]],bronze);
  for(const [r,h,d] of [[.215,.222,.006],[.166,.246,.005]])place(root,ring(r,d,h),gilt,bright);
  // Six inset panes, each framed by a column, two capitals and a Gothic arch.
  const pane=glaze();
  const glassShape=new T.PlaneGeometry(.277,.591);
  const gp=glassShape.attributes.position;
  for(let i=0;i<4;i++)gp.setX(i,gp.getX(i)*(1+gp.getY(i)*.17));
  for(let i=0;i<6;i++){
    const a=i*PI/3,q=a+PI/6;
    const glass=add(root,glassShape,pane,...polar(a,.245,.49));
    glass.rotation.set(.041,a,0,'YXZ');glass.renderOrder=2;
    const local=(u,h,r=.258)=>[u*cos(a)+r*sin(a),h,r*cos(a)-u*sin(a)];
    const post=turnedPost();
    place(root,post,lacquer,blue);
    function turnedPost(){
      return spun([[.023,.18],[.031,.19],[.029,.24],[.019,.26],[.015,.289],[.014,.644],[.02,.714],
        [.029,.738],[.029,.765],[.021,.806]],20).translate(0,0,.286).rotateY(q);
    }
    for(const [h,w] of [[.206,.032],[.239,.029],[.271,.021],[.702,.022],[.74,.031],[.768,.031]]){
      place(root,shifted(ring(w,.0042,0,28,7),q,.286,h),gilt,h===.74?bright:brass);
    }
    for(const s of [-1,1]){
      cord([local(s*.139,.579),local(s*.117,.64),local(s*.062,.68),local(s*.024,.696),local(0,.728)],.0066,bright);
      cord([local(s*.133,.686),local(s*.099,.715),local(s*.082,.729),local(s*.074,.708),local(s*.084,.706)],.004,brass);
      cord([local(s*.139,.322,.246),local(s*.111,.277,.246),local(s*.06,.249,.246),local(0,.239,.246)],.0049,brass);
    }
    place(root,dome(...local(0,.71),.014,.021,.014,16,14),gilt,0xffca75);
    place(root,dome(...local(0,.71,.271),.007,.011,.007,16,14),jewel,0x128f9c);
    for(let k=-3;k<=3;k++)place(root,dome(...local(.04*k,.109,.293),.006,.008,.006,12,8),gilt,brass);
  }
  shell([[0,.765],[.293,.765],[.319,.782],[.324,.82],[.347,.852],[.392,.878],[.398,.898],[.374,.918],
    [.302,.949],[.233,.994],[.169,1.09],[.096,1.113],[.001,1.113]],blue);
  for(const [r,h,d,c] of [[.325,.795,.008,brass],[.353,.853,.012,bright],[.398,.883,.012,brass],[.38,.912,.006,bright]]){
    shell([[r-.009,h-d],[r,h-d*.32],[r+.003,h],[r,h+d*.61],[r-.008,h+d]],c,gilt);
  }
  // Snow follows the curved canopy. A slightly irregular rim dips over the
  // eaves and catches small tapered ice pendants.
  const cap=spun([[.07,1.147],[.136,1.139],[.165,1.105],[.193,1.059],[.242,1.007],[.317,.963],
    [.361,.947],[.372,.934],[.37,.921],[.356,.914],[.335,.913]],108);
  const cp=cap.attributes.position;
  for(let i=0;i<cp.count;i++){
    const x=cp.getX(i),z=cp.getZ(i),r=Math.hypot(x,z),a=Math.atan2(x,z);
    const edge=T.MathUtils.smoothstep(r,.19,.361);
    const warp=1+edge*(-.034*cos(6*a)+.012*sin(23*a));
    cp.setXYZ(i,x*warp,cp.getY(i)+edge*(.009*sin(a*7)+.007*cos(a*17)+.003*cos(a*49)),z*warp);
  }
  cap.computeVertexNormals();frost.side=T.DoubleSide;frost.emissive.set(0x536279);
  place(root,cap,frost,0xeff7ff);
  for(let i=0;i<34;i++){
    const a=i*2.39996,r=.347-.014*cos(6*a);
    if(i%3!==2)place(root,dome(...polar(a,r,.926+.014*cos(11*a)),.025+.013*sin(a*14),.022,.036,18,9),frost,0xf4fbff);
    if(i%2===0){
      const p=(h,w)=>[...polar(a,r-.005,h),w];
      place(root,loft([p(.911,.012),p(.879,.0085),p(.833,.0054),p(.754-.052*sin(31*a),.0004)],3,9),ice,0xcdfbff);
    }
  }
  turn([[.103,1.109],[.13,1.122],[.129,1.147],[.087,1.158],[.087,1.208],[.103,1.214],[.094,1.23],[.057,1.24],[0,1.244]],blue,lacquer);
  for(const [r,h,d] of [[.13,1.132,.007],[.093,1.16,.007],[.088,1.204,.005],[.098,1.223,.006]]){
    place(root,ring(r,d,h),gilt,brass);
  }
  for(let i=0;i<12;i++)place(root,dome(...polar(i*PI/6,.086,1.181),.009,.016,.009,14,8),recess,indigo);
  place(root,dome(0,1.254,0,.045,.044,.047),gilt,brass);
  const bail=joint(root,'Swivel bail',0,1.268,0);
  const handle=(r,w,h)=>ring(r,w,0,80,12).rotateX(PI/2).translate(0,h,0);
  place(bail,handle(.119,.013,.107),lacquer,blue);
  place(bail,handle(.111,.0036,.107),gilt,bright);
  for(const s of [-1,1])place(bail,dome(s*.067,.008,0,.014,.023,.015,18,14,[0,0,-s*.496]),gilt,brass);
  // Melted lip, a pool of wax, three-dimensional drips and a charred wick.
  const wax=spun([[0,.22],[.123,.221],[.132,.239],[.131,.423],[.13,.502],[.127,.533],[.116,.537],[.102,.509],[.069,.494],[0,.491]],91);
  const wp=wax.attributes.position;
  for(let i=0;i<wp.count;i++){
    const a=Math.atan2(wp.getX(i),wp.getZ(i));
    wp.setY(i,wp.getY(i)+T.MathUtils.smoothstep(wp.getY(i),.499,.538)*(.013*sin(4*a)+.009*cos(7*a)));
  }
  wax.computeVertexNormals();matte.emissive.set(0x341806);
  place(root,wax,matte,(c,x,h,z)=>c.set(0xffbe67).lerp(new T.Color(0xffedc1),T.MathUtils.smoothstep(h,.23,.51)));
  for(const [a,d] of [[-.21,.07],[-.88,.11],[.716,.129],[1.72,.084],[3.43,.088],[4.79,.117]]){
    const p=(r,h,w)=>[...polar(a,r,h),w];
    place(root,loft([p(.112,.527,.004),p(.13,.509,.014),p(.131,.48,.009),p(.131,.48-d*.71,.007),
      p(.129,.48-d,.015),p(.131,.467-d,0)],4,12),matte,0xffdb9d);
  }
  cord([[0,.493,0],[.003,.53,0],[.012,.554,0]],.0063,0x3d2119,recess,12);
  const wick=joint(root,'Flame',0,.536,0);
  const flameMat=new T.MeshBasicMaterial({vertexColors:true,name:'Ember'});
  place(wick,loft([[0,0,0,.006],[0,.025,0,.035],[0,.063,0,.041],[-.007,.1,0,.029],
    [.003,.135,0,.018],[.016,.167,.002,.002]],6,26),flameMat,
    (c,x,h,z)=>c.set(0xff8314).lerp(new T.Color(0xffffea),1-T.MathUtils.smoothstep(h,.041,.157)));
  for(const ob of finish())if(ob.material===ice)ob.renderOrder=3;
  const shine=light(root,0,.601,.088,.88,0xffbd47,.94);
  const aura=light(root,0,.53,0,1.54,0xffbf56,.49);
  const pool=light(root,0,.14,.223,1.32,0xffd079,.42);pool.scale.y=.525;
  const c=new T.Color(),white=new T.Color(0xffffea);
  return (t,age,tint)=>{
    const pulse=Math.max(0,sin(Math.min(1,age/.76)*PI))*exp(-age*.86);
    const flutter=.93+.099*sin(t*5.1)+.051*cos(t*8.32)+.031*cos(t*19.74);
    c.copy(tint).lerp(white,.104);
    for(const l of [shine,aura,pool])l.material.color.copy(c);
    shine.material.opacity=.474*flutter+.33*pulse;
    aura.material.opacity=.359*flutter+.36*pulse;
    pool.material.opacity=.42*flutter+.54*pulse;
    flameMat.color.copy(tint).lerp(white,.287);
    matte.emissive.copy(tint).multiplyScalar(.28*flutter);
    wick.scale.y=flutter+.291*pulse;
    wick.rotation.z=.083*cos(t*4.41)+.05*cos(t*7.51)+.16*pulse;
    bail.rotation.x=-.134+.041*sin(1.59*t)+.38*exp(-age*1.88)*sin(11*age);
  };
}

function chimeBody(){
  const form=new T.Group();form.name='Spun carillon';
  const {place,finish}=workshop();
  const profile=[[.177,-.154],[.184,-.152],[.19,-.147],[.192,-.139],[.189,-.131],
    [.181,-.121],[.171,-.111],[.159,-.098],[.148,-.082],[.139,-.065],[.132,-.046],
    [.126,-.027],[.121,-.006],[.117,.019],[.114,.039],[.113,.055],[.11,.077],[.103,.095],
    [.092,.111],[.078,.127],[.059,.139],[.037,.149],[.019,.152],[.004,.153]];
  place(form,spun(profile,138),gilt,brass);
  // A second, concave bell wall with a warm reflected rim and dark throat.
  const cavity=[[.003,.135],[.027,.134],[.056,.126],[.077,.109],[.096,.081],[.097,.029],
    [.101,-.012],[.113,-.057],[.13,-.096],[.156,-.13],[.167,-.146],[.171,-.151],[.177,-.154]];
  place(form,spun(cavity,136),recess,(c,x,h,z)=>c.set(0x31150d).lerp(new T.Color(0xad5b21),T.MathUtils.smoothstep(-h,.023,.157)));
  const bands=[[.18,-.151,.0065,bright],[.185,-.127,.0031,bronze],[.176,-.116,.003,brass],
    [.157,-.094,.0027,bronze],[.151,-.085,.0038,bright],[.14,-.064,.0034,brass],
    [.118,.022,.0032,bright],[.115,.034,.0017,bronze],[.114,.049,.004,bright],[.104,.094,.0027,bronze],[.046,.147,.005,bright]];
  for(const [r,y,w,c] of bands)place(form,ring(r,w,y,101,8),c===bronze?recess:gilt,c);
  place(form,spun([[.14,-.063],[.132,-.043],[.1263,-.022],[.1213,.003],[.118,.022]],104),lacquer,0x173d49);
  // Repeating gilt ice stars chased into a band of dark blue enamel.
  for(let i=0;i<12;i++){
    const a=i*TAU/12;
    const warp=(u,h)=>polar(a+u/.128,.123-h*.236+.0009*cos(h*74),h);
    for(let j=0;j<6;j++){
      const phi=PI*j/3;
      const radius=j%3?.024:.033;
      const p=(r,w=0)=>warp(r*sin(phi)+w*cos(phi),-.021+r*cos(phi)-w*sin(phi));
      place(form,fillet([p(.001),p(radius*.57),p(radius)],.00181,5,6),gilt,bright);
      for(const s of [-1,1]){
        place(form,fillet([p(radius*.48),p(radius*.62,s*.0036),p(radius*.773,s*.0063)],.0011,4,5),gilt,brass);
      }
    }
    place(form,dome(...warp(0,-.021),.0057,.0057,.0057,12,7),gilt,0xffecb0);
    place(form,dome(...warp(.0335,-.021),.0036,.0053,.0036,12,7),gilt,bright);
    for(const s of [-1,1]){
      const start=a+s*.067;
      const curl=[[0,.052],[.074,.068],[.135,.093],[.15,.107],[.113,.121],[.048,.117],[-.03,.094],[-.011,.076],[.042,.079]];
      place(form,fillet(curl.map(([off,h])=>polar(start+off*s,.115-(h-.062)*.196-.017*T.MathUtils.smoothstep(h,.089,.12),h)),.0019,19,6),gilt,bright);
    }
    for(let j=0;j<6;j++){
      place(form,dome(...polar(a+j*TAU/72,.146,-.073),.003,.003,.003,10,7),gilt,bright);
    }
  }
  place(form,ring(.039,.0106,0,68,11).rotateX(PI/2).translate(0,.19,0),gilt,bright);
  for(const [r,h] of [[.028,.155],[.024,.164]])place(form,ring(r,.006,h,42,8),gilt,brass);
  const tongue=joint(form,'Pendulum',0,.094,0);
  place(tongue,spun([[.006,-.249],[.012,-.201],[.009,-.19],[.006,-.137],[.009,-.041],[.011,.014]],21),recess,bronze);
  place(tongue,dome(0,-.247,0,.044,.047,.044,44,23),gilt,brass);
  place(tongue,ring(.043,.0021,-.248,45,7),gilt,bright);
  place(tongue,dome(0,-.288,0,.012,.012,.012,21,12),gilt,bright);
  finish();
  return form;
}
export function twinBells(scene){
  const left=chimeBody(),right=left.clone(true);
  scene.add(left,right);
  const a=left.getObjectByName('Pendulum'),b=right.getObjectByName('Pendulum');
  left.position.set(1.869,-2.046,1.366);right.position.set(2.188,-2.011,1.327);
  left.scale.setScalar(1.045);right.scale.setScalar(1.101);
  return age=>{
    const swing=sin(16.13*age)*exp(-age*1.86);
    const pendulum=sin(18.17*age+.31)*exp(-age*1.39);
    left.rotation.set(-.59-.11*swing,-.113,-.411+.59*swing);
    right.rotation.set(-.976+.067*swing,.153,.698-.601*swing);
    left.position.y=-2.036+.159*Math.abs(swing);
    right.position.y=-2.005+.139*Math.abs(swing);
    a.rotation.z=.092-.61*pendulum;b.rotation.z=-.077+.54*pendulum;
    a.rotation.x=.164+.185*pendulum;b.rotation.x=.212-.198*pendulum;
  };
}
