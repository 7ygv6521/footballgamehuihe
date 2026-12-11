import assert from 'node:assert/strict';
import {createSeason,currentWeek,recordResult,table,ban,cupWinner} from '../src/game/competition/season.js';
import {eligibleXI} from '../src/game/competition/fixture.js';
import {simulate} from '../src/game/competition/simulate.js';
let s=createSeason(9),league=0,cup=0,playedCup=0;
const meetings=new Set();
while(currentWeek(s)){
 const w=currentWeek(s);
 for(const g of w.games.filter(f=>f.away!==null)){
   const real=(w===s.weeks[0]&&[g.home,g.away].includes(s.club))||(w.kind==='cup'&&!playedCup);
   const r=real?simulate(s,w,g):{home:2,away:1,cards:{}};
   if(w.kind==='league'){
     league++;meetings.add(g.home+'/'+g.away);
     if([g.home,g.away].includes(3)){
       if(w.round===6){assert.equal(ban(s,'league',3,5),1);assert(!eligibleXI(s,'league',3,s.plan.starters).includes(5))}
       if(w.round===7)assert.equal(ban(s,'league',3,5),0);
       r.cards[3]=w.round<=5?{5:'yellow'}:{};
     }
   }else {cup++;if(real)playedCup++;assert.equal(ban(s,'cup',3,5),0)}
   assert(recordResult(s,g.id,r));assert(!recordResult(s,g.id,r));
   s=JSON.parse(JSON.stringify(s));
 }
}
assert.equal(league,90);assert.equal(meetings.size,90);assert.equal(cup,9);
assert(table(s).every(r=>r.played===18));assert(Number.isInteger(cupWinner(s)));
assert.equal(createSeason(s.club,Math.random,s).club,s.club);
console.log('Season completed, 90 league games, 9 cup games; two real-engine matches, persistent discipline and restart checked.');

const trials=createSeason(0);
let issued=false,served=false;
while(currentWeek(trials)){
 const w=currentWeek(trials);
 for(const f of w.games.filter(g=>g.away!==null)){
  const has=[f.home,f.away].includes(0);
  if(has&&w.kind==='league'&&w.round===3){assert.equal(ban(trials,'league',0,2),1);served=true}
  if(w.kind==='cup'&&!served)assert.equal(ban(trials,'league',0,2),1);
  const cards=has&&w.kind==='league'&&w.round===2?{0:{2:'secondYellow',3:'yellowAndRed'}}:{};
  recordResult(trials,f.id,{home:0,away:0,penaltyWinner:f.away,penalties:[3,4],cards});
  if(cards[0]){issued=true;assert.equal(trials.discipline['league/0/2'].yellow,0);assert.equal(trials.discipline['league/0/3'].yellow,1)}
 }
 if(served)break;
}
assert(issued&&served);

const match=(home,away,h,a)=>({home,away,result:{home:h,away:a}});
const order=(games,clubs)=>table({weeks:[{kind:'league',games},{kind:'cup',games:[match(0,1,20,0)]}]})
  .map(r=>r.club).filter(id=>clubs.includes(id));
// Give each tied club the same collection of scores overall while keeping head-to-head scores intact.
function equalise(cycle,clubs){
  const games=[...cycle];
  for(const club of clubs) for(const f of cycle){
    if(f.home!==club)games.push(match(club,8,f.result.home,f.result.away));
    if(f.away!==club)games.push(match(club,9,f.result.away,f.result.home));
  }
  return games;
}
const pair=[match(1,0,1,0),match(0,1,0,0)];
assert.deepEqual(order([...equalise(pair,[0,1]),{home:0,away:1,result:null}],[0,1]),[1,0]);
const byDifference=[match(1,0,2,0),match(0,2,3,1),match(2,1,1,0)];
assert.deepEqual(order(equalise(byDifference,[0,1,2]),[0,1,2]),[1,0,2]);
const byGoals=[match(2,1,4,3),match(1,0,3,2),match(0,2,1,0)];
assert.deepEqual(order(equalise(byGoals,[0,1,2]),[0,1,2]),[1,2,0]);
const byWins=[match(1,3,1,0),match(1,4,0,1),match(0,5,1,1),match(0,6,0,0),match(0,7,0,0)];
assert.deepEqual(order(byWins,[0,1]),[1,0]);
assert.deepEqual(order([match(0,1,2,2),match(1,0,1,1)],[0,1]),[0,1]);
assert.deepEqual(order([], [0,1,2]),[0,1,2]);
