import {match,tick} from './rules.mjs';
import {gain} from './onball.mjs';
import {gap,R} from './world.mjs';
const report={edges:0,splits:0,saved:0,pinned:0};
for(let n=0;n<40;n++){
 const w=match(n+9),p=w.by[n%2?10:110],b=w.ball;
 for(const q of w.players)q.out=p!==q;
 w.phase='open';w.resume=null;
 const location=n%4;
 b.x=location<2?48:location===2?-.06:105.06;
 b.z=location>=2?21:location===0?-.06:68.06;
 p.tx=p.x=Math.min(104.59,Math.max(.41,b.x));
 p.tz=p.z=Math.min(67.53,Math.max(.47,b.z));gain(w,p);
 for(let j=0;j<170&&w.phase==='open';j++)tick(w);
 if(w.stats.drive||w.stats.shot||w.stats.pass||w.phase==='dead')report.edges++
}
for(let n=0;n<20;n++){
 const w=match(n+10),p=w.by[10],q=w.by[110],b=w.ball;
 w.phase='open';w.resume=null;
 const lay=(o,x,z)=>Object.assign(o,{x,z,tx:x,tz:z});
 lay(p,53,34);lay(q,54.2,34);lay(b,53.4,34);gain(w,p);b.x=54;
 p.lastContact=-.6;p.next=2;p.lock=1;
 for(let j=0;j<4;j++)tick(w);
 if(w.stats.loose&&w.own===q)report.splits++
}
for(let n=0;n<20;n++){
 const w=match(n+20),p=w.by[9],b=w.ball;
 w.phase='open';w.resume=null;Object.assign(p,{x:48,z:35,tx:48,tz:35});Object.assign(b,{x:47.71,z:34.74});
 gain(w,p);p.next=12;p.lastContact=-1.7;
 tick(w);if(w.stats.escapes&&Math.hypot(b.vx,b.vz)>1&&gap(p,b)<.8)report.pinned++
}
for(let n=0;n<20;n++){
 const w=match(n+42),p=w.by[10],g=w.by[101];
 w.phase='open';w.last=g;w.deflected=p;
 Object.assign(w.ball,{x:105.3,z:34,y:R});
 w.outside(w,104.9,34,R);
 if(w.score[0]===1&&w.log.at(-1).type==='goal'&&!w.log.at(-1).ownGoal&&w.log.at(-1).id===10)report.saved++
}
report.ok=report.edges===40&&report.splits===20&&report.pinned===20&&report.saved===20;
console.log(JSON.stringify(report));