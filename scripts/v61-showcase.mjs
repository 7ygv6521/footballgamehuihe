import puppeteer from 'puppeteer-core';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const page=await browser.newPage(),errors=[];
fs.mkdirSync('proof',{recursive:true});
page.on('framenavigated',frame=>console.log('URL',frame.url().split('/').at(-1)));
page.on('workercreated',async w=>console.log('WORKER',w.url().slice(0,36)));
page.on('requestfailed',req=>console.log('RESOURCE',req.url().slice(0,130)));
page.on('pageerror',e=>{errors.push(e.message);console.log('PAGE',e.message)});
page.on('dialog',d=>d.accept());
page.on('console',m=>{if(m.type()==='error')console.log('console',m.text().slice(0,180))});
const wait=async sel=>page.waitForSelector(sel,{visible:true,timeout:12500});
const click=async sel=>{await wait(sel);await page.click(sel);await page.waitForFunction(()=>!document.querySelector('#app[aria-busy]'),{timeout:210000})};
const doIt=async key=>click('[data-do="'+key+'"]');
const save=async(n=1)=>page.evaluate(n=>JSON.parse(localStorage.getItem('football-v62-'+n)),n);
const shot=async name=>page.screenshot({path:'proof/'+name+'.png',fullPage:true});
const url=pathToFileURL('coach-preview/Football-V6.2.html').href;
try{
 await page.setViewport({width:1440,height:960});
 await page.goto(url);
 await doIt('new/1');
 await page.select('#club','3');
 await page.select('#mission','roots');
 assert((await page.$eval('#mission-note',e=>e.textContent)).includes('三季'));await click('#start-league');
 await wait('.match');await shot('office');
 assert.equal((await save()).club,3);assert.equal((await save()).world.mandate.type,'roots');

 await doIt('answer/board/safe');
 await doIt('go/club');await doIt('build/training');
 assert.equal((await save()).world.clubs[3].facilities.training,1);
 await doIt('go/academy');
 const uid=(await save()).prospects[3];
 await doIt('target/'+uid);
 const snap=async name=>{
  await shot(name);
  const b=await page.screenshot({type:'jpeg',quality:66,encoding:'base64'});
  for(let n=0;n<b.length;n+=1800)console.log('UIFRAME'+name+' '+b.slice(n,n+1800));
 };
 await page.evaluate(()=>document.fonts.ready);await snap('market');
 await click('[data-do^="sign/"]');
 assert((await save()).world.clubs[3].shirts.includes(uid));
 await page.select('[data-pick="train/'+uid+'"]','2');
 await page.waitForFunction(id=>JSON.parse(localStorage.getItem('football-v62-1')).world.clubs[3].training[id]===2,{},uid);
 await doIt('go/club');await shot('budget');
 await doIt('go/market');
 await page.select('[data-pick="marketFilter"]','2');
 assert(await page.$('[data-pick="out"]'));
 await doIt('go/league');await doIt('clubNews/2');
 await click('[data-do^="scout/"]');await wait('dialog[open]');await shot('player');await doIt('close');
 await doIt('go/news');await shot('news');
 await doIt('go/home');await page.evaluate(()=>window.scrollTo(0,0));await snap('hub');
 await page.setViewport({width:390,height:844});
 for(const tab of ['academy','market','news','team','home','club']){
   await doIt('go/'+tab);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=391),tab);
 }
 await page.reload();await doIt('load/1');
 assert.equal((await save()).world.clubs[3].training[uid],2);
 assert.deepEqual(errors,[]);
 console.log('SHOWCASE PASS',uid);
}catch(e){console.log('VIEW',await page.evaluate(()=>document.body.innerText.slice(-510)));throw e}finally{await browser.close()}
