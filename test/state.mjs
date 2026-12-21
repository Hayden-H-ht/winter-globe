import {chromium} from 'playwright';
const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-gpu']});
const p=await b.newPage({viewport:{width:1366,height:768},hasTouch:true});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://127.0.0.1:41938/#globe');
for(let i=0;i<12;i++){await p.waitForTimeout(500);console.log(i,await p.locator('#still').isVisible(),await p.locator('#begin').isVisible(),await p.locator('#controls').isVisible(),await p.locator('#trail').isVisible(),await p.locator('body').getAttribute('class'));}
await p.mouse.click(500,380); console.log('clicked begin');
for(let i=0;i<12;i++){await p.waitForTimeout(500);console.log('a'+i,await p.locator('#begin').isVisible(),await p.locator('#controls').isVisible(),await p.locator('#trail').isVisible(),await p.locator('body').getAttribute('class'));}
await b.close();
