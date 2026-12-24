import fs from 'node:fs';
import assert from 'node:assert/strict';
import {decode} from '../src/game/competition/save.js';
import {currentWeek,table,createSeason} from '../src/game/competition/season.js';
import {answer,waiting} from '../src/game/competition/calendar.js';
import {marketOpen} from '../src/game/competition/deals.js';
import {seeded} from '../src/game/competition/world.js';
import {roster,club} from '../src/game/competition/talent.js';
import puppeteer from 'puppeteer-core';
import {pathToFileURL} from 'node:url';
const {s,cases,audit,scoring}=JSON.parse(fs.readFileSync('real-run/continuous.json','utf8'));
assert.equal(audit.length,99);assert.equal(scoring.unassigned,0);assert.equal(currentWeek(s),undefined);
const name=['01-选秀','02-更衣室','03-转会窗口','04-赛季末'];
const path=i=>'coach-preview/'+name[i]+'.json';
for(const [i,v] of [...cases,s].entries()){
 fs.writeFileSync(path(i),JSON.stringify(decode(JSON.stringify(v))));
}
assert(cases[0].draft.active);assert(waiting(cases[1]));assert(marketOpen(cases[2]));
assert(s.arcs.every(q=>q.done));assert.equal(s.inbox.filter(m=>m.story==='people'&&m.answer).length,12);
console.log('SAMPLE PASS',scoring,'goals',s.news.filter(n=>n.what==='突破').length,'breakthroughs',s.arcs.map(x=>x.returnText));
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 const page=await browser.newPage(),errors=[];
 await page.setViewport({width:1280,height:820});
 page.on('pageerror',e=>{console.log('BROWSER',e.message);errors.push(e.message)});
 page.on('dialog',d=>d.accept());
 await page.goto(pathToFileURL('coach-preview/Football-V6.3.html').href);
 const sel=cmd=>'[data-do="'+cmd+'"]';
 const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('football-v63-1')));
 const ready=()=>page.waitForFunction(()=>!document.querySelector('#app[aria-busy]'));
 const click=async cmd=>{await page.waitForSelector(sel(cmd));await page.click(sel(cmd));await ready()};
 fs.mkdirSync('proof',{recursive:true});
 const shot=async name=>{
  await new Promise(r=>setTimeout(r,250));
  await page.screenshot({path:'proof/'+name+'.png',fullPage:false});
 };
 for(let i=0;i<4;i++){
  await click('import/1');await (await page.$('#upload')).uploadFile(path(i));
  await page.waitForSelector('main');await ready();
  assert.equal((await state()).day,(cases[i]||s).day);
  await shot(name[i]);
  if(i===2){
   for(let j=0;j<4;j++){
    const m=waiting(await state());if(!m)break;
    if(m.arc===4)assert(await page.$(sel('compare/'+(await state()).arcs.find(q=>q.k===4).other)));
    await click('answer/'+m.id+'/'+m.choices[0][0]);
   }
   const q=(await state()).arcs.find(x=>x.k===4);
   await click('compare/'+q.other);await shot('市场推荐');
   assert(await page.$('[data-do^="intent/buy/'+q.other+'/"]'));
   await click('go/board');await shot('董事会');
  }
  if(i<3){await click('go/save');await click('menu')}
 }
 await click('next');
 const next=await state();
 assert.equal(next.season,2);assert.equal(next.points,s.manager.prestige);
 assert.deepEqual(next.draft.order,table(s).map(r=>r.club).reverse());
 while(waiting(await state())){
  await page.click('[data-do^="answer/draft"]');await ready();
 }
 await click('go/home');await click('advance');
 const start=Date.now();
 await page.click(sel('simulate'));
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('football-v63-1')).weeks[0].games.every(g=>g.result),{timeout:240000});
 await ready();
 const live=decode(JSON.stringify(await state()));
 assert.equal(live.history.length,1);assert.equal(live.weeks[0].games.length,5);
 assert.equal(live.world.managerId,s.world.managerId);
 assert.deepEqual(errors,[]);
 console.log('PASS second season first round',live.weeks[0].games.map(f=>f.result.home+'-'+f.result.away).join(' '),Date.now()-start,'ms',next.draft.picks.length+next.draft.queue.length,'picks');
}finally{await browser.close()}
