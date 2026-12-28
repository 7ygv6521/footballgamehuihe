// Independently inspect each published JSON tape with the release timeline.
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
import {compile} from './timeline.js';

const root=process.argv[2] || 'broadcast';
const lines=readFileSync(new URL('match-trials.csv',import.meta.url),'utf8').trim().split('\n').slice(1);
const digests=new Map(lines.map(l=>l.split(',')).map(a=>[+a[1],a[4]]));
const encountered=new Set();
let carried=0,farthest=0,peakTurn=0,goals=0,restarts=0,contacts=0;
for(let i=1;i<=16;i++){
 const r=JSON.parse(readFileSync(join(root,'fixture-'+i+'.json'),'utf8'));
 assert.equal(r.digest,digests.get(r.seed));
 assert.ok(r.digest&&!encountered.has(r.seed));
 encountered.add(r.seed);
 const d=compile(r);
 goals+=Number(d.goal);
 restarts+=Number(d.chapters.some(c=>c.index===5));
 let last;
 const c=d.chapters[0];
 for(let j=0;j<(c.to-c.from)*60;j++){
  const f=d.sample(c.from+j/60);
  for(const id of d.ids){
   const p=f.p[id];
   if(p.dribble>.08){
    farthest=Math.max(farthest,Math.hypot(f.ball[0]-p.x,f.ball[2]-p.z));
    carried++
   }
   if(last)peakTurn=Math.max(peakTurn,Math.abs(p.yaw-last.p[id].yaw)*180/Math.PI)
  }
  last=f
 }
 for(const h of [...d.hits,...d.traps]){
  const q=d.sample(h.time-.0001),m=d.sample(h.time+.0001);
  const gap=Math.hypot(...m.ball.map((x,j)=>x-q.ball[j]));
  assert.ok(gap<.01,'Discontinuity in fixture '+i+' at '+h.time);
  contacts++
 }
}
assert.ok(carried>0&&farthest<1.3&&peakTurn<8);
assert.ok(goals>0&&goals<encountered.size&&restarts>0);
console.log('MOTION',JSON.stringify({carried,farthest,peakTurn,goals,restarts,contacts}));
