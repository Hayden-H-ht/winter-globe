const get=id=>document.getElementById(id);
const embedded=get('myPhotos');
const saved=JSON.parse(embedded.textContent);
function read(url){
  const image=new Image();image.src=url;return image.decode().then(()=>image);
}
export function setupPictures(photos,onOpen){
  const dialog=get('album'),file=get('pick'),status=get('caption');
  const viewer=get('large');
  let current=0;
  const ready=photos.ready.then(async()=>{
    for(let i=0;i<4;i++)if(saved[i]){
      try{photos.replace(i,await read(saved[i]))}catch{saved[i]=null}
    }
  });
  function update(index){
    current=(index+4)%4;
    const canvas=photos.cards[current].map.image;
    viewer.src=canvas.toDataURL('image/jpeg',.955);
    get('counter').textContent=(current+1)+' / 4';
    status.textContent='照片只在本机处理，可一次选择 1 至 4 张。';
  }
  function open(i){
    onOpen();update(i);dialog.showModal();
    ready.then(()=>update(current));
  }
  get('pictures').onclick=()=>open(0);
  get('closeAlbum').onclick=()=>dialog.close();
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
      update(start);
      status.textContent='已替换 '+count+' 张。保存网页即可保留照片。';
    }catch{update(start);status.textContent='有照片未能打开，请换用 JPG、PNG 或 WebP。'}
  });
  get('save').onclick=()=>{
    const html=document.documentElement.cloneNode(true);
    html.querySelector('#myPhotos').textContent=JSON.stringify(saved);
    html.querySelector('#large').removeAttribute('src');
    html.querySelector('#album').removeAttribute('open');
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
