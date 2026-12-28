import assert from 'node:assert/strict';
import {record,createTape} from './tape.mjs';
import {fixtures} from './menu.mjs';
for(const [n,seed,times] of [[1,5102,[41.68,191.9]],[2,5126,[69.64]],[3,5113,[335.02]],[2,5182,[]]]){
 const tape=createTape(record(seed,fixtures[n-1]));
 assert.deepEqual(tape.goals.map(g=>+g.finish.toFixed(2)),times);
 if(seed===5182)assert(tape.events.some(e=>e.type==='foul'&&e.id===3&&e.victim===102&&Math.abs(e.time-427.30)<.005));
 for(const wh of tape.events.filter(e=>e.type==='foul')){
  for(const delta of [1.195,1.2,1.205,1.21]){
   const first=tape.sample(wh.time+delta-.002),last=tape.sample(wh.time+delta+.002);
   if(first.cut!==wh.cut||last.cut!==first.cut)continue;
   const a=first.p[wh.id],b=last.p[wh.id];
   assert(Math.hypot(a.x-b.x,a.z-b.z)<.064,'Whistle offset released in frame '+wh.frame);
  }
 }
 for(const launch of tape.events.filter(e=>e.restart&&e.restart!=='throw'&&['pass','shot','clear'].includes(e.type))){
  const t=launch.time,f=tape.sample(t),b=tape.ballAt(t+.04);
  const angle=Math.atan2(b[0]-launch.x,b[2]-launch.z);
  assert(Math.cos(f.p[launch.id].yaw-angle)>.99,'reverse kick '+seed+' '+t);
  let prev=f;
  for(let j=1;j<=128;j++){
    const next=tape.sample(t+j*.005);
    if(next.cut!==f.cut)break;
    const d=next.p[launch.id].yaw-prev.p[launch.id].yaw;
    assert(Math.cos(d)>.96,'abrupt turn '+seed+' '+t+' '+j);
    prev=next
  }
 }
 console.log('REFERENCE',seed,tape.score,times)
}
for(const [n,seed,id] of [[1,5201,5],[3,5213,106]]){
 const c=createTape(record(seed,fixtures[n-1])),red=c.events.find(e=>e.type==='red'&&e.id===id);
 assert(red);
 const t=red.time;
 for(const delta of [0,.16,.42,.89,1.11]){
  const f=c.sample(t+delta);
  assert.equal(f.card,"red");assert.equal(f.focus,id);assert(f.p[id]);
 }
 assert(!c.sample(t+1.25).p[id]);
 console.log("CARD",seed,id,t)
}
