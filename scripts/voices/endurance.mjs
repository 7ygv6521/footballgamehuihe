import assert from 'node:assert/strict';
import fs from 'node:fs';
import {performance} from 'node:perf_hooks';
import {createSeason,currentWeek,recordResult,table,CLUBS,cupWinner} from '../../src/game/competition/season.js';
import {advanceDate,answer,waiting,ban} from '../../src/game/competition/calendar.js';
import {seeded,member} from '../../src/game/competition/world.js';
import {roster,rating,years,skills,group,grades,bond,link,hash,friends,clamp,wage,retiring} from '../../src/game/competition/talent.js';
import {simulate} from '../../src/game/competition/simulate.js';
import {decode} from '../../src/game/competition/save.js';
import {dayLife,afterMatch,prepareLife,closeLife,createLife,reviewLife} from '../../src/game/competition/life.js';
import {matchDay} from '../../src/game/competition/calendar.js';
import {summary} from './inspect.mjs';
let L=createLife();
const choose=e=>{
 const R=seeded(hash('choice/'+e.id+'/'+e.year+'/'+e.a)),j=R();
 return j<.42?0:j<.76?1:2;
};
const seed=Number(process.env.WORLD)||631217, pickR=seeded(180507), seasonR=seeded(seed);
const pick=(a,r)=>a[Math.floor(r()*a.length)];
const sample=JSON.parse(fs.readFileSync('trials/continuous.json')).s;
const library=sample.weeks.flatMap(w=>w.games.filter(f=>f.result));
assert.equal(library.length,99);
const ids=[],events=[],decisions=[],players={},stats=[],signals=[],ms=[],league=[],trace=[];
const begin=performance.now();
const get=p=>players[p.id]??={id:p.id,name:p.name,career:[],attempts:{},club:-1,mem:[],miss:0};
const sum=a=>a.reduce((x,y)=>x+y,0);
const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];
let s,year,r,slot,allMatches=0,full=0,engine=0,banned=0,checked=0;
const rng=(...x)=>seeded(hash([seed,year,r,...x].join('|')));
const team=c=>s.world.clubs[c],person=id=>s.world.people[id];
function lineup(c,w,source,f,fixture){
 const R=rng('remap',c,w.kind,w.round),used=new Set(),nums=team(c).shirts.slice(0,18).map((_,i)=>i+1).filter(n=>!ban(s,w.kind,c,n));
 const skill=new Map(nums.map(n=>{
  const p=member(s,c,n),h=get(p),last=h.last?.slice(-3)||[];
  const score=rating(p)+(R()-.5)*25-2*sum(last.map(x=>x.g))+(L.people[p.id]?.chance?8:0)-(L.people[p.id]?.rest?10:0)-(L.people[p.id]?.out===fixture?1000:0);
  return [n,score];
 }));
 const out={},cards={};
 const rows=source.lineups[f].slice().sort((a,b)=>Number(group(sample.world.people[b[0]])===0)-Number(group(sample.world.people[a[0]])===0));
 const first=new Set();
 for(const [uid,goals,assists] of rows){
  const role=group(sample.world.people[uid]),pool=nums.filter(n=>!used.has(n)&&((n===1||n===16)===(role===0)));
  if(!pool.length)continue;
  const score=n=>skill.get(n)+(group(member(s,c,n))===role?18:0);
  const n=pool.sort((a,b)=>score(b)-score(a))[0];used.add(n);
  out[n]=[goals,assists];
  const srcNo=sample.world.clubs[f].shirts.indexOf(uid)+1;
  const card=source.result.cards?.[f]?.[srcNo];if(card)cards[n]=card;
 }
 assert(used.size>=11&&used.size<=16);
 return [out,cards];
}
function replay(w,f){
 const pool=library.filter(g=>w.kind==='league'||g.result.home!==g.result.away||g.result.penaltyWinner!=null);
 const seedGame=pick(pool,rng(w.kind,w.round,f.id));
 const [ah,ch]=lineup(f.home,w,seedGame,seedGame.home,f.id),[aa,ca]=lineup(f.away,w,seedGame,seedGame.away,f.id);
 const {home,away,penaltyWinner}=seedGame.result;
 const row={home,away,cards:{[f.home]:ch,[f.away]:ca},appearances:{[f.home]:ah,[f.away]:aa}};
 for(const [off,n] of [[ah,home],[aa,away]])assert.equal(sum(Object.values(off).map(x=>x[0])),n);
 if(home===away&&w.kind==='cup')row.penaltyWinner=penaltyWinner===seedGame.home?f.home:f.away;
 trace.push([year,f.id,seedGame.id]);return row;
}

