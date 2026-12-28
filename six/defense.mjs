import {topSpeed,gap,dir,depth,clamp,pos,len} from './world.mjs';
import {go,read} from './support.mjs';
export function arrival(p,q){
 const g=gap(p,q),r=Math.max(g,.001);
 const v=clamp((p.vx*(q.x-p.x)+p.vz*(q.z-p.z))/r,-5,8);
 return g/(.918*topSpeed(p))+Math.min(.46,g*.29)*clamp(1-v*.138,0,1.9)
}
export function defend(w,s){
 const b=w.ball,d=dir(w,s),X=depth(w,s,b.x),z=b.z;
 const goal=pos(w,s,0,34);
 const players=w.teams[s].filter(p=>p.i&&!p.out&&p.lock<=w.t);
 if(!players.length)return;
 const threat=w.own||b;
 const seen={x:clamp(b.x+threat.vx*.27,.5,104.5),z:clamp(b.z+threat.vz*.27,.6,67.4)};
 const cost=p=>arrival(p,seen)-.07*p.pref.xDefense-(p.job==='press'?.36:0)
  +(X<32&&p.x*d>b.x*d+1?.26:0)+(p.back&&X>49?.64:0);
 let lead=players[0],min=cost(lead);
 for(const p of players){const c=cost(p);if(c<min){lead=p;min=c}}
 const posts=w.teams[1-s].filter(p=>p.i&&!p.out&&p!==w.own).map(p=>{
   const x=depth(w,s,p.x),u=Math.abs(p.z-34),attack=Math.max(0,-p.vx*d);
   return {p,x,k:x+u*.39-attack*.51+(gap(p,b)>40?4:0)-p.shoot*.29}
 }).filter(o=>o.x<Math.min(X+17,52)&&o.k<52).sort((a,b)=>a.k-b.k);
 const mark=new Map();
 for(const o of posts){
   const q=o.p;
   let chosen,best=1e4;
   for(const p of players){
    if(p===lead||mark.has(p)||p.front&&o.x>21)continue;
    const c=gap(p,q)-Number(p.watch===q.id)*2.7+(p.back?0:1.3)+.076*Math.abs(q.z-(34+p.lane*20));
    if(c<best){best=c;chosen=p}
   }
   if(chosen&&best<Math.max(14,34-o.x*.27))mark.set(chosen,q)
 }
 // Behind the presser: block the route to goal, without losing a runner.
 const screen={x:seen.x+(goal.x-seen.x)*.22,z:seen.z+(34-seen.z)*.28};
 let cover=null,low=1e3;
 for(const p of players)if(p!==lead&&!mark.has(p)&&X<60){
   const c=gap(p,screen)-(p.job==='screen'?3:0)+(p.front?4:0);
   if(c<low){low=c;cover=p}
 }
 const pivot=depth(w,s,w.center?.x??b.x);
 const line=clamp(Math.min(pivot,X+4)-16,6,51);
 for(const p of players){
  if(p.next>w.t)continue;
  const q=mark.get(p),r=gap(p,b),close=p===lead||q&&gap(p,q)<7;
  read(w,p,close?.135:r<19?.245:.49);
  p.watch=q?.id||0;
  if(p===lead){
    const step=clamp(gap(seen,goal),.1,100);
    const carrier=w.own;
    const vulnerable=carrier&&(gap(b,carrier)>.76||carrier.pending&&w.t-carrier.since>1.7||carrier.vx*d < -4.4&&X<40);
    const screenOnly=X>27&&carrier&&!vulnerable&&r>1.05;
    const buffer=screenOnly?clamp(1.82+(X-40)*.021-.12*p.pref.xDefense,1.45,3.05):X>48&&r>4?2.1:r<3?.4:Math.min(2.5,r*.112);
    const v=screenOnly?clamp(2+.64*r,2.4,X>64?4.8:7.55):X>67&&r>3?3.7:r<1.5?5.7:X>42?6.25:8.8;
    go(p,{x:seen.x+(goal.x-seen.x)*buffer/step,z:seen.z+(34-seen.z)*buffer/step},v,'press')
  }else if(q){
    const g=Math.max(.2,gap(q,goal)),offset=g<19?1.5:g<32?2.15:3.4;
    const x=q.x+(goal.x-q.x)/g*offset+q.vx*.19;
    const zz=q.z+(34-q.z)/g*offset+q.vz*.22;
    go(p,{x,z:zz},g<26?8.55:Math.min(7.4,1.6+gap(p,q)*.38),'mark')
  }else if(p===cover)go(p,screen,8.1,'screen');
  else{
    const rest=p.front&&X>19;
    const tx=rest?clamp(pivot+8+p.pref.xRun*1.5,40,79):p.back?line+(p.wide?1.9:0):clamp(pivot-3+5*p.band,10,66);
    const tz=34+(p.lane||0)*(p.back?16:18)+(z-34)*(p.back?.32:.39);
    go(p,pos(w,s,tx,clamp(tz,5,63)),depth(w,s,p.x)>tx+3?8.5:5.6,rest?'outlet':'cover')
  }
 }
}
