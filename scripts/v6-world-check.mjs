import assert from 'node:assert/strict';
import {createSeason,table,currentWeek,recordResult,availableEnergy,ban,ensureCareer} from '../src/game/competition/season.js';
import {member,exchange,validateWorld,seeded,matchEntity,age} from '../src/game/competition/world.js';
import {answer,advanceDate,waiting,matchDay} from '../src/game/competition/calendar.js';
import {read,install,change,decode,beginFixture,rawSave} from '../src/game/competition/save.js';
import {appearances} from '../src/game/competition/reports.js';
import {configureFixture} from '../src/game/competition/fixture.js';
import {createGame} from '../src/game/runtime.js';
const rng=seeded(99881),s0=createSeason(0,rng);
const memory=new Map();globalThis.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)};
const c=structuredClone(s0);
assert.equal(c.world.clubs.flatMap(t=>[t.boss,...t.shirts]).length,240);
assert.equal(c.world.clubs.length,10);
const uid=member(c,0,3).id;
c.energy={[uid]:{day:0,value:12}};c.discipline['league/'+uid]={ban:1,yellow:0};
assert(exchange(c,0,3,1,7));validateWorld(c);
assert.equal(member(c,1,7).id,uid);assert.equal(ban(c,'league',1,7),1);assert.equal(ban(c,'league',0,3),0);
assert.equal(availableEnergy(c,c.weeks[0],1,7),12);
assert(exchange(c,1,7,1,18));assert.equal(ban(c,'league',1,18),1);
assert(!exchange(c,0,1,0,17));
assert.equal(matchEntity(c,1,18).wageK,c.world.contracts[uid].wageK);
assert.throws(()=>createSeason(1,rng,c));
const old=structuredClone(s0);delete old.world;old.schema=1;old.energy={'0/3':{day:0,value:15}};
old.discipline={'league/0/3':{ban:1,yellow:0}};
const legacy=decode(JSON.stringify(old));
assert.equal(availableEnergy(legacy,legacy.weeks[0],0,3),15);assert.equal(ban(legacy,'league',0,3),1);
assert.throws(()=>decode('{"schema":6}'));
const corrupt=structuredClone(c);corrupt.world.clubs[0].shirts[1]=corrupt.world.clubs[0].shirts[0];
assert.throws(()=>decode(JSON.stringify(corrupt)));
await install(1,structuredClone(s0));const first=read();
const match=await beginFixture(1,first);assert(match.matchToken);
await assert.rejects(change(s=>s,1,first));
const x=await change(s=>s,1,match);assert(!x.matchToken);
await install(2,decode(rawSave(1)));assert.notEqual(read(1).session,read(2).session);
const random=createSeason(0,rng,null,{mode:'random',seed:137});
assert.notDeepEqual(s0.strength,random.strength);
assert.deepEqual(random.strength,createSeason(0,rng,null,{mode:'random',seed:137}).strength);
const hist=appearances({teams:[[{num:2},{num:9}],[{num:1}]],state:{careerChanges:[[0,5]],actionHistory:[
 {side:0,action:'pass',actorProfile:{number:2},scoreAfter:[0,0],passControl:{actualOwner:'九号'}},
 {side:0,action:'shoot',actor:'九号',actorProfile:{number:9},scoreAfter:[1,0]}
]}},[0,1]);
assert.deepEqual(hist[0],{2:[0,1],9:[1,0],5:[0,0]});
let s=s0,fixtures=0,decisions=0,rounds=0,aiMoves=0,maximum=0;
const start=performance.now(),original=member(s,0,2),life=age(original,1);
for(let season=1;season<=10;season++){
 assert.equal(s.season,season);assert.equal(s.club,0);
 if(season===1)assert.equal(member(s,0,2).id,original.id);
 assert.equal(age(original,season),life+season-1);
 validateWorld(s);
 let w;
 while(w=currentWeek(s)){
  if(waiting(s)){
   const m=waiting(s),option=m.choices[season%2][0];
   assert(answer(s,m.id,option));assert(!answer(s,m.id,option));decisions++;continue;
  }
  assert(advanceDate(s,table(s)));
  if(waiting(s))continue;
  assert.equal(matchDay(w),s.day);
  const matches=w.games.filter(f=>f.away!==null&&!f.result);
  for(const f of matches){
   const a=Math.floor(rng()*4),b=Math.floor(rng()*4),result={home:a,away:b,penaltyWinner:f.home,energy:{[f.home]:{2:8,4:35}},appearances:{}};
   for(const t of [f.home,f.away])result.appearances[t]=Object.fromEntries(Array.from({length:11},(_,i)=>[i+1,[i===8?(t===f.home?a:b):0,0]]));
   assert(recordResult(s,f.id,result));assert(!recordResult(s,f.id,result));fixtures++;
  }
  rounds++;
  const raw=JSON.stringify(s);maximum=Math.max(maximum,Buffer.byteLength(raw));
  s=decode(raw);
 }
 validateWorld(s);
 for(const t of s.world.clubs){
  assert.equal(t.balance,s.startBalance[t.id]+t.ledger.reduce((a,b)=>a+b.amount,0));
  if(t.id!==s.club)aiMoves+=t.moves;
  assert(t.sponsor);
 }
 assert(table(s).every(r=>r.played===18));
 if(season<10)s=createSeason(s.club,rng,s);
}
assert.equal(s.history.length,9);assert(s.history.every(h=>h.matches.length===99&&h.table.length===10));
assert.equal(fixtures,990);assert(decisions>=60);assert.equal(rounds,220);assert(aiMoves>0);
assert(maximum<1300000);
console.log('WORLD PASS',JSON.stringify({fixtures,rounds,decisions,aiMoves,maximum,elapsedMs:Math.round(performance.now()-start)}));
