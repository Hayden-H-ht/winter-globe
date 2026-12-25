// node test/calm.cjs [public URL of the standalone page]
// Compare the rendered pixels, with normal motion enabled and real time advancing.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path'),fs=require('node:fs');
const file=process.argv[2]||pathToFileURL(path.resolve('圣诞水晶球.html')).href;
(async()=>{
  const executablePath=['C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>fs.existsSync(f));
  const browser=await chromium.launch({executablePath,args:['--enable-gpu']});
  try{
    const page=await browser.newPage({viewport:{width:1366,height:768},hasTouch:true,reducedMotion:'no-preference'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error'&&/WebGL|shader/i.test(m.text()))errors.push(m.text())});
    const load=async id=>{
      await page.goto('about:blank');
      await page.goto(file+'#'+id,{timeout:100000});
      await page.waitForSelector('#world.ready #scene[data-engine]:visible');
      await page.waitForFunction(()=>document.getElementById('cover').hidden);
      assert.equal(await page.locator('#world').evaluate(el=>getComputedStyle(el).filter),'none');
    };
    await load('globe');
    assert(!await page.isChecked('#lockSky'));
    let clip={x:6,y:90,width:175,height:405};
    const landscape=()=>page.screenshot({clip});
    // Wait for the compositor to present the first full scene. Allow isolated
    // differences from GPU sampling at high-contrast edges across machines.
    await page.waitForTimeout(800);
    let before=await landscape();
    const changed=async()=>page.evaluate(async ([original,current])=>{
      const decode=async data=>{
        const bitmap=await createImageBitmap(new Blob([data],{type:'image/png'}));
        const {width,height}=bitmap;
        const ctx=new OffscreenCanvas(width,height).getContext('2d');
        ctx.drawImage(bitmap,0,0);
        return ctx.getImageData(0,0,width,height).data;
      };
      const a=await decode(original),b=await decode(current);
      let pixels=0,peak=0;
      for(let i=0;i<a.length;i+=4){
        const d=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
        if(d) pixels++;
        peak=Math.max(d,peak);
      }
      return {pixels,peak};
    },[new Uint8Array(before),new Uint8Array(await landscape())]);
    const stable=async label=>{
      const {pixels,peak}=await changed();
      console.log(label,pixels,'changed pixels of',clip.width*clip.height,'max channel delta',peak);
      // On a narrow viewport the last bloom pass can change the lowest bit
      // beside the glass. A moving edge exceeds this by a wide margin.
      assert(peak<=1&&pixels<=Math.ceil(clip.width*clip.height*.001),label);
    };
    await page.waitForTimeout(4750);
    await stable('Idle horizon');
    await page.mouse.move(124,435);
    await page.waitForSelector('#scene[title*="对岸人家"]',{timeout:1800});
    await page.mouse.move(565,465);
    await page.waitForSelector('#scene[title*="小鹿"]',{timeout:1800});
    await page.mouse.click(565,465);
    await page.waitForTimeout(530);
    await stable('Horizon during wake-up');
    const drag=async (x,y)=>{
      await page.mouse.move(770,370);
      await page.mouse.down();
      await page.mouse.move(x,y,{steps:9});
      await page.mouse.up();
      await page.waitForTimeout(170);
    };
    await drag(864,383);
    assert((await changed()).pixels>clip.width*clip.height*.5,'drag did not orbit the landscape');
    before=await landscape();
    await page.waitForTimeout(2450);
    await stable('Horizon after releasing drag');
    const toggleLock=async()=>{
      await page.click('#tips');
      await page.locator('#lockSky').focus();
      await page.keyboard.press('Space');
      await page.click('#tips');
      await page.waitForTimeout(390);
    };
    await toggleLock();
    assert(await page.isChecked('#lockSky'));
    await stable('Lock in place');
    await drag(859,370);
    await stable('Locked horizon after drag');
    await toggleLock();
    assert(!await page.isChecked('#lockSky'));
    assert((await changed()).pixels>clip.width*clip.height*.5,'panorama did not unlock');
    console.log('PASS interactive horizon, shore picking, keyboard lock');
    await load('deer');
    await page.mouse.move(690,320);
    await page.waitForSelector('#scene[title*="小鹿"]',{timeout:1800});
    assert.equal(await page.textContent('#location'),'枕雪眠鹿');
    await page.screenshot({path:'test/deer-desktop.png'});
    await page.mouse.click(690,320);
    await page.waitForTimeout(500);
    await page.screenshot({path:'test/deer-awake.png'});
    await page.waitForTimeout(2600);
    await page.setViewportSize({width:390,height:844});
    await page.waitForTimeout(550);
    await page.mouse.move(201,376);
    await page.waitForSelector('#scene[title*="小鹿"]',{timeout:1800});
    await page.screenshot({path:'test/deer-portrait.png'});
    console.log('PASS fawn hit targets in overview and desktop/portrait detail');
    await load('globe');
    await page.waitForTimeout(610);
    // The baker's hat reaches y=426 on the left. Sample sky, mountains,
    // houses and reflected lights on the right, clear of that foreground.
    clip={x:333,y:112,width:55,height:325};
    before=await landscape();
    await page.waitForTimeout(1400);
    await stable('Portrait idle horizon');
    const session=await page.context().newCDPSession(page);
    const touch=(type,x,y)=>session.send('Input.dispatchTouchEvent',{
      type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]
    });
    await touch('touchStart',188,378);
    for(let i=1;i<=12;i++)await touch('touchMove',188+9*i,378-i);
    await touch('touchEnd');
    await page.waitForTimeout(210);
    assert((await changed()).pixels>clip.width*clip.height*.5,'touch did not orbit the landscape');
    before=await landscape();
    await page.waitForTimeout(1950);
    await stable('Portrait after lifting finger');
    await session.detach();
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
