// Verify the compact evidence, independently of log retention on Actions.
// Optionally pass files containing unprefixed SUMMARY lines from trial.mjs
// to check a fresh run of the final fixture bank.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const history=JSON.parse(read('match-rounds.json'));
const [header,...lines]=read('match-trials.csv').trim().split(/\r?\n/);
const names=header.split(',');
const rows=lines.map(line=>{
 const values=line.split(',');
 assert.equal(values.length,names.length);
 return Object.fromEntries(names.map((k,j)=>[k,values[j]]))
});
const groups=new Map(),digests=new Map();
for(const r of rows){
 const key=r.round;
 if(!groups.has(key))groups.set(key,new Map());
 const m=groups.get(key);
 const seed=Number(r.seed);
 assert.ok(!m.has(seed),'duplicate fixture in batch '+key);
 m.set(seed,r);
 assert.match(r.digest18,/^[0-9a-f]{18}$/);
 const signature=[r.digest18,r.events,r.samples,r.sequences,r.scoreH,r.scoreA].join('/');
 if(digests.has(seed))assert.equal(digests.get(seed),signature);
 digests.set(seed,signature);
 assert.equal(+r.samples,+r.events*24);
 assert.equal(+r.scoreH+ +r.scoreA,+r.goals);
 assert.equal(+r.goal,+r.goals);
 assert.equal(['goal','caught','parried','duel','blocked','out','other'].reduce((s,k)=>s+Number(r[k]),0),+r.sequences)
}
assert.equal(groups.size,history.length);
assert.equal(digests.size,88);
const sum=(rs,key)=>rs.reduce((s,r)=>s+Number(r[key]),0);
let prior;
for(const {round,totals,sha,control} of history){
 if(prior)assert.equal(control,prior,'wrong comparison build');
 prior=sha;
 const batch=groups.get(String(round)),k=parseInt(round),rs=[...batch.values()];
 assert.ok(k>=1&&k<=10);
 const expected=Array.from({length:k===10?88:16},(_,i)=>i<8?101+i:200+(k===10?0:8*(k-1))+i-8);
 assert.deepEqual([...batch.keys()].sort((a,b)=>a-b),expected);
 for(const name of ['events','samples','goals'])assert.equal(sum(rs,name),totals[name]);
 assert.equal(sum(rs,'sequences'),totals.attempts);
 assert.equal(totals.after.rendered,totals.attempts);
 assert.equal(totals.after.error||0,0);
 assert.equal(sum(rs,'checked3D'),totals.after.frames)
}
for(let k=1;k<=10;k++)assert.ok(groups.has(String(k)));
const bank=groups.get(String(history.at(-1).round));
console.log('VERIFIED',groups.size,'batches',rows.length,'matches',digests.size,'seeds',sum(rows,'events'),'events',sum(rows,'sequences'),'sequences');
if(process.argv.length>2){
 const done=new Set(),risks=new Set();
 for(const path of process.argv.slice(2)){
  for(const line of readFileSync(path,'utf8').split(/\r?\n/)){
   const j=line.indexOf('SUMMARY {');
   if(j<0)continue;
   const a=JSON.parse(line.slice(j+8)),r=bank.get(a.seed);
   assert.ok(r&&!done.has(a.seed),'Unexpected or duplicate seed '+a.seed);
   done.add(a.seed);
   assert.equal(a.digest,r.digest18);
   assert.equal(a.events,+r.events);
   assert.equal(a.samples,+r.samples);
   assert.equal(a.score,[r.scoreH,r.scoreA].join('-'));
   assert.equal(a.attempts,+r.sequences);
   assert.equal(a.after.rendered,a.attempts);
   for(const [name,value] of Object.entries(a.after)){
    if(name.startsWith('max')||['frames','rendered','contacts','headers'].includes(name)||!value)continue;
    risks.add(a.seed+'/'+name+'='+value)
   }
  }
 }
 assert.equal(done.size,88,'Need SUMMARY lines for all 88 full games');
 assert.ok(!risks.size,'Review 3D checks: '+[...risks].join(', '));
 console.log('Reproduced all fixtures without flagged samples')
}
