import {PITCH} from './config/pitch.default.js';
import {routeTimeAtT,sampleBallRoute} from './ball-routes.js';

const X=105/PITCH.width,Y=68/PITCH.height;
const gap=(p,q)=>Math.hypot((q.x-p.x)*X,(q.y-p.y)*Y);
const pos=p=>({x:p.x,y:p.y});
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const travel=(a,b,d)=>mix(a,b,Math.min(1,d/Math.max(.0001,gap(a,b))));
const bound=p=>({x:Math.max(.05,Math.min(PITCH.width-.05,p.x)),y:Math.max(.05,Math.min(PITCH.height-.05,p.y))});

// Aim at an observable point of the descending arc. No goal probability,
// future winner or handoff outcome is available here. The same point and
// remaining flight time will be used in the second event.
function meet(e,air,runner,release){
 const header=air.mode==='header',r=e.ballRoute,desired=e.result.receiveSpot||e.target;
 const low=header?1.35:.4,high=header?2.7:1.3;
 let best=null;
 for(let i=167;i<256;i+=2){
  const b=r.table[i];
  if(b.z<low||b.z>high||r.table[i-1].z<b.z||e.rules?.firstCross?.t<=b.t)continue;
  const fraction=routeTimeAtT(r,b.t),available=release+r.duration*fraction;
  const missing=Math.max(0,gap(runner.from,b)-runner.rate*Math.max(0,available-runner.start)-.43);
  const cost=missing*3+gap(b,desired)*.28+Math.abs(b.z-(header?1.88:.87));
  if(!best||cost<best.cost)best={b,fraction,cost};
 }
 if(!best)return;
 const {b,fraction}=best,handoff=Math.max(0,fraction-.25/r.duration);
 Object.assign(air,{contactPoint:{x:b.x,y:b.y,z:b.z},contactT:b.t,contactFraction:fraction,
  handoffFraction:handoff,handoffT:sampleBallRoute(r,handoff).t});
}

function steer(e,runner,target,until,readAt,intention,aerial){
 const {from,p,start,rate,m}=runner;
 const first=Math.min(start,until),turn=Math.min(until,Math.max(first,readAt));
 const path=[pos(from)],segments=[];
 let root=from,arrival=first;
 function leg(goal,at,stop){
  const next=travel(root,bound(goal),rate*Math.max(0,stop-at));
  const d=gap(root,next);
  if(d<.002)return;
  const seconds=d/rate;
  segments.push({path:[pos(root),next],startTime:at,seconds});
  path.push(next);arrival=at+seconds;root=next;
 }
 // Start towards the requested pass. Only correct for scatter after the
 // ball has been in flight long enough to see how it leaves the foot.
 if(turn>first)leg(intention,first,turn);
 if(aerial){
  // Opposite shoulders of a shared contest. Neither runner owns the ball.
  leg({x:target.x+(p.side?1:-1)*.44/X,y:target.y},turn,until);
 }else{
  leg(travel(root,target,Math.max(0,gap(root,target)-.57)),turn,until);
 }
 const to=pos(root);
 Object.assign(m,{from:pos(from),to,path,pathSteps:path.length-1,segments,startTime:first,arrivalTime:arrival,
  presentationCurve:null,presentationPath:null,receivingRun:true});
 p.tx=to.x;p.ty=to.y;
 (e.trace.receivingRuns??=[]).push({id:p.side+'-'+p.num,from:pos(from),to,target:pos(target),
  start:first,readAt:turn,deadline:until,arrival,rate,gap:gap(to,target),aerial});
}

// All movements are installed before the contest. v45PointAt reads these
// segments both for the engine's reach tests and for recorded playback.
export function planReception(e,{movement,performance,nameOf,release,lastSlot}){
 const incoming=e.type==='shoot'&&e.result.aerial;
 if(!incoming&&e.type!=='pass')return;
 const attack=incoming?e.actor:e.result.receiver;
 if(!attack||(!incoming&&attack===e.actor)||!e.initialPositions.has(attack)||attack.role?.includes('门将')||e.result.clearanceKind)return;
 const air=incoming||(!lastSlot&&e.result.loft&&e.v4Aerial);
 const runners=[];
 function add(p,kind){
  if(!p||!e.initialPositions.has(p))return;
  const perf=performance(e,p,'run'),from=e.initialPositions.get(p);
  let m=movement(e,p);
  if(!m){
   m={player:nameOf(p),duty:kind,maxSteps:perf.maxSteps,speed:perf.speed,performance:perf};
   e.trace.movements.push(m);
  }
  const start=incoming?0:(p===attack?0.025:0.085);
  const rate=Math.max(.1,perf.playbackSpeed*Math.min(X,Y));
  runners.push({from,p,m,start,rate});
 }
 add(attack,incoming?'AERIAL_ATTACK':'RECEIVE');
 if(air)for(const q of e.responses)if(q.kind==='AERIAL_DEFEND'&&q.player!==attack)add(q.player,q.kind);
 const kick=release(e);
 if(air&&!incoming)meet(e,air,runners[0],kick);
 const deadline=incoming?kick:kick+e.ballRoute.duration*(air?air.handoffFraction:1);
 const target=air?air.contactPoint:e.flightTarget||e.target;
 const intention=e.result.receiveSpot||e.target;
 for(const r of runners)steer(e,r,target,deadline,incoming?0:kick+.10,intention,!!air);
 if(air&&!incoming)air.approachPlanned=true;
}

// Receiving an ordinary pass early is possible near the destination, even
// when the ball is on the other side of an invisible cell line. Height,
// time, role, technical success and opposition are tested separately.
export function approachWindow(e,point){
 if(e.v4Aerial?.approachPlanned&&point.t<=e.v4Aerial.handoffT)return false;
 const remaining=gap(point,e.flightTarget||e.target);
 return remaining<=Math.min(4.2,Math.max(.6,e.ballRoute.length*.24));
}

export function collectionAtTouch(e,p,point,time,pointAt,canTouch){
 if(e.type!=='pass'||!e.ballFlight||
   !(e.result.winner===p||e.result.intercepter===p))return null;
 const root=pointAt(e,p,time),keeper=!!p.role?.includes('门将');
 if(e.gridPickup){
  if(gap(root,point)>(keeper?1.58:1.03))return null;
 }else if(!canTouch(e,p,point,root,time,'landing',keeper))return null;
 // The winner has already reached the ball. Reserve a short control offset
 // without clamping the body to a grid or awarding a second contest.
 const to=bound({x:point.x+(p.side?1:-1)*.67/X,y:point.y});
 return {root:to,reachable:true,distance:gap(to,point)};
}
