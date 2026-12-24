import assert from 'node:assert/strict';
import {createSeason,currentWeek,table,recordResult} from '../src/game/competition/season.js';
import {decode} from '../src/game/competition/save.js';
import {seeded,member} from '../src/game/competition/world.js';
import {advanceDate,answer,waiting} from '../src/game/competition/calendar.js';
import {request,marketOpen,budget} from '../src/game/competition/deals.js';
import {roster,group,club} from '../src/game/competition/talent.js';
const count=Number(process.env.YEARS||12);
let ai=0,games=0,max=0,choices=0,added=0,failed=0,first=0,stars=0,minimum=Infinity,maxExtra=0;
for(let seed=1;seed<=Number(process.env.SAMPLES||6);seed++){
 let old;const rng=seeded(seed*4689);
 for(let i=1;i<=count;i++){
  let s=createSeason(seed%10,rng,old,{seed,mode:seed%2?'classic':'random'});
  if(old)assert.deepEqual(s.draft.order,table(old).reverse().map(x=>x.club));
  assert.equal(s.allowance,s.manager.prestige);
  for(let guard=0;currentWeek(s)&&guard<100;guard++){
   const m=waiting(s);
   if(m){
    assert(answer(s,m.id,m.choices[Math.floor(rng()*m.choices.length)][0]));continue;
   }
   if(marketOpen(s)){
    for(const p of club(s).staff.slice())request(s,'upgrade',p.id,Math.min(3,s.points));
    const p=member(s,(s.club+2)%10,7);
    const r=request(s,'buy',p.id,Math.min(s.points,5),member(s,s.club,7).id);
    if(r?.ok)added++;else failed++;
    assert(budget(s)>=0);
   }
   assert(advanceDate(s,table(s)));
   const w=currentWeek(s);
   for(const f of w.games.filter(g=>g.away!==null)){
    const home=Math.floor(rng()*4),away=Math.floor(rng()*4);
    const appearances=Object.fromEntries([f.home,f.away].map(c=>[c,Object.fromEntries(Array.from({length:11},(_,i)=>[i+1,[i===9?(f.home===c?home:away):0,0]]))]));
    assert(recordResult(s,f.id,{home,away,penaltyWinner:f.home,appearances}));games++;
   }
  }
  assert(!currentWeek(s));assert.equal(s.arcs.filter(q=>q.done).length,6);assert.equal(s.inbox.filter(m=>m.answer&&m.story==='people').length,12);
  ai+=s.news.filter(v=>v.c!==s.club&&v.what==='签约').length;
  choices+=12;maxExtra=Math.max(maxExtra,s.draft.picks.filter(p=>p.extra).length);
  for(const t of s.world.clubs){
   assert.equal(t.shirts.length,18);minimum=Math.min(minimum,t.balance);
   assert(t.spent<=t.budget);for(const p of roster(s,t.id))if(p.breakYear===s.season){first++;if(p.special!=null)stars++}
  }
  const data=JSON.stringify(s);max=Math.max(max,data.length);old=decode(data);
 }
}
console.log('PASS synthetic',JSON.stringify({games,ai,max,choices,added,failed,first,stars,minimum,maxExtra}));
