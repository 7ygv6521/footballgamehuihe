// Synthetic season-end fixtures deliberately exercise extremes outside a usual save.
import assert from 'node:assert/strict';
import {createSeason,table,currentWeek,recordResult} from '../src/game/competition/season.js';
import {seeded,member,matchEntity} from '../src/game/competition/world.js';
import {waiting,answer,advanceDate} from '../src/game/competition/calendar.js';
import {request,preview,marketOpen} from '../src/game/competition/deals.js';
import {bond,club,link,roster,group,random,skills,breakthrough} from '../src/game/competition/talent.js';
import {stay} from '../src/game/competition/people.js';
import {suggestion} from '../src/game/competition/retention.js';
import {decode} from '../src/game/competition/save.js';
import {applyHalftimeComposure} from '../src/game/mental-form.js';
function respond(s,side=0){
 while(waiting(s)){
  const m=waiting(s);assert(answer(s,m.id,m.choices[side]?.[0]||m.choices[0][0]));
 }
}
const roundtrip=s=>decode(JSON.stringify(s));
function round(s,force=null){
 respond(s);assert(advanceDate(s,table(s)));
 const w=currentWeek(s);
 for(const f of w.games.filter(g=>g.away!==null)){
  const appearances={};for(const c of [f.home,f.away]){
   const nums=c===s.club&&force?[force]:[1,3,8,10];
   appearances[c]=Object.fromEntries(nums.map(n=>[n,[0,0]]));
  }
  assert(recordResult(s,f.id,{home:0,away:0,penaltyWinner:f.home,appearances}));
 }
}
let s=createSeason(0,seeded(665),null,{seed:77});respond(s);
const p=member(s,0,5),boss=club(s).boss,initial=stay(s,p,0);
link(s,p.id,boss,-25,'未兑现承诺');
const worse=stay(s,p,0);assert(initial.chance>worse.chance);
link(s,p.id,member(s,0,12).id,20,'队友维护');assert(stay(s,p,0).chance>worse.chance);
const deal=preview(s,'buy',member(s,2,5).id,1,p.id);
assert(preview(s,'buy',member(s,2,5).id,10,p.id).priority>deal.priority);
const x=structuredClone(s);club(x).budget=0;
assert(!request(x,'upgrade',club(x).staff[0].id,5));assert.equal(x.points,s.points);
assert.equal(request(s,'retain',club(s).staff[4].id,22).ok,true);
const retained=club(s).staff[4].id;
const mental=member(s,0,3).attributes[9];
const signature=member(s,0,3);signature.attributes[7]=7;signature.special=7;
assert.equal(matchEntity(s,0,3).attributes[7],8);assert.equal(signature.attributes[7],7);
assert.equal(mental,matchEntity(s,0,3).attributes[9]);
const a={formTier:0,mental:6,halfTalk:{relation:90,draw:.16}},b={...a,halfTalk:{relation:20,draw:.16}};
applyHalftimeComposure([[a,b]]);assert.equal(a.formTier,1);assert.equal(b.formTier,0);
const picks=suggestion(s,currentWeek(s));assert.equal(new Set(picks).size,11);
while(!s.arcs.some(a=>a.k===1))round(s);
respond(s);const q=s.arcs.find(a=>a.k===1),uid=q.ids[0],num=club(s).shirts.indexOf(uid)+1;
const branch=roundtrip(s);
while(!q.returnText)round(s,num);
assert(!q.broken);
const alt=branch.arcs.find(a=>a.k===1);
while(!alt.returnText)round(branch,num===2?3:2);
assert(alt.broken);assert(bond(s,boss,uid)>bond(branch,boss,uid));
while(!s.arcs.some(a=>a.k===4))round(s);
assert(marketOpen(s));respond(s);
const story=s.arcs.find(a=>a.k===4);
assert(s.world.free.includes(story.other));
const target=s.world.people[story.other];
const out=roster(s).find(p=>group(p)===group(target)&&!story.ids.includes(p.id));
assert(out);assert(!preview(s,'buy',target.id,0,out.id).reason);
while(currentWeek(s))round(s);
assert.equal(s.inbox.filter(m=>m.story==='people').length,12);
for(const t of s.world.clubs)for(const p of roster(s,t.id)){
 p.born='2001-01-01';s.world.contracts[p.id].until=20;
}
const tied=createSeason(0,seeded(5),s);
assert(!tied.draft.active);assert.equal(tied.draft.picks.length,0);assert.equal(tied.draft.entrants.length,50);
assert.equal(club(tied).staff[4].id,retained);
assert.equal(tied.points,s.manager.prestige);roundtrip(tied);
for(const t of s.world.clubs)for(const p of roster(s,t.id))p.born='1978-01-01';
const overflow=createSeason(0,seeded(5),s);respond(overflow);
assert.equal(overflow.draft.picks.filter(p=>!p.extra).length,50);
assert.equal(overflow.draft.picks.filter(p=>p.extra).length,130);
roundtrip(overflow);
for(const edit of [x=>x.draft.order.fill(0),x=>x.points++,x=>club(x).spent++,x=>member(x,0,1).special=9]){
 const bad=structuredClone(tied);edit(bad);assert.throws(()=>roundtrip(bad));
}
console.log('PASS branches',q.returnText,alt.returnText,'turnover 0, 180 / exact draft 50 / retention, reserve, budget, invalid file and half talk');
