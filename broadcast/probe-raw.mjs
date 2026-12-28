import {play} from './full-match.mjs';
import {createHash} from 'node:crypto';
const digest=m=>createHash('sha256').update(JSON.stringify(m.events.map(a=>[a.round,a.type,a.actor,a.next,a.ball,a.end,a.scoreAfter]))).digest('hex').slice(0,18)
const seed=+process.argv[2],start=performance.now(),full=play(seed),elapsed=performance.now()-start;
for(const [j,e] of full.events.entries())if(e.type==='shoot'||e.score.join()!=e.scoreAfter.join()){
 console.log('EVENT',seed,JSON.stringify([e.index,e.actor,e.keepers,e.actual,e.outcome,e.caught,e.origin,e.lastOutcome,e.next,e.start,e.ball,e.height,e.impactPoint,e.target,e.lastTouch,e.score,e.scoreAfter,Object.keys(e.squad).length,full.events[j+1]?.type,full.events[j+2]?.type]))
}
const fast=play(seed,false)
console.log('DONE',seed,full.phase,full.halves,full.round,full.events.length,full.score.join('-'),elapsed,performance.now()-start,digest(full),digest(fast),full.calls,fast.calls)
