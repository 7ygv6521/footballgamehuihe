import {runRate} from './open-play.js';
import {PITCH} from './config/pitch.default.js';
import {routeTimeAtT,sampleBallRoute} from './ball-routes.js';

const X=105/PITCH.width,Y=68/PITCH.height;
const gap=(p,q)=>Math.hypot((q.x-p.x)*X,(q.y-p.y)*Y);
const pos=p=>({x:p.x,y:p.y});
const mix=(a,b,t)=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
const travel=(a,b,d)=>mix(a,b,Math.min(1,d/Math.max(.0001,gap(a,b))));
const bound=p=>({x:Math.max(.05,Math.min(PITCH.width-.05,p.x)),y:Math.max(.05,Math.min(PITCH.height-.05,p.y))});

// Preserve the selected run direction, but put a through ball where the
// teammate can reasonably arrive. This runs BEFORE scatter or any run dice.
// A straight trajectory gives a conservative flight time (a bend is longer).
export function sizePassLead(e,release,nominalSpeed){
 const r=e.result,p=r.receiver,origin=e.physicalStart;
 if(!p||!['space','feet'].includes(r.mode)||r.restart||r.clearanceKind||
   r.secureOutlet||r.aerial||e.decision?.wholeFlowTerminal)return;
 const from=pos(p),requested=pos(r.receiveSpot||e.target);
 if(!Number.isFinite(from.x+from.y+requested.x+requested.y+nominalSpeed))return;
 const speed=r.deliveryKind?23:r.loft?21:r.mode==='space'?25:18;
 const ratio=r.deliveryKind ? .82 : .78;
 const rate=nominalSpeed*Math.min(X,Y);
 function available(q){
  const d=Math.hypot(q.x-origin.x,q.y-origin.y);
  const seconds=Math.min(1.25,Math.max(.3,d/(speed*(1+ratio)*.75)));
  return rate*(Math.max(0,release-.025)+seconds);
 }
 let aim=r.mode==='feet'?from:requested;
 if(gap(from,aim)>available(aim)){
  // Changing the lead also changes flight time. Solve both together.
  let lo=0,hi=1;
  for(let i=0;i<12;i++){
   const f=(lo+hi)*.5,q=mix(from,requested,f);
   if(gap(from,q)<=available(q))lo=f;
   else hi=f;
  }
  aim=mix(from,requested,lo);
 }
 if(gap(origin,aim)<1.25)return;
 const target=bound(aim);
 e.trace.receivingLead={requested,from,target,rate,plannedDistance:gap(from,requested),
  lead:gap(from,target),budget:available(target),mode:r.mode};
 e.target=target;e.flightTarget={...target};e.end={...target};r.receiveSpot={...target};
}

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
  const turn=Math.min(available,release+.1);
  const read=travel(runner.from,desired,runner.rate*Math.max(0,turn-runner.start));
  const missing=Math.max(0,gap(read,b)-runner.rate*Math.max(0,available-turn)-.43);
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
export function planReception(e,{movement,performance,nameOf,release,lastSlot,willing}){
 const incoming=e.type==='shoot'&&e.result.aerial;
 if(!incoming&&e.type!=='pass')return;
 const attack=incoming?e.actor:e.result.receiver;
 if(!attack||(!incoming&&attack===e.actor)||!e.initialPositions.has(attack)||attack.role?.includes('门将')||e.result.clearanceKind)return;
 let air=incoming||(!lastSlot&&e.result.loft&&e.v4Aerial);
 if(!incoming&&air?.mode==='receive'){e.v4Aerial=null;air=null;}
 const runners=[];
 function add(p,kind){
  if(!p||!e.initialPositions.has(p)||runners.some(r=>r.p===p))return;
  const perf=performance(e,p,'run'),from=e.initialPositions.get(p);
  let m=movement(e,p);
  if(!m){
   m={player:nameOf(p),duty:kind,maxSteps:perf.maxSteps,speed:perf.speed,performance:perf};
   e.trace.movements.push(m);
  }
  const start=incoming?0:(p===attack?0.025:0.085);
  const rate=incoming?.approach?.[p.side+'-'+p.num]?.rate||Math.max(.1,runRate(perf));
  runners.push({from,p,m,start,rate});
 }
 add(attack,incoming?'AERIAL_ATTACK':'RECEIVE');
 if(air)for(const q of e.responses)if(q.kind==='AERIAL_DEFEND'&&q.player!==attack)add(q.player,q.kind);
 if(incoming?.approach)for(const p of e.initialPositions.keys()){
  if(p.side!==e.side&&incoming.approach[p.side+'-'+p.num]?.intent?.selected)add(p,'AERIAL_DEFEND');
 }
 const kick=release(e);
 if(air&&!incoming)meet(e,air,runners[0],kick);
 const intention=e.result.receiveSpot||e.target;
 const run=()=>{
  const deadline=incoming?kick:kick+e.ballRoute.duration*(air?air.handoffFraction:1);
  const target=air?air.contactPoint:e.flightTarget||e.target;
  for(const r of runners)steer(e,r,target,deadline,incoming?0:kick+.10,intention,!!air);
 };
 run();
 if(air&&!incoming){
  air.approachPlanned=true;
  if(!willing||e.decision?.wholeFlowTerminal)return;
  const tail=(air.contactFraction-air.handoffFraction)*e.ballRoute.duration;
  const z=air.contactPoint.z,reach=z>1.05?.56:z>.72?.74:1.03;
  const approach=air.approach={};
  for(const {p,rate,m} of runners){
   const id=p.side+'-'+p.num;
   const remaining=gap(m.to,air.contactPoint);
   const possible=remaining<=tail*rate+reach;
   approach[id]={remaining,rate,possible,intent:possible?willing(e,p,'aerial'):null};
  }
  // Don't invent a shot event if the cross sails beyond all jumpers.
  // Complete this same route and contest the descending/ground ball.
  const ready=Object.values(approach).some(q=>q.intent?.selected);
  e.trace.aerialHandoff={tail,reach,approach,ready};
  if(!ready){
   e.v4Aerial=null;air=null;
   e.trace.receivingRuns.length-=runners.length;
   run();
  }
 }
}

