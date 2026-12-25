// node test/shorePage.cjs [http://127.0.0.1:41938/]
// Test the public web page and its offline stills without modifying the scene.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict');
const executablePath=['C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p=>fs.existsSync(p));
const offline=pathToFileURL(path.resolve('圣诞水晶球.html')).href;
const desktop={width:1366,height:768},portrait={width:390,height:844};
const stills=new Map([[desktop,'wide.webp'],[portrait,'tall.webp']]);

async function checkStill(page,size,sharp=false){
  await page.setViewportSize(size);
  await page.waitForSelector('#arrival:visible');
  await page.waitForSelector('#retry:visible');
  await page.waitForFunction(width=>{
    const photo=document.getElementById('still');
    return photo.complete && photo.naturalWidth===width;
  },sharp?(size===portrait?864:1920):(size===portrait?390:1080));
  await page.waitForTimeout(300);
  const still=page.locator('#still');
  assert(await still.isVisible());
  const src=await still.evaluate(el=>el.currentSrc);
  if(src.startsWith('data:')){
    const file=sharp?(size===portrait?'phone.webp':'landscape.webp'):stills.get(size);
    assert(src==='data:image/webp;base64,'+fs.readFileSync(path.resolve(sharp?'src/first':'src/quick',file),'base64'));
  }else assert(new URL(src).pathname.endsWith('/'+stills.get(size)));
  assert.equal(await page.locator('#begin:visible,#voyage:visible,#detail:visible').count(),0);
  assert.equal(await page.locator('#sky:visible,#pictures:visible,#play:visible').count(),3);
  await page.click('#sky');
  assert.equal(await page.getAttribute('#sky','aria-pressed'),'true');
  await page.click('#sky');
  await page.click('#pictures');
  assert(await page.locator('#album').isVisible());
  await page.click('#closeAlbum');
}

(async()=>{
  const browser=await chromium.launch({executablePath,headless:true,args:['--enable-gpu']});
  try{
    const page=await browser.newPage({viewport:desktop,hasTouch:true});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto((process.argv[2]||offline)+'#globe');
    await page.waitForSelector('#scene[data-engine]');
    await page.waitForSelector('#still',{state:'hidden'});
    await page.waitForSelector('#trail:visible');
    assert(await page.locator('#arrival').isHidden());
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
    await page.waitForSelector('#begin:visible');
    await page.touchscreen.tap(201,377);
    await page.waitForSelector('#skip-thaw:visible');
    await page.touchscreen.tap(201,377);
    await page.waitForSelector('#trail:visible');
    await page.waitForTimeout(450);
    assert.equal(await page.locator('#sky.lit').count(),0);
    await page.touchscreen.tap(357,404);
    await page.waitForSelector('#sky.lit');
    await page.waitForTimeout(1680);
    await page.screenshot({path:'test/shore-page-tall.jpg',quality:93});
    console.log('PASS real page desktop shore click, replay, portrait touch');
    // Exercise the no-transfer path too. Lose the real WebGL context for
    // this canvas and verify that the interactive light view takes over.
    await page.addInitScript(()=>Object.defineProperty(HTMLCanvasElement.prototype,'transferControlToOffscreen',{value:undefined}));
    await page.reload();
    await page.waitForSelector('#rendered[data-engine=page]');
    await page.waitForFunction(()=>document.querySelector('#cover').hidden);
    await page.evaluate(()=>{
      const gl=document.querySelector('#rendered').getContext('webgl2');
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
    // Chrome's --disable-webgl does not reliably affect worker contexts.
    // Exercise the legacy phone path with both WebGL and transfer unavailable.
    await page.addInitScript(()=>{
      const proto=HTMLCanvasElement.prototype,create=proto.getContext;
      Object.defineProperty(proto,'transferControlToOffscreen',{value:undefined});
      proto.getContext=function(name,...args){
        return name.startsWith('webgl')?null:create.call(this,name,...args);
      };
    });
    await page.goto(offline);
    await page.waitForSelector('#world.ready');
    await page.waitForSelector('#begin:visible');
    await page.waitForSelector('#prelude',{state:'hidden'});
    await page.click('#begin');await page.click('#skip-thaw');
    await checkStill(page,desktop,true);
    await checkStill(page,portrait,true);
    console.log('PASS offline first load with WebGL disabled in both orientations');
  }finally{await fallback.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
