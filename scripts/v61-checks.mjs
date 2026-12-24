import assert from 'node:assert/strict';
import {createSeason,currentWeek,table,recordResult} from '../src/game/competition/season.js';
import {seeded,member} from '../src/game/competition/world.js';
import {advanceDate,waiting,answer} from '../src/game/competition/calendar.js';
import {renew,roster,recruit,project,focusPlayer,quote,marketOpen} from '../src/game/competition/deals.js';
import {install,read,decode,change,checkpoint} from '../src/game/competition/save.js';
const fresh=()=>createSeason(0,seeded(8),null,{seed:45});
const storage=new Map();globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,x)=>storage.set(k,x)};
const s=fresh(),t=s.world.clubs[0];
const ok=()=>decode(JSON.stringify(s));
for(const mutate of [
 s=>s.world.clubs[0].balance++,
 s=>[s.world.clubs[0].shirts[0],s.world.clubs[0].shirts[1]]=[s.world.clubs[0].shirts[1],s.world.clubs[0].shirts[0]],
 s=>s.weeks[2].games.pop(),
 s=>s.world.contracts.H01.wageK=-10,
 s=>s.prospects.push('H01'),
 s=>s.world.people.H01.xp=-5,
 s=>s.weeks[4].round=1,
 s=>s.weeks[12].games[0].result={home:1,away:0},
 s=>s.world.people.H01.name='<img>',
 s=>s.inbox[0].id='unknown',
 s=>s.world.people.H01.preferences.xRun=999
]){
 const x=structuredClone(s);mutate(x);assert.throws(()=>decode(JSON.stringify(x)));
}
assert.throws(()=>decode('{"__proto__":{}}'));
const old=ok();delete old.directorVersion;delete old.world.sequence;
for(const t of old.world.clubs){t.facilities={};delete t.training}
old.world.sequence=999;
const migrated=decode(JSON.stringify(old));assert.equal(migrated.directorVersion,1);assert.deepEqual(decode(JSON.stringify(migrated)),migrated);
await install(1,ok());const first=read();await change(x=>x,1,first);await assert.rejects(change(x=>x,1,first));
const oldSession=read().session;
await install(1,ok(),storage.get('football-v61-1'));
assert.equal(checkpoint().session,oldSession);
assert.notEqual(checkpoint().session,read().session);
const before=JSON.stringify(read());localStorage.setItem=()=>{throw Error('quota')};
await assert.rejects(change(x=>x));assert.equal(JSON.stringify(read()),before);
assert(project(s,'training'));assert(!project(s,'stand'));assert(!project(s,'constructor'));
assert(focusPlayer(s,t.shirts[1],0));assert(focusPlayer(s,t.shirts[2],1));assert(focusPlayer(s,t.shirts[3],4));
assert(!focusPlayer(s,t.shirts[4],0));assert(focusPlayer(s,t.shirts[2],-1));ok();
const exp=roster(s,0).find(p=>s.world.contracts[p.id].until===1);
exp.trust=10;assert(!renew(s,exp.id));exp.trust=95;assert(renew(s,exp.id));assert(!renew(s,exp.id));
const prior=s.world.clubs.map(t=>t.balance).reduce((a,b)=>a+b);
const [x,y]=s.listed.flatMap(id=>t.shirts.map(o=>[id,o])).find(([id,o])=>!quote(s,0,id,o).reason);
assert(recruit(s,x,y));assert(!recruit(s,x,y));assert.equal(prior,s.world.clubs.map(t=>t.balance).reduce((a,b)=>a+b));
assert(!recruit(s,s.prospects[0],t.shirts[3]));ok();
let stories=0;
for(const win of [true,false]){
 let a=fresh();
 while(currentWeek(a)){
  if(waiting(a)){let m=waiting(a);assert(answer(a,m.id,m.choices[0][0]));continue}
  advanceDate(a,table(a));if(waiting(a))continue;
  const w=currentWeek(a);
  for(const f of w.games.filter(f=>f.away!==null&&!f.result)){
   const p=a.promises.find(q=>!q.done);
   const no=p&&a.world.clubs[0].shirts.indexOf(p.uid)+1;
   recordResult(a,f.id,{home:1,away:0,appearances:win&&no?{0:{[no]:[0,0]}}:{}});
  }
  if(w.kind==='league'&&w.round===9)assert(marketOpen(a));
  if(w.kind==='league'&&w.round===10)assert(!marketOpen(a));
  a=decode(JSON.stringify(a));
 }
 assert(a.promises.length&&a.promises.every(q=>q.done===(win?'兑现':'失信')));stories+=a.promises.length;
 const last=member(a,0,2);last.born='1980-01-01';
 const n=createSeason(0,seeded(9),a);assert(n.world.alumni[last.id].retired);assert.notEqual(member(n,0,2).id,last.id);decode(JSON.stringify(n));
}
console.log('SAFETY PASS',stories,'promises; malformed saves, upgrade, quota, revision, contracts, transfers, academy and retirement');

