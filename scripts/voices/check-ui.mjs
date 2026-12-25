import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1280,height:850}});
const errors=[];
page.on('pageerror',err=>{errors.push(err.message);console.log('BROWSER ERR',err.message)});
page.on('dialog',dialog=>dialog.accept());
const address='http://localhost:8153/game-v6-7-world/career.html';
const load=async name=>{
 await page.goto(address);
 const snap=JSON.parse(fs.readFileSync(name+'.json'));snap.world.parallel=false;snap.session='session1';
 await page.evaluate(s=>localStorage.setItem('football-v67-1',JSON.stringify(s)),snap);
 await page.goto(address+'?return=1');
};
page.setDefaultTimeout(5000);
const click=cmd=>page.locator('[data-do^="'+cmd+'"]').first().click();
try{
 await load('promise');await page.locator('#life-scene[open]').waitFor();
 await page.keyboard.press('Escape');assert(await page.locator('#life-scene').isVisible());
 await page.screenshot({path:'bundle/choice.png'});
 await page.setViewportSize({width:390,height:844});
 await page.reload();await page.locator('#life-scene[open]').waitFor();
 assert(await page.evaluate(()=>document.querySelector('#life-scene').scrollWidth<=document.querySelector('#life-scene').clientWidth+1));
 await page.screenshot({path:'bundle/phone.png'});
 await click('lifeReply');await click('lifeOk');
 await page.setViewportSize({width:1280,height:850});
 await load('ready');await page.locator('.life-bar.urgent').first().waitFor();assert.equal(await page.locator('[data-do^="fulfil"]').count(),0);
 await page.screenshot({path:'bundle/ready.png'});
 await page.reload();await click('go/journal');
 const wait=page.waitForEvent('download');await click('exportLife');
 const file=await wait;
 assert(fs.readFileSync(await file.path(),'utf8').includes('决定'));
 await page.screenshot({path:'bundle/log.png'});
 for(const name of ['dialog','end','read']){
   await load(name);await page.locator('#life-scene[open]').waitFor();
   await page.setViewportSize({width:375,height:740});
   if(name==='dialog')await page.locator('.speech canvas').first().waitFor();
   await page.keyboard.press('Escape');assert(await page.locator('#life-scene').isVisible());
   assert(await page.evaluate(()=>document.querySelector('#life-scene').scrollWidth<=document.querySelector('#life-scene').clientWidth+1));
   if(name==='dialog')await page.waitForFunction(()=>[...document.querySelectorAll('.speech canvas')].some(el=>el.getContext('2d').getImageData(0,0,112,112).data.some(v=>v>0)));
   if(name==='end'){await page.getByText('回看当时的对话',{exact:true}).click();assert(await page.locator('.life-cause details').evaluate(e=>e.open))}
   await page.screenshot({path:'bundle/'+name+'.png'});
   await click('chapter/');
   if(name==='dialog')await click('lifeOk');
   await page.locator('#life-scene[open]').waitFor({state:'detached'});
   await page.reload();await page.locator('#life-scene[open]').waitFor({state:'detached'});
   assert(await page.evaluate(()=>{const L=JSON.parse(localStorage.getItem('football-v67-1')).life;return !L.stage&&!L.note}));
   console.log('STORY UI',name);
 }
 console.log('BROWSER PASS',JSON.stringify(errors));
 assert.deepEqual(errors,[]);
} catch(e){console.log('SCREEN', (await page.locator('body').innerText()).slice(0,600));throw e}
finally{await browser.close()}
