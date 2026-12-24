import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {STORE_KEY,createSeason,recordResult,currentWeek} from '../src/game/competition/season.js';
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const page=await browser.newPage();
 const errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.error('PAGE',e.message)});
 await page.setViewport({width:1280,height:850});
 await page.goto(pathToFileURL('coach-preview/Football-V5.68.html').href);
 await page.waitForSelector('a[href="?career=1"]');
 await page.click('a[href="?career=1"]');
 await page.waitForSelector('#manager summary');
 await page.click('#manager summary');
 assert.equal(await page.$$eval('.honour',els=>els.length),0);
 await page.select('#club','2');
 await page.click('#start-league');
 await page.waitForSelector('#play');
 const season=createSeason(2,()=>.4);
 while(currentWeek(season)){
  for(const f of currentWeek(season).games.filter(g=>g.away!==null)){
   const win=f.away!==2;
   recordResult(season,f.id,{home:win?2:0,away:win?0:2});
  }
 }
 await page.evaluate((k,s)=>localStorage.setItem(k,JSON.stringify(s)),STORE_KEY,season);
 await page.reload();await page.waitForSelector('#manager summary');
 await page.waitForSelector('#manager details[open]');
 await page.screenshot({path:'manager.png'});
 await page.click('[data-award="champ"][data-trait="prestige"]');
 await page.waitForFunction(()=>document.querySelector('.traits').innerText.includes('3.5'));
 await page.click('[data-award="cup"][data-trait="motivation"]');
 await page.waitForFunction(()=>document.querySelector('.traits').innerText.includes('3.3'));
 await page.setViewport({width:390,height:844});
 assert(await page.evaluate(()=>document.querySelector('#manager').scrollWidth<=document.querySelector('#manager').clientWidth));
 await page.setViewport({width:1280,height:850});
 await page.reload();await page.waitForSelector('#next');
 await page.click('#next');await page.waitForSelector('#play');
 assert(await page.evaluate(()=>document.querySelector('.traits').innerText.includes('3.3')));
 await page.click('#play');
 await page.waitForFunction(()=>document.getElementById('restart-match')?.textContent==='返回赛季');
 assert(await page.evaluate(()=>document.getElementById('discipline-0').disabled));
 await page.evaluate(()=>document.getElementById('restart-match').click());
 await page.waitForSelector('#play');
 const saved=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)).manager,STORE_KEY);
 assert.equal(saved.prestige,35);assert.equal(saved.motivation,33);
 assert.deepEqual(errors,[]);
 console.log('CHROME CAREER PASS',saved);
}finally{await browser.close()}
