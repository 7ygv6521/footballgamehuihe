import {world,advance,dir,gap,depth} from './world.mjs';
import {roles,support} from './support.mjs';
const report={plays:0,box:0,distinct:0,covered:0,wing:0};
for(let i=0;i<40;i++){
 const s=i%2,w=world(i+1,{shapes:[Math.floor(i/4),Math.floor(i/4)]});roles(w);
 const wing=w.teams[s][9];w.own=wing;
 for(const p of w.players){
  p.x=depth(w,s,p.s===s?32+42*(p.band||0):p.i?99:103);p.tx=p.x;p.tz=p.z;
 }
 wing.z=i%4<2?6:62;
 for(let j=0;j<280;j++){
   w.ball.z=wing.z;w.ball.x=wing.x=wing.tx=depth(w,s,69+j*.109);
   support(w,s);advance(w)
 }
 const a=w.teams[s].filter(p=>p!==wing&&p.i);
 const box=a.filter(p=>depth(w,s,p.x)>88.5&&Math.abs(p.z-34)<20.16);
 report.plays++;
 if(box.length>=2)report.box++;
 if(box.some(p=>box.some(q=>q!==p&&gap(p,q)>5)))report.distinct++;
 if(a.filter(p=>p.back&&depth(w,s,p.x)<79).length>=2)report.covered++;
 if(a.some(p=>p.job==='width'||p.job==='support'))report.wing++
}
report.reassigned=0;
for(let s=0;s<2;s++){
 const w=world(s+1);roles(w);w.own=w.teams[s][11];w.ball.x=depth(w,s,75);w.ball.z=4;
 for(let i=0;i<45;i++){support(w,s);advance(w)}
 const a=w.teams[s].find(p=>p.job==='near-post');
 w.ball.x=52;w.ball.z=33;
 for(let i=0;i<45;i++){support(w,s);advance(w)}
 if(a&&a.job!=='near-post')report.reassigned++
}
report.ok=report.reassigned===2&&report.box>=36&&report.distinct>=34&&report.covered===40;
console.log(JSON.stringify(report));