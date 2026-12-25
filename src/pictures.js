const get=id=>document.getElementById(id);
const embedded=get('myPhotos');
const saved=JSON.parse(embedded.textContent);
function read(url){
  const image=new Image();image.src=url;return image.decode().then(()=>image);
}
export function setupPictures(photos,onOpen){
  const dialog=get('album'),file=get('pick'),status=get('caption');
  const viewer=get('large');
  const stage=get('photoStage');
  const descriptions=['白色演出服，手持话筒微笑','紫色上衣，向观众挥手','在红色舞台上弹吉他','在彩色钢琴前演唱'];
  let current=0;
  const prints=get('prints');
  const previews=photos.cards.map((_,index)=>{
    const button=document.createElement('button');
    const preview=document.createElement('img');
    preview.alt='';
    button.setAttribute('aria-label','第 '+(index+1)+' 张相片');
    button.onclick=()=>update(index);
    button.append(preview);
    prints.append(button);
    return button;
  });
  function refreshPrints(){
    previews.forEach((button,i)=>{
      const map=photos.cards[i].map.image;
      const thumb=document.createElement('canvas');
      const scale=126/Math.max(map.width,map.height);
      thumb.width=Math.max(1,Math.round(map.width*scale));
      thumb.height=Math.max(1,Math.round(map.height*scale));
      const ctx=thumb.getContext('2d');
      ctx.imageSmoothingQuality='high';
      ctx.drawImage(map,0,0,thumb.width,thumb.height);
      button.firstElementChild.src=thumb.toDataURL('image/jpeg',.88);
    });
  }
  function zoom(on){
    dialog.classList.toggle('enlarged',on);
    stage.setAttribute('aria-pressed',String(on));
    stage.setAttribute('aria-label',on?'还原相片':'放大相片');
  }
  const ready=photos.ready.then(async()=>{
    for(let i=0;i<4;i++)if(saved[i]){
      try{photos.replace(i,await read(saved[i]))}catch{saved[i]=null}
    }
    refreshPrints();
  });
  function update(index){
    current=(index+4)%4;
    previews.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===current)));
    viewer.src=saved[current]||photos.originals[current];
    viewer.alt=saved[current]?'我的相片 '+(current+1):descriptions[current];
    get('counter').textContent=(current+1)+' / 4';
    status.textContent='点相片放大，左右滑动切换。';
  }
  function open(i){
    onOpen();zoom(false);update(i);dialog.showModal();
    ready.then(()=>update(current));
  }
  get('pictures').onclick=()=>open(0);
  get('closeAlbum').onclick=()=>dialog.close();
  dialog.addEventListener('cancel',e=>{
    if(dialog.classList.contains('enlarged')){e.preventDefault();zoom(false)}
  });
  let down=null,swiped=false;
  stage.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary)return;
    stage.setPointerCapture(e.pointerId);
    down={x:e.clientX,y:e.clientY,id:e.pointerId};swiped=false;
  });
  stage.addEventListener('pointerup',e=>{
    if(down?.id!==e.pointerId)return;
    const dx=e.clientX-down.x,dy=e.clientY-down.y;
    down=null;
    if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.3){
      swiped=true;update(current+(dx<0?1:-1));
    }
  });
  stage.addEventListener('pointercancel',()=>{down=null;swiped=false});
  stage.addEventListener('click',e=>{
    if(e.detail&&swiped){swiped=false;return}
    zoom(!dialog.classList.contains('enlarged'));
  });
  get('prev').onclick=()=>update(current-1);
  get('next').onclick=()=>update(current+1);
  dialog.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft')update(current-1);
    if(e.key==='ArrowRight')update(current+1);
  });
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const box=dialog.getBoundingClientRect();
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();
  });
  get('change').onclick=()=>file.click();
  file.addEventListener('change',async()=>{
    const files=[...file.files].slice(0,4);
    file.value='';
    const start=current;
    let count=0;
    await ready;
    try{
      for(let j=0;j<files.length;j++){
        const url=URL.createObjectURL(files[j]);
        try{
          const i=(start+j)%4;
          photos.replace(i,await read(url));
          saved[i]=photos.cards[i].map.image.toDataURL('image/jpeg',.94);
          count++;
        }finally{URL.revokeObjectURL(url)}
      }
      refreshPrints();update(start);
      status.textContent='已替换 '+count+' 张。保存网页即可保留照片。';
    }catch{update(start);status.textContent='有照片未能打开，请换用 JPG、PNG 或 WebP。'}
  });
  get('save').onclick=()=>{
    const html=document.documentElement.cloneNode(true);
    html.querySelector('#myPhotos').textContent=JSON.stringify(saved);
    html.querySelector('#large').removeAttribute('src');
    html.querySelector('#large').alt='圣诞树上的相片';
    html.querySelector('#prints').replaceChildren();
    html.querySelector('#counter').textContent='1 / 4';
    html.querySelector('#album').removeAttribute('open');
    html.querySelector('#album').classList.remove('enlarged');
    html.querySelector('#photoStage').setAttribute('aria-pressed','false');
    html.querySelector('#photoStage').setAttribute('aria-label','放大相片');
    html.querySelector('body').classList.remove('quiet','melting');
    html.querySelector('#begin').hidden=false;
    html.querySelector('#world').className='is-intro';
    const intro=html.querySelector('#intro-overlay');
    intro.hidden=false;intro.className='waiting-surface';intro.removeAttribute('style');
    html.querySelector('#reveal-flash').className='';
    html.querySelector('#scene').hidden=false;
    html.querySelector('#failure').hidden=true;
    html.querySelector('#still').removeAttribute('src');
    html.querySelector('#cover source').removeAttribute('srcset');
    html.querySelector('#cover').hidden=false;
    html.querySelector('#still').hidden=false;
    html.querySelector('#controls').hidden=true;
    html.querySelector('#voyage').hidden=true;
    html.querySelector('#horizonTools').hidden=false;
    html.querySelector('#closeTools').hidden=true;
    html.querySelector('#help').hidden=true;
    html.querySelector('#tips').setAttribute('aria-expanded','false');
    const orbit=html.querySelector('#orbit');
    orbit.setAttribute('aria-pressed','false');orbit.title='缓慢环绕雪山';
    orbit.setAttribute('aria-label',orbit.title);orbit.querySelector('span').textContent='环绕';
    html.querySelector('#trail').hidden=true;
    html.querySelector('#fireworkStyles').hidden=true;
    html.querySelector('#sky').setAttribute('aria-pressed','false');
    html.querySelector('#sky').setAttribute('aria-label','夜空，开启烟花秀');
    html.querySelector('#sky').title='夜空 · 开启烟花秀（F）';
    html.querySelectorAll('#fireworkStyles button').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===0)));
    html.querySelector('#bear').classList.remove('charging','sent');
    const detail=html.querySelector('#detail');
    detail.setAttribute('aria-pressed','false');
    detail.title='近看轻松熊';detail.setAttribute('aria-label',detail.title);
    detail.querySelector('span').textContent='近看';
    html.querySelectorAll('#trail .lit').forEach(b=>b.classList.remove('lit'));
    html.querySelector('#wish').disabled=true;
    html.querySelector('#scene').removeAttribute('title');
    html.querySelector('#scene').removeAttribute('style');
    html.querySelector('#scene').removeAttribute('data-engine');
    html.querySelector('#music').setAttribute('aria-pressed','false');
    html.querySelector('#music').setAttribute('aria-label','开启音乐');
    html.querySelector('#music').title='开启音乐';
    html.querySelector('#full').setAttribute('aria-pressed','false');
    html.querySelector('#full').setAttribute('aria-label','全屏');
    html.querySelector('#full').title='全屏';
    html.querySelector('#full').hidden=false;
    const link=document.createElement('a');
    const blob=new Blob(['<!doctype html>\n',html.outerHTML],{type:'text/html;charset=utf-8'});
    link.href=URL.createObjectURL(blob);link.download='我的圣诞水晶球.html';link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),8000);
    status.textContent='下载的网页里包含所选照片，打开即可观看。';
  };
  return {open,dialog,ready};
}
