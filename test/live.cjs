// With --watch, change a source file after the READY message.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const base='http://127.0.0.1:41938/';
(async()=>{
  const executablePath=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(x=>fs.existsSync(x));
  const browser=await chromium.launch({headless:true,executablePath,args:['--enable-gpu']});
  try{
    const p=await browser.newPage({viewport:{width:570,height:860},hasTouch:true});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
    const frames=[],events=[];
    // replaceState also produces frame navigation events. Count full loads.
    p.on('load',()=>frames.push(p.url()));
    p.on('response',r=>{if(r.url()===base+'events')events.push(r.status())});
    const wait=async()=>{
      await p.waitForSelector('#still',{state:'hidden',timeout:20000});
      assert(await p.locator('#failure').isHidden());
    };
    await p.goto(base+'baker');await wait();
    const detail=p.locator('#detail'),outfit=p.locator('#outfit');
    assert.equal(await detail.getAttribute('aria-pressed'),'true');
    assert.equal(await outfit.getAttribute('data-look'),'baker');
    await p.waitForTimeout(1300);
    await p.screenshot({path:'test/live-held-offer.jpg',type:'jpeg',quality:96});
    if(process.argv.includes('--watch')){
      await outfit.click();
      const next=p.waitForEvent('load',{timeout:110000});
      console.log('READY for update');
      await next;await wait();
      assert.equal(await detail.getAttribute('aria-pressed'),'true');
      assert.equal(await outfit.getAttribute('data-look'),'shirt');
      assert.equal(frames.length,2);
      assert.deepEqual(events,[200,200]);
      console.log('PASS live update, one reload, outfit and close view preserved');
      await outfit.click();await outfit.click();
    }
    await p.waitForTimeout(2180);
    await p.screenshot({path:'test/live-held.jpg',type:'jpeg',quality:96});
    await p.setViewportSize({width:1366,height:768});await p.waitForTimeout(580);
    await p.screenshot({path:'test/live-rest-wide.jpg',type:'jpeg',quality:96});
    await p.mouse.move(592,424);
    const hint=await p.getAttribute('canvas','title');
    console.log('Bread hover',hint);
    assert.match(hint,/递给你/);
    await p.mouse.click(592,424);
    assert.equal(await p.locator('#bear.lit').count(),1);
    await p.waitForTimeout(1120);
    await p.screenshot({path:'test/live-held-wide.jpg',type:'jpeg',quality:96});
    await p.keyboard.press('Escape');
    assert.equal(await detail.getAttribute('aria-pressed'),'false');
    await p.click('#pictures');
    await p.locator('#pick').setInputFiles('src/preview.jpg');
    await p.waitForFunction(()=>document.querySelector('#caption').textContent.includes('已替换 1 张'));
    const pending=p.waitForEvent('download');await p.click('#save');
    const saved='test/live-album.html';
    await (await pending).saveAs(saved);
    assert(!fs.readFileSync(saved,'utf8').includes("new EventSource('/events')"));
    await p.goto(pathToFileURL(path.resolve(saved)).href);await wait();
    assert(await p.locator('#begin').isVisible());
    assert.equal(JSON.parse(await p.textContent('#myPhotos')).length,1);
    await p.goto(pathToFileURL(path.resolve('近看轻松熊.html')).href);
    await p.waitForURL(url=>url.hash==='#baker'&&decodeURIComponent(url.pathname).endsWith('/圣诞水晶球.html'));
    await wait();
    assert.equal(await detail.getAttribute('aria-pressed'),'true');
    console.log('PASS offline shortcut opens directly on the interactive baker');
    await p.goto(base);await wait();
    assert(await p.locator('#begin').isVisible());
    assert.deepEqual(errors,[]);
    console.log('PASS live web preview, offer, full scene, saved standalone album, and normal ice launch');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
