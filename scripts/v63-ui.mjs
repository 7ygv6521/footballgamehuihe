import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const page=await browser.newPage(),errors=[];
page.on('pageerror',e=>{console.log('BROWSER FAILURE',e.stack.slice(0,320));errors.push(e.message)});
page.on('dialog',d=>d.accept());
await page.setViewport({width:1280,height:820});fs.mkdirSync('proof',{recursive:true});
const url=pathToFileURL('coach-preview/Football-V6.3.html').href;
const snap=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('football-v63-1')));
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const loaded=()=>page.waitForFunction(()=>!document.querySelector('#app[aria-busy]'));
const click=async selector=>{
 await page.waitForSelector(selector,{visible:true,timeout:5500});await page.click(selector);
 await loaded();await pause(70);
};
const act=cmd=>click('[data-do="'+cmd+'"]');
const shot=async name=>{
 await pause(250);await page.screenshot({path:'proof/'+name+'.png',fullPage:true});
 if(!process.env.SHOTS)return;
 const b=await page.screenshot({type:'jpeg',quality:66,encoding:'base64'});
 for(let n=0;n<b.length;n+=1800)console.log('UIFRAME'+name+' '+b.slice(n,n+1800));
};
try{
 await page.goto(url);await act('new/1');
 await page.$eval('#seed',el=>el.value=1235);await click('#start-league');
 assert((await snap()).draft.active);
 await page.waitForFunction(()=>[...document.querySelectorAll('canvas')].some(el=>el.getContext('2d').getImageData(56,56,1,1).data[3]));
 await shot('draft');await click('.pick-row:nth-child(3)');
 await click('[data-do^="answer/draft"]');await click('[data-do^="answer/draft"]');
 assert(!(await snap()).draft.active);
 for(const key of ['mail','tactics','calendar','league','news','boss','draft','save','market','team']){
  await act('go/'+key);assert.equal(await page.$eval('main h2',e=>e.innerText.length>0),true);
  if(key==='market'||key==='team')await shot(key);
  if(key==='tactics')await act('suggest');
 }
 await act('player/18');await act('swap');await act('go/board');await shot('board');
 await click('[data-do^="intent/upgrade"]');
 await page.$eval('#points',el=>{el.value=22;el.dispatchEvent(new Event('input'))});
 await click('[data-do^="send/upgrade"]');assert.equal((await snap()).points,8);
 await act('go/market');await click('[data-do^="intent/buy"]');await click('[data-do^="send/buy"]');assert.equal((await snap()).requests.length,2);
 await act('go/home');await act('advance');await shot('home');
 await page.setViewport({width:390,height:844});
 for(const key of ['team','market','board','home']){
  await act('go/'+key);const width=await page.evaluate(()=>document.documentElement.scrollWidth);
  console.log('WIDTH',key,width);assert(width<=395);
 }
 await page.setViewport({width:1280,height:820});
 if(process.env.WEEK){
  await page.click('[data-do="simulate"]');
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('football-v63-1')).weeks[0].games.every(g=>g.result),{timeout:210000});
  await loaded();await shot('story');await click('.duo button');await act('close');
  await click('[data-do^="answer/story"]');assert((await snap()).arcs[0].first);
 }
 assert.deepEqual(errors,[]);
 console.log('PASS offline UI: draft, squad, board, offers, navigation, narrow window');
}catch(e){console.log('UI ERROR',e.message,await page.evaluate(()=>document.body.innerText.slice(0,370)+' '+document.querySelector('#notice')?.innerText));throw e}
finally{await browser.close()}
