// node test/night.cjs [public URL of the standalone HTML, without a hash]
const {chromium}=require('playwright');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const path=require('node:path'),fs=require('node:fs');
const file=process.argv[2]||pathToFileURL(path.resolve('圣诞水晶球.html')).href;
const originals=['05-Dimples','07-Farewell','06-Guitar','01-Piano'];
const executablePath=['C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(f=>fs.existsSync(f));
(async()=>{
  const browser=await chromium.launch({executablePath,args:['--enable-gpu']});
  try{
    const page=await browser.newPage({viewport:{width:1366,height:768},hasTouch:true});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error'&&/WebGL|shader/i.test(m.text()))errors.push(m.text())});
    async function load(id){
      await page.goto('about:blank');
      await page.goto(file+'#'+id,{timeout:120000});
      await page.waitForSelector('#world.ready #scene[data-engine]:visible');
      await page.waitForFunction(()=>document.getElementById('cover').hidden);
      await page.waitForSelector('#cover',{state:'hidden'});
      await page.waitForTimeout(370);
    }
    const sky=page.locator('#sky'),styles=page.locator('#fireworkStyles button');
    const album=page.locator('#album'),prints=page.locator('#prints button');
    async function active(value){
      await page.waitForSelector('#sky[aria-pressed='+value+']',{state:'attached',timeout:1800});
      assert.equal(await sky.getAttribute('aria-pressed'),String(value));
      assert.equal(await styles.first().isVisible(),value);
    }
    const snap=name=>page.screenshot({path:'test/night-'+name+'.jpg',quality:94});
    const regions=[{x:4,y:75,width:352,height:230},{x:1010,y:75,width:352,height:230}];
    const banks=async()=>[new Uint8Array(await page.screenshot({clip:regions[0]})),
      new Uint8Array(await page.screenshot({clip:regions[1]}))];
    // Count changed pixels on each bank. The idle baseline includes the stars,
    // moon and ridgelines, outside the glass, HUD, bear and falling snow.
    async function diff(a,b){
      return page.evaluate(async frames=>{
        const read=async bytes=>{
          const image=await createImageBitmap(new Blob([bytes],{type:'image/png'}));
          const {width,height}=image;
          const ctx=new OffscreenCanvas(width,height).getContext('2d');
          ctx.drawImage(image,0,0);image.close();
          return ctx.getImageData(0,0,width,height).data;
        };
        const [before,after]=await Promise.all(frames.map(read));
        let changed=0,peak=0;
        for(let i=0;i<before.length;i+=4){
          const d=Math.max(...[0,1,2].map(j=>Math.abs(before[i+j]-after[i+j])));
          if(d>10)changed++;
          peak=Math.max(d,peak);
        }
        return {changed,peak};
      },[a,b]);
    }
    async function compare(before,label,playing){
      const after=await banks();
      const changes=await Promise.all(before.map((frame,i)=>diff(frame,after[i])));
      console.log(label,changes);
      for(const {changed,peak} of changes)assert(playing?changed>=100&&peak>=60:!changed&&peak<=1,label);
      return after;
    }
    await load('globe');
    await active(false);
    const resting=await banks();
    const box=await sky.boundingBox();
    await sky.click();
    await active(true);
    assert(await sky.evaluate((el,rect)=>el.contains(document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2)),box));
    await page.waitForTimeout(1800);
    const first=await compare(resting,'Both shores lit',true);
    await snap('lit');
    await page.waitForTimeout(7250);
    await compare(first,'Continuous after the first cycle',true);
    for(const idx of [1,2,3,0]){
      const theme=styles.nth(idx);
      await theme.click();
      assert.equal(await theme.getAttribute('aria-pressed'),'true');
      assert.equal(await page.locator('#fireworkStyles [aria-pressed=true]').count(),1);
      await page.waitForTimeout(930);
      await snap('style-'+idx);
    }
    await page.keyboard.press('Escape');
    await active(false);
    await page.waitForTimeout(1200);
    await compare(resting,'Scenery restored after stop',false);
    await page.mouse.move(1080,170);
    await page.waitForSelector('#scene[title*="爱心"]',{timeout:1800});
    await page.mouse.down();
    await page.waitForSelector('#sky[aria-pressed=true]',{timeout:3500});
    await page.mouse.up();
    await page.waitForTimeout(590);
    await snap('hold');
    await sky.click();await active(false);
    await page.keyboard.press('f');await active(true);
    await page.keyboard.press('f');await active(false);
    await page.waitForTimeout(750);
    console.log('PASS sky toggle, four themes, long press, F and Escape');
    async function checkPhoto(i){
      await album.waitFor({state:'visible',timeout:5000});
      const photo=page.locator('#large');
      await page.waitForFunction(()=>document.querySelector('#large').naturalWidth>1000);
      await photo.evaluate(img=>img.decode());
      assert.equal(await page.textContent('#counter'),(i+1)+' / 4');
      assert.equal(await prints.count(),4);
      assert.equal(await prints.nth(i).getAttribute('aria-pressed'),'true');
      const data=await photo.evaluate(async img=>{
        if(img.src.startsWith('data:'))return img.src;
        const blob=await (await fetch(img.src)).blob();
        return new Promise(resolve=>{
          const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.readAsDataURL(blob);
        });
      });
      assert(Buffer.from(data.split(',')[1],'base64').equals(fs.readFileSync('src/photos/'+originals[i]+'.jpg')),originals[i]);
      assert(await photo.evaluate(img=>img.naturalWidth>1000&&img.naturalHeight>1000));
    }
    const card=async(i,x,y)=>{
      await page.mouse.move(x,y);
      await page.waitForSelector('#scene[title*="相片"]',{timeout:1800});
      await page.mouse.click(x,y);
      await checkPhoto(i);
      await page.click('#closeAlbum');
      await page.waitForTimeout(420);
    };
    await card(0,576,297);await card(1,665,358);
    for(let i=0;i<2;i++){
      await page.mouse.move(100,145);
      await page.mouse.down();
      await page.mouse.move(1122,145,{steps:16});
      await page.mouse.up();
    }
    await active(false);
    await page.waitForTimeout(360);
    await snap('rear');
    await card(2,709,306);await card(3,777,352);
    console.log('PASS four world-space photo hits, exact originals, no turn on album close');
    await page.setViewportSize({width:390,height:844});
    await load('photos');
    await checkPhoto(0);
    await snap('album');
    await prints.last().tap();
    await checkPhoto(3);
    await page.locator('#photoStage').tap();
    await page.waitForSelector('#album.enlarged');
    await snap('piano');
    const client=await page.context().newCDPSession(page);
    const touch=(type,x,y)=>client.send('Input.dispatchTouchEvent',{
      type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]
    });
    const swipe=async(x,y,dx)=>{
      await touch('touchStart',x,y);
      for(let k=1;k<=8;k++)await touch('touchMove',x+dx*k/8,y);
      await touch('touchEnd');
      await page.waitForTimeout(190);
    };
    await swipe(302,423,-220);
    await checkPhoto(0);
    assert(await page.locator('#album.enlarged').isVisible());
    await page.keyboard.press('Escape');
    assert(await album.isVisible());
    await page.keyboard.press('ArrowLeft');await checkPhoto(3);
    await page.keyboard.press('Escape');
    await album.waitFor({state:'hidden'});
    await swipe(280,172,-85);await active(false);
    await page.touchscreen.tap(296,172);
    await active(true);
    await styles.last().tap();
    await page.waitForTimeout(950);
    await snap('portrait');
    await sky.tap();await active(false);
    await client.detach();
    console.log('PASS direct album, thumbnails, enlargement, swipe, keyboard, touch sky vs drag');
    await load('fireworks');
    await active(true);
    await page.waitForTimeout(1900);
    await snap('direct');
    for(const [width,height] of [[320,568],[390,844],[768,1024],[569,320],[812,375],[1024,768],[1060,768],[1366,768]]){
      await page.setViewportSize({width,height});
      await page.waitForTimeout(130);
      const clipped=await page.locator('#sky,#fireworkStyles button').evaluateAll(elements=>elements.filter(el=>{
        const r=el.getBoundingClientRect();
        return r.width<28||r.height<28||r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight||
          !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
      }).map(el=>el.title));
      assert.deepEqual(clipped,[],width+' × '+height);
    }
    await page.click('#play');
    assert(await page.locator('#begin').isVisible());
    await active(false);
    assert.equal(await page.locator('#sky.lit').count(),0);
    assert.deepEqual(errors,[]);
    console.log('PASS direct show, 8 viewport sizes, intro replay reset');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
