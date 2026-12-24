// Read an actual, unmodified Alpha 1 checkout beside the candidate.
import assert from 'node:assert/strict';
import {createSeason as start,currentWeek as priorWeek,recordResult as priorResult,table as standings} from '../.alpha/src/game/competition/season.js';
import {advanceDate,answer,waiting} from '../.alpha/src/game/competition/calendar.js';
import {seeded} from '../.alpha/src/game/competition/world.js';
import {decode} from '../src/game/competition/save.js';
import {currentWeek,table,createSeason} from '../src/game/competition/season.js';
const rng=seeded(4001);
let old=start(2,rng,null,{seed:1402,mode:'random',coach:'林致远'}),checks=0;
for(let year=1;year<=2;year++){
 const compare=()=>{
  const source=JSON.stringify(old),s=decode(source);
  assert.deepEqual(table(s),standings(old));
  assert.deepEqual(s.plan,old.plan);assert.deepEqual(s.discipline,old.discipline);
  assert.deepEqual(s.manager,old.manager);assert.deepEqual(s.stats,old.stats);
  assert.equal(currentWeek(s)?.round,priorWeek(old)?.round);
  assert.deepEqual(s.world.clubs[2].shirts,old.world.clubs[2].shirts);
  assert.deepEqual(s.world.clubs.map(t=>t.balance),old.world.clubs.map(t=>t.balance));
  const after=decode(JSON.stringify(s));assert.deepEqual(after,s);
  assert.equal(source,JSON.stringify(old));checks++;return s;
 };
 compare();
 while(priorWeek(old)){
  const m=waiting(old);
  if(m){assert(answer(old,m.id,m.choices[0][0]));continue}
  advanceDate(old,standings(old));if(waiting(old))continue;
  for(const f of priorWeek(old).games.filter(g=>g.away!==null&&!g.result)){
   priorResult(old,f.id,{home:1,away:0,energy:{[f.home]:{5:25}},cards:{[f.home]:{5:'yellow'}},appearances:{[f.home]:{5:[1,0]}}});compare();
  }
 }
 const migrated=compare();
 assert.equal(createSeason(2,rng,migrated).season,year+1);
 old=start(2,rng,old);
}
console.log('MIGRATION PASS',checks,'snapshots of comparison checkout');
