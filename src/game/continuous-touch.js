import {runRate} from './open-play.js';
// Eligibility is decided in pitch metres before the contest die is drawn.
// There is no information about the winner in this module.
import {shapeAt} from './defence/continuous-shape.js';
import {PITCH} from './config/pitch.default.js';
const X=105/PITCH.width,Y=68/PITCH.height;
const distance=(p,q)=>Math.hypot((p.x-q.x)*X,(p.y-q.y)*Y);
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
function approach(a,b,ratio){return {x:a.x+(b.x-a.x)*ratio,y:a.y+(b.y-a.y)*ratio}}
export function canTouch(e,p,point,root,time,phase,keeper){
 if(!root||!point||!Number.isFinite(time)||time<0)return false;
 const from=e.initialPositions?.get(p)||root;
 const height=point.z||0;
 const gap=distance(root,point);
 // The goalkeeper's special dive window is checked separately in runtime.
 if(keeper&&e.type==='shoot'&&['flight','claim'].includes(phase))return true;
 const distanceToBall=distance(from,point),flight=phase==='flight';
 const intended=p===e.result.receiver||phase==='aerial'&&p===e.actor;
 const defending=e.side!==p.side;
 const reach=keeper?1.58:height>1.05?.56:height>.72?.74:1.03;
 const stamina=clamp((p.currentStamina??100)/100,0,1);
 const sprint=(6.25+.32*clamp(p.running??5,1,10))*(.77+.23*stamina);
 // In the event clock a normal stride is compressed. Moving to an actual
 // preplanned position uses the speed sampled at decision time. A late
 // change of direction has a smaller allowance than a full sprint.
 const perf=e._performances?.get(p);
 const budget=perf?runRate(perf):sprint;
 const dt=Math.max(0,time-(intended?.025:.085));
 const paid=distance(from,root);
 const spare=Math.max(0,budget*dt-paid);
 const adjustment=Math.min(intended?3.25:defending&&e.type==='shoot'?1.45:1.75,spare,sprint*dt*.92);
 if(distanceToBall>reach+budget*time+.03||gap>reach+adjustment)return false;
 return true
}
// Bind the chosen contact to the nominated player's run at the same time
// as the ball. Keep both original action endpoints across seamless cuts.
export function commitTouch(e){
 const r=e.result;
 if(e.pitchContact!==undefined)return;
 e.pitchContact=null;
 if(e.type!=='pass'&&e.type!=='shoot')return;
 const pickup=e.type==='pass'&&!e.v444LongPassBlocker?e.gridPickup:null;
 const p=pickup?.owner||(r.outcome==='blocked'?r.blocker:e.v444LongPassBlocker||
   (r.outcome==='intercept'?r.intercepter:r.outcome==='complete'?r.winner:null));
 const t=pickup?.time??e.impactTime,q=pickup?.point||r.impactPoint;
 if(!p||!q||!e.initialPositions?.has(p)||!Number.isFinite(t)||t<=0)return;
 const from=e.initialPositions.get(p);
 const gap=distance(from,q),height=q.z||0,reach=height>1.05?.34:.65;
 const goal=approach(from,q,Math.max(0,1-reach/Math.max(.001,gap)));
 const key=p.side*100+p.num;
 const time=Math.min(t,e.duration);
 const interval=Math.min(time,Math.max(.16,distance(from,goal)/Math.max(.1,runRate(e._performances?.get(p)||{playbackSpeed:9}))));
 const planned=e.shapePaths?.get(p.side+'-'+p.num);
 const followed=planned&&distance(shapeAt(planned,time),q)<=1.04?planned:null;
 e.pitchContact={from,goal,time,p,start:Math.max(0,time-interval),followed};
 e.pitchTrace={player:key,at:time,x:goal.x*X,z:goal.y*Y,point:[q.x*X,q.y*Y],gap:distance(goal,q),kind:r.outcome};
}
export function syncTouch(e){
 commitTouch(e);
 const m=e.pitchContact;if(!m)return;
 // A pass can have two physical anchors: the defender who deflects it
 // and a different runner who collects it. Preserve both clocks.
 const second=e.gridPickup;
 if(e.v444LongPassBlocker&&second&&second.owner!==m.p){
  const q=second.owner,root=second.frozenRoots.get(q).to;
  const t=e.elapsed,at=second.time;
  // The legality check used this pre-baked point, not the refitted
  // terminal animation. Rejoin it continuously through the rebound.
  const k=clamp((t-m.time)/Math.max(.001,at-m.time),0,1);
  const f=k*k*(3-2*k)*clamp(1-(t-at)/Math.max(.08,e.duration-at),0,1);
  q.x+=(root.x-q.x)*f;q.y+=(root.y-q.y)*f;
 }
 const {p,goal,from,start,time}=m,t=e.elapsed;
 if(m.followed&&t<=time){
  const at=shapeAt(m.followed,t),end=shapeAt(m.followed,time),u=clamp((t-time+.16)/Math.min(.16,Math.max(.001,time)),0,1);
  p.x=at.x+(goal.x-end.x)*u;p.y=at.y+(goal.y-end.y)*u;return
 }
 const u=clamp((t-start)/Math.max(.001,time-start),0,1);
 // Blend through the recorded planned direction up to approach, without
 // waiting for unrelated players. At contact the anchor is exact.
 const v=clamp(t/Math.max(.001,time),0,1);
 const w=t<=time?v*v*(3-2*v):1-clamp((t-time)/Math.max(.18,e.duration-time),0,1);
 const target=approach(from,goal,.72*v+.28*u);
 p.x+=(target.x-p.x)*w;p.y+=(target.y-p.y)*w;
}
