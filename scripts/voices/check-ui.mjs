import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1280,height:850}});
const errors=[];
page.on('pageerror',err=>{errors.push(err.message);console.log('BROWSER ERR',err.message)});
page.on('dialog',dialog=>dialog.accept());
const address='http://localhost:8153/game-v6-4-life/career.html';
const load=async name=>{
 await page.goto(address);
 const snap=JSON.parse(fs.readFileSync(name+'.json'));snap.world.parallel=false;snap.session='session1';
 await page.evaluate(s=>localStorage.setItem('football-v63-1',JSON.stringify(s)),snap);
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
 await load('ready');await page.locator('[data-do^="fulfil"]').first().waitFor();
 await page.screenshot({path:'bundle/ready.png'});await click('fulfil/');
 await page.reload();await click('go/journal');
 const wait=page.waitForEvent('download');await click('exportLife');
 const file=await wait;
 assert(fs.readFileSync(await file.path(),'utf8').includes('决定'));
 await page.screenshot({path:'bundle/log.png'});
 await page.goto(address.replace('career.html','stories.html'));
 await page.waitForFunction(()=>document.querySelector('#stats').textContent.includes('2442'));
 await page.getByRole('button',{name:'亚历克斯',exact:true}).click();await page.locator('input').fill('电解质');
 assert(await page.locator('#feed article').count()>=2);
 console.log('SEARCH PASS');
 console.log('BROWSER PASS',JSON.stringify(errors));
 assert.deepEqual(errors,[]);
} catch(e){console.log('SCREEN', (await page.locator('body').innerText()).slice(0,600));throw e}
finally{await browser.close()}
