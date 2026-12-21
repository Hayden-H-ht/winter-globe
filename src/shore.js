import villages from './villages.json' with {type:'json'};
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));

// Match the panorama's cylindrical lens in portrait, landscape and full turns.
export function bearing(env,u){
  return wrap(env.turn.value+Math.atan(.57*(u-.5)*env.aspect.value/env.moon.value.w));
}
export function projectedX(env,angle){
  const delta=wrap(angle-env.turn.value);
  return Math.abs(delta)>1.5?Infinity:Math.tan(delta)*env.moon.value.w/.57;
}
export function atVillage(env,u,v,touch){
  const scale=env.moon.value.w;
  const local=(1-v-env.waterline.value)/scale;
  const pad=touch?.014:.0045;
  if(local<-.005-pad||local>.087+pad)return false;
  const a=bearing(env,u);
  return villages.some(({center,radius,top})=>Math.abs(a-center)<radius+.45*pad && local<top+pad);
}
// Use the original camera direction for ambient launches. The fireworks then
// stay over the same quay throughout a drag and go out of view with it.
export function quay(env,side,jitter){
  const aspect=env.aspect.value,scale=env.moon.value.w;
  const goal=side*Math.min(.406,Math.atan((side<0?.387:.35)*.57*aspect/scale)+jitter);
  let nearest=Infinity,az=0;
  for(const {center,radius} of villages){
    const place=center+Math.max(-radius*.72,Math.min(radius*.72,goal-center));
    if(Math.abs(goal-place)<nearest){az=place;nearest=Math.abs(goal-place)}
  }
  return az;
}
