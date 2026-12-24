import assert from 'node:assert/strict';
import fs from 'node:fs';
import {assets} from '../../src/game/competition/life-assets.js';
const stat=a=>{const sorted=[...a].sort((a,b)=>a-b);return [a.reduce((a,b)=>a+b,0),sorted[Math.floor(a.length/2)],sorted[Math.floor(a.length*.95)],sorted.at(-1)].map(n=>+n.toFixed(3))};
const count=a=>a.reduce((o,i)=>(o[i]=(o[i]||0)+1,o),{});
const dup=a=>a.length-new Set(a).size;
export function summary({seed,L,ids,players,league,trace,ms,stats,begin,engine,allMatches,full,checked,banned,clubs}){
 const elapsed=performance.now()-begin;
 const E=L.history,P=L.people,fixtures=trace.filter(v=>v.line);
 const name=id=>P[id]?.name||players[id]?.name;
 assert.equal(fixtures.length,1980);assert.equal(ids.length,5);
 const short=e=>({...e,cast:e.actors.map(name),club:clubs[e.c],effects:e.effects.map(t=>[name(t.a),name(t.b),t.was,t.now]),choices:undefined,actors:undefined});
 const norm=(e,v)=>[...e.actors,e.absent].filter(Boolean).reduce((v,id,i)=>v.replaceAll(name(id),'人'+String.fromCharCode(65+i)),v).replace(/\d+/g,'#');
 let verified=0,linkCount=0;
 for(const e of E){
   assert.equal(new Set(e.actors).size,4);assert(e.actors.every(a=>P[a]));
   assert(!/undefined|null|NaN/.test(e.lines.join('')+e.result+e.answer));
   assert.ok(e.answer&&e.result&&e.choices[e.j]===e.answer);
   for(const id of [e.a,e.b])assert(players[id].career.some(x=>x.year===e.year&&x.club===clubs[e.c]));
   if(e.absent)assert(!players[e.absent].career.some(x=>x.year===e.year&&x.club===clubs[e.c]));
   if(e.prev){let q=E[e.prev-1];assert(q.a===e.a&&q.id<e.id);linkCount++}
   for(const x of e.effects)assert(Math.abs(x.was)<=2&&Math.abs(x.now)<=2&&Math.abs(x.was-x.now)===1);
   if(e.k==='机会'||e.k==='婚礼'||e.k==='闪光'){
    const list=fixtures.filter(v=>v.c===e.c&&v.y===e.year);
    if(e.k==='机会'){
      let last=list.filter(v=>v.date<e.day&&v.eligible.includes(e.a)).slice(-5);
      assert.equal(last.length,5);assert.equal(e.facts.games,last.filter(v=>v.line.some(t=>t[0]===e.a)).length);
      if(e.track){
        let rows=list.filter(v=>v.date>=e.day&&v.eligible.includes(e.a)).slice(0,e.j+1);
        let check=[];for(const v of rows){const seen=v.line.some(t=>t[0]===e.a);check.push([v.date,seen]);if(seen)break}
        assert.deepEqual(e.checks||[],check);verified++;
      }
    }else if(e.k==='婚礼'){
      const f=list.find(v=>v.id===e.fixture.id);assert.equal(f.date,e.day+1);
      assert(!e.leave||!f.line.some(x=>x[0]===e.a));
    }else assert(list.some(v=>v.date===e.day-1&&v.line.some(t=>t[0]===e.a&&t[1]>0)));
   }
 }
 const side=E.filter(e=>!e.c),aggreg=a=>({
  n:a.length,kind:count(a.map(e=>e.k)),raw:dup(a.map(e=>e.lines.join(''))),normal:dup(a.map(e=>norm(e,e.lines.join('')))),
  last:dup(a.map(e=>norm(e,e.lines.at(-1)))),results:dup(a.map(e=>norm(e,e.result))),
  repeatTopic:dup(a.map(e=>e.a+'@'+e.k)),sameDay:Object.values(count(a.map(e=>e.year+'/'+e.day+'/'+e.c))).filter(n=>n>1).length,
  bonds:a.filter(e=>e.effects.length).length,callbacks:a.filter(e=>e.prev).length,follow:a.filter(e=>e.follow).length,
  seenItems:new Set(a.filter(e=>e.k==='物品').map(e=>e.item)).size,
  locations:new Set(a.map(e=>e.place).filter(Boolean)).size
 });
 const R={seed,elapsed,engine,full,allMatches,checked,banned,time:stat(ms),other:stat(stats),all:aggreg(E),side:aggreg(side),verified,linkCount,
    fulfilled:E.filter(e=>e.checks?.at(-1)[1]).length,failed:E.filter(e=>e.checks&&e.follow?.includes('失约')).length,
    perYear:count(side.map(e=>e.year)),names:ids.map(name),
    pairs:Object.values(players).filter(p=>p.career.some(t=>t.goals>=7)).map(p=>P[p.id]?.meet.length||0).filter(n=>!n).length,
    families:count(E.filter(e=>e.prev).map(e=>E[e.prev-1].k+'-'+e.k)),bridges:E.filter(e=>e.context).length,stars:Object.values(players).filter(p=>p.career.some(t=>t.goals>=7)).length,sideK:dup(side.map(e=>e.k+'#'+e.answer+'#'+e.effects.map(x=>x.now-x.was).join(','))),outcomes:count(E.filter(e=>e.k==='转会').map(e=>e.follow||'待定')),fault:E.filter(e=>e.fight).length,sideDays:count(side.map(e=>e.year+'/'+e.day)).length,
    top:Object.entries(count(side.map(e=>norm(e,e.lines.at(-1))))).sort((a,b)=>b[1]-a[1]).slice(0,5),
    sampleItems:assets.rows.flatMap(r=>r.items).length,places:Object.values(assets.zones).flat().length};
 console.log('DATA',JSON.stringify(R));
 fs.mkdirSync('results',{recursive:true});
 fs.writeFileSync('results/career.json',JSON.stringify({R,L,ids,players,trace,league}));
 for(const a of ids){
  console.log('CAREER',JSON.stringify([a,name(a),players[a].career]));
  for(const e of E.filter(e=>e.a===a||e.b===a))console.log('ACT',JSON.stringify([a,short(e)]));
 }
 for(const k of ['婚礼','破冰','转会','回礼','兑现','告别']){const e=E.find(q=>q.k===k);if(e)console.log('EXTRA',JSON.stringify([E[e.prev-1],e].filter(Boolean).map(short)))}
}
