import {hire} from '../src/game/competition/people.js';
import {giveStart,placeOptions} from '../src/game/competition/retention.js';
import {Worker,isMainThread,parentPort} from 'node:worker_threads';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {simulate} from '../src/game/competition/simulate.js';
import {createSeason,currentWeek,recordResult,table,cupWinner} from '../src/game/competition/season.js';
import {advanceDate,waiting,answer} from '../src/game/competition/calendar.js';
import {seeded,validateWorld} from '../src/game/competition/world.js';
import {renew,recruit,quote,project,focusPlayer,roster} from '../src/game/competition/deals.js';
import {decode} from '../src/game/competition/save.js';
if(!isMainThread){
 parentPort.on('message',({s,w,f,seed})=>{
  Math.random=seeded(seed);
  const stamp=Date.now(),result=simulate(s,w,f);
  parentPort.postMessage({id:f.id,result,ms:Date.now()-stamp});
 });
}else{
 const workers=Array.from({length:5},()=>new Worker(new URL(import.meta.url)));
 const run=(worker,data)=>new Promise((resolve,reject)=>{
  worker.once('error',reject);
  worker.once('message',item=>{worker.off('error',reject);resolve(item)});
  worker.postMessage(data);
 });
 const stamp=Date.now(),rng=seeded(611),audit=[];
 const scoring={ordinary:0,own:0,unassigned:0};
 const cases=[];
 try{
  let previous=null;
  for(let season=1;season<=Number(process.env.SEASONS||2);season++){
   let s=createSeason(0,rng,previous,{worldId:'full-run',mode:'random',seed:1223});
   const target=s.prospects[3];
   const out=roster(s,0).find(p=>!quote(s,0,target,p.id).reason);
   assert(out&&recruit(s,target,out.id));assert(focusPlayer(s,target,0));
   project(s,'training');
   assert(hire(s,2,1));
   let count=0;
   for(let guard=0;currentWeek(s)&&guard<60;guard++){
    const m=waiting(s);
    if(m){
     assert(answer(s,m.id,m.choices[0][0]));
     if(m.story==='request'){
      const preferred=placeOptions(s,m.uid).choices?.find(([n])=>s.world.clubs[s.club].shirts[n-1]!==target);
      if(preferred)assert(giveStart(s,m.uid,preferred[0]));
     }
     continue;
    }
    assert(advanceDate(s,table(s)));if(waiting(s))continue;
    const w=currentWeek(s),games=w.games.filter(f=>f.away!==null&&!f.result);
    const results=await Promise.all(games.map((f,i)=>run(workers[i],{s,w,f,seed:610000+audit.length+i})));
    for(const {id,result,ms} of results){
     assert(recordResult(s,id,result));assert(!recordResult(s,id,result));
     const f=games.find(f=>f.id===id),r=f.report;
     assert.equal(r.goals.length,result.home+result.away);
     for(const c of [f.home,f.away]){
      const individual=f.lineups[c].reduce((a,x)=>a+x[1],0);
      const goals=r.goals.filter(x=>x[1]===c);
      assert.equal(individual,goals.filter(x=>x[5]==='goal').length);
      for(const [,team,player,,,kind] of goals){
       if(kind==='goal')scoring.ordinary++;
       else if(kind==='own')scoring.own++;
       else scoring.unassigned++;
       if(kind==='unknown')console.log('INVESTIGATE',season,id,team);
       if(player)assert(Object.values(f.lineups).flat().some(row=>row[0]===player));
      }
     }
     audit.push({season,id,score:[result.home,result.away],ms});count++;
    }
    validateWorld(s);s=decode(JSON.stringify(s));
    console.log('ROUND',season,w.kind,w.round,count,Math.round((Date.now()-stamp)/1000)+'s',s.world.clubs[0].balance);
    if(season===1&&w.kind==='league'&&[1,9].includes(w.round))cases.push(structuredClone(s));
    writeFileSync('continuous.json',JSON.stringify({audit,s,cases,scoring}));
   }
   assert(s.arcs.every(q=>q.done));console.log('DESK',s.featured,s.arcs.map(q=>q.done));assert.equal(count,99);assert.equal(currentWeek(s),undefined);assert.notEqual(cupWinner(s),null);
   for(const p of roster(s,0))renew(s,p.id);
   assert(s.stats[target]?.games>0);
   console.log('PASS season',season,'games',count,'academy',s.stats[target].games,'promises',s.promises.map(x=>x.done),'news',s.news.length,'funds',s.world.clubs.map(t=>t.balance));
   previous=s;
  }
  console.log('GOALS PASS',JSON.stringify(scoring));
  console.log('PASS continuous',audit.length,'seconds',(Date.now()-stamp)/1000);
 }finally{await Promise.all(workers.map(w=>w.terminate()))}
}
