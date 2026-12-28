// All distances here are pitch metres. Sharing a tactical cell does not
// indicate contact. Close runners yield a shoulder, keeping their destination.
import {PITCH} from './config/pitch.default.js';
const X=105/PITCH.width,Y=68/PITCH.height;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function clearBodies(e,teams){
 if(e.v434Preparation||e.v445Static||e.duration<=0)return;
 const a=teams.flat(),owner=e.gridPickup?.owner||e.v437Collection?.owner||e.motion?.owner;
 // Contact anchors belong to the contest. Do not displace a live participant.
 const pinned=new Set([owner,e.actor,e.pitchContact?.p,e.result?.blocker,e.contact?.challenger,e.contact?.helper]);
 const weight=p=>pinned.has(p)?0:1;
 const time=Math.max(0,e.elapsed);
 const roots=a.map(p=>({p,x:p.x*X,y:p.y*Y}));
 const touched=new Set();
 for(let k=0;k<6;k++){
  let any=false;
  for(let i=0;i<roots.length;i++)for(let j=0;j<i;j++){
   const u=roots[i],v=roots[j],dx=u.x-v.x,dy=u.y-v.y;
   if(Math.abs(dx)>.68||Math.abs(dy)>.68)continue;
   const d=Math.hypot(dx,dy),wu=weight(u.p),wv=weight(v.p),sum=wu+wv;
   if(d>=.68||!sum)continue;
   const tx=d>.0001?dx/d:0,ty=d>.0001?dy/d:1;
   const move=(b,m)=>{if(!m)return;
    b.x=clamp(b.x+tx*m,.03,104.97);b.y=clamp(b.y+ty*m,.03,67.97);
    touched.add(b)
   };
   move(u,(.68-d)*wu/sum);move(v,-(.68-d)*wv/sum);
   any=true
  }
  if(!any)break
 }
 const f=clamp(time/.13,0,1);
 for(const b of touched){
  const p=b.p;
  p.x+=(b.x/X-p.x)*f;p.y+=(b.y/Y-p.y)*f;
  if(time>=e.duration){p.tx=p.x;p.ty=p.y}
 }
 if(time>=e.duration&&touched.size)(e.pitchProbes??={}).clearance=touched.size
}
// Plan from the actual feet in pitch metres. A departing body blocks the
// route only while the runner and that body occupy it at the same time.
export function carryLane(e,teams,p,a,b,perf,seconds,memory){
 const tx=(b.x-a.x)*X,ty=(b.y-a.y)*Y,dist=Math.hypot(tx,ty);
 if(dist<.15)return null;
 const rate=runRate(perf),start={x:a.x*X,y:a.y*Y};
 const bodies=[];
 for(const q of teams.flat()){
  if(q===p)continue;
  const pt=e.initialPositions.get(q),x=pt.x*X,y=pt.y*Y;
  if(Math.hypot(x-start.x,y-start.y)>seconds*rate+4)continue;
  const prior=memory?.[q.side+'-'+q.num];
  const k=prior&&Math.hypot(x-prior.at.x,y-prior.at.y)<1.25?Math.min(.23,2.3/Math.max(.01,prior.speed)):0;
  bodies.push({x,y,vx:k?prior.vx:0,vy:k?prior.vy:0,until:k})
 }
 const edge=(x,v,max)=>v>0?(max-.15-x)/v:v<0?(.15-x)/v:Infinity;
 const desired=Math.atan2(ty,tx);
 let best;
 // Try glancing runs within the player's chosen direction. A dribble
 // still invites the tackle. No opponent roll or execution result is read.
 for(const turn of [0,.16,-.16,.32,-.32,.48,-.48]){
  const ux=Math.cos(desired+turn),uy=Math.sin(desired+turn);
  let length=Math.min(seconds*rate,edge(start.x,ux,105),edge(start.y,uy,68));
  if(length<=0)continue;
  for(const other of bodies){
   const {x,y,vx,vy,until}=other;
   const check=(lo,hi,ox,oy,wx,wy)=>{
    hi=Math.min(hi,length/rate);if(hi<=lo)return;
    const dx=ox-start.x,dy=oy-start.y,rx=wx-ux*rate,ry=wy-uy*rate;
    const vv=rx*rx+ry*ry,proj=dx*rx+dy*ry,delta=proj*proj-vv*(dx*dx+dy*dy-.86*.86);
    if(vv<.000001||delta<=0||proj+vv*lo>=0)return;
    const t=Math.max(lo,(-proj-Math.sqrt(delta))/vv);
    if(t<hi)length=Math.min(length,t*rate)
   };
   if(until)check(0,until,x,y,vx,vy);
   check(until,seconds,x+vx*until,y+vy*until,0,0);
  }
  const adjust=e.result.moveIntent==='dribble'?1.18:.75;
  const score=length*Math.cos(turn)-rate*seconds*Math.abs(turn)*adjust;
  if(!best||score>best.score){
   const point={x:a.x+length*ux/X,y:a.y+length*uy/Y};
   best={point,score,turn,length,worldSpeed:rate*Math.hypot(ux/X,uy/Y)}
  }
  if(!turn&&length>=rate*seconds-.01)break
 }
 return best
}
// One shared clock. The event timeline already includes playback compression.
// Work in metres per event-second until the renderer retimes the entire play.
export const pitchDistance=(a,b)=>Math.hypot((b.x-a.x)*X,(b.y-a.y)*Y);
export const runRate=perf=>perf.pitchRate??perf.playbackSpeed*Math.min(X,Y);
// Same units for selecting, moving and settling either loose-ball chaser.
// Quantize only below simulation accuracy so exact quarter-second ties
// are invariant under rotations of the same play.
export const compareApproach=(d1,d2,a,b)=>Math.round(d1*1e7)-Math.round(d2*1e7)||a.side-b.side||a.num-b.num;
export function chaseSeconds(from,end,perf){
 const t=pitchDistance(from,end)/Math.max(.001,runRate(perf));
 return Math.max(.12,Math.round(t*1e8)/1e8);
}
export const along=(perf,a,b)=>runRate(perf)*Math.hypot(b.x-a.x,b.y-a.y)/Math.max(.000001,pitchDistance(a,b));

