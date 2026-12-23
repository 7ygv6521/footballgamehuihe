import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=name=>fs.readFileSync(new URL(name,import.meta.url),'utf8').trim().split('\n');
const records=read('matches.jsonl').map(l=>JSON.parse(l));
const csv=read('paired.csv').slice(1).map(l=>l.split(','));
assert.equal(csv.length,records.length);
const pairs=[];
for(let i=0;i<records.length;i+=2){
 const [a,b]=records.slice(i,i+2);
 assert.equal(a.v,'5.66.2');assert.equal(b.v,'5.66.3');
 assert.equal(a.index,b.index);assert.equal(a.style,b.style);assert.equal(a.level,b.level);
 assert.deepEqual(a.ht,b.ht);
 for(const field of ['shots','goals','orders']){
  const before=g=>g[field].filter(r=>r[0]<41);
  assert.deepEqual(before(a),before(b));
 }
 for(const [j,g] of [a,b].entries()){
  const cols=csv[i+j];
  assert.equal(+cols[1],g.index);assert.equal(cols[2],g.v);
  const second=g.shots.filter(r=>r[0]>=41),shots=second.filter(s=>s[6]!=='penalty');
  const goals=rows=>rows.filter(r=>r[5]==='goal').length;
  assert.deepEqual(cols.slice(9,13).map(Number),[second.length,goals(second),shots.length,goals(shots)]);
  assert.deepEqual(cols.slice(15,17).map(Number),[g.ft[1]-g.ht[1],g.ft[0]-g.ht[0]]);
 }
 const change=b.formations.some(f=>f.round===41);
 if(change){
  assert.equal(b.level,'1');
  assert(a.ht[0]>a.ht[1]);assert.equal(b.formations.length,1);
  assert.equal(b.formations[0].index,1);
 }else {
  for(const f of ['ft','shots','goals','orders','subs','formations'])assert.deepEqual(a[f],b[f]);
 }
 pairs.push({batch:csv[i][0],a,b,change});
}
const stats=a=>{let cc=a.flatMap(g=>g.chances.filter(c=>c[0]>=41)),s=cc.filter(c=>c[6]!=='penalty'),box=s.filter(c=>c[1]<14&&Math.abs(c[2]-40.18)<10),score=s.filter(c=>c[5]==='goal').length,sum=f=>a.reduce((t,g)=>t+Number(f(g)),0);return {n:a.length,shot:s.length,goals:score,rate:+(score*100/s.length).toFixed(2),all:cc.length,allG:cc.filter(c=>c[5]==='goal').length,box:box.length,block:s.filter(c=>c[5]==='blocked').length,gf:sum(g=>g.ft[1]-g.ht[1]),ga:sum(g=>g.ft[0]-g.ht[0]),tie:sum(g=>{let diff=g.ht[1]-g.ht[0];return g.goals.some(([r,d])=>r>=41&&(diff+=d?1:-1)===0)}),pts:sum(g=>g.ft[1]>=g.ft[0]),wins:sum(g=>g.ft[1]>g.ft[0]),changes:sum(g=>g.h.filter(h=>h[0]>=41&&h[1]!==h[2]).length),sub:sum(g=>g.subs.length),late:sum(g=>g.goals.filter(([r,d])=>r>=68&&d===1).length)}};
for(const name of new Set(pairs.map(p=>p.batch))){
 const group=pairs.filter(p=>p.batch===name&&p.a.ht[0]>p.a.ht[1]);
 const summarize=side=>stats(group.map(({[side]:g})=>({...g,chances:g.shots,h:g.orders})));
 console.log(name,group.length,'trailing,',group.filter(p=>p.change).length,'changed shape');
 console.table([summarize('a'),summarize('b')]);
}
console.log('Verified',pairs.length,'paired matches');

const interval=pairs=>{let z=41739,r=()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296);let ar=pairs.map(p=>p.map(g=>{let shots=g.chances.filter(c=>c[0]>=41&&c[6]!=='penalty');return[shots.length,shots.filter(c=>c[5]==='goal').length,g.ft[1]-g.ht[1],g.ft[0]-g.ht[0],+(g.ft[1]>=g.ft[0])]}));let cols=[[],[],[],[]];for(let b=0;b<4000;b++){let a=[0,0,0,0,0],c=[0,0,0,0,0];for(let i=0;i<ar.length;i++){let [v,w]=ar[Math.floor(r()*ar.length)];for(let j=0;j<5;j++){a[j]+=v[j];c[j]+=w[j]}}cols[0].push(100*(c[1]/c[0]-a[1]/a[0]));for(let j=1;j<=3;j++)cols[j].push((c[j+1]-a[j+1])/ar.length)}return cols.map(col=>{col.sort((a,b)=>a-b);return[col[100],col[3899]].map(v=>+v.toFixed(3))})};
console.log('Paired interval',interval(pairs.filter(p=>p.batch==='fresh').map(({a,b})=>[a,b].map(g=>({...g,chances:g.shots})))));
