import {world,gap,advance,roll,strike,depth} from './world.mjs';
import {roles} from './support.mjs';
import {compete,liveStep} from './contest.mjs';
import {gain} from './onball.mjs';
const report={runs:0,twoSides:0,claimed:0,switched:0,plays:0,contacts:0,passes:0,tackles:0,shots:0};
for(let i=0;i<40;i++){
 const w=world(50+i);roles(w);
 w.ball.x=50;w.ball.z=20+i%25;
 for(const p of w.players){p.x=p.tx=p.s?75:28;p.z=p.tz=3+6*p.i}
 const a=w.by[9],b=w.by[108],c=w.by[7];
 for(const [p,x] of [[a,45],[b,56],[c,42]]){p.x=p.tx=x;p.z=p.tz=w.ball.z}
 compete(w);report.runs++;
 if(w.race[0]&&w.race[1])report.twoSides++;
 if(i%2===0){a.lock=2;c.vx=7}
 for(let j=0;j<175&&!w.own;j++)liveStep(w);
 if(w.own)report.claimed++;if(w.stats.relays)report.switched++;
}
for(let i=0;i<20;i++){
 const w=world(i+1);roles(w);const p=w.by[10];p.x=52;p.z=34;gain(w,p);
 for(let j=0;j<1300;j++){
  liveStep(w);if(w.ball.x<0||w.ball.x>105||w.ball.z<0||w.ball.z>68)break;
  if(w.own&&gap(w.own,w.ball)>1.64)throw Error('remote claim')
 }
 report.plays++;report.contacts+=w.stats.trap||0;report.passes+=w.stats.pass||0;
 report.tackles+=(w.stats.tackle||0)+(w.stats.slide||0);report.shots+=w.stats.shot||0
}
report.moving=0;
for(let i=0;i<20;i++){
 const w=world(200+i);roles(w);
 w.last=w.by[9];strike(w.ball,i%2?105:0,22+i,4+.45*i,i%3?0:3.5);
 for(let j=0;j<300&&!w.own;j++)liveStep(w);
 if(w.own)report.moving++
}
report.ok=report.moving===20&&report.claimed===40&&report.switched>=20&&report.twoSides===40&&report.contacts>20&&report.passes>20&&report.tackles>0;
console.log(JSON.stringify(report));