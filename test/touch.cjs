// Test taps in a phone-sized WebKit viewport and in Chromium, including a
// finger slip (no click), corners, very early input, replay and orientation.
const {chromium,webkit}=require('playwright');
const fs=require('node:fs'),serve=require('./serve.cjs'),assert=require('node:assert/strict');
const exe=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
(async()=>{
 const {url,server}=await serve();
 try{
  for(const type of [chromium,...(fs.existsSync(webkit.executablePath())?[webkit]:[])]){
    const browser=await type.launch({executablePath:type===chromium?exe:undefined});
    try{
      const page=await browser.newPage({viewport:{width:375,height:812},isMobile:true,hasTouch:true,deviceScaleFactor:2});
      page.setDefaultTimeout(6000);
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      const requests=[];
      page.on('request',r=>requests.push(r.url()));
      const base=process.argv[2]||url;
      await page.goto(base+(base.includes('?')?'&':'?')+'lite=1',{timeout:40000});
      await page.waitForSelector('#begin:visible');
      await page.screenshot({path:'test/snow-'+type.name()+'.jpg'});
      async function check(){
        await page.waitForSelector('#skip-thaw:visible',{timeout:1200});
        await page.touchscreen.tap(205,355);
        await page.waitForSelector('#pictures:visible',{timeout:1300});
        await page.waitForSelector('#intro-overlay',{state:'hidden',timeout:1400});
        assert(await page.locator('#begin').isHidden());
        assert(await page.locator('#album').isHidden(),'tap leaked to album');
        assert.equal(await page.getAttribute('#sky','aria-pressed'),'false','tap leaked to fireworks');
        assert.equal(await page.getAttribute('#music','aria-pressed'),'false','tap leaked to music');
        assert(await page.locator('#retry').isVisible());
      }
      await page.touchscreen.tap(187,395);await check();
      for(const id of ['sky','pictures','music','play','retry']){
        const r=await page.locator('#'+id).boundingBox();
        await page.tap('#play');await page.waitForSelector('#begin:visible');await page.touchscreen.tap(r.x+r.width/2,r.y+r.height/2);
        await check();
      }
      if(type===chromium){
        const session=await page.context().newCDPSession(page);
        await page.tap('#play');await page.waitForSelector('#begin:visible');
        for(const [type,x] of [['touchStart',98],['touchMove',111],['touchMove',122],['touchEnd',122]]){
          await session.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:278}]});
        }
        await check();
      }
      await page.tap('#sky');
      await page.tap('#fireworkStyles button:last-child');
      await page.waitForTimeout(400);
      await page.screenshot({path:'test/light-'+type.name()+'.jpg'});
      await page.tap('#pictures');
      await page.waitForSelector('#album[open]');
      await page.tap('#next');
      assert.equal(await page.textContent('#counter'),'2 / 4');
      await page.tap('#closeAlbum');
      await page.tap('#sky');
      assert.equal(await page.getAttribute('#sky','aria-pressed'),'false');
      assert(!requests.some(r=>/\.glb|\.js\?|crags|relief/.test(r)),'light mode fetched the renderer');
      for(const [w,h] of [[320,568],[390,844],[768,1024],[569,320],[812,375],[1024,768],[1060,768],[1366,768]]){
        await page.setViewportSize({width:w,height:h});
        await page.waitForTimeout(100);
        const covered=await page.locator('#play,#sky,#pictures,#music,#retry').evaluateAll(buttons=>buttons.filter(b=>{
          const r=b.getBoundingClientRect();
          return r.width<28||r.height<28||r.left<0||r.top<0||r.right>innerWidth+1||r.bottom>innerHeight+1||
            !b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
        }).map(b=>b.id));
        assert.deepEqual(covered,[],w+'x'+h);
      }
      assert.deepEqual(errors,[]);
      console.log('PASS',type.name(),'touch, replay over controls, no click-through, light mode and 8 sizes');
    }finally{await browser.close()}
  }
 }finally{server.closeAllConnections();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