// Receiving an ordinary pass early is possible near the destination, even
// when the ball is on the other side of an invisible cell line. Height,
// time, role, technical success and opposition are tested separately.
export function approachWindow(e,point){
 if(e.v4Aerial?.approachPlanned&&point.t<=e.v4Aerial.handoffT)return false;
 const remaining=gap(point,e.flightTarget||e.target);
 return remaining<=Math.min(4.2,Math.max(.6,e.ballRoute.length*.24));
}

// Stay with an overhit ball during the recovery time that is already in
// the event. Both sides run from their actual point at the end of flight.
// No time is added and no failed control or deflection is re-adjudicated.
export function followLanding(e,{movement,pointAt}){
 const r=e.result;
 if(e.type!=='pass'||r.outcome!=='loose'||!r.receiver||r.passInterceptDeflected||
   r.receiveFailure||r.impactT!==1||!r.landing||e.rules?.firstCross)return;
 const start=e.impactTime,end=Math.min(e.duration,start+e.timeline.config.recover);
 if(!(end>start))return;
 const target=r.landing;
 const options=[];
 for(const p of e.initialPositions.keys()){
  if((p!==r.receiver&&p.side===e.side)||p.role?.includes('门将'))continue;
  const m=movement(e,p);
  const perf=e._performances?.get(p)||m?.performance;
  if(!m||!perf?.playbackSpeed)continue;
  const from=pointAt(e,p,start),distance=gap(from,target);
  if(distance<=1.03)continue;
  const rate=runRate(perf);
  const to=travel(from,bound(target),Math.min(distance-.57,rate*(end-start)));
  if(gap(from,to)<.002)continue;
  const arrival=start+gap(from,to)/rate;
  options.push({p,m,from,to,rate,arrival,distance});
 }
 // The intended receiver and the closest already moving opponent have
 // priority. The rest keep their marking / cover assignments.
 const attack=options.find(q=>q.p===r.receiver);
 const defence=options.filter(q=>q.p.side!==e.side&&q.distance<=q.rate*(end-start)+1.03)
  .sort((a,b)=>a.distance/a.rate-b.distance/b.rate)[0];
 for(const q of [attack,defence]){
  if(!q)continue;
  const {p,m,from,to,rate,arrival}=q;
  const run={from:pos(from),to:pos(to),start,arrival,rate};
  m.landingRun=run;m.to=pos(to);m.arrivalTime=arrival;
  p.tx=to.x;p.ty=to.y;
  const track=e.motion.tracks.get(p);
  if(track){track.to=pos(to);track.moving=true;}
  (e.trace.landingRuns??=[]).push({id:p.side+'-'+p.num,...run,gap:gap(to,target)});
 }
}

export function collectionAtTouch(e,p,point){
 if(e.type!=='pass'||!e.ballFlight||
   !(e.result.winner===p||e.result.intercepter===p))return null;
 // Reach was tested at the time of the contest or physical ground pickup.
 // Never re-test the winner against a different role, clock or grid root.
 const to=bound({x:point.x+(p.side?1:-1)*.67/X,y:point.y});
 return {root:to,reachable:true,distance:gap(to,point)};
}
