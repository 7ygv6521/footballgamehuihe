import {waiting,answer} from '../src/game/competition/calendar.js';
import assert from 'node:assert/strict';
import {createSeason,recordResult,currentWeek,ensureCareer} from '../src/game/competition/season.js';
import {claim,remember,events,coachOfYear} from '../src/game/competition/honours.js';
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

import {fixtureResult} from '../src/game/competition/fixture.js';
const ids=s=>s.manager.awards.map(a=>a.id);
function finish(s,slump=false){
 let w;
 while((w=currentWeek(s))){
  for(const f of w.games.filter(f=>f.away!==null)){
   const home=s.club===f.home,participating=home||f.away===s.club;
   const loss=slump&&w.kind==='league'&&w.round<=9;
   const r=participating?(home!==loss?{home:4,away:0}:{home:0,away:4}):slump&&f.home===0?{home:2,away:0}:slump&&f.away===0?{home:0,away:2}:{home:1,away:1,penaltyWinner:f.home};
   assert(recordResult(s,f.id,r));assert(!recordResult(s,f.id,r));
   if(s.season===1&&w.kind==='league'&&w.round<18)assert(!ids(s).includes('champ'));
  }
 }
 while(waiting(s)){const m=waiting(s);assert(answer(s,m.id,m.choices.at(-1)[0]))}
 return s;
}
let s=finish(createSeason(3,()=>.4));
assert.deepEqual(ids(s).sort(),['best','champ','cup','dark','double','unbeaten']);
assert.equal(s.best,3);
assert(claim(s.manager,'champ','prestige'));
assert(!claim(s.manager,'champ','motivation'));
assert(!claim(s.manager,'cup','other'));
assert.equal(s.manager.prestige,35);
const next=finish(createSeason(3,()=>.5,s));
assert.deepEqual(next.manager.awards,s.manager.awards);
assert.equal(next.manager.journal.filter(e=>e.id==='champ').length,2);
assert(claim(next.manager,'cup','motivation'));assert.equal(next.manager.motivation,33);
assert.equal(s.manager.motivation,30);
const rescued=finish(createSeason(2,()=>.5),true);
assert(ids(rescued).includes('recovery'));assert(!ids(rescued).includes('champ'));
const r=createSeason(5,()=>.5);
assert.equal(coachOfYear({...r,strength:[10,9,8,7,6,5,4,3,2,1]},[{club:0},{club:8},{club:9}]),8);
for(const home of [true,false]){
 const first=createSeason(home?0:9,()=>.5),w=currentWeek(first),f=w.games[0];
 const us=home?f.home:f.away,opp=home?f.away:f.home;
 assert.equal(us,first.club);
 const game={state:{phase:'end',score:[4,3],actionHistory:[{scoreAfter:[0,3]},{scoreAfter:[4,3]}]},teams:[[],[]],benches:[[],[]]};
 const result=fixtureResult(game,[us,opp],w,f);
 assert.equal(home?result.homeDeficit:result.awayDeficit,3);
 assert(recordResult(first,f.id,result));
 assert.deepEqual(ids(first),['turnaround']);
 assert(first.manager.journal[0].detail.includes('4–3'));
}
const old=structuredClone(s);
old.manager={prestige:35,motivation:30,awards:[
 {season:1,id:'champ',amount:5,choice:'prestige'},
 {season:1,id:'cup',amount:2,choice:null},
 {season:1,id:'streak',amount:3,choice:null},
 {season:1,id:'unbeaten',amount:0,choice:null},
 {season:1,id:'perfect',amount:10,choice:null}
]};
ensureCareer(old);
assert.equal(old.manager.prestige,35);
assert(!claim(old.manager,'champ','prestige'));
assert(claim(old.manager,'cup','motivation'));assert.equal(old.manager.motivation,32);
assert(claim(old.manager,'streak','motivation'));assert.equal(old.manager.motivation,35);
assert(!claim(old.manager,'unbeaten','prestige'));
assert.equal(old.manager.journal.filter(e=>e.id==='champ').length,1);
const once=structuredClone(old);ensureCareer(old);assert.deepEqual(once,old);
for(const id of ['worldClass','dressingRoom']){
 assert(!ids(s).includes(id));
 assert(remember(s,id));assert(!remember(s,id));
 assert.equal(s.manager.awards.at(-1).amount,events[id][1]);
}
assert(!ids(rescued).includes('turnaround'));
// A shootout win after drawing level is not a regulation comeback victory.
const noWin=createSeason(3,()=>.2);
while(currentWeek(noWin)?.kind==='league'){
 for(const f of currentWeek(noWin).games)recordResult(noWin,f.id,{home:3,away:3,homeDeficit:3,awayDeficit:3});
}
assert(!ids(noWin).includes('turnaround'));
const final=structuredClone(s);
delete final.manager;delete final.best;
const cup=final.weeks.at(-1).games[0];
cup.result={home:3,away:3,homeDeficit:3,awayDeficit:3,penaltyWinner:final.club,penalties:[5,4]};
ensureCareer(final);
assert(ids(final).includes('cup'));assert(!ids(final).includes('turnaround'));
assert.equal(final.manager.awards.find(a=>a.id==='cup').amount,3);
console.log('MANAGER PASS',events);
