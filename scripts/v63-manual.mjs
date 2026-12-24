import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {createSeason,currentWeek} from '../src/game/competition/season.js';
import {seeded} from '../src/game/competition/world.js';
import {answer,waiting,advanceDate} from '../src/game/competition/calendar.js';
import assert from 'node:assert/strict';
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const original=fs.readFileSync('coach-preview/Football-V6.3.html','utf8');
 // In a disposable harness only, capture the module export to advance the actual clock.
 fs.writeFileSync('manual.html',original.replace('try{await import(URL','try{globalThis.testApp=await import(URL'));
 const url=pathToFileURL('manual.html').href,page=await browser.newPage();
 const failures=[];
 page.on('pageerror',e=>failures.push(e.message));
 page.on('dialog',d=>d.accept());
 const go=async url=>{await page.goto(url);await page.waitForFunction(()=>!!globalThis.testApp)};
 await go(url);
 const old=createSeason(0,seeded(619));
 while(waiting(old)){const m=waiting(old);assert(answer(old,m.id,m.choices[0][0]))}
 old.world.parallel=false;old.energy={H03:{value:74,day:0}};old.discipline={'league/H03':{ban:1,yellow:0}};
 fs.writeFileSync('old.json',JSON.stringify(old));
 await page.click('[data-do="import/1"]');
 await (await page.$('#upload')).uploadFile('old.json');
 await page.waitForSelector('.match');
 await page.click('[data-do="go/save"]');await page.click('[data-do="parallel"]');
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('football-v63-1')).world.parallel);
 await page.click('[data-do="go/home"]');
 const snap=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('football-v63-1')));
 assert.equal((await snap()).energy.H03.value,74);
 if(await page.$('[data-do="advance"]'))await page.click('[data-do="advance"]');
 await page.waitForSelector('[data-do="play"]');
 await page.click('[data-do="play"]');
 await page.waitForFunction(()=>!!globalThis.testApp?.game);
 await page.waitForFunction(()=>Object.keys(JSON.parse(sessionStorage.getItem('football-v63-warm'))?.entries||{}).length===4,{timeout:180000});
 const full=await page.evaluate(()=>{
  const g=globalThis.testApp.game;
  if(g.teams[0].some(p=>p.num===3))throw Error('suspension ignored');
  g.startMatch();
  for(let i=0;i<3600&&g.state.phase!=='end';i++){
   if(g.state.phase==='halftime'){g.resumeSecondHalf();continue}
   if(g.state.phase==='tactics')g.advanceRound();
   if(!g.state.event)g.chooseAutoAction(g.state.nextSide);
   const e=g.state.event;if(!e)continue;
   e.elapsed=e.duration;g.updateEventMotion(e);g.finishEvent();
  }
  g.render();
  return {score:g.state.score,phase:g.state.phase,actions:g.state.actionHistory.length};
 });
 assert.equal(full.phase,'end');
 await page.waitForFunction(()=>document.querySelector('.app-nav').textContent.includes('已结算'));
 const end=await snap();
 const cache=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('football-v63-warm')));
 assert.equal(cache.token,end.warmToken);assert.equal(Object.keys(cache.entries).length,4);
 assert(Object.values(cache.entries).every(f=>f.home!==end.club&&f.away!==end.club));
 console.log('PARALLEL PASS',Object.keys(cache.entries).length);
 assert.equal(end.weeks[0].games.filter(g=>g.result).length,1);
 const played=end.weeks[0].games.find(f=>f.result);
 assert.equal(played.report.goals.length,full.score[0]+full.score[1]);
 assert(!end.stats.H03);
 assert(Object.keys(end.stats).length>=22);
 assert.equal(Object.values(end.stats).reduce((sum,p)=>sum+p.goals,0),full.score[0]+full.score[1]);
 await page.evaluate(()=>document.querySelector('#restart-match').click());await page.waitForSelector('.match');
 assert.equal((await snap()).revision,end.revision);
 const dl=await page.createCDPSession();
 await dl.send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:process.cwd()});
 await page.click('[data-do="go/save"]');await page.click('[data-do="export/1"]');
 for(let i=0;i<100&&!fs.existsSync('Football-V6-save-1.json');i++)await new Promise(r=>setTimeout(r,50));
 assert.deepEqual(JSON.parse(fs.readFileSync('Football-V6-save-1.json','utf8')),end);
 await page.click('[data-do="go/home"]');
 const syncTime=Date.now();await page.click('[data-do="simulate"]');
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('football-v63-1')).weeks[0].games.every(g=>g.result),{timeout:180000});
 const settled=await snap();
 for(const f of settled.weeks[0].games){
  const expected=cache.entries[f.id]?.result;if(!expected)continue;
  assert.deepEqual([f.result.home,f.result.away],[expected.home,expected.away]);
  assert.deepEqual(f.result.cards,expected.cards);assert.deepEqual(f.report.counts,expected.report.counts);
 }
 console.log('WATCH REUSE PASS',Date.now()-syncTime);
 await page.waitForFunction(()=>!document.querySelector('#app[aria-busy]'));
 await page.click('[data-do="go/save"]');await page.click('[data-do="import/2"]');
 await (await page.$('#upload')).uploadFile('Football-V6-save-1.json');
 await page.waitForSelector('.match');
 const copy=await page.evaluate(()=>JSON.parse(localStorage.getItem('football-v63-2')));
 assert.deepEqual(copy.stats,end.stats);assert.notEqual(copy.session,end.session);
 assert.deepEqual(failures,[]);
 console.log('MANUAL AND IMPORT PASS',JSON.stringify(full));
}finally{await browser.close()}
