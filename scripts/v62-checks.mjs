import {repair} from '../src/game/competition/stories.js';
import assert from 'node:assert/strict';
import {createSeason,currentWeek,recordResult,table} from '../src/game/competition/season.js';
import {seeded} from '../src/game/competition/world.js';
import {decode} from '../src/game/competition/save.js';
import {club,group} from '../src/game/competition/talent.js';
import {advanceDate,waiting,answer} from '../src/game/competition/calendar.js';
import {liveBid,bid,withdraw,quote,project,proposal,roster,recruit,renewal,closeWindow} from '../src/game/competition/deals.js';
import {hire,applicant,traits,teamCare,rememberBond,restoreBond} from '../src/game/competition/people.js';
import {library} from '../src/game/competition/events.js';
import {decisions,resolveIncident,reaction} from '../src/game/competition/dynamics.js';
const fresh=seed=>createSeason(seed%10,seeded(seed),null,{mode:seed%2?'classic':'random',seed});
const check=s=>decode(JSON.stringify(s));
const sample=fresh(40);
assert.equal(library.length,150);assert.equal(new Set(library.map(m=>m.title)).size,150);
for(const [i,m] of library.entries())for(const key of m.options){
 const s=structuredClone(sample);assert(decisions[key]);
 const p=roster(s,s.club)[4],before=p.attributes[9];
 assert(resolveIncident(s,{id:'test',uid:p.id,title:m.title,category:m.category,round:2},key));
 assert.equal(before,p.attributes[9]);check(s);
}
for(const fn of [t=>t.crew[1]={level:9},t=>t.reputation=500,t=>t.scoutGroup=10,t=>t.crew.length=2,t=>t.balance=450]){
 const s=structuredClone(sample);fn(club(s));assert.throws(()=>check(s));
}
for(let tier=1;tier<=3;tier++){
 const s=fresh(tier),t=club(s);
 t.scoutGroup=3;
 for(let i=0;i<5;i++){
  const balance=t.balance;
  assert(hire(s,i,tier));assert(!hire(s,i,1));assert.equal(t.balance,balance-applicant(s,s.club,i,tier).fee);
 }
 assert(s.discovered.length===tier&&s.discovered.every(id=>group(s.world.people[id])===3));
 const ids=t.shirts.slice(0,11);s.energy=Object.fromEntries(ids.map((id,i)=>[id,{day:1,value:20+i}]));
 teamCare(s,s.club,ids);assert.equal(t.recovered,19*tier);
 const p=roster(s,s.club)[2],a=traits(s,p);p.trust=93;rememberBond(s,p,s.club);
 restoreBond(s,p,'anon',55);assert.equal(p.trust,55);restoreBond(s,p,t.boss,55);assert.equal(p.trust,80);
 assert.deepEqual(traits(s,p),a);check(s);
}
for(const kept of [true,false]){
 let s=fresh(2),uid=club(s).shirts[2],p=s.world.people[uid];
 p.trust=21;p.exitCoach=club(s).boss;
 assert(repair(s,uid));assert(!repair(s,uid));
 while(!s.promises[0].done){
  const m=waiting(s);if(m){assert(answer(s,m.id,m.choices[0][0]));continue}
  assert(advanceDate(s,table(s)));if(waiting(s))continue;
  const w=currentWeek(s);
  for(const f of w.games.filter(g=>g.away!==null&&!g.result)){
   const appearances=kept&&[f.home,f.away].includes(s.club)?{[s.club]:{3:[0,0]}}:{};
   assert(recordResult(s,f.id,{home:0,away:1,appearances}));
  }
  s=check(s);
 }
 assert.equal(s.promises[0].done,kept?'兑现':'失信');
 assert.equal(Boolean(s.world.people[uid].exitCoach),!kept);assert(!repair(s,uid));
}
console.log('REPAIR PASS');
let n=0,counter=0,won=0,lost=0,pledged=0,out=0,closed=0;
for(let seed=1;seed<=45;seed++){
 const s=fresh(seed);
 for(const p of roster(s,s.club)){
  const copy=structuredClone(p);copy.trust=10;reaction(s,copy,'test');
  if(copy.exitCoach){out++;assert.equal(renewal({...s,world:{...s.world,contracts:{...s.world.contracts,[p.id]:{...s.world.contracts[p.id],until:s.season}}}},copy).reason,'希望离队')}
 }
 for(const uid of Object.keys(s.bids)){
  const b=liveBid(s,uid);if(!b)continue;
  const q=roster(s,s.club).find(p=>!proposal(s,uid,p.id,0).reason);
  if(!q)continue;
  assert(!recruit(s,uid,q.id));
  for(let k=0;k<3;k++){
   const x=structuredClone(s),d=proposal(x,uid,q.id,k);if(d.reason)continue;
   const cash=club(x).balance;const result=bid(x,uid,q.id,k);
   assert(result);n++;assert(!bid(x,uid,q.id,k));
   if(result==='counter'){
    counter++;assert.equal(cash,club(x).balance);
    const y=check(x);assert(withdraw(y,uid));assert(!withdraw(y,uid));assert.equal(y.world.contracts[uid].club,b.c);
    const z=check(x);closeWindow(z);assert.equal(z.world.contracts[uid].club,b.c);
    assert(['won','lost'].includes(bid(x,uid,q.id,x.bids[uid].ask)));
   }else if(result==='lost'){lost++;assert.equal(cash,club(x).balance);assert.equal(x.world.contracts[uid].club,b.c)}
   else{won++;assert.equal(cash-d.cost,club(x).balance);assert.equal(x.world.contracts[uid].wageK,d.salary);if(k===2){assert(x.promises.some(v=>v.uid===uid));pledged++}}
   check(x);
  }
 }
 const t=club(s),before=t.balance;closeWindow(s);assert.equal(t.balance,before);assert.equal(s.windowNo,0);closed++;check(s);
}
assert(won&&lost&&pledged&&out&&counter);console.log('CONTRACTS PASS',JSON.stringify({n,won,lost,pledged,out,closed,counter}));
const seen=new Set(),arcs={};let managers=0,obligations=0;
for(let seed=10;seed<Number(process.env.SEEDEND||30);seed++){
 let old=null;
 for(let year=1;year<=3;year++){
  let s=createSeason(seed%10,seeded(seed*year),old,{mode:'random',seed,scenario:seed%3?'roots':'rebuild'});
  if(seed%3===0)project(s,'training');
  if(seed%2){
   const id=s.prospects[2],q=roster(s,s.club).find(p=>!quote(s,s.club,id,p.id).reason);
   if(q)assert(recruit(s,id,q.id));
  }
  const rng=seeded(seed*132+year),ids=new Set();
  const boss=club(s).boss;
  while(currentWeek(s)){
   if(waiting(s)){
    const m=waiting(s);
    if(m.story==='incident'){
     assert(!ids.has(m.index));ids.add(m.index);seen.add(m.index);
     assert(!/undefined|\{|\}/.test(m.body),m.body);
    }
    assert(answer(s,m.id,m.choices[+(rng()<.5)][0]));continue;
   }
   assert(advanceDate(s,table(s)));if(waiting(s))continue;
   const w=currentWeek(s);
   for(const f of w.games.filter(g=>g.away!=null&&!g.result)){
    const energy={},appearances={};
    for(const c of [f.home,f.away]){
     const row=Array.from({length:11},(_,n)=>n+1);
     appearances[c]=Object.fromEntries(row.map(i=>[i,[0,0]]));
     energy[c]=Object.fromEntries(row.map(i=>[i,Math.floor(rng()*100)]));
    }
    const home=Math.floor(rng()*4),away=Math.floor(rng()*4);
    assert(recordResult(s,f.id,{home,away,energy,appearances,penaltyWinner:home===away?f.home:undefined}));
   }
   if(w.kind==='league'&&w.round%6===0)s=check(s);
  }
  assert.equal(club(s).boss,boss);managers+=s.world.changes.filter(e=>e.season===year).length;
  for(const q of s.arcs){assert(q.done);arcs[q.done]=(arcs[q.done]||0)+1;obligations++}
  old=check(s);
 }
}
console.log('EVENT PASS',JSON.stringify({seen:seen.size,missing:library.filter((e,i)=>!seen.has(i)).map(e=>e.title),managers,obligations,arcs}));
if(process.env.FULL)assert.equal(seen.size,150);
assert(managers>0&&obligations>0&&seen.size>90&&arcs['达成']&&arcs['未达成']);
