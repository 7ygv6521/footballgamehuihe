import {TACTICAL_POLICY} from './config/tactical-policy.default.js';
// Intention weights only. Personal preferences remain independent; execution is unchanged.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function actionLaneFit(built,a){
 if(a.clearanceKind||a.type==='shoot'||a.category==='protect')return 0;
 if(built.shotScene?.oneOnOne&&built.shotScene.centralWindow&&built.location.depth<=21)return 0;
 // A deployment may justify a local compromise, not a long retreat just to reach its lane.
 if((a.progress||0)<-14)return 0;
 const pressure=a.pressure||0,risk=a.passRisk?.risk||a.routeRisk||0;
 return clamp(1/(1+Math.max(0,pressure-1)*.6+risk*.35),.2,1);
}
export const TACTICAL_VERSION='v451-five-styles-1';
export function tacticalActionFeature(built,a){
 const n=TACTICAL_POLICY.actionThresholds,length=Math.hypot(a.target.x-built.start.x,a.target.y-built.start.y),forward=(a.progress||0)>3.5;
 if(a.clearanceKind)return built.pressure>0?'clearancePressure':'clearanceNoPressure';
 if(a.type==='pass'){
  if(a.tacticalIntent==='cross')return 'cross';
  if(a.tacticalIntent==='cutback')return 'cutback';
  if(a.loft){const outlet=a.passRisk?.outlet,opportunity=Math.abs(a.target.y-built.start.y)>=n.switchWidth&&(a.progress||0)>=-n.switchRetreat&&outlet?.hasExit&&outlet.adjacent<=n.outletPressure;return opportunity?'highSwitch':a.deliveryKind==='long-pass'||length>28?'highLong':'highChip';}
  if(a.mode==='space'&&forward)return 'through';
  return length<=n.short?(forward?'shortForward':'shortRetain'):'groundLong';
 }
 return forward?(a.category==='dribble'?'dribbleForward':'carryForward'):'carryOther';
}
export function actionTacticalInfluence(built,a,coach){
 const strength=clamp(coach.strength||0,0,1),transition=!!built.scene.justWonPossession,closeChance=built.shotScene?.oneOnOne&&built.shotScene.centralWindow&&built.location.depth<=21,base={version:TACTICAL_VERSION,order:coach.order,transition};
 if(!strength||a.type==='shoot'||a.category==='protect'||closeChance)return {...base,multiplier:1,reason:closeChance?'preserve-current-clear-chance':!strength?'no coach influence':'terminal or protection choice unchanged'};
 const profile=TACTICAL_POLICY.profiles[coach.order];if(!profile)return {...base,multiplier:1,reason:'unknown tactical profile'};
 const feature=tacticalActionFeature(built,a),forward=(a.progress||0)>3.5;let factor=profile.actions[feature]??1;
 if(coach.order==='counter'&&!transition&&['highLong','groundLong','carryForward','dribbleForward','through'].includes(feature))factor=1+(factor-1)*.4;
 if(transition&&forward&&!a.clearanceKind)factor*=profile.transitionGain;
 const multiplier=1+strength*(factor-1);return {...base,feature,styleFactor:factor,strength,multiplier,reason:profile.label+'：'+feature+'；按听令与熟悉程度加权，保留其他选择'};
}
export function dutyTacticalInfluence(p,slot,{attacking,transition,emergency,ball,target}){
 const c=p.coachResponse;if(!c?.strength)return 0;const policy=TACTICAL_POLICY.profiles[c.order];if(!policy)return 0;
 let bonus=(attacking?policy.duties.attacking:policy.duties.defending)[slot.kind]||0;
 if(c.order==='counter'&&attacking&&transition)bonus=policy.duties.transition[slot.kind]??bonus;
 if(c.order==='possession'&&attacking&&ball&&target){const anchor=slot.extra.supportAnchor||ball,d=Math.hypot(target.x-anchor.x,target.y-anchor.y),n=TACTICAL_POLICY.dutyShape;
  if(slot.kind==='SUPPORT')bonus+=d<=n.connectionRadius?n.connectionBonus:-n.remoteSupportCost;
  if(slot.kind==='FORWARD_RUN'&&!slot.extra.crossingRun&&d>n.longRunRadius)bonus-=n.longRunCost;
 }
 return c.strength*bonus;
}
// Add style-specific geometric intentions. No abilities, budgets or extra draws are read.
export function tacticalDutyTargets(p,slot,targets,{attacking,ball}){
 const c=p.coachResponse,profile=c?.strength&&TACTICAL_POLICY.profiles[c.order];if(!profile||!attacking||slot.extra.crossingRun||slot.extra.attackCover||slot.extra.attackMark)return targets;
 const dir=p.side===0?1:-1,anchor=slot.extra.supportAnchor||ball,out=[...targets],step=TACTICAL_POLICY.actionThresholds.runStep,n=TACTICAL_POLICY.dutyShape;
 if(slot.kind==='SUPPORT')for(const dx of profile.supportDistances)for(const dy of[-n.supportLateral,n.supportLateral])out.push({x:anchor.x+dir*dx,y:anchor.y+dy});
 if(slot.kind==='FORWARD_RUN')for(const dx of profile.runDistances)for(const dy of[-step,0,step])out.push({x:p.x+dir*dx,y:p.y+dy});
 return out;
}
