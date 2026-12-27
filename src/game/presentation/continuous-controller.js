import {restore} from '../routines/snapshot.js';
import {compactPlaybackHistory,playbackSignature,playbackCheckpoint,liveArchives} from './continuous-preplan.js';
import {copyForPlaybackTransfer,unpackPlaybackTransfer} from './continuous-transfer.js';

const liveFields=[...liveArchives,'autoPlay','selectedPlayer','draggingPlayer','dragOffset','benchSelection','motionClock','playbackTempo','exportFeedback','exportFeedbackTimer','playbackDiagnostics','whistleCue','coachLedger','pendingHumanPlan','shoutSerial','isHumanCoached','halftimeModalShown'];
const WAIT_TIMEOUT_MS=2000;
function settingsKey(s){const discBonus=(s.coachLedger?.disciplineBoost?.untilRound||0)>=(s.round||0)?(s.coachLedger?.disciplineBoost?.bonus||0):0;return JSON.stringify([s.coachOrders,s.focusLane,s.roleTuning,s.pendingRoleTuning,s.teamCoaching,s.pendingTeamCoaching,s.teamChemistry,s.pendingChemistry,s.routinePreferences,s.highlightMode,s.shoutSerial||0,discBonus]);}

export function createContinuousController({game,WorkerClass,makeWorker,onReady,random,clock=globalThis.performance}){
 const metrics=()=>game.state.playbackDiagnostics??={preplans:0,completedPlans:0,readyAtBoundary:0,waits:0,totalWaitMs:0,maxWaitMs:0,workerErrors:0,workerRestarts:0,timeouts:0,fallbacks:0,totalSnapshotMs:0,totalPlanMs:0,lookaheadHits:0,lastTransferMs:0,lastFallback:null};
 const createWorker=makeWorker??(()=>new WorkerClass('./continuous-worker.js?v=5.63.3',{type:'module'}));
 if(!makeWorker&&typeof WorkerClass!=='function'){metrics().workerAvailable=false;return null;}
 let worker;
 try{worker=createWorker();}catch{metrics().workerAvailable=false;return null;}
 metrics().workerAvailable=true;
 let serial=0,pending=null,ready=null,failedEvent=null,finished=null,buffered=null,waiting=false,waitStarted=0,waitTimer=null,available=true,restartAttempts=0;
 const now=()=>clock.now();
 function endWait(){
  if(!waiting)return;
  const ms=Math.max(0,now()-waitStarted),m=metrics();m.totalWaitMs+=ms;m.maxWaitMs=Math.max(m.maxWaitMs,ms);
  waiting=false;clearTimeout(waitTimer);waitTimer=null;
 }
 function resumeWithoutPlan(reason){
  const wasWaiting=waiting;failedEvent=pending?.event||failedEvent;endWait();pending=null;ready=null;buffered=null;finished=null;
  const m=metrics();m.fallbacks++;m.lastFallback=reason;
  // Calculate the next legal action on the next animation frame. No fixed delay.
  if(wasWaiting){
   if(game.state.phase==='tactics')game.advanceRound();
   if(game.state.phase==='autoWait')game.state.timer=0;
   onReady();
  }
 }
 function send(event,key){
  const started=now(),source=playbackCheckpoint(game,copyForPlaybackTransfer);
  source.history=copyForPlaybackTransfer(compactPlaybackHistory(source.history));
  const id=++serial;
  pending={id,event,key,step:0};ready=null;buffered=null;
  const m=metrics();m.preplans++;m.totalSnapshotMs+=now()-started;
  try{worker.postMessage({id,source,routineState:game.exportRoutineRuntime(copyForPlaybackTransfer),seed:Math.floor(random()*4294967296)});}
  catch(error){available=false;metrics().workerAvailable=false;metrics().workerErrors++;resumeWithoutPlan('post-message');worker.terminate();worker=null;}
 }
 function schedule(event){
  if(!game.state.autoPlay||!event||event===failedEvent)return;
  // Part 1 of an already-planned in-slot combo or chain shot starts Part 2 synchronously in finishEvent; save Worker cycles for Part 2.
  const comboOwner=event.gridPickup?.owner||event.motion?.owner||event.result?.winner||event.result?.intercepter||event.result?.turnoverPlayer;
  const startsCombo=!event.v510PaidRunCount&&event.v500PlannedSkill&&event.v500PlannedOwner===comboOwner;
  const startsChainShot=event.chainShot&&event.result?.outcome==='kept'&&event.motion?.owner===event.actor;
  if(startsCombo||startsChainShot)return;
  if(!available&&restartAttempts<24){
   restartAttempts++;
   try{worker=createWorker();attach(worker);available=true;metrics().workerAvailable=true;metrics().workerRestarts++;}
   catch{metrics().workerAvailable=false;}
  }
  if(!available)return;
  const key=settingsKey(game.state);
  if(!pending||pending.event!==event||pending.key!==key)send(event,key);
 }
 function apply(){
  if(!ready?.graph||!pending||pending.key!==settingsKey(game.state)||playbackSignature(game)!==ready.signature)return false;
  const history=game.state.actionHistory;
  const entryPositions=new Map(game.teams.flat().map(p=>[p,{x:p.x,y:p.y}]));
  const entryDirections=new Map(game.teams.flat().map(p=>[`${p.side}-${p.num}`,{...(p.motionDirection||{x:p.side===0?1:-1,y:0})}]));
  const entryBall={x:game.state.ball.x,y:game.state.ball.y,z:game.state.ballZ,height:game.state.ballHeight};
  restore(game,{graph:ready.graph,history},{history,preserve:liveFields});
  game.v453SyncConfiguration();game.importRoutineRuntime(ready.routineState);
  game.state.event.playbackTempo=game.state.playbackTempo;
  game.state.event.playbackEntryDirections=new Map(game.teams.flat().map(p=>[p,entryDirections.get(`${p.side}-${p.num}`)||{x:p.side===0?1:-1,y:0}]));
  game.linkPlaybackRuns(finished);finished=null;
  game.installPlaybackSeam(entryPositions,entryBall);
  game.state.event.elapsed=0;game.updateEventMotion(game.state.event);
  const previous=pending;
  pending=null;ready=null;endWait();
  if(previous.step===0 && !buffered?.error && !buffered?.stoppage){
   pending={...previous,event:game.state.event,step:1};
   ready=buffered;
   if(ready)metrics().lookaheadHits=(metrics().lookaheadHits||0)+1;
  }
  buffered=null;
  // Start planning as soon as this event exists, before its first screen frame.
  schedule(game.state.event);
  return true;
 }
 function finish(event){
  finished=event;
  if(!pending||pending.event!==event||pending.key!==settingsKey(game.state)){
   resumeWithoutPlan(available?'missing-or-changed-plan':'worker-unavailable');return false;
  }
  if(ready){
   const applied=apply();
   if(applied)metrics().readyAtBoundary++;
   else resumeWithoutPlan('signature-mismatch');
   return applied;
  }
  waiting=true;waitStarted=now();metrics().waits++;game.state.timer=Infinity;
  armTimeout(event);
  return true;
 }
 function armTimeout(event){
  waitTimer=setTimeout(()=>{
   if(!waiting||pending?.event!==event)return;
   metrics().timeouts++;available=false;metrics().workerAvailable=false;worker?.terminate();worker=null;resumeWithoutPlan('worker-timeout');
  },WAIT_TIMEOUT_MS);
 }
 function receive({data}){
  if(!pending||data.id!==pending.id)return;
  const m=metrics();m.completedPlans++;m.totalPlanMs+=Math.max(0,data.planMs||0);restartAttempts=0;
  if(data.step===1 && pending.step===0){
   if(data.error||!data.plan?.graph){buffered={stoppage:true};return;}
   try{buffered=unpackPlaybackTransfer(data.plan);}
   catch{m.workerErrors++;buffered={error:true};}
   return;
  }
  if((data.step||0)!==pending.step)return;
  if(data.error||!data.plan?.graph){
   if(data.error)m.workerErrors++;
   if(waiting)resumeWithoutPlan(data.error?'worker-error':data.plan?.stoppage?'stoppage':'empty-plan');
   else{failedEvent=pending.event;pending=null;ready=null;}
   return;
  }
  try{const began=now();ready=unpackPlaybackTransfer(data.plan);m.lastTransferMs=now()-began;}catch(error){m.workerErrors++;resumeWithoutPlan('invalid-transfer');return;}
  if(waiting){
   if(apply())onReady();
   else resumeWithoutPlan('signature-mismatch');
  }
 }
 let pausedAt=null,queued=[];
 function deliver(task){if(pausedAt===null)task();else queued.push(task);}
 function attach(current){
  current.onmessage=data=>deliver(()=>{if(worker===current)receive(data);});
  current.onerror=()=>deliver(()=>{
   if(worker!==current)return;
   metrics().workerErrors++;metrics().workerAvailable=false;available=false;
   current.terminate();worker=null;resumeWithoutPlan('worker-error');
  });
 }
 attach(worker);
 return {schedule,finish,suspend(value){if(value&&pausedAt===null){pausedAt=now();clearTimeout(waitTimer);}else if(!value&&pausedAt!==null){if(waiting)waitStarted+=now()-pausedAt;pausedAt=null;const tasks=queued;queued=[];tasks.forEach(fn=>fn());if(waiting)armTimeout(pending.event);}},reset:()=>{queued=[];endWait();pending=null;ready=null;buffered=null;failedEvent=null;finished=null;serial++;}};
}
