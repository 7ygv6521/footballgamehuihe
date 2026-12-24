import {PITCH_CW,PITCH_CH} from '../config/pitch.default.js';
import {rehearseSimple} from '../simple-rehearsal.js';
import {checkpoint,restore,id,hash} from './snapshot.js';
import {finishWindow} from './finishing.js';
const boundary=g=>{if(g.state.phase==='tactics')g.advanceRound();};
const finish=g=>{const e=g.state.event;for(const t of [0,.5,1]){e.elapsed=e.duration*t;g.updateEventMotion(e);}g.finishEvent();return g.state.actionHistory.at(-1);};
import {CATALOG} from './catalog.js';import {rolesFor,nextAction,key,D,G,dep} from './planner.js';
const clone=v=>JSON.parse(JSON.stringify(v));
export function rehearse(g,c,fixture,event,captureAfter=true){if(c.exp)return rehearseSimple(g,c,fixture,event);
 const before=checkpoint(g),steps=[],frames=[];g.state.routineRandomState=Math.floor(hash(fixture.seed,event,c.single?'native-defensive-response':c.template,'branch')*4294967296);g.state.wholeFlowRehearsal=true;let terminal=null;
 try{
  const selected=clone(c),limit=c.single?1:3;
  for(let stage=0;stage<limit;stage++){
   if(g.state.phase==='halftime'||g.state.phase==='end')throw Error('phase-boundary');boundary(g);if(g.state.event)throw Error('unscheduled-event');
   const legacy=c.template.startsWith('CA'),roles=legacy?[]:rolesFor(g,selected,stage);if(!legacy&&roles.length<2)throw Error('less-than-two-support-duties');c.roles=roles;
   const recipe={id:c.template,name:CATALOG[c.template].name,side:c.side,roles};g.state.routinePlan=recipe;
   let step,nativeFinal=false;
   if(c.single||stage>0&&g.state.carrier&&finishWindow(g.vNextScene(g.state.carrier)).active){g.state.routineTerminal=true;g.chooseAutoAction(g.state.nextSide);nativeFinal=true;step={terminal:true};}
   else if(g.state.pendingAerial){g.state.routineTerminal=true;g.chooseAutoAction(g.state.nextSide);nativeFinal=true;step={terminal:true};}
   else{
    const actor=g.state.carrier;if(!actor||actor.side!==c.side)throw Error('intermediate-control');
    step=stage===0?selected.step:c.template.startsWith('RA')?nextAction(g,selected,stage):g.vNextStep(g.vNextScene(actor),selected,stage);if(!step)throw Error('no-next-step');
    nativeFinal=step.type==='shoot'||(c.template.startsWith('RA')&&stage>0);g.state.routineTerminal=nativeFinal;
    const receiver=step.receiverId&&g.teams.flat().find(p=>id(p)===step.receiverId),target=step.type==='shoot'?{x:c.side===0?116.052631578947:0,y:40.1818181818182}:step.target;
    const forecast={...selected.forecast,preparation:[...(selected.forecast?.preparation||[]),...roles.map(r=>({id:r.id,target:r.target,purpose:r.purpose}))]};
    const ci={template:c.template,side:c.side,stage,members:selected.members,forecast,continuing:true,action:clone(step)};
    const result=step.type==='pass'?{receiver,receiveSpot:target,mode:step.mode||'space',loft:!!step.loft,aerialMode:step.aerialMode==='header'?'receive':step.aerialMode,tacticalIntent:step.tacticalIntent,deliveryKind:step.deliveryKind}:{moveIntent:step.moveIntent,requestedTarget:target};
    g.vNextBegin({side:c.side,actor,type:step.type,target,result,description:'协作套路 · '+CATALOG[c.template].name,decision:{type:'routine-whole-flow',wholeFlowTerminal:nativeFinal,chainIntent:nativeFinal?null:ci}});
   }
   const e=g.state.event;if(!e||e.v434Preparation)throw Error('not-normal-action');
   if(c.template==='RD06'&&!e.result.aerial)throw Error('not-aerial-phase');if(c.template==='RD07'&&e.type!=='shoot')throw Error('not-shooting-phase');if(c.template==='RD05'&&e.type!=='scramble')throw Error('not-loose-phase');
   if(!nativeFinal&&!e.trace.highlight?.guaranteedIntermediate)throw Error('intermediate-geometry:'+(e.trace.wholeFlowRejection||'native-constraint'));
   if(nativeFinal&&e.trace.highlight?.selectedId)throw Error('final-overwritten');
   // A routine must commit actual complementary work. Mere labels or a passer/receiver pair are insufficient.
   const roleMoves=roles.map(r=>{const p=g.teams.flat().find(p=>id(p)===r.id),m=e.trace.movements.find(m=>m.playerId===r.id||m.player===((p.side?'对手':'我方')+p.num+'号'+p.role));const to=m?.to||{x:p.tx,y:p.ty};return {...r,to,intendedTarget:r.target,target:r.executionTarget||r.target,used:m?.pathSteps||0,budget:m?.maxSteps,arrived:(r.options||[r.target]).some(q=>key(to)===key(q)),isActor:p===e.actor};});
   const completed=roleMoves.filter(r=>r.arrived&&!r.isActor);if(!legacy&&(completed.length<2||!completed.some(r=>r.used>0)))throw Error('support-duties-not-arrived');
   if(c.template.startsWith('RD')&&c.template!=='RD05'&&c.template!=='RD06'){
    const press=completed.find(r=>r.purpose.includes('pressure')||r.purpose==='press-from-inside');if(press&&G(press.to,e.start)>1)throw Error('pressure-too-far');
    const cover=completed.find(r=>r.purpose==='protect-behind-pressure');if(cover&&(c.side===0?1:-1)*(cover.to.x-e.start.x)>0)throw Error('cover-not-goalward');
   }
   if(e.result.aerial&&e.result.aerialAttempt?.attackCan===false)throw Error('header-attacker-absent');
   e.routineTuningSnapshot=clone(g.v429Tuning());
   e.trace.routine={version:'v453-relative-routines',id:c.template,name:CATALOG[c.template].name,side:c.side,startEvent:event,stage:steps.length+1,wholeFlowPrecomputed:true,finalContestNative:nativeFinal,guaranteedIntermediate:!nativeFinal,relativePositions:true,members:clone(selected.members),preparation:clone(selected.forecast?.preparation||[]),roles:clone(roleMoves),finalOutcomeNotUsedForAdmission:true};
   // Ordinary organisation remains a routine record. Only a separately verified spectacle gets a banner.
   e.trace.highlight??={};const participantIds=[...new Set([id(e.actor),...(e.result.receiver?[id(e.result.receiver)]:[]),...roleMoves.map(r=>r.id),...Object.values(selected.members)])];e.trace.highlight.participants=g.teams.flat().filter(p=>participantIds.includes(id(p))).slice(0,4).map(p=>({id:id(p),name:(p.side?'对手':'我方')+p.num+'号'}));
   frames.push({before:checkpoint(g),expected:null});
   const r=finish(g),bad=Object.entries(r.checks||{}).filter(([k,v])=>k!=='samplesTruncated'&&v===false);if(bad.length)throw Error('native-check:'+bad.map(v=>v[0]).join(','));
   const row={event:r.eventId,round:r.round,slot:r.actionSlot,action:r.action,side:r.side,actor:r.actor,actorId:id(e.actor),start:r.start,target:r.intendedTarget,landing:r.result.landing,outcome:r.result.outcome,nativeFinal,guaranteedIntermediate:!nativeFinal,roles:roleMoves,positionsBefore:r.positionsBefore,positionsAfter:r.positionsAfter,checks:r.checks,aerial:r.result.aerialAttempt||null,draws:e.trace.randomDraws,contests:e.trace.contests};steps.push(row);frames.at(-1).expected={action:r.action,outcome:r.result.outcome,side:r.side,actorId:id(e.actor),positions:g.teams.flat().map(p=>({id:id(p),x:p.tx,y:p.ty})),score:[...g.state.score]};
   if(!nativeFinal&&e.result.outcome!=='aerial_pending'&&g.state.carrier?.side!==c.side)throw Error('intermediate-lost-control');
   if(nativeFinal){terminal={outcome:r.result.outcome,action:r.action,actualShot:r.action==='shoot'&&r.result.aerialAttempt?.actualShot!==false};break;}
   if(step.terminal){terminal={outcome:r.result.outcome,action:r.action,naturalReception:true};break;}
  }
  if(!terminal)throw Error('no-terminal');
  if(['CA01','CA02'].includes(c.template)&&steps.at(-1).action!=='shoot')throw Error('cross-without-terminal');
  if(c.template==='CA07'&&(steps[0]?.action!=='carry'||steps.at(-1)?.action!=='shoot'))throw Error('cut-inside-without-shot');
  if(c.template==='CA05'){const first=steps[0].start,last=steps.at(-1).landing;if(Math.abs(last.y-first.y)<2*PITCH_CH||dep(last,c.side)<dep(first,c.side)-2*PITCH_CW)throw Error('weak-switch-no-gain');}
  if(steps.at(-1).action!=='shoot'&&['CA03','CA04','CA06'].includes(c.template)&&dep(steps.at(-1).landing,c.side)<dep(steps[0].start,c.side)+PITCH_CW*.5)throw Error('no-forward-gain');
  delete g.state.routinePlan;delete g.state.routineTerminal;delete g.state.wholeFlowRehearsal;const after=captureAfter?checkpoint(g):undefined;if(g.state.actionHistory.length-before.history.length!==steps.length)throw Error('unexpected-action-count');
  return {ok:true,template:c.template,side:c.side,steps,frames,terminal,after};
 }catch(e){return {ok:false,template:c.template,reason:e.message,steps};}
 finally{restore(g,before);}
}
