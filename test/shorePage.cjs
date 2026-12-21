// node test/shorePage.cjs [http://127.0.0.1:41938/]
// Test the public web page and its offline stills without modifying the scene.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const executablePath=['C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>fs.existsSync(p));
const offline=pathToFileURL(path.resolve('圣诞水晶球.html')).href;
const desktop={width:1366,height:768},portrait={width:390,height:844};
const stills=new Map([[desktop,'shore-wide.jpg'],[portrait,'shore-tall.jpg']]);

async function checkStill(page,size){
  await page.setViewportSize(size);
  await page.waitForSelector('#failure:visible');
  await page.waitForFunction(width=>{
    const photo=document.getElementById('still');
    return photo.complete && photo.naturalWidth===width;
  },size.width);
  await page.waitForTimeout(300);
  const still=page.locator('#still');
  assert(await still.isVisible());
  assert.equal(await still.evaluate(el=>el.currentSrc),
    'data:image/jpeg;base64,'+fs.readFileSync(path.resolve('src',stills.get(size)),'base64'));
  assert.equal(await page.locator('canvas:visible,#begin:visible,#controls:visible,#voyage:visible,#trail:visible').count(),0);
}

(async()=>{
  const browser=await chromium.launch({executablePath,headless:true,args:['--enable-gpu']});
  try{
    const page=await browser.newPage({viewport:desktop,hasTouch:true});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto((process.argv[2]||offline)+'#globe');
    await page.waitForSelector('#still',{state:'hidden'});
    await page.waitForSelector('#trail:visible');
    assert(await page.locator('#failure').isHidden());
    const aim=async(x,y)=>{
      await page.mouse.move(x,y);
      await page.waitForSelector('#scene[title*="对岸人家"]');
    };
    await aim(124,435);
    await page.mouse.click(124,435);
    await page.waitForSelector('#sky.lit');
    await page.waitForTimeout(1680);
    await page.screenshot({path:'test/shore-page-wide.jpg',quality:93});
    await page.click('#play');
    await page.setViewportSize(portrait);
    await page.touchscreen.tap(201,377);
    await page.waitForSelector('#trail:visible');
    await page.waitForTimeout(450);
    assert.equal(await page.locator('#sky.lit').count(),0);
    await page.touchscreen.tap(357,404);
    await page.waitForSelector('#sky.lit');
    await page.waitForTimeout(1680);
    await page.screenshot({path:'test/shore-page-tall.jpg',quality:93});
    console.log('PASS real page desktop shore click, replay, portrait touch');
    await page.evaluate(()=>{
      const gl=document.querySelector('#scene').getContext('webgl2');
      gl.getExtension('WEBGL_lose_context').loseContext();
    });
    await checkStill(page,portrait);
    await checkStill(page,desktop);
    assert.deepEqual(errors,[]);
    console.log('PASS WebGL context loss and orientation change');
  }finally{await browser.close()}
  const fallback=await chromium.launch({executablePath,headless:true,args:['--disable-webgl']});
  try{
    const page=await fallback.newPage({viewport:desktop,offline:true});
    await page.goto(offline);
    await page.waitForSelector('#world.ready');
    assert(await page.locator('#begin').isVisible());
    assert(await page.locator('#intro-overlay').isVisible());
    await page.mouse.click(640,382);
    await checkStill(page,desktop);
    await checkStill(page,portrait);
    console.log('PASS offline first load with WebGL disabled in both orientations');
  }finally{await fallback.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
