import fs from 'node:fs';
import assert from 'node:assert/strict';
import {decode} from '../src/game/competition/save.js';
import {waiting,answer,advanceDate} from '../src/game/competition/calendar.js';
import {table,currentWeek,recordResult} from '../src/game/competition/season.js';
import {simulate} from '../src/game/competition/simulate.js';
import {seeded} from '../src/game/competition/world.js';
const {s,cases}=JSON.parse(fs.readFileSync('old-run/continuous.json','utf8'));
assert.throws(()=>decode(JSON.stringify(cases[0]),true));
assert.throws(()=>decode(JSON.stringify(s)));
let next=decode(JSON.stringify(s),true);
assert.equal(next.season,s.season+1);assert.equal(next.club,s.club);assert.equal(next.history.length,s.history.length+1);
assert.deepEqual(next.plan,s.plan);assert.deepEqual(next.history.at(-1).table,table(s));assert.equal(next.world.managerId,s.world.managerId);
assert.equal(next.manager.motivation,undefined);
while(waiting(next)){
 const m=waiting(next);assert(answer(next,m.id,m.choices[0][0]));next=decode(JSON.stringify(next));
}
assert(advanceDate(next,table(next)));
Math.random=seeded(785);
const w=currentWeek(next),f=w.games.find(x=>[x.home,x.away].includes(next.club));
assert(recordResult(next,f.id,simulate(next,w,f)));
decode(JSON.stringify(next));
console.log('PASS 6.2 import',s.season,next.season,next.history.length,f.id,f.result.home,f.result.away);
