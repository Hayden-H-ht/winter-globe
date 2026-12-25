// Measure a cold visit to the shipping URL, including the first byte. Record
// when the real frost accepts input, and separately when the 3D scene is live.
// node test/speed.cjs [URL] [tablet|phone|old-tablet] [kB/s] [latency ms]
const {chromium,devices}=require('playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const serve=require('./serve.cjs');
const exe=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const [destination,key='tablet',rate='600',latency='220']=process.argv.slice(2);
const profile=key==='phone'?devices['iPhone 13']:key==='old-tablet'?devices['iPad Pro 11']:devices['Galaxy Tab S9'];
const live=/^https?:/.test(destination);
const prefix='test/'+(live?'live':'local')+'-frost-'+key+'-'+rate+'-';
(async()=>{
 const {server,url}=await serve();
 const browser=await chromium.launch({executablePath:exe,args:['--enable-gpu']});
 const site=live?destination:url;
 try{
   const page=await browser.newPage({...profile,extraHTTPHeaders:{'Save-Data':'on'}});
   const cdp=await page.context().newCDPSession(page);
   let bytes=0;
   const errors=[],urls=[];
   page.on('pageerror',e=>errors.push(e.message.slice(0,160)));
   page.on('requestfailed',r=>errors.push('failed '+r.url().slice(-90)));
   page.on('response',r=>{if(r.url().startsWith('http'))urls.push([r.status(),decodeURI(r.url()).slice(-75)])});
   cdp.on('Network.loadingFinished',r=>bytes+=r.encodedDataLength);
   await cdp.send('Network.enable');
   await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:+latency,
     downloadThroughput:1000*rate,uploadThroughput:1000*rate/3,connectionType:'cellular3g'});
   await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
   await page.addInitScript(legacy=>{
    if(legacy)Object.defineProperty(window,'Worker',{value:undefined});
    const times=window.times={};
    const now=()=>Math.round(performance.now());
    const ob=new MutationObserver(()=>{
      const $=id=>document.getElementById(id);
      if($('prelude')&&!times.loader)times.loader=now();
      if($('begin')&&!$('begin').hidden&&!times.ice)times.ice=now();
      if($('controls')&&!$('controls').hidden&&!times.enter)times.enter=now();
      if($('scene')?.dataset.engine&&!times.live)times.live=now();
      if(times.live&&times.enter&&$('cover')?.hidden&&!times.view)times.view=now();
    });ob.observe(document,{childList:true,attributes:true,subtree:true,attributeFilter:['data-engine','hidden']});
    document.addEventListener('load',e=>{
      if(e.target.id==='still')times.image=now();
    },true);
    document.addEventListener('touchend',e=>{
      if(!e.target.closest('#begin'))return;
      times.tap=now();
      requestAnimationFrame(()=>{times.response=now()-times.tap});
    },true);
   },key==='old-tablet');
   const sn=async label=>page.screenshot({path:prefix+label+'.jpg',quality:94,scale:'css'});
   const open=async target=>{
     await page.goto(target,{waitUntil:'domcontentloaded',timeout:90000});
     await page.waitForSelector('#begin:visible',{timeout:14000});
     await page.waitForFunction(()=>document.elementFromPoint(innerWidth/2,innerHeight/2)?.id==='begin');
     assert.equal(await page.textContent('#load-percent'),'100%');
     const elapsed=await page.evaluate(()=>times.ice);
     console.log(key,rate,'interactive frost',elapsed+'ms');
     assert(elapsed<10000,'opening waited for the scene');
   };
   const ready=async label=>{
     await page.waitForSelector('#scene[data-engine]',{timeout:140000});
     await page.waitForFunction(()=>document.getElementById('cover').hidden);
     await page.waitForSelector('#detail:visible');
     const t=await page.evaluate(()=>times);
     assert(t.view>=t.enter&&t.view>=t.live,'3D visible before the transition');
     t.kB=Math.round(bytes/1000);
     console.log(label,JSON.stringify(t));
     assert(t.ice<t.live);
     assert(t.response<400,'first tap blocked');
     return t;
   };
   const tap=()=>page.touchscreen.tap(profile.viewport.width/2,profile.viewport.height/2);
   await open(site);
   await tap();
   await page.waitForSelector('#skip-thaw:visible',{timeout:1200});
   await page.waitForTimeout(3000);
   await sn('thaw');
   await page.waitForSelector('#controls:visible',{timeout:6300});
   const entered=await page.evaluate(()=>times.enter-times.tap);
   assert(entered>=7450&&entered<9000,'melt no longer plays the complete sequence: '+entered);
   await sn('entry');
   await page.tap('#sky');
   assert.equal(await page.getAttribute('#sky','aria-pressed'),'true');
   const cold=await ready('cold');
   assert.equal(await page.getAttribute('#sky','aria-pressed'),'true');
   assert(!urls.some(([,s])=>/photos\/.+\.jpg/.test(s)),'original album downloads on critical path');
   assert.equal(urls.filter(([,s])=>/first\/.+\.(webp|avif)/.test(s)).length,1,'wrong number of frames');
   assert(cold.kB<6100,'large resource regression');
   await page.waitForTimeout(750);await sn('live');
   if(live){
     bytes=0;urls.length=0;
     await open(site+(site.includes('?')?'&':'?')+'repeat=1');
     await tap();await page.waitForSelector('#skip-thaw:visible');await tap();
     const warm=await ready('warm');
     assert(warm.kB<830,'unexpected transfers on reuse');
   }
   assert.deepEqual(errors,[]);
   console.log('PASS',rate,'kB/s',latency,'ms RTT, cold 4x slowdown, complete frost, touch and active sky',key);
 }finally{await browser.close();server.closeAllConnections();server.close()}
})().catch(e=>{console.error(e.message.slice(0,410),e.stack?.slice(-240));process.exitCode=1});
