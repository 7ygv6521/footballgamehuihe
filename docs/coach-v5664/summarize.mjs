import fs from 'node:fs';
import assert from 'node:assert/strict';
const lines=fs.readFileSync(new URL('matches.jsonl',import.meta.url),'utf8').trim().split('\n').map(s=>JSON.parse(s));
const suites=new Map();
for(let i=0;i<lines.length;i+=2){
 const a=lines[i],b=lines[i+1];
 for(const k of ['suite','index','level','style','scenario','opponent','energy','original'])assert.deepEqual(a[k],b[k]);
 if(!suites.has(a.suite))suites.set(a.suite,[[],[]]);
 suites.get(a.suite)[0].push(a);suites.get(a.suite)[1].push(b);
 for(const g of [a,b]){
  const xi=g.xi.map(q=>q[0]);
  assert.equal(xi.length,11);assert.equal(new Set(xi).size,11);
  assert(xi.every(n=>Object.hasOwn(g.energy,n)));
  if(g.bench)assert.deepEqual([...xi,...g.bench].sort(),Object.keys(g.energy).map(Number).sort());
  assert(g.subs.length<=5);
  assert(g.forms.filter(f=>f.dead).length<=+g.level);
  for(const f of g.forms.filter(f=>f.dead)){
   assert(f.round>41&&f.time<89);
   assert.equal(new Set(f.duties.map(x=>x[0])).size,11);
   assert(f.duties.every(x=>x[2]>=2));
  }
 }
 if(a.suite.startsWith('shape')){
  assert.deepEqual(a.xi,b.xi);assert.deepEqual(a.ht,b.ht);
  const first=b.forms.find(f=>f.dead);
  assert(first);assert(!a.forms.some(f=>f.dead));
  for(const g of [a,b]){
   assert.deepEqual(a.goals.filter(([r])=>r<first.round),g.goals.filter(([r])=>r<first.round));
  }
 }
}
for(const [label,rows] of suites){
 const summarize=a=>{
  const sum=fn=>a.reduce((v,g)=>v+Number(fn(g)),0);
  return {games:a.length,rotations:sum(g=>g.xi.filter(([n])=>!g.original.includes(n)).length),
   under70:sum(g=>g.xi.filter(([n])=>g.energy[n]<70).length),
   live:sum(g=>g.forms.filter(f=>f.dead).length),goals:sum(g=>g.ft[1]),against:sum(g=>g.ft[0]),
   points:sum(g=>g.ft[1]>g.ft[0]?3:g.ft[1]===g.ft[0]?1:0),subs:sum(g=>g.subs.length)};
 };
 console.log(label);console.table(rows.map(summarize));
}
