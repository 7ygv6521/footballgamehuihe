import assert from 'node:assert/strict';
import {record,createTape} from './tape.mjs';
import {fixtures} from './menu.mjs';
for(const [n,seed,times] of [[1,5102,[41.68,191.9]],[2,5126,[69.64]],[3,5113,[335.02]],[2,5182,[]]]){
 const tape=createTape(record(seed,fixtures[n-1]));
 assert.deepEqual(tape.goals.map(g=>+g.finish.toFixed(2)),times);
 if(seed===5182)assert(tape.events.some(e=>e.type==='foul'&&e.id===3&&e.victim===102&&Math.abs(e.time-427.30)<.005));
 console.log('REFERENCE',seed,tape.score,times)
}