// Deterministic renderer test for the actual world-space pick routine.
// Render with node render.js shoreline 1366 768 7 24 0 88.
export function checkShore({draw,pick,activate},w,h,i){
  const at=14.17,front=-.135,small=w/h<.76;
  const right=small?[.915,.479]:[.827,.562];
  const left=small?[.093,.48]:[.091,.566];
  function expectHit([u,v],target,touch=false){
    const result=pick(u,v,touch);
    if(result!==target)throw Error('Pick at '+[w,h,u,v]+' gave '+result+', expected '+target);
  }
  if(i===0){
    draw(at,front);
    for(const p of [right,left]){expectHit(p,'shore');expectHit(p,'shore',true)}
    expectHit([.93,.801],'snow');
    expectHit([.886,.215],'sky');
    expectHit(small?[.88,.58]:[.752,.729],'lamp');
    expectHit(small?[.135,.572]:[.25,.68],'bear');
    return;
  }
  if(i===1)activate('shore',...right,at);
  if(i<4){
    const age=[0,.36,1.15,1.86][i];
    draw(at,front,1,0,0,0,0,-1,null,at,at+age);
    return;
  }
  if(i===4){
    draw(at,front+Math.PI);
    for(const p of [left,right])if(pick(...p,true)==='shore')throw Error('Village hit on far side');
  }else if(i===5){
    activate('reset');
    draw(at,front+Math.PI*2);
    expectHit(right,'shore',true);
    expectHit(left,'shore');
  }else if(i===6){
    activate('shore',...left,at);
    draw(at,front+2*Math.PI,1,0,0,0,0,-1,null,at,at+1.86);
  }
}