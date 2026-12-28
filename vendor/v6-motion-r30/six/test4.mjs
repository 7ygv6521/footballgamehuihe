import {world,advance,gap,depth,dir} from './world.mjs';
import {roles} from './support.mjs';
import {defend} from './defense.mjs';
const report={plays:40,pressure:0,mark:0,both:0,turned:0};
for(let k=0;k<40;k++){
 const w=world(k+1,{shapes:[k%10,k%10]});roles(w);
 const s=k%2,a=1-s,near=k%4<2?10:58,b=w.ball,opp=w.teams[a][10],nine=w.teams[a][9];
 w.own=opp;
 function place(p,x,z){p.x=p.tx=depth(w,s,x);p.z=p.tz=z}
 for(const p of w.teams[a])place(p,65,p.z);
 place(nine,13,32);place(opp,22,near);place(w.teams[s][3],19,29);
 place(w.teams[s][near<30?1:4],24,near+1);
 const receiver=w.teams[a][8];place(receiver,22,68-near);
 const run=(n,change)=>{for(let j=0;j<n;j++){
   if(change){w.own=null;b.z=near+(68-2*near)*j/n;b.vz=(68-2*near)/(n*.02)}
   else{b.x=w.own.x;b.z=w.own.z;b.vz=0}
   defend(w,s);advance(w)
 }};
 run(122,false);
 const pres=w.teams[s].find(p=>p.job==='press'&&gap(p,b)<3);
 const man=w.teams[s].find(p=>p.watch===nine.id&&gap(p,nine)<3.4);
 if(pres)report.pressure++;if(man)report.mark++;if(pres&&man&&man!==pres)report.both++;
 run(105,true);w.own=receiver;run(105,false);
 if(w.teams[s].some(p=>p.job==='press'&&p!==pres&&gap(p,b)<12))report.turned++
}
report.ok=report.pressure>=38&&report.both>=36&&report.turned>=34;
console.log(JSON.stringify(report));