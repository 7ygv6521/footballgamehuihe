import {world,gap,advance,roll} from './world.mjs';
import {gain,control} from './onball.mjs';
const report={seeds:20,open:0,pass:0,shoot:0,firstTouch:0,maxLead:0};
for(let k=1;k<=20;k++)for(const kind of ['open','pass','shoot']){
 const w=world(k),p=w.by[10];for(const a of w.players)a.out=a!==p;
 p.x=kind==='shoot'?94:33;p.z=34;Object.assign(w.ball,{x:p.x+.47,z:34});gain(w,p);
 for(let j=0;j<165&&w.own;j++){
  if(j===41&&kind==='pass'){
   Object.assign(w.by[9],{x:p.x+10,z:24,out:false});Object.assign(w.by[102],{x:p.x+1.6,z:34,out:false});
   for(const n of [9,102]){const q=w.by[n];q.tx=q.x;q.tz=q.z}
  }
  control(w,p);advance(w);roll(w.ball);
  if(w.own)report.maxLead=Math.max(report.maxLead,gap(w.ball,p))
 }
 if(w.log.some(e=>e.type==='drive'))report.firstTouch++;
 if(kind==='open'&&p.x>44)report.open++;
 if(kind==='pass'&&w.log.some(e=>e.type==='pass'))report.pass++;
 if(kind==='shoot'&&w.log.some(e=>e.type==='shot'))report.shoot++
}
report.cancelled=0;
for(let seed=0;seed<20;seed++){
 const w=world(seed),p=w.by[9];for(const q of w.players)q.out=true;
 Object.assign(p,{out:false,x:53,z:32,idea:{type:'pass'},pending:{type:'pass',at:.25},next:0,since:0,touch:1});
 Object.assign(w.ball,{x:53.44,z:32});w.own=p;control(w,p);
 if(!p.pending&&p.idea.type==='carry')report.cancelled++
}
report.ok=report.cancelled===20&&report.open===20&&report.shoot===20&&report.pass>=18&&report.maxLead<2;
console.log(JSON.stringify(report));
