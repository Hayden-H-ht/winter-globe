// Local diagnostic for the animation clock. Run with Playwright on NODE_PATH.
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path'),fs=require('node:fs');
const assert=require('node:assert/strict');
(async()=>{
  const executablePath=['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(x=>fs.existsSync(x));
  const browser=await chromium.launch({executablePath,headless:true,args:['--enable-gpu']});
  try{
    const page=await browser.newPage({viewport:{width:1440,height:810},reducedMotion:'no-preference'});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
    await page.addInitScript(()=>{
      const native=requestAnimationFrame.bind(window);
      window.times=[];
      window.requestAnimationFrame=f=>native(t=>{times.push(t);f(t)});
    });
    await page.goto(pathToFileURL(path.resolve('圣诞水晶球.html')).href);
    await page.waitForSelector('#world.ready');
    const marks=await page.evaluate(()=>[performance.now(),performance.getEntriesByType('paint').map(p=>[p.name,p.startTime])]);
    console.log('startup ms and first paint',marks);
    await page.waitForTimeout(3100);
    assert(await page.locator('#begin').isVisible());
    await page.mouse.click(720,410);
    const click=await page.evaluate(()=>performance.now());
    await page.waitForSelector('#pictures:visible',{timeout:45000});
    const revealMs=(await page.evaluate(()=>performance.now()))-click;
    console.log('Visible controls after',Math.round(revealMs),'ms');
    assert(revealMs>=7450 && revealMs<9700,'timing of reveal');
    await page.waitForTimeout(6700);
    const timings=await page.evaluate(()=>times);
    const stats=(from,to)=>{
      const sample=timings.filter(t=>t>=from&&t<=to);
      const gaps=sample.slice(1).map((t,i)=>t-sample[i]).sort((a,b)=>a-b);
      return [Math.round(1000*gaps.length/(sample.at(-1)-sample[0])),gaps[Math.floor(gaps.length*.95)]?.toFixed(1),gaps.at(-1)?.toFixed(1)];
    };
    console.log('rAF callbacks per second / p95 gap ms / worst gap ms',{
      title:stats(marks[0]+350,click),local:stats(click+150,click+2370),
      full:stats(click+2450,click+7500),scene:stats(click+7750,click+13700)
    });
    assert.equal(await page.getAttribute('#orbit','aria-pressed'),'false');
    await page.click('#orbit');await page.waitForTimeout(425);
    assert.equal(await page.getAttribute('#orbit','title'),'停止环绕');
    await page.click('#orbit');
    assert.equal(await page.getAttribute('#play','title'),'播放冰霜开场');
    await page.addInitScript(()=>{
      document.addEventListener('DOMContentLoaded',()=>{
        document.querySelector('#begin').click();
      },{once:true});
    });
    await page.reload();
    await page.waitForSelector('#world.ready');
    assert(await page.locator('body.melting').count());
    assert(await page.locator('#begin').isHidden());
    console.log('PASS fixed shoreline, start/stop orbit and early tap during startup');
    assert.deepEqual(errors,[]);
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
