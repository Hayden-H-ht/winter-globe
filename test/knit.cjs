const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
  const executablePath=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(x=>fs.existsSync(x));
  const browser=await chromium.launch({executablePath,headless:true,args:['--enable-gpu']});
  try{
    const p=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'reduce',hasTouch:true});
    const errors=[];
    p.on('pageerror',e=>errors.push(e.message));
    p.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
    const cycle=p.locator('#outfit');
    const check=async look=>{
      assert.equal(await cycle.getAttribute('data-look'),look);
      await p.waitForTimeout(320);
      await p.screenshot({path:'test/look-'+look+'.jpg',quality:95,type:'jpeg',clip:{x:210,y:360,width:274,height:320}});
    };
    async function start(file){
      await p.goto(pathToFileURL(path.resolve(file)).href);
      await p.waitForSelector('#still',{state:'hidden'});
      await p.locator('#begin').click();
      await p.locator('#play').click();
      await cycle.waitFor({state:'visible'});
    }
    await start('圣诞水晶球.html');
    await check('baker');
    const hover=async(x,y)=>{
      await p.mouse.move(x,y);
      return p.getAttribute('canvas','title');
    };
    assert.doesNotMatch(await hover(270,551),/递给你/);
    assert.match(await hover(296,540),/递给你/);
    await p.mouse.click(296,540);await p.waitForTimeout(1220);
    await p.screenshot({path:'test/bread-offer.jpg',quality:95,type:'jpeg',clip:{x:210,y:360,width:274,height:320}});
    assert.equal(await p.locator('#bear.lit').count(),1);
    await cycle.click();await check('shirt');
    assert.doesNotMatch(await hover(296,540),/递给你/);
    await cycle.click();await check('original');await cycle.click();await check('baker');
    await p.keyboard.press('c');
    const detail=p.locator('#detail');
    assert.equal(await detail.getAttribute('aria-pressed'),'true');
    await p.waitForTimeout(800);
    await p.screenshot({path:'test/look-close.jpg',quality:95,type:'jpeg'});
    await p.keyboard.press('b');await p.waitForTimeout(1220);
    await p.screenshot({path:'test/look-offer.jpg',quality:95,type:'jpeg'});
    await p.keyboard.press('Escape');
    assert.equal(await detail.getAttribute('aria-pressed'),'false');
    await cycle.click();await detail.click();await p.click('#pictures');
    await p.locator('#pick').setInputFiles(['src/preview.jpg']);
    await p.waitForFunction(()=>document.querySelector('#caption').textContent.includes('已替换 1 张'));
    const pending=p.waitForEvent('download');await p.click('#save');
    await (await pending).saveAs('test/knit-saved.html');
    await start('test/knit-saved.html');await check('shirt');
    assert.equal(await detail.getAttribute('aria-pressed'),'false');
    assert.equal(JSON.parse(await p.textContent('#myPhotos')).length,1);
    for(const [width,height] of [[320,690],[360,800],[390,844],[768,960],[812,375]]){
      await p.setViewportSize({width,height});await p.waitForTimeout(300);
      const b=await p.locator('#controls').boundingBox();
      assert(b.x>=0&&b.y>=0&&b.x+b.width<=width&&b.y+b.height<=height,JSON.stringify({b,width,height}));
      for(const look of ['original','baker','shirt']){
        await cycle.tap();
        assert.equal(await cycle.getAttribute('data-look'),look);
        if(look==='baker'&&width===390){
          await p.waitForTimeout(390);
          await p.screenshot({path:'test/knit-mobile.jpg'});
          await p.touchscreen.tap(28,490);
          await p.waitForTimeout(1000);
          assert.equal(await p.locator('#bear.lit').count(),1);
          await p.screenshot({path:'test/loaf-mobile.jpg'});
          await detail.tap();await p.waitForTimeout(620);
          await p.screenshot({path:'test/baker-detail-mobile.jpg'});
          await detail.tap();
        }
      }
    }
    await p.goto('about:blank');
    await p.goto(pathToFileURL(path.resolve('圣诞水晶球.html')).href+'#baker');
    await p.waitForSelector('#still',{state:'hidden'});
    assert(await p.locator('#begin').isHidden());
    assert.equal(await detail.getAttribute('aria-pressed'),'true');
    assert.equal(await cycle.getAttribute('data-look'),'baker');
    assert.equal(await p.locator('#trail .lit').count(),0);
    await p.keyboard.press('Home');
    assert.equal(await detail.getAttribute('aria-pressed'),'false');
    await p.click('#play');
    assert(await p.locator('#begin').isVisible());
    assert.deepEqual(errors,[]);
    console.log('PASS direct baker preview, Home and replay');
    console.log('PASS baker outfit, bread interaction, saved outfits + photos and five touch layouts');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