import {blocked,resolveChapter,response} from '../../src/game/competition/life-game.js';
let specials=0,follow=0,normal=0,msLife=0,dialog=0,choices=0,seq=[],seen=new Set();
function handle(){
 while(blocked(s)){
  const u=s.life;
  if(u.note){u.note=null;continue}
  if(u.stage){
   const e=u.stage;
   if(e.follow)follow++;
   else{
    if(e.paras.some(v=>typeof v!=='string'))dialog++;
    if(e.choices.length)choices++;
    specials++;
    seen.add(e.key);
    assert(!/undefined|NaN|\[object Object\]/.test(JSON.stringify(e)));
   }
   const was=JSON.stringify(s.plan);
   resolveChapter(s,e.follow||e.id,e.choices?.length?+(rng(e.key)()<.5):0);
   assert.equal(JSON.stringify(s.plan),was);
   continue;
  }
  const e=u.queue[0];response(s,e.id,choose(e));normal++;
 }
}
for(year=1;year<=10;year++){
 s=createSeason(0,seasonR,s||null,{worldId:'full',seed,mode:'random'});
 while(waiting(s)){const m=waiting(s);assert.equal(m.story,'draft');assert(answer(s,m.id,m.choices[0][0]))}
 while(currentWeek(s)){
  const w=currentWeek(s);if(w.kind==='league')r=w.round;
  while(!advanceDate(s,table(s))){assert(blocked(s));handle()}
  L=s.life;
  for(const f of w.games.filter(f=>f.away!=null)){
   let result;
   if(process.env.REAL&&year===1&&w.kind==='league'&&w.round===1&&[f.home,f.away].includes(0)){
    Math.random=rng('live');result=simulate(s,w,f);full++;
   }else result=replay(w,f);
   const start=performance.now();
   assert(recordResult(s,f.id,result));allMatches++;
   msLife+=performance.now()-start;
  }
  handle();
 }
 assert(!s.life.book.open);assert.equal(allMatches,99*year);
 const arcs=s.life.history.filter(v=>v.k==='手记'&&v.year===year);
 for(const e of arcs)assert(!e.later||e.follow);
 seq.push(arcs.map(e=>e.key));
 console.log("ARC",seed,year,seq.at(-1).join(','));
 const roots=s.life.history.filter(v=>v.year===year&&!v.prev);
 const majors=roots.filter(v=>v.later),briefs=roots.filter(v=>v.family==='short');
 console.log("AUDIT",JSON.stringify({year,seed,n:roots.length,arcs:majors.length,short:briefs.length,stories:roots.filter(v=>v.family).map(e=>[e.family,e.audit.mode,e.audit.shape,e.title,e.outcome,e.audit.fact]),warm:briefs.filter(e=>e.audit.mode==='warm').length,decisions:roots.filter(e=>e.choices.length).length}));
 assert(roots.length>=21);assert(!s.life.book.pending);assert.equal(majors.length,6);
 assert(majors.every(v=>v.follow&&v.outcome?.length));
 assert(briefs.filter(e=>e.audit.mode==='warm').length<=1);
 assert(!/undefined|NaN|\[object Object\]/.test(JSON.stringify(roots)));

 s=decode(JSON.stringify(s));
}
console.log('PASS',JSON.stringify({seed,specials,follow,dialog,choices,normal,full,allMatches,msLife,elapsed:performance.now()-begin}));
