import {sampleAtomicClip} from '../../../src/animation-atomic/clip-runtime.js';
import {POSES as LEGACY_POSES} from '../../../public/animation-v4/legacy-actions.js';
import {sampleFootballPose} from '../football-actions.js';
import {STRIDE_SECONDS} from './atomic-actions.js';

// Only basic-tab clips 1–23 may provide match body poses. Match settlement
// owns all movement paths, ball positions, contact points and possession.
const clamp=x=>Math.max(0,Math.min(1,Number.isFinite(x)?x:0));
const keeper=p=>!!p?.role?.includes('门将');
const moving=(p,m)=>Math.hypot((m.point?.x??p.x)-(p.tx??p.x),(m.point?.y??p.y)-(p.ty??p.y))>.05||['run','carry_a','carry_b'].includes(m.pose);
function blendRunPose(a,b,weight){
 const result={...a};
 for(const key of ['lean','shift','lift','lag','head','sway','slideFoot','shiftX','shiftY','headX'])
  if(Number.isFinite(a?.[key])||Number.isFinite(b?.[key]))result[key]=(a?.[key]||0)*(1-weight)+(b?.[key]||0)*weight;
 if(a?.squash||b?.squash)result.squash=[0,1].map(i=>(a?.squash?.[i]??1)*(1-weight)+(b?.squash?.[i]??1)*weight);
 return result;
}
function clock(time,event,contactFraction=.46,contactAt=event.releaseTime){
 const duration=Math.max(.01,event.duration||1),contact=contactAt;
 if(!Number.isFinite(contact)||contact<=0||contact>=duration)return clamp(time/duration);
 return time<=contact?contactFraction*clamp(time/contact):contactFraction+(1-contactFraction)*clamp((time-contact)/(duration-contact));
}
function choose(event,player,time,motion){
 if(event.v434Preparation)return moving(player,motion)?['run','kept']:null;
 const r=event.result||{},actor=player===event.actor;
 const scene=event.decision?.chainIntent?.sceneId||event.trace?.highlight?.selectedId;
 const personal={C01:'rainbow',A01:'splitDribble',C02:'jumpSlide'}[scene];
 const defenderId=event.trace?.highlight?.stagedSequence?.defenderId||event.trace?.highlight?.scene?.opponentId;
 if(personal&&(actor||defenderId===player.side+'-'+player.num)){
  const success=event.motion?.owner===event.actor||r.outcome==='kept';
  return [personal,success?'kept':'lost',actor?'actor':'defender'];
 }
 if(actor&&event.type==='shoot'){
  if(r.followup)return ['oneTouch','shot'];
  if(r.aerial?.mode==='header'||r.aerialMode==='header')return ['header',r.outcome==='aerial_defended'?'defend':'attack'];
  if(r.aerial?.mode==='volley'||r.aerialMode==='volley')return ['volley',r.outcome==='aerial_miss'?'miss':'shot'];
  return ['shoot',['goal','wide','high','saved','blocked'].includes(r.outcome)?r.outcome:'wide'];
 }
 if(actor&&event.type==='pass'){
  if(r.wallPhase==='return')return ['oneTouch','pass'];
  if(r.clearanceKind)return ['clearance',r.clearanceKind==='touchline'?'out':'far'];
  if(r.tacticalIntent==='cross'||r.deliveryKind==='cross')return ['cross',r.outcome==='complete'?'accurate':'misplaced'];
  if(r.loft)return ['loftPass',r.outcome==='complete'?'accurate':'misplaced'];
  return ['pass',r.outcome==='intercept'?'intercepted':r.outcome==='complete'?'kept':'misplaced'];
 }
 if(actor&&event.type==='carry'){
  if(r.feint)return ['feint',r.outcome==='kept'?'kept':'lost'];
  return ['carry','kept'];
 }
 if(event.type==='shoot'&&keeper(player)&&player.side!==event.side){
  return ['keeperHands',r.outcome==='saved'?(r.caught?'save':'punch'):'open'];
 }
 if(event.type==='shoot'&&player===r.blocker)return ['block',r.outcome==='blocked'?'blocked':'miss'];
 if(event.type==='pass'&&(player===r.intercepter||r.outcome==='intercept'&&player===event.motion?.owner))return ['intercept','control'];
 if(r.aerialAttempt&&event.responses?.some(x=>x.player===player&&x.kind==='AERIAL_DEFEND'))return ['header',r.aerialAttempt.winner?.startsWith?.((player.side?'对手':'我方')+player.num+'号')?'defend':'miss'];
 if(event.type==='pass'&&player===r.receiver){
  if(r.loft)return ['aerialReceive',r.outcome==='complete'?'controlled':'miss'];
  if(event.motion?.flowReceive&&r.outcome==='complete')return ['leadReceive','forward'];
  return ['receive','kept'];
 }
 if(event.contact?.challenger===player){
  if(r.slide)return ['slide',r.outcome==='tackled'?'win':r.outcome==='loose'?'loose':'miss'];
  return ['poke',r.outcome==='tackled'?'win':r.outcome==='loose'?'loose':'miss'];
 }
 if(actor&&['duel','tackle'].includes(event.type))return ['tackle',r.outcome==='loose'?'loose':event.motion?.owner===player?'kept':'miss'];
 if(event.type==='scramble'&&player===r.winner)return ['looseBall',player.side===0?'blue':'red'];
 if(event.responses?.some(x=>x.player===player&&['PRESS','CHALLENGE'].includes(x.kind)))return ['press','kept'];
 const path=event.trace?.movements?.find(x=>x.playerId===player.side+'-'+player.num)?.path;
 if(path?.length>=3){for(let i=2;i<path.length;i++){
  const a={x:path[i-1].x-path[i-2].x,y:path[i-1].y-path[i-2].y},b={x:path[i].x-path[i-1].x,y:path[i].y-path[i-1].y};
  if(a.x*b.x+a.y*b.y<-.2*Math.hypot(a.x,a.y)*Math.hypot(b.x,b.y))return ['turn',b.x<0?'left':'right'];
 }}
 const offBall=event.trace?.movements?.find(m=>m.playerId===player.side+'-'+player.num&&m.ordinaryOffBall&&m.pathSteps);
 // A distant logical destination is not evidence of current screen motion.
 // The runner may still be waiting for a cue or have already stopped.
 if(offBall&&(time<(offBall.startTime||0)||time>=(offBall.arrivalTime||0)))return null;
 if(offBall||moving(player,motion)){
  const controlsNow=time<(event.impactTime??event.duration)
   ?event.motion?.initialCarrier===player
   :event.motion?.owner===player;
  return [controlsNow?'carry':'run','kept'];
 }
 return null;
}
const focalJockeyCache=new WeakMap();
function getFocalJockeyId(event){
 if(focalJockeyCache.has(event))return focalJockeyCache.get(event);
 let bestId=null,bestDist=7.5;
 const start=event.start;
 if(start&&event.initialPositions instanceof Map){
  for(const [p,pt] of event.initialPositions){
   if(!p||p.side===event.side||keeper(p)||p===event.contact?.challenger)continue;
   const d=Math.hypot(pt.x-start.x,pt.y-start.y);
   if(d<bestDist){bestDist=d;bestId=`${p.side}-${p.num}`;}
  }
 }
 focalJockeyCache.set(event,bestId);
 return bestId;
}
function estimateLiveBallPoint(event,time,fallback){
 const rel=event.releaseTime||0,imp=event.impactTime||0;
 if(time<rel)return event.start||fallback;
 if(time<imp&&event.ballRoute?.from&&event.ballRoute?.to){
  const u=clamp((time-rel)/Math.max(.05,imp-rel));
  return {x:event.ballRoute.from.x+(event.ballRoute.to.x-event.ballRoute.from.x)*u,y:event.ballRoute.from.y+(event.ballRoute.to.y-event.ballRoute.from.y)*u};
 }
 return event.result?.landing||event.end||event.target||fallback;
}
export function sampleIdleReadyPose(player,_clockSec,faceX=null){
 const dirFace=Number.isFinite(faceX)&&Math.abs(faceX)>.08?Math.sign(faceX):(player.side===0?1:-1);
 return {lean:0,shift:0,lift:0,lag:0,head:0,sway:0,slideFoot:0,bodyFaceX:dirFace};
}
export function applyMatchAtomicPose(event,player,time,motion){
 if(!event)return {...motion,clip:null};
 const selection=choose(event,player,time,motion);
 if(!selection){
  const pid=`${player.side}-${player.num}`;
  const pt=motion.point||{x:player.x||58,y:player.y||40};
  const ballPt=estimateLiveBallPoint(event,time,pt);
  const distBall=Math.hypot((ballPt?.x??pt.x)-pt.x,(ballPt?.y??pt.y)-pt.y);
  const wantFace=Math.abs((ballPt?.x??pt.x)-pt.x)>1.2?Math.sign(ballPt.x-pt.x):(player.side===0?1:-1);
  const entryDir=event.playbackEntryDirections?.get(player)?.x;
  const entryFace=Number.isFinite(entryDir)&&Math.abs(entryDir)>.08?Math.sign(entryDir):wantFace;
  // Idea 2: distance-staggered gaze turn (near players turn in ~0.06s, far players ~0.32s)
  const turnDelay=Math.min(.34,.05+distBall*.0045);
  let faceX=time<turnDelay?entryFace:wantFace;
  let lean=0,shift=0;
  // Idea 1: 0.18s post-run deceleration settle right after arrival, then 100% still
  const offBall=event.trace?.movements?.find(m=>m.playerId===pid&&m.ordinaryOffBall&&m.pathSteps);
  if(offBall&&Number.isFinite(offBall.arrivalTime)&&time>=offBall.arrivalTime&&time<offBall.arrivalTime+.18){
   const u=(time-offBall.arrivalTime)/.18,decel=(1-u)*(1-u);
   const segDx=offBall.path?.length>=2?(offBall.path.at(-1).x-offBall.path.at(-2).x):0;
   if(Math.abs(segDx)>.1)faceX=Math.sign(segDx);
   lean=7.2*decel;
   shift=.045*decel;
  }else if(pid===getFocalJockeyId(event)){
   // Idea 3: at most ONE closest pressing defender holds a steady, grounded jockey lean (zero bounce)
   lean=4.2;
   faceX=wantFace;
  }
  const screenDir={x:faceX,y:0};
  return {
   ...motion,
   facing:faceX,
   direction:screenDir,
   screenDirection:screenDir,
   pose:{lean,shift,lift:0,lag:0,head:0,sway:0,slideFoot:0,bodyFaceX:faceX},
   activeAnimation:null,clip:null,atomicAction:null,keeperHands:keeper(player)?'open':null
  };
 }
 const [action,outcome,role='actor']=selection;
 const atImpact=['receive','leadReceive','aerialReceive','intercept','block','poke','slide','tackle','looseBall','keeperHands'].includes(action)||(action==='header'&&player!==event.actor);
 const contactFraction=action==='shoot'?.49:action==='pass'?.40:action==='receive'?.40:.46;
 const run=action==='run'&&event.trace?.movements?.find(m=>m.playerId===player.side+'-'+player.num&&m.ordinaryOffBall&&m.pathSteps);
 // The basic run's active frames occupy .48–1.78 s of its 2.16 s clip.
 // Bind them to the actual movement interval instead of stretching the clip
 // across the entire action, where it can run in place after arrival.
 const runProgress=run?clamp((time-(run.startTime||0))/Math.max(.01,(run.arrivalTime||0)-(run.startTime||0))):0;
 const q=run?(.48+runProgress*1.30)/2.16
  :['run','carry','press','turn','feint','rainbow','splitDribble','jumpSlide'].includes(action)
   ?clamp(time/Math.max(.01,event.duration||1))
   :clock(time,event,contactFraction,atImpact?event.impactTime:event.releaseTime);
 const frame=sampleAtomicClip(action,outcome,q,'E');
 const sampledPose=role==='defender'?frame.defenderPose:frame.actors?.[0]?.pose||frame.actorPose||frame.defenderPose;
 let basePose=typeof sampledPose==='string'?LEGACY_POSES[sampledPose]||LEGACY_POSES.stand:sampledPose;
 // Position still follows the settled run path. At slower viewing speeds the
 // torso sway retains a real-second cadence instead of becoming slow motion.
 if(run&&basePose&&(event.playbackTempo??1)<.995&&runProgress>0&&runProgress<1){
  const screenSeconds=(time-(run.startTime||0))/event.playbackTempo;
  const stride=sampleFootballPose('forward_run',((screenSeconds/STRIDE_SECONDS)%1)/3);
  const weight=clamp(Math.min(runProgress/.18,(1-runProgress)/.18));
  basePose=blendRunPose(basePose,stride,weight);
 }
 const dx=motion.screenDirection?.x??motion.direction?.x??(player.side===0?1:-1);
 const entryFace=event.playbackEntryDirections?.get(player)?.x;
 const pose=basePose&&{...basePose,bodyFaceX:action==='turn'?basePose.bodyFaceX:Math.abs(dx)>.08?Math.sign(dx):Math.abs(entryFace||0)>.08?Math.sign(entryFace):player.side===0?1:-1};
 if(!pose)return {...motion,activeAnimation:null,clip:null};
 return {...motion,pose,activeAnimation:`basic:${action}`,clip:null,atomicAction:action,atomicOutcome:outcome,atomicClipQ:q,keeperHands:keeper(player)?action==='keeperHands'?outcome:'open':null,keeperReach:frame.keeperMotion?.reach||0};
}
