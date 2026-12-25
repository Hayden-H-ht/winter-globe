// End-to-end tests for streaming progress, the original 7.6s frost and
// a deliberate skip. Serve actual shipping files, including the worker.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const serve=require('./serve.cjs');
const exe=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const phone={viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true};
const desktop={viewport:{width:1366,height:768}};
const offline=pathToFileURL(path.resolve('圣诞水晶球.html')).href;
const remote=process.argv[2];
async function setup(browser,profile,slow=false){
  const page=await browser.newPage(profile);
  page.setDefaultTimeout(10000);
  const errors=[],assets=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('request',request=>{if(request.url().startsWith('http'))assets.push(decodeURI(request.url()))});
  page.on('console',e=>{if(e.type()==='error'&&/shader error|failed to compile/i.test(e.text()))errors.push(e.text().slice(0,200))});
  const cdp=await page.context().newCDPSession(page);
  if(slow)await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  await page.addInitScript(()=>{
    const log=window.log={long:[],progress:[],stages:[],times:[]};
    new PerformanceObserver(list=>{
      for(const e of list.getEntries())log.long.push([Math.round(e.startTime),Math.round(e.duration)]);
    }).observe({type:'longtask',buffered:true});
    const observer=new MutationObserver(()=>{
      const meter=document.querySelector('#load-track');
      if(meter){
        const pct=Number(meter.getAttribute('aria-valuenow'));
        if(pct!==log.progress.at(-1)){
          log.progress.push(pct);
          log.stages.push(document.getElementById('load-stage')?.textContent);
          log.times.push(Math.round(performance.now()));
        }
      }
    });
    observer.observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-valuenow']});
    for(const type of ['click','touchend'])document.addEventListener(type,e=>{
      if(e.target.closest('#begin')){
        log.tap=performance.now();
        requestAnimationFrame(()=>{
          log.nextFrame=performance.now();
          log.acted=document.getElementById('intro-overlay').classList.contains('revealing');
        });
      }
    },true);
  });
  const tap=()=>profile.hasTouch?page.touchscreen.tap(195,415):page.mouse.click(648,343);
  const check=async()=>{
    await page.waitForSelector('#begin:visible',{timeout:100000});
    await page.waitForSelector('#prelude',{state:'hidden',timeout:3500});
    assert(await page.locator('#controls').isHidden());
    assert(await page.locator('#intro-overlay').isVisible());
    assert.equal(await page.textContent('#load-percent'),'100%');
    assert(!assets.some(url=>/quick\/(tall|wide|crags)\.|photos\/.+\.jpg/.test(url)),'wrong starting assets');
    const detail=await page.evaluate(()=>({
      ice:log.times.at(-1),progress:log.progress,updates:log.progress.length,
      long:log.long.slice(-5),width:document.querySelector('#intro-snow-canvas').width,
      scene:+document.querySelector('#scene-progress').getAttribute('aria-valuenow')
    }));
    assert(detail.progress.every((x,i,list)=>!i||x>=list[i-1]),'progress went backwards');
    assert(detail.progress.includes(42)&&detail.progress.at(-1)===100);
    assert(detail.width>=profile.viewport.width);
    delete detail.progress;
    console.log('ready',detail);
    assert.deepEqual(errors,[]);
  };
  const enter=async(skip)=>{
    await tap();
    await page.waitForSelector('#skip-thaw:visible',{timeout:1000});
    await page.waitForFunction(()=>log.acted);
    await page.waitForTimeout(220);
    if(skip)await tap();
    else{
      await page.waitForTimeout(1900);
      assert(await page.locator('#skip-thaw').isVisible());
      assert(await page.locator('#intro-overlay.revealing').count());
    }
    await page.waitForSelector('#controls:visible',{timeout:skip?950:8500});
    const [response,elapsed]=await page.evaluate(()=>[Math.round(log.nextFrame-log.tap),Math.round(performance.now()-log.tap)]);
    console.log({response,elapsed,skip});
    assert(response<340,'first gesture did not respond');
    assert(skip?elapsed<1900:elapsed>=7450&&elapsed<9300);
    assert(await page.locator('#album').isHidden(),'opening gesture leaked');
    assert.equal(await page.getAttribute('#sky','aria-pressed'),'false');
    assert(await page.locator('#intro-overlay').isHidden());
    assert.deepEqual(errors,[]);
  };
  return {page,cdp,tap,check,enter,errors,assets};
}
async function stream(browser){
  let resume,pending;
  const bytes=fs.readFileSync('src/quick/winter.glb'),quarter=Math.floor(bytes.length/4);
  const {server,url}=await serve((name,r)=>{
    if(name==='/'){
      const html=fs.readFileSync('index.html','utf8');
      const offset=html.indexOf('</script>',html.indexOf('root.firstWait'))+9;
      r.writeHead(200,{'Content-Type':'text/html;charset=utf-8'});
      r.write(html.slice(0,offset));resume=()=>r.end(html.slice(offset));return true;
    }
    if(name==='/src/quick/winter.glb'){
      r.writeHead(200,{'Content-Type':'model/gltf-binary'});
      r.write(bytes.subarray(0,quarter));pending=r;return true;
    }
  });
  const {page,check,enter}=await setup(browser,phone,true);
  try{
    await page.goto(url,{waitUntil:'commit'});
    await page.waitForSelector('#prelude:visible');
    assert.equal(await page.locator('#world').count(),0);
    assert.equal(await page.textContent('#load-percent'),'0%');
    resume();
    await page.waitForSelector('#files',{state:'attached'});
    await page.waitForFunction(()=>document.getElementById('still').naturalWidth>0);
    const total=await page.evaluate(()=>{
      const asset=id=>JSON.parse(document.getElementById(id).textContent);
      const sizes=asset('files');
      if(document.getElementById('still').currentSrc.includes('.avif?')){
        for(const [key,[,n]] of Object.entries(asset('alternatives')))sizes[key]=n;
      }
      return Object.values(sizes).reduce((sum,n)=>sum+n,0);
    });
    const progress=received=>4+Math.floor(73*(total-bytes.length+received)/total);
    const waitAt=async value=>{
      await page.waitForFunction(n=>Number(document.querySelector('#scene-progress').getAttribute('aria-valuenow'))===n,value);
      await page.waitForTimeout(650);
      assert.equal(await page.locator('#scene-fill').evaluate(el=>el.style.width),value+'%');
      assert.equal(await page.locator('#scene-progress').getAttribute('aria-valuenow'),String(value));
      assert(!await page.locator('#rendered').count());
    };
    await waitAt(progress(quarter));
    await check();
    await enter(true);
    assert(await page.locator('#arrival').isVisible());
    await page.screenshot({path:'test/progress-paused.jpg',quality:94});
    pending.write(bytes.subarray(quarter,quarter*2));
    await waitAt(progress(quarter*2));
    console.log('PASS ice opens before 3D, measured bytes',progress(quarter),progress(quarter*2));
    await page.tap('#sky');
    await page.tap('#pictures');await page.tap('#next');
    pending.end(bytes.subarray(quarter*2));
    await page.waitForSelector('#scene[data-engine]',{timeout:35000});
    assert.equal(await page.textContent('#counter'),'2 / 4');
    await page.tap('#closeAlbum');
    assert.equal(await page.getAttribute('#sky','aria-pressed'),'true');
    assert(await page.locator('#arrival').isHidden());
  }finally{await page.close();server.closeAllConnections();server.close()}
}
async function fault(browser){
  let failure='error',loads=0;
  const {server,url}=await serve((name,r)=>{
    if(!name.endsWith('/Snowdrop.glb'))return;
    loads++;
    if(failure==='error'){r.writeHead(503,{'Cache-Control':'max-age=600'}).end();return true}
    if(failure==='partial'){
      r.writeHead(200,{'Content-Type':'model/gltf-binary','Cache-Control':'max-age=600'});
      r.end(fs.readFileSync('src/Snowdrop.glb').subarray(0,512));return true;
    }
  });
  const {page,check,enter,errors}=await setup(browser,phone);
  try{
    await page.goto(url,{waitUntil:'domcontentloaded'});
    await check();
    await enter(true);
    await page.waitForSelector('#retry:visible');
    assert.notEqual(await page.getAttribute('#scene-progress','aria-valuenow'),'100');
    await page.screenshot({path:'test/progress-error.jpg'});
    await page.tap('#sky');await page.tap('#pictures');await page.tap('#next');
    assert.equal(await page.textContent('#counter'),'2 / 4');
    await page.tap('#closeAlbum');
    failure='partial';
    await page.tap('#retry');await page.waitForSelector('#retry:visible');
    assert.equal(loads,2,'a cached HTTP error was reused');
    assert(await page.locator('#begin').isHidden());
    failure='';
    await page.tap('#retry');
    await page.waitForSelector('#scene[data-engine]',{timeout:35000});
    assert.equal(await page.getAttribute('#scene-progress','aria-valuenow'),'100');
    assert.equal(await page.locator('#rendered').count(),1);
    assert.equal(loads,3,'a cached short response was reused');
    assert.equal(await page.getAttribute('#sky','aria-pressed'),'true');
    assert.deepEqual(errors,[]);
    console.log('PASS cached server error, truncated mesh, 3D retry with album and active sky');
  }finally{await page.close();server.closeAllConnections();server.close()}
}
async function fallbackImages(browser,brokenCover){
  let avif=0,webp=0;
  const {server,url}=await serve((name,res)=>{
    if(name.endsWith('/crags.webp'))webp++;
    if(name.endsWith('/crags.avif'))avif++;
    if(brokenCover&&name.startsWith('/src/first/')&&name.endsWith('.avif')){
      res.writeHead(404).end();return true;
    }
    if(!brokenCover&&name.endsWith('/crags.avif')){
      // The size is correct but the decoder cannot read the texture.
      res.writeHead(200,{'Content-Type':'image/avif'});
      res.end(Buffer.alloc(fs.statSync('src/delivery/crags.avif').size));return true;
    }
  });
  const {page,check,enter,errors}=await setup(browser,phone);
  try{
    await page.goto(url,{waitUntil:'domcontentloaded'});
    await check();await enter(true);
    await page.waitForSelector('#scene[data-engine]',{timeout:35000});
    const image=await page.locator('#still').evaluate(e=>[e.currentSrc,e.naturalWidth]);
    assert(image[0].includes(brokenCover?'.webp?':'.avif?'));
    assert.equal(image[1],864);
    assert.equal(avif,brokenCover?0:1);
    assert.equal(webp,1);
    assert.deepEqual(errors,[]);
    console.log('PASS WebP recovery for '+(brokenCover?'unavailable opening frame':'unsupported AVIF texture'));
  }finally{await page.close();server.closeAllConnections();server.close()}
}
async function stalledWorker(browser){
  const {server,url}=await serve();
  const {page,enter,errors}=await setup(browser,phone);
  try{
    await page.addInitScript(()=>{
      window.Worker=class extends Worker {
        postMessage(msg,...rest){
          if(msg.kind==='init'){window.simulatedStall=true;return}
          if(msg.surface){window.iceWorker=this;return}
          if(this!==window.iceWorker)super.postMessage(msg,...rest);
        }
      };
    });
    await page.goto(url);
    await page.waitForFunction(()=>window.simulatedStall);
    await page.waitForSelector('#load-preview:visible');
    assert.equal(await page.getAttribute('#scene-progress','aria-valuenow'),'78');
    await page.waitForSelector('#begin:visible',{timeout:10000});
    await page.waitForSelector('#prelude',{state:'hidden'});
    await enter(true);
    await page.waitForSelector('#retry:visible',{timeout:16000});
    await page.tap('#retry');
    await page.waitForSelector('#scene[data-engine]',{timeout:35000});
    assert.equal(await page.getAttribute('#rendered','data-engine'),'page');
    assert.equal(await page.locator('#rendered').count(),1);
    assert.equal(await page.textContent('#load-percent'),'100%');
    assert.deepEqual(errors,[]);
    console.log('PASS stalled 3D worker, page retry and nonresponsive frost worker recovery');
  }finally{await page.close();server.closeAllConnections();server.close()}
}
async function run(browser,profile,url,skip){
  const {page,check,enter}=await setup(browser,profile,profile===phone);
  try{
    if(url===offline)await page.context().setOffline(true);
    await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
    await check();
    await enter(skip);
    await page.waitForSelector('#scene[data-engine]',{timeout:100000});
    await page.waitForFunction(()=>document.getElementById('cover').hidden);
    assert.equal(await page.getAttribute('#scene-progress','aria-valuenow'),'100');
    await page.click('#play');
    await page.waitForSelector('#begin:visible');
    assert(await page.locator('#prelude').isHidden(),'replay fetched the scene again');
    await page.keyboard.press('Enter');
    await page.waitForSelector('#skip-thaw:visible');
    await page.keyboard.press('Escape');
    await page.waitForSelector('#sky:visible');
    await page.click('#sky');
    assert.equal(await page.getAttribute('#sky','aria-pressed'),'true');
  }finally{await page.close()}
}
(async()=>{
 const browser=await chromium.launch({executablePath:exe,args:['--enable-gpu']});
 const {server,url}=await serve();
 try{
   if(!remote){
     await stream(browser);await fault(browser);await stalledWorker(browser);
     await fallbackImages(browser,true);await fallbackImages(browser,false);
   }
   await run(browser,phone,remote||url,false);
   await run(browser,desktop,remote||url,true);
   if(!remote)await run(browser,phone,offline,true);
   console.log('PASS measured progress, full frost, skip and keyboard replay');
 }finally{await browser.close();server.closeAllConnections();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
