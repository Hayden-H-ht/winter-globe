// Exercise actual touch input, not programmatic clicks. No WebGL or network
// completion is allowed to gate revealing the light view and its controls.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const serve=require('./serve.cjs');
const exe=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const mobile={viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true};
const desktop={viewport:{width:1366,height:768}};
const offline=pathToFileURL(path.resolve('圣诞水晶球.html')).href;
const saved=process.argv[2];
const launch=()=>chromium.launch({executablePath:exe,args:['--enable-gpu']});

async function setup(browser,profile,slow=false){
  const page=await browser.newPage(profile);
  page.setDefaultTimeout(10000);
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('console',e=>{if(e.type()==='warning'&&e.text().startsWith('3D'))console.log(e.text().slice(0,140))});
  const cdp=await page.context().newCDPSession(page);
  if(slow)await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  await page.addInitScript(()=>{
    const log=window.log={long:[]};
    const stamp=key=>{log[key]=Math.round(performance.now())};
    new PerformanceObserver(list=>{
      for(const e of list.getEntries())log.long.push([Math.round(e.startTime),Math.round(e.duration)]);
    }).observe({type:'longtask',buffered:true});
    document.addEventListener('pointerdown',e=>{if(e.target.id==='begin')stamp('down')},true);
    for(const type of ['pointerup','click'])document.addEventListener(type,e=>{
      if(e.target.id!=='begin'||(type==='pointerup'&&e.pointerType!=='touch')||(type==='click'&&e.pointerType==='touch'))return;
      stamp('click');
      requestAnimationFrame(()=>{
        stamp('response');
        log.unlocked=document.querySelector('#begin').hidden;
        const watch=()=>{
          if(document.querySelector('#intro-overlay').hidden)stamp('clear');
          else requestAnimationFrame(watch);
        };
        watch();
      });
    },true);
  });
  const touch=(x=190,y=385)=>profile.hasTouch?page.touchscreen.tap(x,y):page.mouse.click(x,y);
  const stats=async label=>{
    const info=await page.evaluate(()=>({log,paint:performance.getEntriesByName('first-contentful-paint')[0]?.startTime}));
    const {down,click,response,clear,unlocked,long}=info.log;
    console.log(label,{paint:info.paint!=null?Math.round(info.paint):null,tap:down,clickToFrame:response-click,pointerToFrame:response-down,
      clickToClear:clear-click,long:long.slice(0,6),longCount:long.length});
    assert(unlocked,'begin must be disabled by next frame');
    assert(response-click<300,'tap feedback was too slow');
    assert(clear-click<920,'intro stayed visible');
    assert.deepEqual(errors,[]);
  };
  const enter=async()=>{
    await page.waitForSelector('#begin:visible');
    await touch();
    await page.waitForFunction(()=>window.log?.response!==undefined);
    assert(await page.locator('#begin').isHidden());
    await page.waitForSelector('#sky:visible',{timeout:1800});
    await page.waitForSelector('#pictures:visible',{timeout:1800});
    assert(await page.locator('#album').isHidden(),'opening touch leaked to photo');
    assert.equal(await page.getAttribute('#sky','aria-pressed'),'false','opening touch leaked to sky');
  };
  const click=async selector=>{
    if(profile.hasTouch)await page.tap(selector);else await page.click(selector);
  };
  const useSky=async()=>{
    await click('#sky');
    assert.equal(await page.getAttribute('#sky','aria-pressed'),'true');
    await click('#fireworkStyles button:last-child');
    assert.equal(await page.locator('#fireworkStyles button:last-child').getAttribute('aria-pressed'),'true');
  };
  const usePhotos=async()=>{
    await click('#pictures');await page.waitForSelector('#album[open]');
    await click('#next');assert.equal(await page.textContent('#counter'),'2 / 4');
    await click('#closeAlbum');
  };
  const ready=async()=>{
    await page.waitForFunction(()=>window.log?.clear!==undefined);
    await page.waitForSelector('body:not(.postcard) #rendered',{timeout:70000});
    await page.waitForSelector('#cover',{state:'hidden'});
    assert(await page.locator('#detail').isVisible());
  };
  return {page,cdp,click,touch,stats,enter,ready,useSky,usePhotos,errors};
}

