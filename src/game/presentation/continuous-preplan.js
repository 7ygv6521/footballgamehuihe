import {checkpoint,restore} from '../routines/snapshot.js';

// Older full records can exceed 250 KB each. Planning needs their sequence
// number and a few recent tactical fields, not the cloud review payload.
export function compactPlaybackHistory(history){
 return history.map((h,index)=>index>=history.length-2?h:{eventId:h.eventId,round:h.round,actionSlot:h.actionSlot,side:h.side,
  action:h.action,actor:h.actor,actorProfile:h.actorProfile,start:h.start,intendedTarget:h.intendedTarget,
  result:{outcome:h.result?.outcome,landing:h.result?.landing},scoreAfter:h.scoreAfter,
  ballStateBefore:h.ballStateBefore,ballStateAfter:h.ballStateAfter,
  actionOutcomeState:{ball:h.actionOutcomeState?.ball},possessionEpoch:h.possessionEpoch,
  moveIntent:h.moveIntent,highlight:h.highlight?.selectedId?{selectedId:h.highlight.selectedId}:null,
  spectacles:h.spectacles,rules:{verdict:h.rules?.verdict}});
}

// Finished rounds and restart preparations are archived by the live engine.
export const liveArchives=['roundHistory','preparationHistory'];
export function playbackCheckpoint(game,clone){
 const cp=checkpoint(game,clone,liveArchives);
 for(const field of liveArchives)cp.graph.state[field]=[];
 return cp;
}
const r2=n=>Math.round((n||0)*100)/100;
export function playbackSignature(game){
 const s=game.state;
 return JSON.stringify({round:s.round,slot:s.actionsInRound,events:s.actionHistory.length,
  score:s.score,carrier:s.carrier?[s.carrier.side,s.carrier.num]:null,
  ball:[r2(s.ball.tx),r2(s.ball.ty)],players:game.teams.flat().map(p=>[p.side,p.num,r2(p.tx),r2(p.ty),r2(p.currentStamina),p.formTier,p.formUntil]),form:s.matchForm,
  restart:game.v415Rules().pending?.kind||null});
}

export function preplanNextAction(shadow,source,routineState,seed){
 restore(shadow,source,{history:source.history});
 shadow.v453SyncConfiguration();shadow.importRoutineRuntime(routineState);
 globalThis.before=JSON.parse(JSON.stringify(globalThis.snap(shadow)));const current=shadow.state.event;
 if(!current)throw Error('Missing action to finish');
 current.elapsed=current.duration;shadow.updateEventMotion(current);shadow.finishEvent();
 globalThis.after=JSON.parse(JSON.stringify(globalThis.snap(shadow)));const signature=playbackSignature(shadow);
 if(['end','halftime'].includes(shadow.state.phase)||shadow.v415Rules().pending||current.result.outcome==='goal')return {signature,stoppage:true};
 if(shadow.state.phase==='resolving'&&shadow.state.event){
  const frame=playbackCheckpoint(shadow);
  return {signature,graph:frame.graph,routineState:shadow.exportRoutineRuntime()};
 }
 if(shadow.state.phase==='tactics')shadow.advanceRound();
 if(shadow.state.phase!=='autoWait')return {signature,stoppage:true};
 shadow.state.routineRandomState=seed>>>0;
 shadow.chooseAutoAction(shadow.state.nextSide);
 if(!shadow.state.event)return {signature,stoppage:true};
 const frame=playbackCheckpoint(shadow);
 // Main-thread history already contains the committed source event. Only the
 // baked next-action graph is transferred back and remapped to live players.
 return {signature,graph:frame.graph,routineState:shadow.exportRoutineRuntime()};
}
