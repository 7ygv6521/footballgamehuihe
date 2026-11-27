import {checkpoint,restore,id,hash} from './routines/snapshot.js';
import {finishWindow} from './routines/finishing.js';
import {HIGHLIGHT_CATALOG} from './config/highlights.default.js';
const name=p=>(p.side?'对手':'我方')+p.num+'号'+p.role;
export function rehearseSimple(g,c,fixture,event){
 const before=checkpoint(g),frames=[],steps=[];g.state.wholeFlowRehearsal=true;g.state.routineRandomState=Math.floor(hash(fixture.seed,event,c.template,'simple-entry')*4294967296);let terminal=null;
 try{
  g.state.routinePlan={id:c.template,side:c.side,roles:[]};const count=c.bottom?2:['C19','C18','C12','N01','A05','A08','N03'].includes(c.exp)?2:1;
  for(let stage=0;stage<count;stage++){
   if(['halftime','end'].includes(g.state.phase))throw Error('phase-boundary');if(g.state.phase==='tactics')g.advanceRound();if(g.state.event)throw Error('unexpected-event');
   let native=false,step;
   if(stage===1&&!g.state.pendingAerial&&g.state.carrier&&finishWindow(g.vNextScene(g.state.carrier)).active&&!c.finishAfter){g.state.routineTerminal=true;g.chooseAutoAction(g.state.nextSide);native=true;}
   else if(stage===1&&c.finishAfter){const actor=g.state.carrier;if(!actor||actor.side!==c.side)throw Error('finish-possession');g.state.routineTerminal=true;g.vNextBegin({side:c.side,actor,type:'shoot',target:{x:c.side?0:116.052631578947,y:40.1818181818182},result:{},description:'预演终结',decision:{type:'simple-native-finish',wholeFlowTerminal:true}});native=true;}
   else if(stage===1&&['C18','C19'].includes(c.exp)){if(!g.state.pendingAerial)throw Error('missing-aerial-continuation');g.state.simpleCommittedFinish={id:c.exp,side:c.side,event:g.state.actionHistory.length+1};g.state.routineTerminal=true;g.chooseAutoAction(g.state.nextSide);native=true;}
   else{
    const actor=g.state.carrier;if(!actor||actor.side!==c.side)throw Error('possession-changed');
    if(stage===0)step=c.step;else if(c.bottom){const b=g.teams.flat().find(p=>id(p)===c.members.finisher),at=g.playerPoint(actor),feet=g.playerPoint(b);step={type:'pass',receiverId:id(b),target:c.finishTarget||{x:feet.x,y:feet.y},mode:'space',tacticalIntent:'cutback'};}else{const b=g.teams.flat().find(p=>id(p)===(c.exp==='N01'?c.members.finisher:c.members.origin));step={type:'pass',receiverId:id(b),target:g.playerPoint(b),mode:'feet'};}
    const receiver=step.receiverId&&g.teams.flat().find(p=>id(p)===step.receiverId),ci={template:c.template,sceneId:c.exp,stage,members:c.members,forecast:{preparation:[]},action:step,aerialMode:step.aerialMode,runTarget:c.runTarget};
    g.vNextBegin({side:c.side,actor,type:step.type,target:step.target,result:step.type==='pass'?{receiver,receiveSpot:step.target,mode:step.mode||'space',loft:!!step.loft,aerialMode:step.aerialMode,tacticalIntent:step.tacticalIntent}:{moveIntent:'dribble',requestedTarget:step.target},description:'隔离预演 · '+c.exp,decision:{type:'simple-entry-experiment',chainIntent:ci,wholeFlowTerminal:false}});
   }
   const e=g.state.event;if(native&&c.finishAfter&&e?.type==='shoot'&&Math.hypot(e.start.x-e.target.x,e.start.y-e.target.y)>e.ranges.shot+.01)throw Error('finish-out-of-range');if(native&&e?.trace.highlight?.selectedId)throw Error('native-final-overwritten');if(!e||e.v434Preparation)throw Error('not-normal-action');
   if(native&&c.finishAfter){e.simpleFinishId=c.exp;}if(!native&&!e.trace.highlight?.guaranteedIntermediate)throw Error('simple-plan-not-legal:'+(e.trace.simpleEntry?.filter(x=>x.status==='rejected').at(-1)?.reason||e.trace.wholeFlowRejection||'no-plan'));
   if(native&&['C18','C19'].includes(c.exp)&&e.result.aerialAttempt?.actualShot&&!['offside','foul','second_touch'].includes(e.rules?.verdict?.kind)){e.trace.spectacles??=[];if(!e.trace.spectacles.some(s=>s.side===c.side)){const d=HIGHLIGHT_CATALOG.find(d=>d.id===c.exp);e.trace.spectacles.push({id:c.exp,name:d.name,side:c.side,participants:[id(e.actor)],participantNames:[name(e.actor)],nativeOnly:true,committedAtFirstStep:true,verifiedOutcome:e.result.outcome,scope:'配合与实际攻门兑现，终结结果原生结算',phases:['传球接应已兑现','争点与攻门原生结算']});}}
   if(native&&c.finishAfter&&e.type==='shoot'){const d=HIGHLIGHT_CATALOG.find(d=>d.id===c.exp);e.trace.spectacles??=[];if(!e.trace.spectacles.some(s=>s.side===c.side))e.trace.spectacles.push({id:c.exp,name:d.name,side:c.side,participants:[id(e.actor)],participantNames:[name(e.actor)],nativeOnly:true,verifiedOutcome:e.result.outcome,scope:'本次技术攻门，进球按原生结算',phases:['前置配合已完成','立即终结','射门原生结算']});}
   e.trace.routine={version:'simple-entry-experiment',id:c.template,name:HIGHLIGHT_CATALOG.find(d=>d.id===c.exp)?.name,side:c.side,startEvent:event,stage:stage+1,wholeFlowPrecomputed:true,finalContestNative:native,guaranteedIntermediate:!native,relativePositions:true,members:c.members,preparation:[],roles:[],simpleEntry:c.exp};
   frames.push({before:checkpoint(g),expected:null});for(const t of [0,.5,1]){e.elapsed=e.duration*t;g.updateEventMotion(e);}g.finishEvent();const r=g.state.actionHistory.at(-1),bad=Object.entries(r.checks||{}).filter(([k,v])=>v===false&&k!=='samplesTruncated');if(bad.length)throw Error('native-check:'+bad.map(q=>q[0]).join(','));
   steps.push({event:r.eventId,action:r.action,outcome:r.result.outcome,side:r.side,start:{...r.start},landing:{...r.result.landing},actualShot:r.result.aerialAttempt?.actualShot,aerialMode:r.result.aerialAttempt?.mode});frames.at(-1).expected={action:r.action,outcome:r.result.outcome,side:r.side,actorId:id(e.actor),positions:g.teams.flat().map(p=>({id:id(p),x:p.tx,y:p.ty})),score:[...g.state.score]};
   if(native)terminal={outcome:r.result.outcome,action:r.action,actualShot:r.action==='shoot'&&r.result.aerialAttempt?.actualShot!==false};
   else if(count===1||stage===1)terminal={outcome:r.result.outcome,action:r.action};
   if(stage===0&&count>1&&r.result.outcome!=='aerial_pending'&&g.state.carrier?.side!==c.side)throw Error('intermediate-possession');
  }
  if(!terminal)throw Error('no-terminal');return {ok:true,frames,steps,terminal};
 }catch(error){return {ok:false,reason:error.message,stack:error.stack,steps};}finally{restore(g,before);delete g.state.wholeFlowRehearsal;delete g.state.routineTerminal;}
}