async function stalled(browser){
  let resume,downloads=0;
  const {server,url}=await serve((name,response)=>{
    if(name==='/'&&!resume){
      const html=fs.readFileSync('index.html','utf8');
      const end=html.indexOf('</script>')+'</script>'.length;
      response.writeHead(200,{'Content-Type':'text/html;charset=utf-8'});
      response.write(html.slice(0,end));
      resume=()=>response.end(html.slice(end));
      return true;
    }
    if(name.endsWith('.js')){downloads++;return true}
  });
  const {page,touch,stats,useSky,usePhotos,click}=await setup(browser,mobile,true);
  try{
    await page.goto(url,{waitUntil:'commit'});
    await page.waitForSelector('#begin:visible');
    await touch();
    await page.waitForFunction(()=>log.clear!==undefined,null,{timeout:1300});
    assert.equal(await page.evaluate(()=>document.readyState),'loading');
    assert(await page.locator('#arrival').isVisible());
    await stats('HTML stalled before controls, phone CPU 4x');
    resume();
    await page.waitForSelector('#sky:visible');
    await useSky();await usePhotos();
    assert.equal(downloads,1);
    await page.waitForFunction(()=>document.querySelector('#sparks').getContext('2d').getImageData(0,0,390,460).data.some(v=>v));
    assert(await page.locator('#detail').isHidden());
    await click('#play');
    await page.waitForSelector('#begin:visible');await touch(32,56);await page.waitForTimeout(500);
    assert.equal(await page.getAttribute('#sky','aria-pressed'),'false');
    await stats('3D script never returned, replay still works');
  }finally{await page.close();server.closeAllConnections();server.close()}
}
async function brokenModel(browser){
  let fail=true;
  const {server,url}=await serve((name,r)=>{
    if(name.endsWith('Snowdrop.glb')&&fail){r.writeHead(503).end();return true}
  });
  const {page,click,enter,ready,stats,useSky,usePhotos}=await setup(browser,mobile);
  try{
    await page.goto(url,{waitUntil:'domcontentloaded'});await enter();
    await page.waitForSelector('#retry:visible');
    await useSky();await usePhotos();
    fail=false;await click('#retry');
    await click('#pictures');await click('#next');
    await ready();
    assert.equal(await page.textContent('#counter'),'2 / 4');
    assert(await page.locator('#album').isVisible());
    await click('#closeAlbum');
    assert.equal(await page.getAttribute('#sky','aria-pressed'),'true');
    assert.equal(await page.locator('#fireworkStyles button:last-child').getAttribute('aria-pressed'),'true');
    await stats('503 on model, retry, open album and firework style retained');
  }finally{await page.close();server.closeAllConnections();server.close()}
}
async function disconnected(browser){
  const {server,url}=await serve((name,r)=>{
    if(name==='/')return false;
    r.writeHead(503).end();return true;
  });
  const {page,click,enter,stats,useSky}=await setup(browser,mobile);
  try{
    await page.goto(url,{waitUntil:'domcontentloaded'});await enter();
    await page.waitForSelector('#retry:visible');
    await page.waitForFunction(()=>getComputedStyle(document.getElementById('world')).backgroundImage.includes('data:image'));
    await useSky();await click('#pictures');
    for(let i=0;i<4;i++){
      await page.waitForFunction(()=>document.getElementById('large').naturalWidth>65);
      const src=await page.getAttribute('#large','src');
      assert(src.startsWith('data:image/webp'));
      await click('#next');
    }
    await click('#closeAlbum');await stats('HTML only, every external request failed');
  }finally{await page.close();server.closeAllConnections();server.close()}
}
async function regular(browser,profile,url,label,slow,throttle){
  const {page,cdp,click,stats,enter,ready,useSky,usePhotos}=await setup(browser,profile,slow);
  try{
    if(url===offline)await page.context().setOffline(true);
    if(throttle){
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:230,
        downloadThroughput:96*1024,uploadThroughput:40*1024,connectionType:'cellular3g'});
    }
    await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
    await enter();
    await useSky();await usePhotos();
    if(throttle){
      assert(await page.locator('#still').isVisible());
      await page.waitForFunction(()=>log.clear!==undefined);
      await stats(label);
      return;
    }
    await ready();
    await stats(label);
    assert.equal(await page.locator('#scene').getAttribute('data-engine'),'worker');
    await click('#sky');
    await click('#orbit');assert.equal(await page.getAttribute('#orbit','title'),'停止环绕');
    await click('#orbit');await click('#play');
    assert(await page.locator('#begin').isVisible());
    await page.keyboard.press('Enter');
    await page.waitForSelector('#sky:visible');
    assert(await page.locator('#begin').isHidden());
  }finally{await page.close()}
}
(async()=>{
 const browser=await launch();
 const {url,server}=await serve();
 try{
   if(!saved)await stalled(browser);
   if(!saved)await disconnected(browser);
   if(!saved)await brokenModel(browser);
   await regular(browser,mobile,saved||url,'3G 96 KiB/s, 230ms, phone CPU 4x',true,true);
   await regular(browser,mobile,saved||url,'Phone CPU 4x with 3D',true,false);
   await regular(browser,desktop,saved||url,'Desktop with 3D',false,false);
   if(!saved)await regular(browser,mobile,offline,'Offline file, network disabled',false,false);
   console.log('PASS responsive frost, input and handoff');
 }finally{await browser.close();server.closeAllConnections();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
