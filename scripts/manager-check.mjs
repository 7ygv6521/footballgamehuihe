import assert from 'node:assert/strict';
import {createSeason,recordResult,currentWeek,ensureCareer} from '../src/game/competition/season.js';
import {claim,initCoach,unlock,goals,maxReward} from '../src/game/competition/honours.js';
import {coachResponse} from '../src/game/coach-influence.js';
import {motivatedChances,formDelta} from '../src/game/match-form.js';

const eps=(x,y)=>assert(Math.abs(x-y)<1e-9,x+' vs '+y);
const prob=(personal,prestige,d=0)=>coachResponse({hasPersona:true,personal,prestige,settings:{discipline:[d,0],familiarity:[0,0]}});
for(let t=-2;t<=2;t++){
 eps(prob(t,30).probability,prob(t,null).probability);
 eps(prob(t,75,2).probability,prob(t,75,-2).probability);
 eps(prob(t,100).implementation,prob(t,30).implementation);
}
eps(prob(0,31).probability,.554);
eps(prob(0,100).probability,.818);
eps(prob(2,100).probability,.92);
assert(prob(0,null,2).probability>prob(0,null,-2).probability);
for(const val of [30,31,50,100]){
 const [up,down]=motivatedChances(val,10,35);
 eps(up,10*(1+(val-30)/500));eps(down,35*(1-(val-30)/500));
 let rises=0,drops=0;
 for(let i=0;i<100000;i++){
  const d=formDelta(0,'concede',up,down,(i+.5)/1000,15);
  rises+=d>0;drops+=d<0;
 }
 eps(rises/1000,up);eps(drops/1000,down);
}
const c=initCoach();
unlock(c,1,{podium:true});unlock(c,2,{podium:true,champ:true});
assert.deepEqual(c.awards.map(a=>a.amount),[2,3]);
assert(claim(c,'champ','prestige'));assert(!claim(c,'champ','motivation'));
assert(!claim(c,'podium','other'));c.prestige=99;
assert(!claim(c,'podium','prestige'));assert(claim(c,'podium','motivation'));
const complete=initCoach();
unlock(complete,1,Object.fromEntries(goals.map(g=>[g.id,true])));
assert.equal(complete.awards.reduce((n,a)=>n+a.amount,0),maxReward);
assert.equal(maxReward,114);
let s=createSeason(3,()=>.67);
let previous;
for(let year=1;year<=3;year++){
 let w;
 while((w=currentWeek(s))){
  for(const f of w.games.filter(g=>g.away!==null)){
   const ours=[f.home,f.away].includes(s.club);
   const r=f.away===s.club?{home:0,away:3}:{home:3,away:0};
   assert(recordResult(s,f.id,r));assert(!recordResult(s,f.id,r));
   if(year===1&&w.kind==='league'&&w.round<=17){
    assert(!s.manager.awards.some(a=>['wall','podium','champ','perfect'].includes(a.id)));
    if(ours&&w.round===4)assert(s.manager.awards.some(a=>a.id==='fort'));
    if(ours&&w.round===6)assert(s.manager.awards.some(a=>a.id==='streak'));
   }
  }
 }
 const ids=s.manager.awards.map(a=>a.id);
 for(const key of ['unbeaten','perfect','champ','double','cup','home','rivals','gold','cleanCup','margin','goals','wall','streak','fort'])assert(ids.includes(key),key);
 assert.equal(ids.length,new Set(ids).size);
 if(year===1)assert(claim(s.manager,'champ','prestige'));
 assert.equal(s.manager.prestige,35);assert(!claim(s.manager,'champ','motivation'));
 if(year===3)for(const key of ['defendCup','retain','dynasty','strong','both'])assert(ids.includes(key));
 previous=s;s=createSeason(3,()=>.35,previous);
 assert.deepEqual(s.manager,previous.manager);assert.notEqual(s.manager.awards,previous.manager.awards);
}
const old=structuredClone(previous);delete old.manager;delete old.strength;
ensureCareer(old);
assert(old.manager.awards.some(a=>a.id==='dynasty'));
assert.equal(old.manager.prestige,30);
assert.equal(old.strength.length,10);assert(old.strength.every(Number.isFinite));
console.log('MANAGER PASS',goals.length,maxReward);
