// Node 22. Run from a checkout with the paired audit records.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const records=readFileSync(new URL('./matches.jsonl',import.meta.url),'utf8').trim().split('\n').map(s=>JSON.parse(s));
const keys=new Set();
for(let i=0;i<records.length;i+=2){
 const a=records[i], b=records[i+1];
 const key=g=>g.index*10+Number(g.level);
 assert.equal(a.v,'5.66.1');assert.equal(b.v,'5.66.2');
 assert.equal(key(a),key(b));assert(!keys.has(key(a)));keys.add(key(a));
 assert.equal(a.style,b.style);
 assert.deepEqual(a.ht,b.ht);
 assert.deepEqual(a.shots.filter(c=>c[0]<41),b.shots.filter(c=>c[0]<41));
 if(a.ht[0]<=a.ht[1]||a.level==='1'&&a.ht[0]>a.ht[1]+1){
  for(const k of ['orders','ft','formations','subs','shots'])assert.deepEqual(a[k],b[k]);
 }
}
assert.equal(keys.size,315);
const summary={};
for(const g of records){
 const [home,cpu]=g.ht;
 if(cpu>=home)continue;
 const shots=g.shots.filter(c=>c[0]>=41);
 const [against,scored]=g.ft;
 for(const label of ['all',g.level,g.index>=480?'new':g.index>=360?'repeat':'development']){
  const k=label+' '+g.v;
  const m=summary[k]??={n:0,shots:0,converted:0,goals:0,against:0,tied:0,points:0,wins:0};
  m.n++;m.shots+=shots.length;m.converted+=shots.filter(c=>c[5]==='goal').length;
  m.goals+=scored-cpu;m.against+=against-home;
  let diff=cpu-home;
  m.tied+=Number(g.goals.some(([r,s])=>r>=41&&(diff+=s===1?1:-1)>=0));
  m.points+=Number(scored>=against);m.wins+=Number(scored>against);
 }
}
console.table(summary);
