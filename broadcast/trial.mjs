import {play} from './full-match.mjs';
import {evaluate} from './evaluate.mjs';
import {sequences,outcome} from './sequences.mjs';
import {createHash} from 'node:crypto';
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const round=Number(process.env.ROUND),group=Number(process.env.GROUP);
const i=(round===10?8:4)*group+Number(process.argv[2]);
const seed=i<8?101+i:round===10?200+i-8:200+(round-1)*8+i-8;
const start=performance.now();
const full=play(seed),records=sequences(full),S=full.events;
assert.equal(full.phase,'end');assert.equal(full.halves,1);assert.equal(full.round,80);
const digest=createHash('sha256').update(JSON.stringify(S.map(a=>[a.round,a.type,a.actor,a.next,a.ball,a.end,a.scoreAfter]))).digest('hex').slice(0,18);
const counts={},kinds={};
let samples=0,goals=0;
for(const [j,e] of S.entries()){
 counts[e.type]=(counts[e.type]||0)+1;
 assert.equal(e.samples.length,24);
 if(j)assert.deepEqual(e.score,S[j-1].scoreAfter);
 const delta=e.scoreAfter.reduce((a,x,i)=>a+x-e.score[i],0);
 assert.ok(delta===0||delta===1);goals+=delta;
 for(const f of e.samples){
  const ok=p=>Number.isFinite(p[0]+p[1]);
  if(!ok(f.ball)||!Object.values(f.players).every(ok))throw Error('nonfinite point '+seed+'/'+j);
  samples++
 }
}
assert.equal(goals,full.score[0]+full.score[1]);
for(const r of records){
 const k=outcome(S.find(e=>e.index===r.shot));kinds[k]=(kinds[k]||0)+1;
}
const before=await evaluate('control/broadcast',records);
const after=await evaluate('broadcast',records);
if(process.env.EXPORT)for(const r of records)writeFileSync('broadcast/record-'+seed+'-'+r.shot+'.json',JSON.stringify(r));
const summary={seed,digest,score:full.score.join('-'),events:S.length,samples,goals,attempts:records.length,counts,kinds,before:before.totals,after:after.totals};
console.log('SUMMARY '+JSON.stringify(summary));
console.log('ISSUES '+seed+' '+JSON.stringify(after.cases));
console.log('EXAMPLES '+seed+' '+JSON.stringify(after.details.slice(0,8)));
console.log('CLIPS '+seed+' '+JSON.stringify(records.map(r=>{const a=S.find(e=>e.index===r.shot);return [r.shot,a.actor,r.shot-r.list[0].index,outcome(a),a.outcome,a.path?.type,a.start,a.ball,a.height,a.actual,a.lastTouch]})));
console.log('PERF',seed,Math.round(performance.now()-start));
