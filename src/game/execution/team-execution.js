import {buildSmoothPath} from '../presentation/smooth-path.js';
import {fitOrdinaryCadence} from '../presentation/ordinary-cadence.js';

export function createTeamExecution(runtime){
function v430ConfirmIntents(e){
 if(e.v430Confirmed)return;
 const initialOwner=runtime.state.carrier,side=initialOwner?.side??e.side,points=new Map(e.initialPositions),all=runtime.teams.flat(),fixed=new Set([e.actor,...(e.responses||[]).map(r=>r.player)].filter(Boolean));
 e.v430InitialOwner=initialOwner;e.v430InitialSide=initialOwner?.side??null;
 const plan=runtime.v416DutyPlan(e,side,e.start,points,fixed,null,0,e.type==='shoot');
 runtime.chainTasks(e,plan);
 e.v430Confirmed={...plan,tasks:plan.tasks.map(t=>JSON.parse(JSON.stringify(t)))};
 e.trace.confirmedDecisions={unit:'normal-action-slot',round:runtime.state.round,slot:e.actionSlot,side,context:plan.context||'loose-ball',defensiveContext:plan.defensiveContext||null,abilityInput:false,movementBudgetInput:false,animationTimeInput:false,confirmationCount:1,tasks:e.v430Confirmed.tasks,coordination:e.result.coordinationIntent?{...e.result.coordinationIntent,confirmedWithPass:true,confirmationCount:1,receiverUsesExistingReceiveResponse:true,extraSteps:0}:null,primary:{actor:runtime.nameOf(e.actor),action:e.type,target:{...e.target},receiver:e.result.receiver?runtime.nameOf(e.result.receiver):null}};
}

function v430FitPresentation(e,final=false){
 const movements=e.trace.movements.filter(m=>m.ordinaryOffBall),total=movements.reduce((n,m)=>n+m.pathSteps,0)||1,start=e.result.restart?.kind==='penalty'?(e.releaseTime||0):0,window=runtime.Math.max(.01,e.duration-start),slots=movements.filter(m=>m.pathSteps).length||1;let index=0;
 if(final){
  const displaySpeed=m=>m.defensiveBurst?Math.min(24,Math.max(15,(m.performance?.playbackSpeed||16)*1.8)):Math.min(27,Math.max(13,(m.performance?.playbackSpeed||16)*1.55));
  const release=e.releaseTime||0;
  const cue=m=>{
   if(e.result.restart?.kind==='penalty')return release;
   if(m.flightReleaseOnly)return release+(m.duty==='FORMATION_SHIFT'?.04:.025);
   if(m.defensiveBurst)return .025;
   const kind=m.duty;
   const from=m.path?.[0]||e.start;
   const ballDistance=Math.hypot(from.x-e.start.x,from.y-e.start.y);
   const travel=runtime.pathLength(m.path);
   // A task, proximity to the ball and the solved run determine the cue. This
   // offsets a whole team's starts without changing a single settled cell.
   const response=Math.min(.22,ballDistance*.0032+travel*.0024);
   if(['APPROACH','PRESS','SECOND_BALL'].includes(kind))return Math.min(.14,.025+response*.42);
   if(['FORWARD_RUN','COUNTER'].includes(kind))return Math.min(.20,.035+response*.65);
   if(['SUPPORT','SUPPORT_WIDE','RECEIVE'].includes(kind))return Math.min(.26,release*.25+.03+response*.8);
   if(['MARK','COVER','REST_DEFENCE','CUT_LANE'].includes(kind))return Math.min(.28,(e.type==='pass'?release*.24:.035)+response*.8);
   return Math.min(.25,.04+response*.8);
  };
  // The old presentation extended a short clip when an approved grid run
  // could not fit at its existing playback speed. Keep that minimum before
  // redistributing arrivals; otherwise a 0.6 s clip compresses an entire
  // team into its final frame and creates the very group stop being removed.
  const minimum=runtime.Math.max(e.duration,...movements.filter(m=>m.pathSteps&&!m.continuousShift).map(m=>{
   const speed=displaySpeed(m);
   return cue(m)+runtime.pathLength(m.path)/speed;
  }));
  if(minimum>e.duration+.001){e.duration=minimum;e.timeline.total=minimum;}
  const route=e.ballRoute?.table||[],nearBall=m=>{
   const points=[e.start,e.result?.impactPoint,e.result?.landing,e.target,...route.filter((_,i)=>i%8===0)];
   return points.some(point=>point&&[m.path?.[0],m.to].some(root=>root&&Math.hypot(root.x-point.x,root.y-point.y)<6.8));
  };
  const shiftSpeed=m=>{
   const avail=runtime.Math.max(.30,e.duration-cue(m)-.05);
   return runtime.Math.max(8.2,runtime.Math.min(13.5,runtime.pathLength(m.path)/avail));
  };
  const fitted=fitOrdinaryCadence(movements.map((m,index)=>({
   id:m.playerId||m.player||index,path:m.path,length:runtime.pathLength(m.path),
   speed:m.continuousShift?shiftSpeed(m):displaySpeed(m),
   earliest:cue(m),runThrough:['FORWARD_RUN','COUNTER'].includes(m.duty)||!!m.continuousShift,
   ballCritical:m.defensiveBurst||m.flightReleaseOnly||(!m.continuousShift&&nearBall(m)),duration:e.duration
  })),e.duration);
  // Long forward runs retain their end-of-slot arrival. Other approved runs
  // have distinct cues and finishes, without gifting distance or changing
  // an interception, touch, or final grid cell.
  const reachByPlayer=new Map();
  for(const r of e.trace?.reachability||[]){
   if(!r.eligible||!r.player||!r.root||!Number.isFinite(r.contactTime))continue;
   const prev=reachByPlayer.get(r.player);
   if(!prev||r.contactTime<prev.contactTime)reachByPlayer.set(r.player,r);
  }
  for(let index=0;index<movements.length;index++){
   const m=movements[index],timing=fitted[index];
   if(!m.pathSteps){m.startTime=start;m.arrivalTime=start;m.segments=[{startTime:start,path:m.path,seconds:0}];continue;}
   if(!m._preFitTiming){
    const preStart=Number.isFinite(m.startTime)?m.startTime:0;
    const preArrival=Number.isFinite(m.arrivalTime)?m.arrivalTime:(preStart+runtime.pathLength(m.path)/runtime.Math.max(1,m.performance?.playbackSpeed||16));
    m._preFitTiming={start:preStart,arrival:preArrival};
   }
   let playStart=timing.start,arrival=timing.arrival,seconds=timing.seconds;
   const reach=reachByPlayer.get(m.player),locked=m._reachTiming||(reach?m._preFitTiming:null);
   if(locked){
    playStart=runtime.Math.max(start,locked.start);
    arrival=runtime.Math.max(playStart+.001,locked.arrival+playStart-locked.start);
    seconds=runtime.Math.max(.001,arrival-playStart);
   }
   // Remove an exact return to an earlier waypoint from playback only. The
   // solved path remains available for contact and grid-result checks.
   const curve=locked?null:buildSmoothPath(m.path,{eraseLoops:true});
   m.presentationCurve=curve;
   m.startTime=playStart;m.arrivalTime=arrival;m.presentationSpeed=(curve?curve.length:runtime.pathLength(m.path))/runtime.Math.max(.001,seconds);m.segments=[{startTime:playStart,path:m.path,seconds}];m.presentationBallCritical=timing.ballCritical||!!locked;
   const d=e.trace.teamMovement?.decisions.find(d=>d.id===m.playerId);if(d){d.startTime=m.startTime;d.arrivalTime=m.arrivalTime;d.segments=m.segments;}
  }
  return;
 }
 for(const m of movements){if(!m.pathSteps){m.startTime=start;m.arrivalTime=start;m.segments=[{startTime:start,path:m.path,seconds:0}];continue;}
  if(m._reachTiming){
   const playStart=m._reachTiming.start,arrival=runtime.Math.max(playStart+.001,m._reachTiming.arrival),seconds=runtime.Math.max(.001,arrival-playStart);
   m.presentationCurve=null;m.startTime=playStart;m.arrivalTime=arrival;m.presentationSpeed=runtime.pathLength(m.path)/seconds;m.segments=[{startTime:playStart,path:m.path,seconds}];
   const d=e.trace.teamMovement?.decisions.find(d=>d.id===m.playerId);if(d){d.startTime=m.startTime;d.arrivalTime=m.arrivalTime;d.segments=m.segments;}
   continue;
  }
  // Playback is a rendering of the solved paths. It never limits a grid move.
  const offset=window*.32*(index++/slots),playStart=m.flightReleaseOnly?(e.releaseTime||0)+.025:start+offset,seconds=m.flightReleaseOnly?runtime.pathLength(m.path)/runtime.Math.max(1,m.performance?.playbackSpeed||16):runtime.Math.max(.001,window*.66);
  m.startTime=playStart;m.arrivalTime=runtime.Math.min(e.duration,playStart+seconds);m.presentationSpeed=runtime.pathLength(m.path)/runtime.Math.max(.001,m.arrivalTime-playStart);m.segments=[{startTime:playStart,path:m.path,seconds:m.arrivalTime-playStart}];
  const d=e.trace.teamMovement?.decisions.find(d=>d.id===m.playerId);if(d){d.startTime=m.startTime;d.arrivalTime=m.arrivalTime;d.segments=m.segments;}
 }
}

function v430ActualTaskResults(e){
 const all=runtime.teams.flat(),owner=e.gridPickup?.owner||e.motion.owner,ball=owner?runtime.playerPoint(owner):e.end,actual=[];
 for(const row of e.trace.teamMovement?.decisions||[]){if(row.primary)continue;const p=all.find(p=>runtime.v416PlayerId(p)===row.id);if(!p)continue;const root=runtime.playerPoint(p),arrived=runtime.executionIntentSatisfied(row,root,p.side,new Map(all.map(q=>[runtime.v416PlayerId(q),runtime.playerPoint(q)]))),samePhase=owner&&owner.side===row.phaseSide,opponents=all.filter(q=>q.side!==p.side),lineOpen=!!owner&&!runtime.geometryLine(runtime.playerPoint(owner),root,opponents.map(runtime.playerPoint)).length;
  row.outletEstablished=!!row.normalDefenceOutlet&&!row.interrupted&&!false&&!!owner&&owner.side!==p.side&&(p.side===0?root.x:116.052631578947-root.x)>58.0263157894737;row.actualTo={...root};row.taskCompleted=!row.interrupted&&arrived;row.supportArrived=!!samePhase&&p.side===owner.side&&['SUPPORT','SUPPORT_WIDE','FORWARD_RUN','COUNTER'].includes(row.confirmedKind||row.kind)&&runtime.dist(root,ball)>=5&&runtime.dist(root,ball)<=28&&lineOpen;
  const threat=row.markedPlayer&&all.find(q=>runtime.v416PlayerId(q)===row.markedPlayer),settings=runtime.TEAM_PLAN.attackProtection,u=q=>p.side===0?q.x:116.052631578947-q.x;row.coverageEstablished=!row.interrupted&&!false&&(row.markedPlayer?!!owner&&(row.attackMark?!!samePhase:owner.side!==p.side)&&!!threat&&runtime.executionIntentSatisfied(row,root,p.side,new Map(all.map(q=>[runtime.v416PlayerId(q),runtime.playerPoint(q)]))):row.attackCover?!!samePhase&&runtime.dist(root,row.coverAnchor)<=runtime.DECISION_CONFIG.defence.coverageRadius:!!row.defenceSlot&&runtime.dist(root,row.defenceSlot.anchor)<=runtime.DECISION_CONFIG.defence.coverageRadius);row.executionStatus=row.interrupted?'interrupted':arrived?'arrived':row.pathSteps?'partial':'blocked';
  actual.push({id:row.id,kind:row.confirmedKind||row.kind,purpose:row.purpose,target:row.target,actualTo:root,status:row.executionStatus,arrived:row.taskCompleted,effectiveSupport:row.supportArrived,coverageEstablished:row.coverageEstablished??null,outletEstablished:row.outletEstablished??null});
 }
 const joint=e.trace.confirmedDecisions?.coordination;
 if(joint){const p=all.find(p=>runtime.v416PlayerId(p)===joint.receiverId),move=p&&e.trace.movements.find(m=>m.player===runtime.nameOf(p));e.trace.passRunCoordination={intent:joint,actual:p?{root:{...runtime.playerPoint(p)},pathSteps:move?.pathSteps??0,maxSteps:move?.maxSteps??null,reached:runtime.dist(runtime.playerPoint(p),joint.target)<1}:null,ballControlledByIntendedReceiver:!!p&&owner===p,completionGuaranteed:false};}
 const scene=e.trace.highlight?.joint;
 if(scene)for(const id of scene.participants){const p=all.find(p=>runtime.v416PlayerId(p)===id);if(p)actual.push({id,kind:'JOINT_SCENE',purpose:e.trace.highlight.selectedId,target:e.trace.highlight.finalPositions[id],actualTo:{...runtime.playerPoint(p)},status:'arrived',arrived:true,guaranteedScope:scene.scope,steps:scene.steps[id]});}
 if(scene&&e.trace.passRunCoordination)e.trace.passRunCoordination={...e.trace.passRunCoordination,supersededByJoint:true,reason:'普通接应候选由本槽已确认的联合方案替代，最终参与者与落点见highlight.joint'};
 if(e.trace.turnExecution)e.trace.turnExecution.actualResults=actual;
 for(const responsibility of e.trace.teamMovement?.responsibilities||[]){const row=e.trace.teamMovement.decisions.find(r=>r.responsibilityId===responsibility.id);responsibility.assigned=row?.id||responsibility.assigned;responsibility.arrived=!!row?.taskCompleted;responsibility.effectiveSupport=!!row?.supportArrived;responsibility.coverageEstablished=row?.coverageEstablished??null;responsibility.fulfilled=!!row&&!row.interrupted&&(row.normalDefenceOutlet?row.outletEstablished:row.defenceSlot||row.markedPlayer||row.attackCover?row.coverageEstablished:['SUPPORT','SUPPORT_WIDE','FORWARD_RUN','COUNTER'].includes(row.confirmedKind||row.kind)?row.supportArrived:row.taskCompleted);}
 for(const t of e.trace.tasks.filter(t=>t.source==='V4.33 confirmed before execution')){const row=e.trace.teamMovement.decisions.find(r=>r.player===t.selected);t.arrived=!!row?.taskCompleted;t.effectiveSupport=!!row?.supportArrived;t.coverageEstablished=row?.coverageEstablished??null;}
 for(const t of e.trace.dutyMemory||[]){const row=e.trace.teamMovement.decisions.find(r=>r.id===t.id);if(row)t.lastExecution=row.executionStatus;}
}
return {v430ConfirmIntents,v430FitPresentation,v430ActualTaskResults};
}