// Contact in metres at the time the carrier is there. A challenge never
// delays the dribbler. A runner facing the other way needs time to turn.
export function meetAt(p,root,q,time,perf,ready=p.recoverFor||0){
 const dx=(root.x-q.x)*X,dy=(root.y-q.y)*Y,d=Math.hypot(dx,dy);
 if(d<.001||time<.055)return null;
 const body=Math.min(d,1.26),cost=d-body;
 const h=p.runHeading;
 const dot=h?clamp(-(dx*h.x+dy*h.y)/d,-1,1):0;
 // Only an already aligned runner has full approach speed. A defender
 // starting from rest must first react and plant the lead foot.
 const delay=Math.max(ready,cost<.16?.09:.16+(1-dot)*.105);
 const pace=h?.68+.20*dot:.61;
 const arrival=delay+cost/(pace*runRate(perf));
 if(arrival>time+.0001)return null;
 const at=r=>({x:q.x+dx*r/(d*X),y:q.y+dy*r/(d*Y)});
 const b=at(body);
 return {a:{...q},b,point:at(body*.53),time,arrival,distance:Math.hypot(b.x-q.x,b.y-q.y),delay};
}
export function advanceDefence(e,teams,round){
 const cleared=e.rules?.verdict||e.result?.restart||e.v434Preparation||e.type==='preparation';
 const attempts=e.trace?.tackleAllowance?.attempts||[];
 const stats=e.pitchProbes;
 for(const p of teams.flat()){
  const a=e.initialPositions?.get(p);
  if(!a||cleared){delete p.runHeading;delete p.recoverFor;delete p.lastContest;continue}
  const d=pitchDistance(a,p);
  p.runHeading=d>.55?{x:(p.x-a.x)*X/d,y:(p.y-a.y)*Y/d}:null;
  const rest=Math.max(0,(p.recoverFor||0)-e.duration);
  const challenge=attempts.find(t=>t.side===p.side&&t.num===p.num);
  if(!challenge){p.recoverFor=rest;continue}
  if(stats&&p.lastContest===round)stats.returned=(stats.returned||0)+1;
  p.lastContest=round;
  const time=e.contact.time;
  const left=Math.max(0,e.duration-time);
  p.recoverFor=Math.max(0,(challenge.slide?.89:.39)-left);
 }
}
