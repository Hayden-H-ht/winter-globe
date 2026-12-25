import villages from './villages.json' with {type:'json'};

// The camera travels inside the shore ring. Convert the old front bearings
// to world angles once, so the original villages still frame the snow globe.
export const coast=26,arm=7.8,eye=1.52;
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const toCoast=a=>a+Math.asin(arm/coast*Math.sin(a));
export const hamlets=villages.map(({center,radius,top})=>({
  center:toCoast(center),radius:(toCoast(center+radius)-toCoast(center-radius))*.5,top
}));
for(const center of [-2.27,-1.36,1.09,1.82,3.09]){
  hamlets.push({center,radius:.043,top:.037});
}
export function bearing(env,u){
  const a=Math.atan(.57*(u-.5)*env.aspect.value/env.moon.value.w);
  return wrap(env.turn.value+toCoast(a));
}
export function projectedX(env,angle){
  const delta=angle-env.turn.value;
  const depth=Math.cos(delta)+arm/coast;
  return depth<=.01?Infinity:Math.sin(delta)/depth*env.moon.value.w/.57;
}
export function atVillage(env,u,v,touch){
  const scale=env.moon.value.w;
  const pad=touch?.014:.005;
  const a=bearing(env,u);
  const depth=arm+coast*Math.cos(a-env.turn.value);
  const base=env.waterline.value+scale*eye/.57*(1/(arm+coast)-1/depth);
  const local=(1-v-base)/scale;
  return local>-.005-pad&&hamlets.some(({center,radius,top})=>
    Math.abs(wrap(a-center))<radius+.65*pad&&local<top*(coast+arm)/depth+pad);
}
export function quay(env,side,jitter){
  const aspect=env.aspect.value,scale=env.moon.value.w;
  const goal=toCoast(side*Math.min(.406,Math.atan((side<0?.387:.35)*.57*aspect/scale)+jitter));
  let nearest=Infinity,az=0;
  for(const {center,radius} of hamlets){
    const place=center+Math.max(-radius*.72,Math.min(radius*.72,goal-center));
    if(Math.abs(goal-place)<nearest){az=place;nearest=Math.abs(goal-place)}
  }
  return az;
}
