// Tablet touch regressions. Exercise both browser engines and an embedded
// browser that exposes OffscreenCanvas without WebGL in its worker.
const {chromium,webkit,devices}=require('playwright');
const fs=require('node:fs'),assert=require('node:assert/strict'),sharp=require('sharp');
const serve=require('./serve.cjs');
const exe=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const remote=process.argv[2];
const profiles=[
  [chromium,'Galaxy Tab S9','android',false],
  [chromium,'Galaxy Tab S9','embedded',true],
  [webkit,'iPad Pro 11','ipad',false],
  [webkit,'iPad (gen 11)','ipad-app',true]
];
async function test(browser,url,device,key,embedded){
  const profile={...devices[device]};
  if(embedded)profile.userAgent+=' MicroMessenger/8.0';
  if(key==='embedded')profile.viewport={width:800,height:1280};
  const {width,height}=profile.viewport;
  const landscape={width:height,height:width};
  const page=await browser.newPage(profile);
  const errors=[],requests=[];
  let release;
  const hold=new Promise(resolve=>release=resolve);
  page.setDefaultTimeout(12000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',e=>{if(/(shader error|failed to compile|WebGL: INVALID_|^3D )/i.test(e.text()))errors.push(e.text().slice(0,140))});
  page.on('request',r=>{if(/\.(glb|js|webp|avif)\?v=/.test(r.url())&&!/\/first\//.test(r.url()))requests.push(decodeURI(r.url()))});
  await page.route(/\/quick\/winter\.glb/,async r=>{await hold;await r.continue().catch(()=>{})});
  await page.addInitScript(key=>{
    if(key==='embedded'){
      // Respond to the worker's capability check exactly like a 2D-only host.
      window.Worker=class extends Worker{
        postMessage(msg,...args){
          if(msg.kind!=='check')return super.postMessage(msg,...args);
          window.probed=true;
          queueMicrotask(()=>this.dispatchEvent(new MessageEvent('message',{data:{kind:'failed',message:'unsupported'}})));
        }
      };
    }else if(key==='ipad-app'){
      Object.defineProperty(window,'Worker',{value:undefined});
    }
    window.taps=[];
    document.addEventListener('touchend',e=>{
      if(!e.target.closest('#begin,#skip-thaw'))return;
      const stamp=performance.now();
      requestAnimationFrame(()=>window.taps.push(Math.round(performance.now()-stamp)));
    },true);
  },key);
  const snap=async name=>page.screenshot({path:'test/tablet-'+key+'-'+name+'.jpg',scale:'css',quality:93});
  const visibleScene=async image=>{
    const {channels}=await sharp(image).resize(128,128,{fit:'fill'}).extract({left:46,top:46,width:36,height:36}).png().toBuffer()
      .then(bytes=>sharp(bytes).stats());
    assert(channels[2].mean>55&&channels[2].stdev>12&&channels[0].max>130,key+' scene is blank or obscured');
    return Math.round(channels[2].mean);
  };
  const sized=async(ids=['intro-snow-canvas'])=>page.waitForFunction(ids=>ids.every(id=>{
    const c=document.getElementById(id);
    return c&&c.width>500&&Math.abs(c.width/c.height-innerWidth/innerHeight)<.005;
  }),ids);
  const hit=async css=>{
    const blocked=await page.locator(css).evaluateAll(nodes=>nodes.filter(b=>{
      const r=b.getBoundingClientRect();
      return r.width<29||r.height<29||r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1||
        !b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    }).map(b=>b.id));
    assert.deepEqual(blocked,[],key+' obscured controls');
  };
  try{
    await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000});
    await page.waitForSelector('#begin:visible');
    await page.waitForSelector('#prelude',{state:'hidden'});
    assert.equal(await page.textContent('#load-percent'),'100%',key+' '+errors);
    await page.waitForFunction(()=>Number(document.querySelector('#scene-progress').getAttribute('aria-valuenow'))>7,null,{timeout:65000});
    const progress=Number(await page.getAttribute('#scene-progress','aria-valuenow'));
    assert(progress>7&&progress<77,'3D download was not held');
    assert(!await page.locator('#rendered').count());
    await hit('#begin');
    await page.setViewportSize(landscape);
    await sized();
    await page.waitForTimeout(1580);
    await hit('#begin');
    await snap('ice');
    await page.touchscreen.tap(Math.round(height*.37),Math.round(width*.46));
    await page.waitForSelector('#skip-thaw:visible',{timeout:1300});
    await page.setViewportSize(profile.viewport);
    await sized();
    await hit('#skip-thaw');
    await page.waitForTimeout(520);
    await page.touchscreen.tap(width*.5,height*.55);
    await page.waitForSelector('#pictures:visible',{timeout:1600});
    await page.waitForTimeout(450);
    assert.equal(await page.getAttribute('#sky','aria-pressed'),'false');
    assert(await page.locator('#album').isHidden());
    await hit('#sky,#pictures,#play');
    assert(await page.locator('#arrival').isVisible());
    await page.waitForFunction(()=>document.getElementById('still').naturalWidth>=800,null,{timeout:30000});
    await visibleScene(await snap('bar'));
    await page.tap('#sky');await page.tap('#fireworkStyles button:last-child');
    release();
    await page.waitForSelector('#scene[data-engine]',{timeout:95000});
    await page.waitForFunction(()=>document.getElementById('cover').hidden);
    await sized(['rendered']);
    const mode=await page.getAttribute('#rendered','data-engine');
    if(embedded)assert.equal(mode,'page');
    if(key==='embedded')assert(await page.evaluate(()=>window.probed));
    assert.equal(requests.length,9,key+' assets '+requests);
    assert.equal(await page.getAttribute('#sky','aria-pressed'),'true');
    assert.equal(await page.getAttribute('#fireworkStyles button:last-child','aria-pressed'),'true');
    await hit('#sky,#pictures,#play,#detail,#tips');
    const light=await visibleScene(await snap('globe'));
    await page.tap('#pictures');await page.tap('#next');
    assert.equal(await page.textContent('#counter'),'2 / 4');
    await page.tap('#closeAlbum');await page.tap('#sky');
    await page.tap('#play');
    await page.waitForSelector('#begin:visible');
    await page.setViewportSize(landscape);
    await sized(['rendered','intro-snow-canvas']);
    assert(await page.locator('#prelude').isHidden());
    await page.touchscreen.tap(height*.5,width*.5);
    await page.waitForSelector('#skip-thaw:visible',{timeout:1400});
    await page.waitForTimeout(3150);
    const rim=await visibleScene(await snap('thaw'));
    if(embedded)await page.touchscreen.tap(height*.34,width*.52);
    await page.waitForSelector('#controls:visible',{timeout:7000});
    await hit('#sky,#pictures,#play,#detail,#tips');
    await visibleScene(await snap('landscape'));
    const taps=await page.evaluate(()=>window.taps);
    assert(taps.length>=3&&Math.max(...taps)<500,key+' touch delay '+taps);
    assert.deepEqual(errors,[]);
    assert.equal(requests.filter(x=>/\.glb|\.js\?/.test(x)).length,3,'replay downloaded the engine or a model');
    console.log('PASS',key,profile.viewport,{mode,progress,light,rim,taps});
  }catch(error){
    console.error(key,errors,await page.textContent('#load-stage').catch(()=>''));await snap('failure').catch(()=>{});throw error;
  }finally{release();await page.close()}
}
(async()=>{
  const {server,url}=await serve();
  try{
    for(const [type,name,key,embedded] of profiles){
      if(type===webkit&&!fs.existsSync(webkit.executablePath())){console.log('SKIP',key,'WebKit unavailable');continue}
      const browser=await type.launch({executablePath:type===chromium?exe:undefined});
      try{await test(browser,remote||url,name,key,embedded)}
      finally{await browser.close()}
    }
  }finally{server.closeAllConnections();server.close()}
})().catch(e=>{console.error(String(e).slice(0,490),e.stack?.slice(-260));process.exitCode=1});
