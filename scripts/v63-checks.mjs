import assert from 'node:assert/strict';
import {createSeason,currentWeek,table,recordResult} from '../src/game/competition/season.js';
import {decode} from '../src/game/competition/save.js';
import {seeded,member,matchEntity,exchange} from '../src/game/competition/world.js';
import {advanceDate,answer,waiting,ban} from '../src/game/competition/calendar.js';
import {request,preview,budget} from '../src/game/competition/deals.js';
import {bond,club,link,roster,group,breakthrough,skills} from '../src/game/competition/talent.js';
import {eligibleXI} from '../src/game/competition/fixture.js';
import {remember} from '../src/game/competition/honours.js';
const roundtrip=s=>decode(JSON.stringify(s));
const start=(seed=5)=>roundtrip(createSeason(0,seeded(seed),null,{seed}));
function finish(s){
 while(waiting(s)){
  const m=waiting(s);
  assert(!answer(s,m.id,'unlisted'));assert(answer(s,m.id,m.choices[0][0]));
  assert(!answer(s,m.id,m.choices[0][0]));
 }
 return roundtrip(s);
}
let s=start();
assert.throws(()=>recordResult(s,s.weeks[0].games[0].id,{} )||(()=>{throw Error('blocked')})(),/blocked/);
assert(!advanceDate(s,table(s)));s=finish(s);
assert.equal(s.draft.picks.length,20);assert.equal(s.world.free.length,50);
const me=club(s),id=member(s,0,8).id;
assert.equal(s.manager.motivation,undefined);assert.equal(me.facilities,undefined);
for(const p of roster(s))for(const k of ['room','trust','loyalty','xp','work','drive'])assert(!(k in p));
const a=member(s,0,9),b=member(s,0,10);
let v=bond(s,a.id,b.id);
link(s,b.id,a.id,-3,'测试');assert.equal(bond(s,a.id,b.id),v-3);
const before=a.attributes[9];assert(breakthrough(s,a,0,'正式赛事突破',true));assert(!breakthrough(s,a,0,'重复',true));assert.equal(before,a.attributes[9]);
remember(s,'cup');remember(s,'cup');assert.equal(s.manager.prestige,33);assert.equal(s.points,30);
const staff=me.staff[2];
assert(!request(s,'upgrade',staff.id,31));assert(request(s,'upgrade',staff.id,20).ok);
assert.equal(s.points,10);assert(me.staff[2].level>staff.level);
assert(!request(s,'upgrade',staff.id,0));roundtrip(s);
let won=0,lost=0;
for(let i=1;i<=32;i++){
 const x=finish(start(i)),p=member(x,1,8),out=member(x,0,8);
 const result=request(x,'buy',p.id,12,out.id);assert(result);
 assert.equal(x.points,18);assert(budget(x)>=0);
 if(result.ok){won++;assert.equal(member(x,0,8).id,p.id);assert(x.world.free.includes(out.id))}
 else{lost++;assert.equal(member(x,0,8).id,out.id)}
 roundtrip(x);
}
assert(won&&lost);
s=finish(start());
const banned=[1,16,2,3,4,5,6,7,8,9,17,18].map(n=>member(s,0,n).id);
for(const id of banned)s.discipline['league/'+id]={ban:1,yellow:0};
advanceDate(s,table(s));s=roundtrip(s);
const xi=eligibleXI(s,'league',0,s.plan.starters);
assert.equal(xi.length,11);assert(xi.every(n=>!banned.includes(member(s,0,n).id)));
for(const f of currentWeek(s).games)assert(recordResult(s,f.id,{home:1,away:0}));
s=roundtrip(s);assert(!s.cover.length);
for(const id of banned)assert.equal(s.discipline['league/'+id].ban,0);
const bad=structuredClone(s);bad.world.clubs[0].shirts.pop();assert.throws(()=>roundtrip(bad));
console.log('PASS decisions / draft / simultaneous bans / restore / signatures / identity / transfers',won,lost);
