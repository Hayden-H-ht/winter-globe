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
    assert(await page.locator('#cover').isHidden(),'preview visible under the restored intro');
    assert(await page.locator('#controls').isHidden());
    assert(await page.locator('#intro-overlay').isVisible());
    assert(await page.locator('#rendered[data-engine]').count());
    assert.equal(await page.textContent('#load-percent'),'100%');
    assert(!assets.some(url=>/quick\/(tall|wide|winter|crags)\./.test(url)),'simplified assets on full route');
    const detail=await page.evaluate(()=>({
      load:log.times.at(-1),milestones:log.progress.filter(n=>n>=78),updates:log.progress.length,
      progress:log.progress,long:log.long.slice(-5),width:document.querySelector('#intro-snow-canvas').width,
      w:document.querySelector('#rendered').width
    }));
    assert(detail.progress.every((x,i,list)=>!i||x>=list[i-1]),'progress went backwards');
    assert(detail.milestones.includes(82)&&detail.milestones.includes(87)&&detail.milestones.includes(92)&&detail.milestones.includes(96));
    assert(detail.width>=profile.viewport.width);
    assert(detail.w>=profile.viewport.width);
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
  const bytes=fs.readFileSync('Rilakkuma-Winter.glb'),quarter=Math.floor(bytes.length/4);
  const {server,url}=await serve((name,r)=>{
    if(name==='/'){
      const html=fs.readFileSync('index.html','utf8');
      const offset=html.indexOf('</script>')+9;
      r.writeHead(200,{'Content-Type':'text/html;charset=utf-8'});
      r.write(html.slice(0,offset));resume=()=>r.end(html.slice(offset));return true;
    }
    if(name==='/Rilakkuma-Winter.glb'){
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
    const total=await page.evaluate(()=>Object.values(JSON.parse(document.getElementById('files').textContent)).reduce((sum,n)=>sum+n,0));
    const progress=received=>4+Math.floor(73*(total-bytes.length+received)/total);
    const waitAt=async value=>{
      await page.waitForFunction(n=>Number(document.querySelector('#load-track').getAttribute('aria-valuenow'))===n,value);
      await page.waitForTimeout(820);
      assert.equal(await page.textContent('#load-percent'),value+'%');
      assert.equal(await page.locator('#load-fill').evaluate(el=>el.style.width),value+'%');
      assert(await page.locator('#begin').isHidden());
      assert(await page.locator('#prelude').isVisible());
    };
    await waitAt(progress(quarter));
    await page.screenshot({path:'test/progress-paused.jpg',quality:94});
    pending.write(bytes.subarray(quarter,quarter*2));
    await waitAt(progress(quarter*2));
    console.log('PASS progress at measured bytes',progress(quarter),progress(quarter*2));
    pending.end(bytes.subarray(quarter*2));
    await check();await enter(true);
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
  const {page,cdp,errors}=await setup(browser,phone);
  try{
    await page.goto(url,{waitUntil:'domcontentloaded'});
    await page.waitForSelector('#load-retry:visible');
    assert(await page.locator('#begin').isHidden());
    assert.notEqual(await page.textContent('#load-percent'),'100%');
    await page.screenshot({path:'test/progress-error.jpg'});
    failure='partial';
    await page.tap('#load-retry');
    await page.waitForSelector('#load-retry:visible');
    assert.equal(loads,2,'a cached HTTP error was reused');
    assert(await page.locator('#begin').isHidden());
    failure='';
    await page.tap('#load-retry');
    await page.waitForSelector('#begin:visible',{timeout:30000});
    assert.equal(await page.textContent('#load-percent'),'100%');
    assert.equal(await page.locator('#rendered').count(),1);
    assert.equal(loads,3,'a cached short response was reused');
    failure='error';
    await cdp.send('Network.clearBrowserCache');
    await page.reload({waitUntil:'domcontentloaded'});
    await page.waitForSelector('#load-preview:visible');
    await page.tap('#load-preview');
    await page.tap('#sky');await page.tap('#pictures');await page.tap('#next');
    assert.equal(await page.textContent('#counter'),'2 / 4');
    await page.tap('#closeAlbum');
    assert.equal(await page.getAttribute('#sky','aria-pressed'),'true');
    assert.deepEqual(errors,[]);
    console.log('PASS cached HTTP error, truncated model, retry to 100%, explicit preview');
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
    assert.equal(await page.textContent('#load-percent'),'78%');
    await page.waitForSelector('#load-retry:visible',{timeout:17000});
    await page.tap('#load-retry');
    await page.waitForSelector('#begin:visible',{timeout:35000});
    await page.waitForSelector('#prelude',{state:'hidden'});
    assert.equal(await page.getAttribute('#rendered','data-engine'),'page');
    assert.equal(await page.locator('#rendered').count(),1);
    assert.equal(await page.textContent('#load-percent'),'100%');
    await enter(true);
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
   if(!remote){await stream(browser);await fault(browser);await stalledWorker(browser)}
   await run(browser,phone,remote||url,false);
   await run(browser,desktop,remote||url,true);
   if(!remote)await run(browser,phone,offline,true);
   console.log('PASS measured progress, full frost, skip and keyboard replay');
 }finally{await browser.close();server.closeAllConnections();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
