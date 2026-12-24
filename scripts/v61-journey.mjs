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

 const {s,audit,cases,scoring}=JSON.parse(fs.readFileSync('real-run/continuous.json','utf8'));
 const {decode}=await import('../src/game/competition/save.js');
 assert.equal(audit.length,198);assert.equal(s.season,2);assert.equal(s.history.length,1);
 assert.equal(new Set(audit.map(x=>x.season+'-'+x.id)).size,198);
 assert.equal(s.history[0].matches.length,99);
 assert.equal(s.weeks.flatMap(w=>w.games).filter(f=>f.result).length,99);
 const previous=decode(JSON.stringify(s));
 assert.equal(cases.length,2);assert.equal(scoring.unassigned,0);
 assert.equal(scoring.ordinary+scoring.own,audit.reduce((n,e)=>n+e.score[0]+e.score[1],0));
 for(const [i,label] of ['01-小将请求','02-冬季窗口'].entries()){
  const scenario=decode(JSON.stringify(cases[i]));
  const file='coach-preview/'+label+'.json';
  fs.writeFileSync(file,JSON.stringify(scenario));
  const n=i+2;
  await doIt('import/'+n);
  await (await page.$('#upload')).uploadFile(file);
  await wait('.match');
  if(!i){
   const q=scenario.inbox.find(m=>m.story==='request'&&!m.answer);
   assert(q);await doIt('answer/'+q.id+'/yes');await wait('progress');
   if(await page.$('[data-do^="give/"]'))await click('[data-do^="give/"]');
   assert.equal((await save(n)).promises.length,1);
  }else{
   await doIt('go/market');await wait('[data-pick=marketFilter]');
   assert((await page.$eval('.metrics',e=>e.textContent)).includes('开放'));
   await shot('winter-window');
  }
  await doIt('go/save');await doIt('menu');
 }
 console.log('BOTH CHECKPOINTS PASS',scoring);

 const summary=audit.reduce((a,x)=>{a.ms+=x.ms;a.goals+=x.score[0]+x.score[1];return a},{ms:0,goals:0});
 const people=Object.values(s.stats);
 console.log('REAL AUDIT PASS',JSON.stringify({summary,participants:people.length,goals:people.reduce((a,b)=>a+b.goals,0),actualScore:audit.filter(e=>e.season===2).reduce((a,b)=>a+b.score[0]+b.score[1],0),gamesWithScorers:s.weeks.flatMap(w=>w.games).filter(g=>g.lineups).length}));
 const file='coach-preview/03-两季实战存档.json';
 fs.writeFileSync(file,JSON.stringify(previous));
 await doIt('import/1');
 await (await page.$('#upload')).uploadFile(file);
 await wait('.match');await shot('second-season-end');
 const loaded=await save();
 assert.equal(loaded.season,2);assert.equal(loaded.world.managerId,s.world.managerId);
 await doIt('go/market');await shot('contracts');
 await doIt('go/home');await doIt('next');await wait('[data-do="answer/board/safe"]');
 assert.equal((await save()).season,3);
 await doIt('answer/board/safe');await doIt('go/academy');
 const promoted=(await save()).prospects[2];await doIt('target/'+promoted);
 if(await page.$('[data-do^="sign/"]'))await click('[data-do^="sign/"]');
 await doIt('go/home');await doIt('advance');await wait('[data-do="simulate"]');
 await doIt('simulate');
 const first=await save();
 assert.equal(first.history.length,2);
 assert.equal(first.weeks[0].games.filter(f=>f.result).length,5);
 for(const f of first.weeks[0].games){
  assert(f.report);assert.equal(f.report.goals.length,f.result.home+f.result.away);
 }
 await doIt('go/mail');await shot('third-season');
 const req=first.inbox.find(m=>m.story==='request'&&!m.answer);
 if(req){
  await doIt('answer/'+req.id+'/yes');
  if(await page.$('[data-do="give/'+req.uid+'"]')){
   await doIt('give/'+req.uid);
   const u=await save();
   assert(u.plan.starters.some(n=>u.world.clubs[u.club].shirts[n-1]===req.uid));
   console.log('START PROMISE PASS',req.uid);
  }
 }
 await doIt('go/save');await doIt('restore/2');
 assert.equal((await save(2)).season,2);
 assert.equal((await save(1)).season,3);
 assert.deepEqual(errors,[]);
 console.log('REAL JOURNEY PASS',JSON.stringify({firstWeek:5,season:first.season,players:Object.keys(first.stats).length,restored:(await save(2)).season}));
}catch(e){console.log('VIEW',await page.evaluate(()=>document.body.innerText.slice(-420)));throw e}finally{await browser.close()}
