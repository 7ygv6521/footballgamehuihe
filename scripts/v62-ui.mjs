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
import {createSeason} from '../src/game/competition/season.js';
import {seeded} from '../src/game/competition/world.js';
import {answer} from '../src/game/competition/calendar.js';
import {club} from '../src/game/competition/talent.js';
import {bid,roster,proposal} from '../src/game/competition/deals.js';
const snap=async name=>{
 await shot(name);const b=await page.screenshot({type:'jpeg',quality:68,encoding:'base64'});
 for(let n=0;n<b.length;n+=1800)console.log('UIFRAME'+name+' '+b.slice(n,n+1800));
};
try{
 await page.setViewport({width:1440,height:960});await page.goto(url);await wait('.hero');await page.evaluate(()=>document.fonts.ready);await snap('start');
 await doIt('new/1');await page.select('#club','3');await snap('create');await doIt('menu');
 let sample,id,target;
 find:for(let seed=1;seed<=25;seed++){
  const s=createSeason(3,seeded(seed),null,{seed,mode:'random'});answer(s,'board','safe');
  for(const uid of Object.keys(s.bids))for(const p of roster(s,s.club)){
   if(proposal(s,uid,p.id,2).reason)continue;
   if(bid(structuredClone(s),uid,p.id,2)==='won'){
    sample=s;id=uid;target=p.id;break find;
   }
  }
 }
 assert(id);
 fs.writeFileSync('coach-preview/04-争夺新援.json',JSON.stringify(sample));
 await doIt('import/1');await (await page.$('#upload')).uploadFile('coach-preview/04-争夺新援.json');
 await wait('.match');await doIt('go/market');
 await page.select('[data-pick=marketFilter]','3');
 await click('.bids [data-do="target/'+id+'"]');
 assert.equal(await page.$eval('[data-pick=marketFilter]',e=>e.value),'0');
 await page.select('[data-pick=out]',target);await wait('[data-do^="bid/"]');
 await page.evaluate(()=>window.scrollTo(0,240));await snap('bid');await doIt('bid/'+id+'/'+target+'/2');
 const after=await save();assert(club(after).shirts.includes(id)&&after.promises.some(q=>q.uid===id));
 await doIt('go/staff');await page.select('[data-pick=scoutGroup]','1');
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('football-v62-1')).world.clubs[3].scoutGroup===1);
 await doIt('hire/1/3');await doIt('hire/2/2');const hired=await save();
 assert(hired.discovered.length===3&&club(hired).crew[1].level===3);await page.evaluate(()=>window.scrollTo(0,0));await snap('staff');
 await page.setViewport({width:390,height:844});for(const tab of ['team','market','staff','home']){
  await doIt('go/'+tab);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=391),tab);
 }
 await page.setViewport({width:1440,height:960});await doIt('advance');
 const start=Date.now();
 const cache=()=>page.evaluate(()=>JSON.parse(sessionStorage.getItem('football-v62-warm')));
 await page.waitForFunction(()=>Object.keys(JSON.parse(sessionStorage.getItem('football-v62-warm'))?.entries||{}).length===4,{timeout:220000});
 const copy=await cache();assert((await save()).weeks[0].games.every(g=>!g.result));
 console.log('OFFICE CACHE READY',Date.now()-start);
 await doIt('go/tactics');await page.select('[data-pick=formation]','1');
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('football-v62-1')).plan.formation===1);
 await doIt('go/home');assert.deepEqual(await cache(),copy);
 const t=Date.now();
 await page.click('[data-do=simulate]');await wait('.browse');await page.click('.browse');
 await wait('.working.small');await page.click('[data-do="go/staff"]');
 assert(await page.$eval('button[data-do^="hire/"]',x=>x.disabled));
 await wait('[data-do="go/home"]');
 await page.waitForFunction(()=>!document.querySelector('.working'),{timeout:190000});
 const done=await save();await shot('desk-week');
 for(const f of done.weeks[0].games){
  assert(f.result);
  if([f.home,f.away].includes(done.club)){assert(!copy.entries[f.id]);continue}
  const r=copy.entries[f.id].result;
  assert.deepEqual([f.result.home,f.result.away],[r.home,r.away]);
  assert.deepEqual(f.result.cards,r.cards);
  assert.deepEqual(f.report.counts,r.report.counts);
 }
 assert.deepEqual(errors,[]);console.log('DESK BROWSER PASS · FOUR REUSED · FOREGROUND MS',Date.now()-t);
 let base,who,out;
 seek:for(let seed=1;seed<=25;seed++){
  const s=createSeason(3,seeded(seed),null,{seed,mode:'random'});answer(s,'board','safe');
  for(const uid of Object.keys(s.bids))for(const p of roster(s,s.club)){
   if(proposal(s,uid,p.id,0).reason)continue;
   if(bid(structuredClone(s),uid,p.id,0)==='counter'){
    base=s;who=uid;out=p.id;break seek;
   }
  }
 }
 assert(base);fs.writeFileSync('base.json',JSON.stringify(base));
 await doIt('go/save');await doIt('import/2');
 await (await page.$('#upload')).uploadFile('base.json');
 await wait('.match');await doIt('go/market');await doIt('target/'+who);
 await page.select('[data-pick=out]',out);
 await doIt('bid/'+who+'/'+out+'/0');await wait('[data-do="withdraw/'+who+'"]');
 const revised=await save(2);assert(revised.bids[who].ask);
 assert.equal(club(revised).balance,club(base).balance);
 fs.writeFileSync('coach-preview/05-经纪人还价.json',JSON.stringify(revised));
 await shot('counter');await doIt('withdraw/'+who);
 assert.equal((await save(2)).world.contracts[who].club,revised.bids[who].c);
 assert.deepEqual(errors,[]);console.log('COUNTER UI PASS',who);
}catch(e){console.log('VIEW',await page.evaluate(()=>document.body.innerText.slice(-500)));throw e}
finally{await browser.close()}
