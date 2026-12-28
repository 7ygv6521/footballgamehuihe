// Non-production test. Discard all test careers after checking the league and save path.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createSeason,recordResult,currentWeek,table,cupWinner,winner} from '../../src/game/competition/season.js';
import {advanceDate,ban,waiting,answer} from '../../src/game/competition/calendar.js';
import {decode} from '../../src/game/competition/save.js';
import {seeded,exchange} from '../../src/game/competition/world.js';
import {blocked,resolveChapter,response} from '../../src/game/competition/life-game.js';
import {createSeasonSchedule} from '../../src/game/competition/schedule.js';
const ids=Array.from({length:10},(_,i)=>i);
const seed=Number(process.env.WORLD||46130),rng=seeded(seed),club=seed%10;
const fixtureRng=seeded(seed+321);
let s,fixtures=0,completed=0,activeChecks=0,transitions=0,overflows=0;
const snapshots=process.env.SNAP==='1';
function ready(){
 let left=100;
 while(waiting(s)||blocked(s)){
  assert(--left>0);
  if(waiting(s)){const e=waiting(s);assert(answer(s,e.id,e.choices[0][0]));continue}
  if(s.life.note){s.life.note=null;continue}
  if(s.life.stage){const e=s.life.stage;resolveChapter(s,e.follow||e.id,0);continue}
  response(s,s.life.queue[0].id,0);
 }
}
function auditSchedule(){
 const seen=new Set(),bye=ids.map(()=>0);
 for(let i=0;i<1000;i++){
  const {leagueRounds:l,cupOpening:o}=createSeasonSchedule(ids,seeded(i+312));
  assert.deepEqual(createSeasonSchedule(ids,seeded(i+312)),{leagueRounds:l,cupOpening:o});
  for(const c of ids){
   const venues=l.map(g=>g.some(([h])=>h===c)?'H':'A').join('');
   assert(!/HHH|AAA/.test(venues));
   assert.equal(venues.split('H').length-1,9);
   assert([4,5].includes(venues.slice(0,9).split('H').length-1));
   for(let n=1;n<=18;n++)assert(Math.abs((venues.slice(0,n).split('H').length-1)*2-n)<=2);
  }
  assert.deepEqual(l.slice(9),l.slice(0,9).map(g=>g.map(([h,a])=>[a,h])));
  seen.add(JSON.stringify(l));assert.equal(l.length,18);
  assert.equal(new Set(l.flat().map(([h,a])=>h+'/'+a)).size,90);
  for(const r of l)assert.equal(new Set(r.flat()).size,10);
  assert.equal(o.filter(v=>v[1]===null).length,6);
  assert.deepEqual(o.flat().filter(x=>x!==null).sort(),ids);
  for(const [h,a] of o)if(a===null)bye[h]++;
 }
 assert(seen.size>990);
 console.log('SCHEDULE',JSON.stringify({seeds:1000,variants:seen.size,bye}));
}
function finishYear(){
 const ws=s.weeks.filter(w=>w.kind==='league'),cups=s.weeks.filter(w=>w.kind==='cup'),rows=table(s);
 for(const row of rows){
  const matches=ws.flatMap(w=>w.games.filter(g=>[g.home,g.away].includes(row.club)).map(g=>g.home===row.club?[g.result.home,g.result.away]:[g.result.away,g.result.home]));
  const gf=matches.reduce((v,m)=>v+m[0],0),ga=matches.reduce((v,m)=>v+m[1],0);
  const w=matches.filter(([a,b])=>a>b).length,d=matches.filter(([a,b])=>a===b).length;
  assert.deepEqual(row,{club:row.club,w,d,l:18-w-d,played:18,gf,ga,pts:w*3+d});
  activeChecks++;
 }
 assert.deepEqual(cups.map(w=>w.games.filter(g=>g.away!==null).length),[8,6,8,4,2,1]);
 for(let i=1;i<6;i++){
  const incoming=i===1?(s.cupSeeds?.q2Byes||[]):i===2?(s.cupSeeds?.r16Byes||[]):[];
  assert.deepEqual([...cups[i-1].games.map(winner),...incoming].sort((a,b)=>a-b),cups[i].games.flatMap(f=>[f.home,f.away]).sort((a,b)=>a-b));
 }
 assert.equal(cupWinner(s),winner(cups[5].games[0]));
 assert.equal(new Set(s.world.clubs.flatMap(t=>t.shirts)).size,s.world.clubs.length*18);
 assert.equal(s.world.clubs[s.club].boss,s.world.managerId);
}
function play(w,f){
 const result={home:Math.floor(fixtureRng()*4),away:Math.floor(fixtureRng()*4),appearances:{},cards:{}};
 if(w.kind==='cup'&&result.home===result.away)result.penaltyWinner=fixtureRng()<.5?f.home:f.away;
 for(const c of [f.home,f.away]){
  const nums=Array.from({length:16},(_,i)=>i+1).filter(n=>!ban(s,w.kind,c,n));
  const g=nums.find(n=>n===1||n===16);assert(g);
  const lineup=[g,...nums.filter(n=>n!==1&&n!==16).sort((a,b)=>((a+w.round)%15)-((b+w.round)%15)).slice(0,10)];
  assert.equal(lineup.length,11);
  const scores=result.appearances[c]=Object.fromEntries(lineup.map(n=>[n,[0,0]]));
  const count=c===f.home?result.home:result.away;
  for(let j=0;j<count;j++)scores[lineup[10-j]][0]++;
  if(fixtureRng()<.13)result.cards[c]={[lineup[1]]:fixtureRng()<.2?'red':'yellow'};
 }
 assert(recordResult(s,f.id,result));fixtures++;
 assert.equal(recordResult(s,f.id,result),false);
}
function career(){
 for(let year=1;year<=80;year++){
  const prior=s,order=prior?table(prior).map(t=>t.club).reverse():null;
  s=createSeason(club,prior?seeded(prior.world.seed+prior.season*7381):rng,s,{worldId:'full',mode:'random',seed});ready();
  if(order){
   const pairings=t=>t.weeks.filter(w=>w.kind==='league').map(w=>w.games.map(f=>[f.home,f.away]));
   assert.notDeepEqual(pairings(prior),pairings(s));
   assert.equal(s.draft.order.length,10);
   assert.equal(new Set(s.draft.order).size,10);
   assert.deepEqual(s.history.at(-1).table,table(prior));assert.equal(s.history.at(-1).cup,cupWinner(prior));
   for(const [k,v] of Object.entries(prior.discipline))if(v.ban>0){assert.equal(s.discipline[k].ban,v.ban);transitions++}
  }
  assert.equal(s.draft.entrants.length,50);
  for(const r of new Set(s.draft.picks.map(x=>x.round))){
   const chosen=s.draft.picks.filter(p=>p.round===r).map(p=>p.c);
   assert.deepEqual(chosen,s.draft.order.filter(v=>chosen.includes(v)));
  }
  if(snapshots)fs.writeFileSync('snaps/'+year+'-start.json',JSON.stringify(s));
  while(currentWeek(s)){
   const w=currentWeek(s);
   let left=80;
   while(!advanceDate(s,table(s))){assert(--left>0);ready()}
   if(process.env.LEGACY==='1'&&!fixtures)fs.writeFileSync('snaps/00.json',JSON.stringify({...s,revision:5,session:'legacy-before-kickoff'}));
   for(const f of w.games.filter(f=>f.away!==null)){
    play(w,f);
    if(process.env.LEGACY==='1'&&fixtures===1){
     s.revision=7;s.session='legacy-01';
     fs.writeFileSync('snaps/0.json',JSON.stringify(s));
     return;
    }
   }
   ready();
  }
  finishYear();completed++;
  const raw=JSON.stringify(s);
  if(snapshots)fs.writeFileSync('snaps/'+year+'.json',raw);
  if(year===1||year%10===0||raw.length>4500000)console.log('SIZE',year,raw.length);
  if(raw.length>4500000)overflows++;
  s=decode(raw);
 }
}
function discipline(){
 s=createSeason(0,seeded(9910),null,{worldId:'full',mode:'random',seed:9910});ready();
 assert(advanceDate(s,table(s)));
 const w=currentWeek(s),f=w.games[0],c=f.home,z=f.away,t=s.world.clubs[c];
 for(const n of [2,3,4,5])s.discipline['league/'+t.shirts[n-1]]={yellow:4,ban:0};
 const ids=t.shirts.slice();
 const r={home:0,away:0,cards:{[c]:{2:'yellow',3:'secondYellow',4:'red',5:'yellowAndRed'}},appearances:{}};
 for(const k of [c,z])r.appearances[k]=Object.fromEntries(Array.from({length:11},(_,i)=>[i+1,[0,0]]));
 assert(recordResult(s,f.id,r));
 assert.deepEqual([2,3,4,5].map(n=>ban(s,'league',c,n)),[1,1,1,2]);
 assert.equal(s.discipline['league/'+ids[2]].yellow,4);
 assert.equal(ban(s,'cup',c,2),0);assert(exchange(s,c,2,c,14));assert.equal(ban(s,'league',c,14),1);assert.equal(ban(s,'league',c,2),0);
 s=decode(JSON.stringify(s));assert.equal(ban(s,'league',c,14),1);
 console.log('CARDS_OK');
}
if(snapshots)fs.mkdirSync('snaps',{recursive:true});
if(process.env.LEGACY==='1'){career();process.exit(0)}
auditSchedule();career();assert.equal(completed,80);assert(fixtures>=80*105&&fixtures<=80*119,'expected 8400..9520 fixtures, got '+fixtures);console.log('TOTAL',JSON.stringify({seed,completed,fixtures,activeChecks,transitions,overflows}));discipline();
