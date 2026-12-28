import {pitchDistance} from './open-play.js';
import {tacticalDefenceLine,tacticalSlotBonus,attackingArrangements} from './tactical-organization.js';
import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
import {TACTICAL_POLICY} from './config/tactical-policy.default.js';
import {dutyTacticalInfluence,tacticalDutyTargets} from './tactical-policy.js';
import {coachResponse,preferenceMultiplier,laneInfluence} from './coach-influence.js';
import {deploymentTargets,deploymentShape} from './deployment.js';
import {tacticalPressure} from './decision/pressure.js';
import {patchDecision} from './behaviour-patches.js';
import {inGridPenaltyArea} from './pitch-zones.js';
import {DECISION_CONFIG,roleDecisionFactor} from './config/decision.default.js';
import {TEAM_PLAN} from './config/team-plan.default.js';
import {responsibilityContext,responsibilityTargets,responsibilityScore} from './position-responsibility.js';
import {planDefensivePhase,outletCandidates} from './defence/phase-plan.js';
import {geometryLocation,geometryLine,lateTrailing,effectivePreferences,wingCrossContext,geometryTransitRisk,geometryOutletQuality,createOutletQualityCache} from './decision-model.js';
import {formationWidthRank,isOuterWidth,widthFlank,widthTargetY} from './formation/width-duty.js';
export const DUTY_LABELS={APPROACH:'接近施压',SUPPORT:'接应/回接',SUPPORT_WIDE:'拉开宽度',FORWARD_RUN:'向前跑动',MARK:'盯住接应者',CUT_LANE:'封传球线路',COVER:'局部协防',SHAPE:'守住区域',COUNTER:'保留反击出口',REST_DEFENCE:'保护后场',STUN:'硬直',PRIMARY:'球相关动作'};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),bound=p=>({x:clamp(Math.round(p.x/PITCH_CW-.5)*PITCH_CW+PITCH_CW/2,PITCH_CW/2,116.052631578947-PITCH_CW/2),y:clamp(Math.round(p.y/(80.3636363636364/PITCH_ROWS)-.5)*(80.3636363636364/PITCH_ROWS)+80.3636363636364/(2*PITCH_ROWS),80.3636363636364/(2*PITCH_ROWS),80.3636363636364-80.3636363636364/(2*PITCH_ROWS))}),key=p=>Math.round(p.x/PITCH_CW-.5)+','+Math.round(p.y/(80.3636363636364/PITCH_ROWS)-.5);
export function positionCategory(role=''){return role.includes('门将')?'keeper':role.includes('锋')?'forward':/后腰|中场|前腰|前卫|翼卫/.test(role)?'midfield':'defender';}
export function personalShape(p,side,ball,{secondLastX=null,effPrefs=null}={}){const dir=p.side===0?1:-1,attacking=p.side===side,xRun=Number(effPrefs?.xRun)||0,xWidth=Number(effPrefs?.xWidth)||0;let x=p.hx+clamp(ball.x-58.0263157894737,-28,28)*.25,y=p.hy+clamp(ball.y-40.1818181818182,-22,22)*.12;if(attacking&&positionCategory(p.role)!=='keeper'){x+=dir*xRun*6.2;const off=y-40.1818181818182;if(Math.abs(off)>8&&!/中卫/.test(p.role||'')){if(xWidth<0)y-=Math.sign(off)*Math.min(Math.abs(off)-7,(-xWidth)*7.2);else if(xWidth>0)y+=Math.sign(off)*xWidth*6.2;}}if(attacking&&secondLastX!=null)x=dir>0?Math.min(x,Math.max(ball.x,secondLastX,58.0263157894737)-2):Math.max(x,Math.min(ball.x,secondLastX,58.0263157894737)+2);return bound({x,y});}
// Only current geometry establishes protection. Assigned tasks are never credited as arrivals.
export function attackProtectionSnapshot(players,side,ball,settings=TEAM_PLAN.attackProtection){
 const ownDepth=p=>side===0?p.x:116.052631578947-p.x,own=players.filter(p=>p.side===side&&!p.stunned&&positionCategory(p.role)!=='keeper'),u=ownDepth(ball),goalSide=(p,t)=>ownDepth(p)<=ownDepth(t)-settings.goalSideGap&&distance(p,t)<=settings.coverageRadius;
 const outlets=players.filter(p=>p.side!==side&&!p.stunned&&positionCategory(p.role)!=='keeper'&&ownDepth(p)<u-settings.outletBehindBall&&ownDepth(p)<=settings.outletMaxOwnDepth).map(t=>({id:t.id,side:t.side,x:t.x,y:t.y,role:t.role,threat:clamp((70-ownDepth(t))/70,0,1)+clamp(1-Math.abs(t.y-40.1818181818182)/40.1818181818182,0,1)*.35,covering:own.filter(p=>goalSide(p,t)).map(p=>p.id).sort()})).sort((a,b)=>b.threat-a.threat||a.id.localeCompare(b.id)).slice(0,settings.maxMarkedOutlets);
 const anchorU=clamp(Math.min(u-settings.coverBehindBall,...outlets.map(t=>ownDepth(t)-settings.coverBehindThreat)),3.5,settings.coverMaxOwnDepth),anchor=bound({x:side===0?anchorU:116.052631578947-anchorU,y:40.1818181818182+clamp(ball.y-40.1818181818182,-22,22)*.2});
 const centralCover=own.filter(p=>ownDepth(p)<=u-settings.coverBehindBall&&Math.abs(p.y-40.1818181818182)<=settings.centralHalfWidth).map(p=>p.id).sort();
 return {side,ball:{...ball},outlets,anchor,centralCover,policy:'current-positions-only; assignment-is-not-coverage'};
}
export function attackDeparture(p,target,snapshot,settings=TEAM_PLAN.attackProtection){
 const dir=p.side===0?1:-1,u=q=>p.side===0?q.x:116.052631578947-q.x,advanced=dir*(target.x-p.x)>settings.advanceTolerance,leaves=[],uncovered=[];let cost=0;
 if(!advanced)return {cost,leaves,uncovered};
 for(const t of snapshot.outlets){const covers=u(target)<=u(t)-settings.goalSideGap&&distance(target,t)<=settings.coverageRadius;if(t.covering.length===1&&t.covering[0]===p.id&&!covers){cost+=settings.soleMarkerCost;leaves.push(t.id);}else if(!t.covering.length&&distance(target,t)>distance(p,t)+7&&distance(p,t)<=settings.coverageRadius+7){cost+=settings.uncoveredOutletCost;uncovered.push(t.id);}}
 const leavesCentral=snapshot.centralCover.length===1&&snapshot.centralCover[0]===p.id&&(u(target)>u(snapshot.ball)-settings.coverBehindBall||Math.abs(target.y-40.1818181818182)>settings.centralHalfWidth);
 if(leavesCentral)cost+=settings.lastCentralCoverCost;
 return {cost:Math.min(settings.maxDepartureCost,cost),leaves,uncovered,leavesCentral};
}
// This module confirms intentions from observable geometry, tendencies and coach settings.
// It deliberately does not ask whether a particular player can complete a move this turn.
export function assignTeamDuties({players,side,ball,continuousPitch=false,fixed=[],approach=null,activePress=false,ballHolderId=null,actionType=null,transition=false,actionPlan=null,shooting=false,wingAttack=false,delivery=null,chemistry=[3,3],teamCoaching,coachResponses={},focus=['balanced','balanced'],orders=['attack','attack'],previous=[],round=1,totalRounds=60,score=[0,0],draws={},config=DECISION_CONFIG}){
 players=players.map(p=>({...p,coachResponse:coachResponses[p.id]||coachResponse({settings:teamCoaching,side:p.side,order:orders[p.side],focus:focus[p.side],personal:p.preferences?.xObey||0,hasPersona:!!p.hasPersona,roll:draws['coach:'+p.id]??draws[p.id]??.5})}));
 const fixedSet=new Set(fixed),available=players.filter(p=>!fixedSet.has(p.id)&&!p.stunned&&positionCategory(p.role)!=='keeper'),dir=side===0?1:-1,goal=side===0?116.052631578947:0,defending=1-side,attackers=players.filter(p=>p.side===side),enemies=players.filter(p=>p.side!==side),depth=Math.abs(goal-ball.x),danger=shooting?1:clamp((35-depth)/25,0,1),ballU=side===0?ball.x:116.052631578947-ball.x,pressure=tacticalPressure(ball,enemies,side).count,line=enemies.map(p=>dir*p.x).sort((a,b)=>b-a),secondLastX=line[1]!=null?line[1]/dir:goal,urgent=lateTrailing({round,totalRounds,score},side,config),leadingLate=round/totalRounds>=config.lateFraction&&score[side]>score[1-side],crossing=wingAttack||wingCrossContext(ball,side,config),highDelivery=delivery&&['long-pass','chip','clearance'].includes(delivery.kind),context=shooting?'direct-chance':crossing?'wide-delivery':ballU<35?(pressure?'pressed-build-up':'build-up'):ballU<70?'progression':'front-attack';
 // A confirmed forward pass changes the attacking purpose, not the execution budget.
 const advances=actionPlan?.type==='pass'&&actionPlan.target&&dir*(Math.floor(actionPlan.target.x/PITCH_CW)-Math.floor(ball.x/PITCH_CW))>=TACTICAL_POLICY.advanceAnchorCells;
 const developmentAnchor=advances?bound(actionPlan.target):ball;
 const developmentU=side===0?developmentAnchor.x:116.052631578947-developmentAnchor.x;
 const developmentTargets=(dxs,dys)=>gridTargets(dxs,dys,developmentAnchor);
 const old=new Map(previous.filter(t=>t.phaseSide===side&&t.purpose&&distance(t.ball||ball,ball)<=config.purpose.ballShift).map(t=>[t.id,t])),tasks=new Map(),slots=[],claimed=[],completedSlots=new Set(),remaining=new Map(available.map(p=>[p.id,p]));
 const regions=new Map(available.map(p=>[p.id,responsibilityContext(p,players)]));
 const effMap=new Map(players.map(p=>[p.id,effectivePreferences(p,p.coachResponse.order,p.coachResponse.heard,config,p.coachResponse.strength)]));
 const effOf=p=>effMap.get(p.id)||effectivePreferences(p,p.coachResponse.order,p.coachResponse.heard,config,p.coachResponse.strength);
 const level=s=>clamp(Math.round(chemistry[s]??3),1,5),pref=(p,k)=>effOf(p)[k]||0,onside=t=>dir*t.x<=Math.max(dir*ball.x,dir*secondLastX,dir*58.0263157894737)-1;
 const onsideDepth=Math.max(dir*ball.x,dir*secondLastX,dir*58.0263157894737)-1,onsideX=dir*(Math.floor((onsideDepth-PITCH_CW/2)/PITCH_CW)*PITCH_CW+PITCH_CW/2);
 const arrangements=attackingArrangements({players,coachResponses:Object.fromEntries(players.map(p=>[p.id,p.coachResponse])),justWonPossession:transition},players.find(p=>p.id===ballHolderId)||{side,x:ball.x,y:ball.y});
 const liveWidth=continuousPitch&&actionType!=='preparation';
 const reachX=p=>dir>0?Math.min(p.x,onsideX):Math.max(p.x,onsideX);
 const wideX=p=>{
  if(!liveWidth)return reachX(p);
  const step=clamp(dir*(developmentAnchor.x-p.x)+1,-2,16);
  return dir*Math.min(dir*onsideX,dir*p.x+step)
 };
 const dutyTargetCache=new Map();
 const dutyTargets=(p,slot)=>{const ck=p.id+'|'+slot.id;const hit=dutyTargetCache.get(ck);if(hit)return hit;let res;if(slot.kind==='SUPPORT_WIDE')res=[bound({x:wideX(p),y:isOuterWidth(p)&&(!liveWidth||widthFlank(p)===slot.extra.widthFlank)?p.y:widthTargetY(slot.extra.widthFlank)})];else{const original=responsibilityTargets(p,slot,ball,regions.get(p.id),TEAM_PLAN.responsibility),styled=tacticalDutyTargets(p,slot,original,{attacking:p.side===side,ball}).map(t=>original.includes(t)?t:bound(t));const proposal=arrangements.find(q=>q.playerId===p.id);if(proposal&&p.side===side&&['SUPPORT','FORWARD_RUN'].includes(slot.kind)&&!slot.extra.crossingRun)styled.push(proposal.target);const ep=effOf(p),xw=Number(ep.xWidth)||0,xr=Number(ep.xRun)||0;if(p.side===side&&!slot.extra.crossingRun){if(slot.kind==='FORWARD_RUN'){if(xw<=-.8){const hy=(p.y<40.1818181818182)?31.25:49.11;styled.push(bound({x:p.x+dir*14,y:hy}),bound({x:p.x+dir*21,y:40.1818181818182}));}else if(xw>=.8){const fy=(p.hy??p.y)<40.1818181818182?4.46:75.9;styled.push(bound({x:p.x+dir*14,y:fy}),bound({x:p.x+dir*21,y:fy}));}}else if(slot.kind==='SUPPORT'){if(xr<=-.8)styled.push(bound({x:developmentAnchor.x-dir*7,y:clamp((p.y+developmentAnchor.y)*.5,13.4,66.9)}),bound({x:developmentAnchor.x,y:40.1818181818182}));if(xw>=1){const fy=(p.hy??p.y)<40.1818181818182?4.46:75.9;styled.push(bound({x:developmentAnchor.x+dir*7,y:fy}));}}}res=deploymentTargets(p,slot,styled,{attacking:p.side===side,onsideX});}dutyTargetCache.set(ck,res);return res;};
 function demand(team,kind,purpose,priority,targets,extra={}){slots.push({id:'d'+slots.length,team,kind,purpose,priority,targets,extra});}
 const gridTargets=(dxs,dys,anchor=ball)=>dxs.flatMap(dx=>dys.map(dy=>bound({x:anchor.x+dir*dx,y:anchor.y+dy})));
 const attackProtection=attackProtectionSnapshot(players,side,ball),structure=TEAM_PLAN.structure;
 const du=p=>defending===0?p.x:116.052631578947-p.x,backs=enemies.filter(p=>positionCategory(p.role)==='defender'&&!p.stunned),heldDepths=backs.filter(p=>!fixedSet.has(p.id)&&du(p)<=du(ball)+7).map(du).sort((a,b)=>a-b),median=heldDepths.length?heldDepths[Math.floor((heldDepths.length-1)/2)]:du(ball)-14;
 const normalSettings=TEAM_PLAN.normalDefence,emergencyDefence=shooting||inGridPenaltyArea(defending,ball),normalDefence=!emergencyDefence;
 const defensivePhase=planDefensivePhase({players,attackingSide:side,ball,orders,score,round,totalRounds,emergency:emergencyDefence});
 const lineFloor=normalDefence&&du(ball)>normalSettings.highBallDepth?normalSettings.lineFloorWhenBallHigh:3.5;
 const sharedLine=clamp(Math.min(du(ball)-config.defence.lineBehindBall,median+structure.maxLineStep),lineFloor,normalSettings.lineMax);
 const counterReserved=new Map(),reservedSlots=[];let eligibleOutletCount=0;
 {const pool=outletCandidates(available,defensivePhase,ball,fixedSet),count=Math.min(defensivePhase.outletCount,Math.max(0,available.filter(p=>p.side===defending).length-defensivePhase.protectMinimum));
  eligibleOutletCount=Math.min(count,pool.length);
  for(let i=0;i<Math.min(count,pool.length);i++){
   const lateral=count>1?(i===0?22.3232323232323:58.040404040404):(ball.y>=40.1818181818182?22.3232323232323:58.040404040404),u=normalSettings.outletDepths[i]??normalSettings.outletMinDepth,targets=[-7.55,0,7.55].map(dy=>bound({x:defending===0?u:116.052631578947-u,y:lateral+dy}));
   const remainingPool=pool.filter(p=>!counterReserved.has(p.id)),forwardPool=remainingPool.filter(p=>du(p)>58.0263157894737);const options=(i===0&&forwardPool.length?forwardPool:remainingPool).map(p=>{const role=positionCategory(p.role),roleBonus=role==='forward'?normalSettings.outletRoleBonus:role==='midfield'?normalSettings.outletMidfieldBonus:0;return {p,score:roleBonus-distance(p,targets[1])*TEAM_PLAN.distanceCost+Math.log(preferenceMultiplier(pref(p,'forwardRun'),config)*roleDecisionFactor(p,'attack',config))*TEAM_PLAN.preferenceGain+(du(p)>58.0263157894737?8:0)+(draws[p.id]??.5)*3};}).sort((a,b)=>b.score-a.score||a.p.id.localeCompare(b.p.id));
   const selected=options[0]?.p;if(selected){const u=Math.max(normalSettings.outletDepths[i]??normalSettings.outletMinDepth,du(selected));const safeTargets=targets.map(t=>bound({x:defending===0?u:116.052631578947-u,y:t.y}));counterReserved.set(selected.id,safeTargets);reservedSlots.push({player:selected.id,targets:safeTargets});}
  }
 }

 const defensiveContext={side:defending,lineOwnDepth:sharedLine,ballOwnDepth:du(ball),currentHoldingIds:backs.filter(p=>!fixedSet.has(p.id)).map(p=>p.id).sort(),activeIds:[...fixedSet].sort(),normalDefence,emergencyDefence,eligibleOutletCount,reservedOutlets:reservedSlots.map(x=>({id:x.player,targets:x.targets})),phase:defensivePhase,assignmentIsCoverage:false};
 const markTargets=(t,team)=>[-7.55,0,7.55].map(dy=>bound({x:t.x-(team===0?1:-1)*PITCH_CW,y:t.y+dy}));
 function coverageIntent(t){return {objectId:t.markedPlayer,goalSideGap:TEAM_PLAN.attackProtection.goalSideGap,radius:structure.markRadius,offset:7,maxOwnDepth:t.attackMark?TEAM_PLAN.attackProtection.coverMaxOwnDepth:(t.tacticalLineOwnDepth??sharedLine)+structure.markAheadLine};}
 function protectionRemaining(){const planned=new Map(claimed.map(t=>[t.id,t.target])),ownU=q=>side===0?q.x:116.052631578947-q.x,still=(id,t)=>{const q=planned.get(id);return !q||ownU(q)<=ownU(t)-TEAM_PLAN.attackProtection.goalSideGap&&distance(q,t)<=TEAM_PLAN.attackProtection.coverageRadius;};return {...attackProtection,outlets:attackProtection.outlets.map(t=>({...t,covering:t.covering.filter(id=>!fixedSet.has(id)&&still(id,t))})),centralCover:attackProtection.centralCover.filter(id=>!fixedSet.has(id)&&(!planned.has(id)||ownU(planned.get(id))<=ownU(ball)-14&&Math.abs(planned.get(id).y-40.1818181818182)<=TEAM_PLAN.attackProtection.centralHalfWidth))};}

 for(const outlet of reservedSlots)demand(defending,'COUNTER','normal-defence-outlet',normalSettings.outletPriority,outlet.targets,{onlyPlayer:outlet.player,normalDefenceOutlet:true,preferredRole:'forward'});
 // Defender responsibilities are proposals; a selected defender is not assumed to have arrived.
 if(approach&&!activePress&&remaining.has(approach.id))demand(defending,'APPROACH','approach',defensivePhase.pressurePriority,[approach.target],{onlyPlayer:approach.id});
 if(!approach&&!activePress&&['carry','pass','shoot'].includes(actionType)){
  const pressAnchor=actionType==='pass'&&actionPlan?.target?bound(actionPlan.target):actionType==='carry'&&actionPlan?.target?bound(actionPlan.target):ball;
  const pressTargets=gridTargets([0,7],[-7.55,0,7.55],pressAnchor).filter(t=>distance(t,pressAnchor)>4&&distance(t,pressAnchor)<12);
  for(let i=0;i<defensivePhase.pressSlots;i++)demand(defending,'APPROACH','approach-'+i,defensivePhase.pressurePriority-i*7,pressTargets,{pressureAnchor:{...pressAnchor}});
 }
 const defensive=enemies.filter(p=>positionCategory(p.role)==='defender'),toOwn=p=>defending===0?p.x:116.052631578947-p.x,lineU=sharedLine,shift=clamp(ball.y-40.1818181818182,-22,22)*config.defence.ballShift,advanced=defensive.filter(p=>toOwn(p)>toOwn(ball)+7).map(p=>p.id);
 const lineCount=Math.min(defensive.length,normalDefence?normalSettings.lineSlots:normalSettings.deepLineSlots);defensiveContext.lineSlotCount=lineCount;
 for(const [i,p]of defensive.slice().sort((a,b)=>a.hy-b.hy||a.id.localeCompare(b.id)).slice(0,lineCount).entries()){
  const anchor=bound({x:defending===0?lineU-((i%2)?structure.weakSideDepth:0):116.052631578947-lineU+((i%2)?structure.weakSideDepth:0),y:(lineCount===1?40.1818181818182:21.2818181818182+i*37.8/(lineCount-1))+shift}),covered=false;
  if(!covered)demand(defending,'COVER','dynamic-defensive-line',TEAM_PLAN.priority.line,[anchor],{defenceSlot:{id:'line-'+i,anchor,ball:{...ball},weakSide:(anchor.y-40.1818181818182)*(ball.y-40.1818181818182)<0,lineOwnDepth:lineU,coveringFor:p.id,advancedDefenders:advanced},preferredRole:'defender'});
 }
 const threats=attackers.filter(p=>p.id!==ballHolderId&&!p.role.includes('门将')&&distance(p,ball)<40).sort((a,b)=>geometryLocation(b,side).value-geometryLocation(a,side).value||a.id.localeCompare(b.id));
 for(const t of threats.slice(0,defensivePhase.markSlots))demand(defending,'MARK','mark-'+t.id,defensivePhase.markPriority+geometryLocation(t,side).value*20,markTargets(t,defending),{markedPlayer:t.id});
 if(emergencyDefence||!lineCount)demand(defending,'COVER','cover',defensivePhase.coverPriority,[-7.55,7.55].map(dy=>bound({x:defending===0?sharedLine:116.052631578947-sharedLine,y:40.1818181818182+shift+dy})),{});
 // All attacking responsibilities compete together. No early pass consumes the best runners.
 for(let i=0;i<TEAM_PLAN.slotCounts.support;i++)demand(side,'SUPPORT','short-support',TEAM_PLAN.priority.short+(pressure?7:0)-(shooting?14:0),gridTargets([-7,0,7],level(side)<=2?[-15.1,-7.55,7.55,15.1]:i===0?[-15.1,-7.55]:[7.55,15.1],advances&&i===1?developmentAnchor:ball),{supportAnchor:{...(advances&&i===1?developmentAnchor:ball)},supportReach:'intent-only-not-guaranteed',preferredRole:'midfield'});
 if(developmentU<77.3684210526316)demand(side,'SUPPORT','between-lines',TEAM_PLAN.priority.connection,developmentTargets([7,14,21],[-15.1,-7.55,7.55,15.1]),{connectionOutlet:true,supportAnchor:{...ball},preferredRole:'midfield'});
 if(developmentU<58.0263157894737)demand(side,'FORWARD_RUN','depth-outlet',TEAM_PLAN.priority.depth,developmentTargets(TEAM_PLAN.development.depthDistances,[-15.1,0,15.1]),{depthOutlet:true,supportAnchor:{...ball},preferredRole:'forward'});
 for(let i=0;i<(urgent?3:2);i++)demand(side,'FORWARD_RUN','forward-development',TEAM_PLAN.priority.run+(urgent?12:0)+(developmentU>66.3157894736842?5:0)-(leadingLate?8:0),developmentTargets(TEAM_PLAN.development.forwardDistances,level(side)<=2?[-15.1,-7.55,0,7.55,15.1]:i%2?[-15.1,-7.55]:[0,7.55,15.1]),{supportAnchor:{...ball},preferredRole:'forward'});
 const usefulWidth=p=>{
  if(!liveWidth)return true;
  if(p.stunned||p.id===ballHolderId)return false;
  const back=dir*(developmentAnchor.x-p.x)*105/116.052631578947;
  if(back>15||back< -29)return false;
  if(enemies.some(q=>pitchDistance(p,q)<1.55))return false;
  return true
 };
 const nearFlank=widthFlank(ball),outerOccupied=[0,1].map(flank=>attackers.some(p=>!p.keeper&&widthFlank(p)===flank&&isOuterWidth(p)&&usefulWidth(p)));
 if(!outerOccupied[nearFlank])demand(side,'SUPPORT_WIDE','width',TEAM_PLAN.priority.width+(liveWidth&&developmentU>=48?24:13),[bound({x:developmentAnchor.x+dir*PITCH_CW,y:widthTargetY(nearFlank)})],{supportAnchor:{...developmentAnchor},developmentAnchor:{...developmentAnchor},widthFlank:nearFlank});
 const farFlank=1-nearFlank;
 if(!outerOccupied[farFlank])demand(side,'SUPPORT_WIDE','weak-width',TEAM_PLAN.priority.width-TEAM_PLAN.development.weakWidthPriorityOffset+20,[bound({x:developmentAnchor.x+dir*PITCH_CW,y:widthTargetY(farFlank)})],{supportAnchor:{...developmentAnchor},preferredRole:'midfield',weakWidth:true,widthFlank:farFlank});
 for(const t of attackProtection.outlets)demand(side,'MARK','attack-mark-'+t.id,TEAM_PLAN.attackProtection.markPriority+t.threat*6,markTargets(t,side),{markedPlayer:t.id,attackMark:true,protectionAnchor:{...ball},preferredRole:'defender',protectionThreat:{id:t.id,x:t.x,y:t.y,actualCoverIds:t.covering}});
 const protectionTargets=[-7.55,7.55].flatMap(dy=>[-7,0].map(dx=>bound({x:attackProtection.anchor.x+dir*dx,y:attackProtection.anchor.y+dy})));
 for(let i=0;i<(attackProtection.outlets.length?1:TEAM_PLAN.slotCounts.rear);i++)demand(side,'REST_DEFENCE','rear-protection',TEAM_PLAN.attackProtection.coverPriority+(leadingLate?10:0),protectionTargets,{protectionAnchor:{...ball},attackCover:true,coverAnchor:attackProtection.anchor,preferredRole:'defender'});
 if(crossing)for(let i=0;i<TEAM_PLAN.slotCounts.box;i++)demand(side,'FORWARD_RUN','box-reception',TEAM_PLAN.priority.box,[10.5,17.5].flatMap(d=>[32.6218181818182,40.1818181818182,47.7418181818182].map(y=>bound({x:goal-dir*d,y}))),{crossingRun:true,deliveryRole:'box-reception',supportAnchor:{...ball},preferredRole:'forward'});
 if(highDelivery)demand(side,'SUPPORT','second-ball-outlet',TEAM_PLAN.priority.second,gridTargets([-7],[-7.55,7.55],delivery.target),{deliveryRole:'second-ball-outlet',supportAnchor:{...delivery.target}});
 // Additional responsibilities are optional alternatives for players who actually heard this style.
 // They do not alter the existing slots or credit planned protection as already established.
 const styleNumbers=TACTICAL_POLICY.dutyShape;
 demand(side,'SUPPORT','possession-connection',TEAM_PLAN.priority.short+styleNumbers.connectionPriorityBonus,gridTargets(styleNumbers.connectionForward,[-styleNumbers.connectionLateral,styleNumbers.connectionLateral],developmentAnchor),{styleOnly:'possession',supportAnchor:{...developmentAnchor},preferredRole:'midfield'});
 if(ballU>styleNumbers.screenMinimumBallDepth){const screen=bound({x:ball.x-dir*styleNumbers.screenBehindBall,y:40.1818181818182+(ball.y-40.1818181818182)*styleNumbers.screenLateralFollow});demand(side,'REST_DEFENCE','defend-balance',TEAM_PLAN.priority.rear+styleNumbers.balancePriorityBonus,styleNumbers.screenLateralOffsets.map(dy=>bound({x:screen.x,y:screen.y+dy})),{styleOnly:'defend',attackCover:true,coverAnchor:screen,protectionAnchor:{...ball},preferredRole:'midfield'});}
 if(normalDefence){
  demand(defending,'COUNTER','counter-extra-outlet',normalSettings.outletPriority-styleNumbers.extraOutletPriorityReduction,styleNumbers.extraOutletLanes.map(y=>bound({x:defending===0?styleNumbers.extraOutletDepth:116.052631578947-styleNumbers.extraOutletDepth,y})),{styleOnly:'counter',outletMinCurrentDepth:styleNumbers.minOutletCurrentDepth,preferredRole:'forward',normalDefenceOutlet:true});
  demand(defending,'COVER','defend-screen-lane',TEAM_PLAN.priority.cover+styleNumbers.screenLanePriorityBonus,gridTargets(styleNumbers.screenLaneDepthOffsets,styleNumbers.screenLateralOffsets),{styleOnly:'defend',preferredRole:'midfield'});
 }
 if(normalDefence){
  const n=TACTICAL_POLICY.organization.press;
  if(du(ball)>=n.minimumBallOwnDepth){
   if(!activePress)demand(defending,'APPROACH','high-press-close',n.approachPriority,gridTargets([PITCH_CW],[-PITCH_CH,0,PITCH_CH]),{styleOnly:'attack',preferredRole:'forward'});
   for(const t of threats.slice(0,2))demand(defending,'CUT_LANE','high-press-outlet-'+t.id,n.lanePriority,[bound({x:ball.x+(t.x-ball.x)*.6,y:ball.y+(t.y-ball.y)*.6})],{styleOnly:'attack',preferredRole:'midfield',laneObject:t.id});
  }
 }
 for(let i=0;i<2;i++)demand(side,'REST_DEFENCE','low-block-balance-'+i,67-i,protectionTargets,{styleOnly:'defend',attackCover:true,coverAnchor:attackProtection.anchor,protectionAnchor:{...ball},preferredRole:i?'midfield':'defender'});
 if(ballU>58.0263157894737){
  const right=focus[side]==='right'?side===0:focus[side]==='left'?side!==0:ball.y>=40.1818181818182,lane=right?66.969696969697:13.3939393939394;
  demand(side,'FORWARD_RUN','wing-overlap',65,[bound({x:ball.x+dir*14,y:lane}),bound({x:ball.x+dir*21,y:lane})],{styleOnly:'wing',preferredRole:'midfield',supportAnchor:{...ball}});
  if(ballU>69.6315789473684)for(let i=0;i<2;i++)demand(side,'FORWARD_RUN','wing-box-arrival-'+i,66-i,[bound({x:goal-dir*(i?17.5:10.5),y:i?47.7418181818182:32.6218181818182})],{styleOnly:'wing',crossingRun:true,supportAnchor:{...ball},preferredRole:'forward'});
 }
 const patchChoices=new Map(),patchOutcomes=new Map(),closest=(pool,target)=>pool.slice().sort((a,b)=>distance(a,target)-distance(b,target)||a.id.localeCompare(b.id))[0];
 const exposed=tacticalPressure(ball,enemies.filter(p=>positionCategory(p.role)!=='keeper'),side).count;
 const existingShort=attackers.some(p=>p.id!==ballHolderId&&positionCategory(p.role)!=='keeper'&&distance(p,ball)<=21&&!geometryLine(ball,p,enemies).length&&tacticalPressure(p,enemies,side).count<=1);
 const shortAgent=exposed&&!existingShort?closest(available.filter(p=>p.side===side&&distance(p,ball)<=35),ball):null;
 const boxCount=attackers.filter(p=>p.id!==ballHolderId&&inGridPenaltyArea(defending,p)).length;
 const crossAgent=crossing&&boxCount<2?closest(available.filter(p=>p.side===side&&!inGridPenaltyArea(defending,p)),{x:goal-dir*10.5,y:40.1818181818182}):null;
 const lateAgent=urgent?closest(available.filter(p=>p.side===side),{x:ball.x+dir*21,y:40.1818181818182}):null;
 function decisionPatch(p){if(patchChoices.has(p.id))return patchChoices.get(p.id);const keys=[];
  const sole=attackProtection.centralCover.length===1&&attackProtection.centralCover[0]===p.id||attackProtection.outlets.some(t=>t.covering.length===1&&t.covering[0]===p.id);
  if(actionType!=='preparation'){
   if(p.side===side&&sole)keys.push('keepLastCover');
   if(p.id===shortAgent?.id)keys.push('pressureSupport');
   if(p.id===crossAgent?.id)keys.push('crossReception');
   if(p.side===defending&&activePress&&!counterReserved.has(p.id)&&distance(p,ball)<=28)keys.push('secondCover');
   if(p.id===lateAgent?.id)keys.push('lateForward');
  }
  let result=null;const roll=draws['patch:'+p.id]??.5;
  // Disabled high priority rules do not swallow enabled lower priorities.
  for(const key of keys){const choice=patchDecision(config,key,p.side,roll);if(choice.enabled){result=choice;break;}}
  patchChoices.set(p.id,result);return result;
 }
 function patchAllows(p,slot,target){const row=decisionPatch(p);if(!row||!row.selected)return true;
  if(row.rule==='keepLastCover')return attackDeparture(p,target,protectionRemaining()).cost===0;
  if(row.rule==='pressureSupport')return slot.kind==='SUPPORT'&&slot.purpose==='short-support'&&distance(target,ball)<=21&&!geometryLine(ball,target,enemies).length;
  if(row.rule==='crossReception')return slot.purpose==='box-reception'&&onside(target);
  if(row.rule==='secondCover')return ['COVER','MARK','CUT_LANE','REST_DEFENCE','SHAPE'].includes(slot.kind);
  if(row.rule==='lateForward')return slot.kind==='FORWARD_RUN'&&dir*(target.x-p.x)>3.5;
  return true;
 }
 const dutyOutletCache=createOutletQualityCache(attackers,enemies,side);
 function baseCandidate(p,slot,original){
  let target=original;
  if(slot.extra.styleOnly&&(!p.coachResponse.strength||p.coachResponse.order!==slot.extra.styleOnly))return null;
  if(slot.extra.outletMinCurrentDepth!=null&&((p.side===0?p.x:116.052631578947-p.x)<slot.extra.outletMinCurrentDepth||positionCategory(p.role)==='defender'))return null;
  if(slot.extra.onlyPlayer&&slot.extra.onlyPlayer!==p.id)return null;
  if(slot.kind==='SUPPORT_WIDE'&&!formationWidthRank(p,slot.extra.widthFlank))return null;
  if(counterReserved.has(p.id)&&slot.extra.onlyPlayer!==p.id)return null;
  const playerLine=tacticalDefenceLine(sharedLine,du(ball),p.coachResponse,emergencyDefence);
  if(p.side===defending&&slot.extra.defenceSlot)target=bound({...target,x:defending===0?playerLine:116.052631578947-playerLine});
  if(p.side===defending&&slot.purpose==='defend-screen-lane')target=bound({...target,x:defending===0?playerLine+7:116.052631578947-playerLine-7});
  if(p.side===defending&&positionCategory(p.role)==='defender'&&!['APPROACH','COUNTER'].includes(slot.kind)){
   const limit=playerLine+(slot.kind==='MARK'?structure.markAheadLine:structure.coverAheadLine),u=Math.min(du(target),limit);target=bound({x:defending===0?u:116.052631578947-u,y:target.y});
  }
  if(p.side===side&&!['REST_DEFENCE','MARK','COVER'].includes(slot.kind)&&!onside(target))return null;
  const lastCover=decisionPatch(p)?.selected&&decisionPatch(p).rule==='keepLastCover';
  if(!lastCover&&!patchAllows(p,slot,target))return null;
  // Width must not drag an advanced outlet back to the old ball during a forward delivery.
  if(advances&&p.side===side&&slot.kind==='SUPPORT_WIDE'&&dir*(target.x-p.x)<-TACTICAL_POLICY.wideRetreatAllowance)return null;
  if(slot.extra.weakWidth&&(target.y-40.1818181818182)*(ball.y-40.1818181818182)>0)return null;
  const progress=dir*(target.x-p.x);if(p.side===side&&slot.kind==='FORWARD_RUN'&&progress<=3.5)return null;
  const preference=slot.kind==='REST_DEFENCE'||['MARK','COVER'].includes(slot.kind)?'cover':slot.kind==='APPROACH'?'press':slot.kind==='FORWARD_RUN'||slot.kind==='COUNTER'?'forwardRun':slot.kind==='SUPPORT_WIDE'?'width':'support',activityKey=['cover','press'].includes(preference)?'defence':['support','width'].includes(preference)?'support':'attack',role=positionCategory(p.role),same=old.get(p.id),continued=same?.purpose===slot.purpose&&(same.purposeAge||0)<config.purpose.maxAge;
  const ep=effOf(p),regional=responsibilityScore(p,slot,target,regions.get(p.id),{attacking:p.side===side,emergency:emergencyDefence,ball,effPrefs:ep},TEAM_PLAN.responsibility);
  let score=slot.priority-distance(p,target)*TEAM_PLAN.distanceCost+Math.log(preferenceMultiplier(pref(p,preference),config)*roleDecisionFactor(p,activityKey,config))*TEAM_PLAN.preferenceGain+(slot.extra.preferredRole===role?10:0)+(continued?TEAM_PLAN.continuityGain:0)+regional.total;
  const xRun=Number(ep.xRun)||0,xWidth=Number(ep.xWidth)||0,xDef=Number(ep.xDefense)||0;
  if(slot.kind==='FORWARD_RUN'||slot.kind==='COUNTER')score+=xRun*10;
  else if(slot.kind==='SUPPORT')score+=(-xRun)*8+(role==='forward'&&xRun<=-1?14:0);
  else if(slot.kind==='REST_DEFENCE')score+=(-xRun)*7+(-xDef)*5;
  else if(slot.kind==='APPROACH')score+=xDef*9;
  else if(slot.kind==='SUPPORT_WIDE')score+=xWidth*11+formationWidthRank(p,slot.extra.widthFlank)*4+(liveWidth?clamp(12-Math.abs(developmentAnchor.x-p.x)*.55,-11,10):0);
  if(p.side===side&&['FORWARD_RUN','SUPPORT'].includes(slot.kind)&&Math.abs(xWidth)>.2){
   const centerDist=Math.abs(target.y-40.1818181818182);
   score+=xWidth*((centerDist-18)*.55);
  }
  score+=Math.log(laneInfluence(p,target,{...p.coachResponse,strength:(p.side===side&&['SUPPORT','SUPPORT_WIDE','FORWARD_RUN'].includes(slot.kind)||slot.kind==='COUNTER')&&!slot.extra.weakWidth&&!slot.extra.crossingRun?p.coachResponse.strength:0},config).multiplier)*TEAM_PLAN.preferenceGain;
  score+=tacticalSlotBonus(p,slot,transition);
  score+=dutyTacticalInfluence(p,slot,{attacking:p.side===side,transition,ball,target,emergency:emergencyDefence});
  const movesOut=p.side===side&&['SUPPORT','SUPPORT_WIDE','FORWARD_RUN'].includes(slot.kind);
  if(movesOut){
   const transit=geometryTransitRisk(slot.extra.supportAnchor||ball,target,enemies,{config}),outlet=geometryOutletQuality(target,p.id,attackers,enemies,side,config,dutyOutletCache);score-=transit.risk*config.risk.transitCosts[ballU<35?'back':ballU<70?'middle':'front']+outlet.penalty*.5;score+=geometryLocation(target,side).value*45;
   if(slot.kind==='FORWARD_RUN')score+=Math.min(21,progress)*.25;
  }
  let densityCost=0;
  if(!['MARK','APPROACH'].includes(slot.kind)){
   const density=players.filter(q=>q.side===p.side&&q.id!==p.id&&!q.keeper).reduce((n,q)=>n+Math.max(0,1-distance(q,target)/TEAM_PLAN.development.densityRadius),0);
   densityCost=density*TEAM_PLAN.development.densityCost*(level(p.side)-1)/4;
  }
  return {p,slot,target,original,score,continued,same,regional,lastCover,movesOut,densityCost};
 }
 // These terms depend on who has already claimed a duty in this allocation.
 function scoreWithClaims(base,protection){
  const {p,slot,target}=base;
  const departure=base.movesOut||base.lastCover?attackDeparture(p,target,protection):null;
  if(base.lastCover&&departure.cost!==0)return null;
  let score=base.score;
  if(base.movesOut)score-=departure.cost;
  const coordination=config.coordination.levels[level(p.side)];
  for(const t of claimed){
   if(t.side!==p.side)continue;
   score-=(key(t.target)===key(target)?coordination.overlapCost+structure.duplicateCost[level(p.side)]:0)+Math.max(0,TEAM_PLAN.development.spacingRadius-distance(t.target,target))/TEAM_PLAN.development.spacingUnit*(coordination.proximityCost+structure.spacingGain[level(p.side)])*(slot.kind==='MARK'?.3:1);
  }
  score-=base.densityCost;
  score+=(draws[p.id]??.5)*3;
  return {score,departure:base.movesOut?departure:null};
 }
 // Reserve an existing responsibility before joint allocation, so another player
 // cannot consume the slot promised by a selected support/run patch.
 for(const p of available){const patch=decisionPatch(p);if(!patch?.selected)continue;const purpose={pressureSupport:'short-support',crossReception:'box-reception',lateForward:'forward-development'}[patch.rule];if(!purpose)continue;const slot=slots.find(s=>s.team===p.side&&s.purpose===purpose&&!s.extra.onlyPlayer&&s.targets.some(t=>patchAllows(p,s,t)&&(!['FORWARD_RUN'].includes(s.kind)||dir*(t.x-p.x)>3.5)&&onside(t)));if(slot)slot.extra.onlyPlayer=p.id;}
 const candidates=[];
 for(const slot of slots){
  if(completedSlots.has(slot.id))continue;
  for(const p of remaining.values()){
   if(p.side!==slot.team)continue;
   for(const target of dutyTargets(p,slot)){
    const base=baseCandidate(p,slot,target);
    if(base)candidates.push(base);
   }
  }
 }
 while(remaining.size){
  let best=null;
  const protection=protectionRemaining();
  for(const base of candidates){
   const {p,slot,original}=base;
   if(completedSlots.has(slot.id)||!remaining.has(p.id))continue;
   const rank=scoreWithClaims(base,protection);
   if(!rank)continue;
   if(!best||rank.score>best.score||rank.score===best.score&&(p.id+'|'+slot.id+'|'+key(original)).localeCompare(best.p.id+'|'+best.slot.id+'|'+key(best.target))<0){
    best={...base,...rank};
   }
  }
  if(!best)break;
  const {p,slot,target,continued,same,departure,regional}=best;completedSlots.add(slot.id);remaining.delete(p.id);const fieldProgress=(p.side===0?1:-1)*(target.x-p.x),shape=slot.extra.defenceSlot?target:personalShape(p,side,ball,{secondLastX,effPrefs:effOf(p)});
  const row={id:p.id,responsibilityId:slot.id,kind:slot.kind,purpose:slot.purpose,target:{...target},shape,positionResponsibility:regions.get(p.id),regionalScore:regional,phaseSide:side,side:p.side,ball:{...ball},actionPlan:actionPlan?{...actionPlan}:null,developmentAnchor:{...developmentAnchor},age:0,chemistryLevel:level(p.side),familiarity:level(p.side)-3,coach:{...p.coachResponse},purposeAge:continued?(same.purposeAge||0)+1:0,persisted:!!continued,purposeStatus:continued?'previous-purpose-considered':'new-turn-decision',previousTarget:continued?same.target:null,tacticalStyle:p.coachResponse.strength?p.coachResponse.order:'personal',reason:'按'+context+'职责需求、'+regions.get(p.id).label+'区域责任、现场位置、个人偏好与教练共同选择；到位与否另行结算',...slot.extra,emergency:emergencyDefence,tacticalLineOwnDepth:p.side===defending?tacticalDefenceLine(sharedLine,du(ball),p.coachResponse,emergencyDefence):null,...(slot.extra.defenceSlot?{defenceSlot:{...slot.extra.defenceSlot,anchor:{...target},lineOwnDepth:tacticalDefenceLine(sharedLine,du(ball),p.coachResponse,emergencyDefence)}}:{})};
  if(slot.kind==='FORWARD_RUN')row.runReference={fieldDirection:p.side===0?1:-1,fieldProgress,ballAheadBefore:(p.side===0?1:-1)*(p.x-ball.x),ballAheadAfter:(p.side===0?1:-1)*(target.x-ball.x)};
  if(p.side===side)row.attackBalance={departure,actualOutlets:attackProtection.outlets.map(t=>({id:t.id,x:t.x,y:t.y,covering:t.covering})),actualCentralCover:attackProtection.centralCover,coverAnchor:attackProtection.anchor};
  if(slot.kind==='MARK'){row.goalRegion=coverageIntent(row);if(p.side===defending&&positionCategory(p.role)!=='defender')row.goalRegion.maxOwnDepth=112.552631578947;}if(p.side===defending)row.defensiveContext={...defensiveContext,tacticalLineOwnDepth:row.tacticalLineOwnDepth};
  const patch=decisionPatch(p);if(patch)row.behaviourPatch={...patch,applicable:true,applied:patch.selected,fallback:false};
  tasks.set(p.id,row);claimed.push({id:p.id,side:p.side,target});
 }
 for(const p of remaining.values()){let target=deploymentShape(p,personalShape(p,side,ball,{secondLastX,effPrefs:effOf(p)}),{attacking:p.side===side});if(p.side===defending&&normalDefence&&positionCategory(p.role)==='midfield'){const u=clamp(tacticalDefenceLine(sharedLine,du(ball),p.coachResponse,emergencyDefence)+normalSettings.midfieldScreenGap,24.5,73.5);target=bound({x:defending===0?u:116.052631578947-u,y:target.y});}if(p.side===defending&&positionCategory(p.role)==='defender')target=bound({x:defending===0?Math.min(target.x,tacticalDefenceLine(sharedLine,du(ball),p.coachResponse,emergencyDefence)):Math.max(target.x,116.052631578947-tacticalDefenceLine(sharedLine,du(ball),p.coachResponse,emergencyDefence)),y:target.y});const patch=decisionPatch(p),kept=patch?.selected&&patch.rule==='keepLastCover';if(kept&&attackDeparture(p,target,protectionRemaining()).cost>0)target={x:p.x,y:p.y};tasks.set(p.id,{...(patch?{behaviourPatch:{...patch,applicable:true,applied:!!kept,fallback:!!patch.selected&&!kept,reason:kept?'hold actual protection when other legal duties are consumed':'no legal preferred duty candidate'}}:{}),id:p.id,kind:'SHAPE',purpose:'shape',target,shape:target,positionResponsibility:regions.get(p.id),phaseSide:side,side:p.side,ball:{...ball},age:0,purposeAge:0,purposeStatus:'new-turn-decision',chemistryLevel:level(p.side),familiarity:level(p.side)-3,coach:{...p.coachResponse},reason:'本回合保持区域连接；现场职责需求与偏好未选中其他任务'});}
 return {tasks:[...tasks.values()],actionPlan:actionPlan?{...actionPlan}:null,developmentAnchor:{...developmentAnchor},danger,secondLastX,urgent,chemistry:[...chemistry],context,pressureContext:{count:pressure,ignoredRearIds:tacticalPressure(ball,enemies,side).behind.map(p=>p.id)},attackProtection,defensiveContext,responsibilities:slots.map(s=>({id:s.id,side:s.team,kind:s.kind,purpose:s.purpose,styleOnly:s.extra.styleOnly||null,priority:s.priority,assigned:[...tasks.values()].find(t=>t.responsibilityId===s.id)?.id||null,fulfilled:false})),policy:TEAM_PLAN.version+'; confirm intentions without abilities; all responsibilities compared jointly; completion evaluated from actual settlement'};
}