for(const scenario of ['roots','crown','rebuild']){
 let u=createSeason(1,seeded(390),null,{scenario});
 for(let year=1;year<=4;year++){
  while(currentWeek(u)){
   if(waiting(u)){const m=waiting(u);assert(answer(u,m.id,m.choices[0][0]));continue}
   assert(advanceDate(u,table(u)));if(waiting(u))continue;
   for(const f of currentWeek(u).games.filter(f=>f.away!==null&&!f.result))recordResult(u,f.id,{home:f.away===1?0:1,away:f.away===1?1:0});
  }
  u=decode(JSON.stringify(u));
  if(year<4)u=createSeason(1,seeded(year),u);
 }
 assert(u.world.mandate.closed);
 assert.equal(u.world.mandate.closed,scenario==='roots'?'未达成':'达成');
 assert(u.world.mandate.rows.length<=3);
}
console.log('CAMPAIGNS PASS');

const {matchReport}=await import('../src/game/competition/reports.js');
const item=matchReport({state:{actionHistory:[{round:5,side:0,action:'pass',scoreAfter:[0,0]},{round:6,side:0,action:'shoot',actorProfile:{number:9},scoreAfter:[1,0]},{round:7,side:1,action:'carry',scoreAfter:[1,0]}]}},[8,5],{home:5,away:8});
assert.deepEqual(item,{goals:[[6,8,9,0,1,'goal',8]],counts:[[0,1,0],[1,0,1]]});
console.log('MATCH REPORT PASS');

const {giveStart,placeOptions}=await import('../src/game/competition/retention.js');
for(const n of [12,17,22]){
 const a=fresh(),id=a.world.clubs[0].shirts[n-1];
 assert(!giveStart(a,id,9));
 a.promises.push({uid:id,start:0,need:3,deadline:5});
 a.discipline['league/'+id]={ban:1,yellow:0};
 assert(!giveStart(a,id,9));
 delete a.discipline['league/'+id];
 assert(placeOptions(a,id).choices.length===10);
 assert(!giveStart(a,id,1));assert(giveStart(a,id,9));assert(!giveStart(a,id,9));
 assert(a.plan.starters.some(k=>a.world.clubs[0].shirts[k-1]===id));
 assert(!a.stats[id]);decode(JSON.stringify(a));
}
console.log('PROMISE LINEUP PASS');

const {appearances}=await import('../src/game/competition/reports.js');
const odd={teams:[[{num:4}],[{num:1}]],state:{actionHistory:[
 {side:1,action:'shoot',actorProfile:{number:9},scoreAfter:[0,1]},
 {side:0,action:'pass',actorProfile:{number:4},scoreAfter:[0,2],rules:{lastTouch:{side:0,num:4},verdict:{kind:'goal',side:1}}},
 {side:0,action:'pass',scoreAfter:[0,3]}]}};
assert.equal(appearances(odd,[5,8])[8][9][0],1);
assert.deepEqual(matchReport(odd,[5,8],{home:5}).goals.map(r=>r[5]),['goal','own','unknown']);
console.log('ATTRIBUTION PASS');

const rebound={teams:[[{num:6}],[{num:1}]],state:{actionHistory:[{side:1,round:5,action:'pass',actorProfile:{number:1},result:{outcome:'goal'},scoreAfter:[1,0],rules:{lastTouch:{side:0,num:6},verdict:{kind:'goal',side:0}}}]}};
assert.equal(appearances(rebound,[2,4])[2][6][0],1);
assert.equal(appearances(rebound,[2,4])[4][1][0],0);
assert.deepEqual(matchReport(rebound,[2,4],{home:2}).goals,[[5,2,6,1,0,'goal',2]]);
console.log('REBOUND PASS');
