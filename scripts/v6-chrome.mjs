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
const save=async(n=1)=>page.evaluate(n=>JSON.parse(localStorage.getItem('football-v61-'+n)),n);
const shot=async name=>page.screenshot({path:'proof/'+name+'.png',fullPage:true});
const url=pathToFileURL('coach-preview/Football-V6.1.html').href;
try{
 await page.setViewport({width:1440,height:960});
 await page.goto(url);
 await doIt('new/1');
 await page.select('#club','3');await click('#start-league');
 await wait('.match');await shot('office');
 assert.equal((await save()).club,3);
 await doIt('answer/board/safe');await doIt('advance');
 await doIt('go/team');await doIt('player/17');
 await page.select('#swap','4');await doIt('swap');
 assert.equal((await save()).world.clubs[3].shirts[3],'academy-3-17');
 await doIt('go/tactics');
 await page.select('[data-pick=formation]','1');
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('football-v61-1')).plan.formation===1);
 await shot('tactics');
 for(const tab of ['calendar','league','club','boss','save']){
  await doIt('go/'+tab);assert.equal(await page.$eval('.title h2',h=>h.textContent.length>0),true);
 }
 await doIt('copy');assert.notEqual((await save(2)).session,(await save()).session);
 await doIt('go/save');await doIt('load/1');
 await doIt('play');
 await page.waitForFunction(()=>document.querySelector('#restart-match')?.textContent==='返回办公室');
 await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))));
 await shot('match');
 assert(await page.evaluate(()=>document.querySelector('#discipline-0').disabled));
 await page.evaluate(()=>document.querySelector('#restart-match').click());
 await wait('.match');
 assert.equal((await save()).weeks[0].games.filter(f=>f.result).length,0);

 const started=Date.now();await doIt('simulate');console.log('TIMING PASS',Date.now()-started);
 assert.equal((await save()).weeks[0].games.filter(f=>f.result).length,5);
 assert.equal((await save(2)).weeks[0].games.filter(f=>f.result).length,0);
 await shot('results');
 await wait('.plays');
 for(const f of (await save()).weeks[0].games){
  assert(f.report.counts.flat().reduce((a,b)=>a+b)>0);
  assert.equal(f.report.goals.length,f.result.home+f.result.away);
  for(const [r,c,id,a,b,kind] of f.report.goals)if(id)assert(f.lineups[kind==='own'?(c===f.home?f.away:f.home):c].some(x=>x[0]===id));
 }
 console.log('REAL WEEK PASS',Object.keys((await save()).stats).length);
 await page.setViewport({width:390,height:844});
 for(const tab of ['home','mail','calendar','team','league','club','save','boss','tactics']){
  await doIt('go/'+tab);
  const width=await page.evaluate(()=>document.documentElement.scrollWidth);
  if(width>391)console.log('OVERFLOW',tab,await page.evaluate(()=>[...document.querySelectorAll('body *')].filter(x=>x.getBoundingClientRect().right>391).slice(0,6).map(x=>x.tagName+'.'+x.className)));
  assert(width<=391,tab+' overflows '+width);
 }
 await page.setViewport({width:1440,height:960});
 await doIt('go/save');await doIt('menu');
 await click('a[href="?friendly=1"]');await wait('#coach-report');
 await page.goto(url);await doIt('load/1');
 const data=await save();
 const {recordResult,currentWeek}=await import('../src/game/competition/season.js');
 const {answer,waiting}=await import('../src/game/competition/calendar.js');
 const clear=()=>{while(waiting(data)){const m=waiting(data);assert(answer(data,m.id,m.choices[0][0]))}};
 while(currentWeek(data)){
  clear();
  for(const f of currentWeek(data).games.filter(g=>g.away!==null&&!g.result))
   recordResult(data,f.id,f.away===3?{home:0,away:3}:{home:3,away:0});
 }
 clear();await page.evaluate(s=>localStorage.setItem('football-v61-1',JSON.stringify(s)),data);
 await page.reload();await doIt('load/1');await doIt('go/boss');
 await click('[data-award="champ"][data-trait="prestige"]');
 assert.equal((await save()).manager.prestige,35);
 await doIt('next');assert.equal((await save()).season,2);
 assert.equal((await save()).history.length,1);
 await doIt('go/save');await doIt('restore/3');
 assert.equal((await save(3)).season,1);assert.equal((await save()).season,2);
 await page.reload();await doIt('load/1');assert.equal((await save()).season,2);
 assert.deepEqual(errors,[]);
 console.log('CAREER CHROME PASS');
}catch(e){
 console.log('VIEW',page.url().slice(-105),await page.evaluate(()=>document.body.innerText.slice(-520)));
 await shot('failed');throw e;
}finally{await browser.close()}
