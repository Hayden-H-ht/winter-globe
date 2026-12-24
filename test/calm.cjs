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
    const page=await browser.newPage({viewport:{width:1366,height:768},reducedMotion:'no-preference'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error'&&/WebGL|shader/i.test(m.text()))errors.push(m.text())});
    const load=async id=>{
      await page.goto('about:blank');
      await page.goto(file+'#'+id,{timeout:100000});
      await page.waitForSelector('#world.ready #scene:visible');
      assert.equal(await page.locator('#world').evaluate(el=>getComputedStyle(el).filter),'none');
    };
    await load('globe');
    assert(await page.isChecked('#lockSky'));
    const clip={x:6,y:90,width:175,height:405};
    const landscape=()=>page.screenshot({clip});
    // Wait for the compositor to present the first full scene. Allow isolated
    // differences from GPU sampling at high-contrast edges across machines.
    await page.waitForTimeout(800);
    const before=await landscape();
    const changed=async()=>page.evaluate(async ([original,current])=>{
      const decode=async data=>{
        const bitmap=await createImageBitmap(new Blob([data],{type:'image/png'}));
        const {width,height}=bitmap;
        const ctx=new OffscreenCanvas(width,height).getContext('2d');
        ctx.drawImage(bitmap,0,0);
        return ctx.getImageData(0,0,width,height).data;
      };
      const a=await decode(original),b=await decode(current);
      let pixels=0;
      for(let i=0;i<a.length;i+=4){
        if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])pixels++;
      }
      return pixels;
    },[new Uint8Array(before),new Uint8Array(await landscape())]);
    const stable=async label=>{
      const count=await changed();
      console.log(label,count,'changed pixels of',clip.width*clip.height);
      assert(count<clip.width*clip.height*.0002,label);
    };
    await page.waitForTimeout(4750);
    await stable('Idle horizon');
    await page.mouse.move(565,436);
    assert.match(await page.getAttribute('#scene','title'),/小鹿/);
    await page.mouse.click(565,436);
    await page.mouse.move(770,370);
    await page.mouse.down();
    await page.mouse.move(864,383,{steps:9});
    await page.mouse.up();
    await page.waitForTimeout(230);
    await stable('Locked horizon after drag');
    await page.mouse.move(124,435);
    assert.match(await page.getAttribute('#scene','title'),/对岸人家/);
    await page.click('#tips');
    await page.locator('#lockSky').focus();
    await page.keyboard.press('Space');
    assert(!await page.isChecked('#lockSky'));
    await page.click('#tips');
    await page.waitForTimeout(380);
    assert((await changed())>clip.width*clip.height*.5,'panorama did not unlock');
    console.log('PASS still horizon across time and drag, shore picking, keyboard unlock');
    await load('deer');
    await page.mouse.move(690,320);
    assert.match(await page.getAttribute('#scene','title'),/小鹿/);
    assert.equal(await page.textContent('#location'),'小鹿');
    await page.screenshot({path:'test/deer-desktop.png'});
    await page.mouse.click(690,320);
    await page.waitForTimeout(500);
    await page.screenshot({path:'test/deer-leap.png'});
    await page.waitForTimeout(2600);
    await page.setViewportSize({width:390,height:844});
    await page.waitForTimeout(550);
    await page.mouse.move(201,376);
    assert.match(await page.getAttribute('#scene','title'),/小鹿/);
    await page.screenshot({path:'test/deer-portrait.png'});
    assert.deepEqual(errors,[]);
    console.log('PASS fawn hit targets in overview and desktop/portrait detail');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
