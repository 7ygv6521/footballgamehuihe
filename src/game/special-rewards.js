import {SPECIAL_REWARDS} from './config/special-rewards.default.js';
const attackIds=new Set(['C01','C02','C04','C05','C06','C07','C10','C11','C12','C26','A05','C18','C19','N01','N02','N03','N04']);
export function specialFinish(e,state){
 if(state.specialRewardPolicy!=='enhanced'||e.type!=='shoot')return null;
 const template=state.routinePlan?.id,code=template?.startsWith('EX_')?template.slice(3):null;
 if(code&&attackIds.has(code))return {source:code,sourceEvent:state.actionHistory.length+1,policy:SPECIAL_REWARDS};
 if(e.decision?.wholeFlowTerminal&&/^CA0[12346]$/.test(template||''))return {source:template,sourceEvent:state.actionHistory.length+1,policy:SPECIAL_REWARDS};
 const previous=state.actionHistory.at(-1),holder=previous?.actionOutcomeState?.ball?.carrier||previous?.ballStateAfter?.carrier,actor=(e.side?'对手':'我方')+e.actor.num+'号'+e.actor.role;
 if(previous?.side!==e.side||holder!==actor||previous.rules?.verdict)return null;
 const action=previous.spectacles?.find(s=>s.side===e.side&&attackIds.has(s.id));
 return action?{source:action.id,sourceEvent:previous.eventId,policy:SPECIAL_REWARDS}:null;
}
export function enhanceShot(model,reward){if(!reward)return model;const onTarget=Math.min(1,model.onTarget+reward.policy.shotOnTargetPoints/100),goalGivenOnTarget=Math.min(1,model.goalGivenOnTarget+reward.policy.beatKeeperPoints/100);return {...model,onTarget,goalGivenOnTarget,goalWithKeeper:onTarget*goalGivenOnTarget,saveChance:1-goalGivenOnTarget,specialReward:{...reward,ordinaryOnTarget:model.onTarget,ordinaryBeatKeeper:model.goalGivenOnTarget}};}
