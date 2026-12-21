/* An original 16-bar miniature, celesta and harp. The browser and the movie use the same score. */
export const sampleRate=32000;
export function score(loop=true){
  const length=34*sampleRate;
  const L=new Float32Array(length),R=new Float32Array(length);
  const bar=2.125;
  const harmonies=[
    [50,57,62,66,69,74],[45,57,61,64,69,73],[47,54,62,66,71,74],[43,55,59,62,66,71],
    [42,54,57,62,66,69],[40,52,59,62,67,71],[43,55,59,62,66,71],[45,52,57,61,64,69],
    [50,57,62,66,69,74],[49,57,61,64,69,76],[47,54,62,66,71,74],[42,54,57,61,64,69],
    [43,55,59,62,66,71],[40,52,55,59,62,67],[45,52,57,61,64,69],[38,50,57,62,66,74]
  ];
  const tune=[
    [81,0,78,76,74,0,78,0],[76,0,0,73,69,0,0,0],
    [71,0,74,0,78,0,81,0],[83,0,0,81,79,0,78,0],
    [76,78,81,0,86,0,85,0],[83,0,79,0,78,0,76,0],
    [74,0,0,76,78,0,79,0],[81,0,0,0,76,0,78,0],
    [81,0,78,76,74,0,78,0],[76,0,0,73,69,0,73,0],
    [74,0,78,0,83,0,85,0],[88,0,0,85,81,0,78,0],
    [79,0,83,0,86,0,81,0],[79,0,0,78,76,0,74,0],
    [73,0,76,0,81,0,73,0],[74,0,0,0,0,0,0,0]
  ];
  function note(sec,midi,volume,pan,bell=0){
    const hz=440*Math.pow(2,(midi-69)/12);
    const rate=2*Math.PI*hz/sampleRate,t0=Math.round(sec*sampleRate);
    const len=sampleRate*(bell?3.3:3.8);
    const partials=bell?[[1,1,1.98],[2.003,.278,3.27],[3.007,.077,5.21],[5.407,.039,9.5]]:[[1,1,1.63],[1.998,.294,2.25],[3,.145,2.66],[4.007,.067,4.31]];
    const left=volume*Math.sqrt(.5-pan*.46),right=volume*Math.sqrt(.5+pan*.46);
    for(const [ratio,amp,decay] of partials){
      let a=0,b=Math.sin(rate*ratio)*amp;
      const e=Math.exp(-decay/sampleRate),k=Math.cos(rate*ratio)*2*e,e2=e*e;
      for(let i=0;i<len;i++){
        let j=t0+i;
        if(j>=length){if(!loop)break;j-=length}
        const attack=Math.min(1,i/(bell?179:420));
        const v=a*attack;
        L[j]+=v*left;R[j]+=v*right;
        const next=k*b-e2*a;a=b;b=next;
      }
    }
  }
  for(let i=0;i<16;i++){
    const chord=harmonies[i];
    const start=i*bar;
    note(start,chord[0],.183,-.23);
    for(const [j,h] of [1,2,4,3,5,4,3,2].entries()){
      if(i===15&&j>=5)break;
      note(start+j*bar/8+.018,chord[h],.058+.009*Math.cos(17*j),.52*Math.sin(4*i+j*1.61));
      const m=tune[i][j];
      if(m)note(start+j*bar/8+.032,m,j%2?.097:.146,.26*Math.sin(i*2+j),1);
    }
    if([0,3,5,8,11,13,15].includes(i)){
      for(let j=0;j<3;j++)note(start+.071+j*.112,chord[j+3]+12,.027,.48-.33*j,1);
    }
  }
  if(!loop){
    // Synchronize the pair of brass bells to the rendered demonstration.
    for(const [delay,midi] of [[0,91],[.18,95],[.38,98]])note(14.17+delay,midi,.091,.46,1);
  }
  for(const [left,right,delay,gain] of [[R,L,.14,.219],[L,R,.207,.228],[R,L,.322,.161],[L,R,.433,.119]]){
    const d=Math.round(delay*sampleRate);
    for(let j=loop?0:d;j<length;j++)right[j]+=left[(j-d+length)%length]*gain;
  }
  for(let i=0;i<length;i++){
    const mult=loop?1.36:1.36*Math.min(1,(length-i)/(sampleRate*.68));
    L[i]=Math.tanh(L[i]*mult);R[i]=Math.tanh(R[i]*mult);
  }
  return [L,R];
}
