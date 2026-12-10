import {WALL_PASS} from './config/wall-pass.default.js';
import {wallRunProposal,wallReturnValue} from './wall-purpose.js';
import {finishWindow} from './routines/finishing.js';
import {attackingArrangements,plannedConnectionValue} from './tactical-organization.js';
import {MOVEMENT_PROFILE} from './config/movement-profile.default.js';
import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
import {NORMAL_ACTIONS_PER_ROUND} from './config/turn-budget.js';
import {actionTacticalInfluence,actionLaneFit} from './tactical-policy.js';
import {coachResponse,preferenceMultiplier,laneInfluence} from './coach-influence.js';
import {blendPositionPreferences} from './formation/position-instructions.js';
import {tacticalPressure} from './decision/pressure.js';
import {choosePossessionPatch} from './behaviour-patches.js';
import {inGridPenaltyArea,allowsAttackingPass} from './pitch-zones.js';
import {shortestGridPath} from './grid-path.js';
import {roleDecisionFactor} from './config/decision.default.js';
import {shotGridCell} from './config/shot-grid.default.js';
import {adjacentKickPressure,passRangeForRating,outletIntent} from './outlet-policy.js';
// Intent layer uses public ratings only to estimate whether a proposed kick is feasible.
// It never samples execution dice or changes the player's action preferences.
const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),C=p=>({col:Math.max(0,Math.min(PITCH_COLS-1,Math.floor(p.x/PITCH_CW))),row:Math.max(0,Math.min(PITCH_ROWS-1,Math.floor(p.y/(80.3636363636364/PITCH_ROWS))))}),P=c=>({x:(c.col+.5)*PITCH_CW,y:(c.row+.5)*80.3636363636364/PITCH_ROWS}),K=p=>{const c=C(p);return c.col+','+c.row;},G=(a,b)=>{const c=C(a),d=C(b);return Math.max(Math.abs(c.col-d.col),Math.abs(c.row-d.row));},clip=(n,a,b)=>Math.max(a,Math.min(b,n));
export function geometryLocation(p,side){const depth=Math.abs((side===0?116.052631578947:0)-p.x),offset=p.y-40.1818181818182,range=Math.hypot(depth,offset),angle=Math.abs(Math.atan2(3.66-offset,Math.max(.001,depth))-Math.atan2(-3.66-offset,Math.max(.001,depth))),visibility=clip(angle/(2*Math.atan2(3.66,Math.max(.001,depth))),0,1),value=1-Math.exp(-.72*angle*Math.exp(-.042*range)*visibility**.45);return {depth,offset,range,value,smallBox:depth<=7&&Math.abs(offset)<=68/6,corner:depth<10&&Math.abs(offset)>22};}
export function geometryLine(a,b,opponents,radius=2){const dx=b.x-a.x,dy=b.y-a.y,dd=dx*dx+dy*dy||1;return opponents.filter(p=>{const t=((p.x-a.x)*dx+(p.y-a.y)*dy)/dd;return t>.06&&t<.96&&Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy)<radius;});}
// Nominal geometry/reaction envelopes, shared by passing and support; never player ratings.
export function geometryTransitRisk(a,b,opponents,{loft=false,config}={}){const dx=b.x-a.x,dy=b.y-a.y,dd=dx*dx+dy*dy||1,length=Math.sqrt(dd),rows=[];for(const p of opponents){const t=((p.x-a.x)*dx+(p.y-a.y)*dy)/dd;if(t<=.06||t>=.96||loft&&t>.12&&t<.82)continue;const perpendicular=Math.hypot(p.x-a.x-t*dx,p.y-a.y-t*dy),reach=2+Math.min(config.risk.maxReach,Math.max(0,length*t/config.risk.nominalBallSpeed-config.risk.reaction)*config.risk.nominalRunSpeed),risk=Math.max(0,1-perpendicular/reach);if(risk>0)rows.push({id:p.id||p.name,t,perpendicular,reach,risk});}return {risk:rows.reduce((n,p)=>n+p.risk,0),threats:rows};}
export function createOutletQualityCache(mates,opponents,side){
 const direction=side===0?1:-1,defenders=opponents.map(p=>direction*p.x).sort((a,b)=>b-a);
 const cellOccupants=new Map();
 for(const p of [...mates,...opponents]){const k=K(p);let list=cellOccupants.get(k);if(!list){list=[];cellOccupants.set(k,list);}list.push(p.id);}
 return {defenders,cellOccupants,matePressure:new Map(),pressureAt:new Map(),cellPressure:new Map(),results:new Map()};
}
export function geometryOutletQuality(target,receiverId,mates,opponents,side,config,cache=null){
 const cacheKey=cache?`${receiverId}@${target.x},${target.y}`:null;
 if(cacheKey&&cache.results.has(cacheKey))return cache.results.get(cacheKey);
 const direction=side===0?1:-1,defenders=cache?cache.defenders:opponents.map(p=>direction*p.x).sort((a,b)=>b-a),offsideLine=Math.max(direction*target.x,defenders[1]??116.052631578947,direction*58.0263157894737);
 const pk=`${target.x},${target.y}`;
 let pressure=cache?.pressureAt.get(pk);if(!pressure){pressure=tacticalPressure(target,opponents,side);cache?.pressureAt.set(pk,pressure);}
 const adjacent=pressure.count;let openExits=0;
 for(const p of mates){
  if(p.id===receiverId||D(target,p)<5||D(target,p)>28||direction*p.x>offsideLine+.01)continue;
  let mp=cache?.matePressure.get(p.id);if(mp===undefined){mp=tacticalPressure(p,opponents,side).count;cache?.matePressure.set(p.id,mp);}
  if(mp<=1&&geometryTransitRisk(target,p,opponents,{config}).risk<.65)openExits++;
 }
 const cell=C(target),carryExits=[];
 for(const dy of [-1,0,1]){
  const c={col:cell.col+direction,row:cell.row+dy};if(c.col<0||c.col>PITCH_COLS-1||c.row<0||c.row>PITCH_ROWS-1)continue;
  const next=P(c),nk=K(next);
  if(cache){const ids=cache.cellOccupants.get(nk);if(ids&&(ids.length>1||(ids.length===1&&ids[0]!==receiverId)))continue;}
  else if([...mates,...opponents].some(p=>p.id!==receiverId&&K(p)===nk))continue;
  let cp=cache?.cellPressure.get(nk);if(cp===undefined){cp=tacticalPressure(next,opponents,side).count;cache?.cellPressure.set(nk,cp);}
  if(cp===0)carryExits.push(next);
 }
 const directShot=shotGridCell(target,side).baseProbability>=.25,hasExit=openExits>0||carryExits.length>0||directShot;
 const res={openExits,carryExits,advanceExit:carryExits.length>0,adjacent,ignoredRear:pressure.behind.map(p=>p.id),directShot,hasExit,offsideLine,penalty:!hasExit?config.risk.noExitCosts[zoneOf(target,side,config)]+adjacent*config.risk.pressureExitCost:0};
 if(cacheKey)cache.results.set(cacheKey,res);
 return res;
}
export function geometricPath(from,to,players,{side,allowOpponents=false,maxSteps=3}={}){const blocked=new Set(players.filter(p=>!allowOpponents||p.side===side).map(K));blocked.delete(K(from));return shortestGridPath(C(from),C(to),blocked,maxSteps)?.map((c,i)=>i?P(c):{x:from.x,y:from.y})||null;}
export function projectDecisionPlayer(p){return {id:p.id,name:p.name,num:p.num,side:p.side,role:p.role,positionInstruction:p.positionInstruction||null,hasPersona:!!p.hasPersona,keeper:!!p.keeper,passing:p.passing,control:p.control,x:p.x,y:p.y,hx:p.hx,hy:p.hy,stunned:!!p.stunned,activeTackleAvailable:p.activeTackleAvailable!==false,coachResponse:p.coachResponse?{...p.coachResponse}:undefined,preferences:{...(p.preferences||{})}};}
export function zoneOf(point,side,cfg){const depth=side===0?point.x:116.052631578947-point.x;return depth<cfg.zones.backEnd?'back':depth>=cfg.zones.frontStart?'front':'middle';}
export function lateTrailing(scene,side,cfg){return scene.round/scene.totalRounds>=cfg.lateFraction&&scene.score[side]<scene.score[1-side];}
export function wingCrossContext(point,side,cfg){const q=geometryLocation(point,side);return q.depth<=cfg.cross.maxDepth&&Math.abs(q.offset)>=cfg.cross.wideOffset;}
function shotPreference(value){const table={'-2':.42,'-1':.72,'0':1,'1':1.45,'2':2.15},v=clip(value||0,-2,2),lo=Math.floor(v),hi=Math.ceil(v);return table[lo]+(table[hi]-table[lo])*(v-lo);}
function normalise(options){const sum=options.reduce((n,x)=>n+x.weight,0);return options.map(o=>({...o,probability:sum?o.weight/sum:0}));}
function sample(options,draw){let sum=0;for(const o of options){sum+=o.probability;if(draw<sum)return o;}return options.at(-1);}
function safeKeeperOutlet(candidate,scene,actor,cfg){
 // A level pass to an unmarked fullback is a real outlet, even without forward gain.
 // Do not count a deep retreat towards our own goal as the same escape route.
 if(candidate.type!=='pass'||candidate.mode!=='feet'||candidate.loft||candidate.clearanceKind||candidate.progress<-PITCH_CW*.5||candidate.blockers?.length)return false;
 const receiver=scene.players.find(p=>p.id===candidate.receiverId);
 if(!receiver||receiver.keeper||receiver.stunned||G(receiver,candidate.target)>0||candidate.pressure>0)return false;
 const opponents=scene.players.filter(p=>p.side!==actor.side);
 return opponents.every(p=>G(p,candidate.target)>1)&&geometryLine(actor,candidate.target,opponents,3).length===0&&geometryTransitRisk(actor,candidate.target,opponents,{config:cfg}).risk<.05;
}
export function effectivePreferences(player,order,heard,cfg,strength=1){return blendPositionPreferences(player.preferences,player.positionInstruction,{heard,strength,order,hasPersona:!!player.hasPersona});}
export function buildIntentCandidates(input,cfg){const s={...input,players:input.players.map(p=>projectDecisionPlayer({...p,coachResponse:input.coachResponses?.[p.id]||p.coachResponse}))},actor=s.players.find(p=>p.id===s.actorId);if(!actor)throw Error('缺少控球者');const start={x:actor.x,y:actor.y},side=actor.side,dir=side===0?1:-1,zone=zoneOf(start,side,cfg),opponents=s.players.filter(p=>p.side!==side&&!p.keeper),passOpponents=s.players.filter(p=>p.side!==side),mates=s.players.filter(p=>p.side===side&&p!==actor),loc=geometryLocation(start,side),pressure=tacticalPressure(start,opponents,side).count,near=p=>Math.min(30,...opponents.filter(q=>!tacticalPressure(p,[q],side,15).behind.length).map(q=>D(p,q))),crowd=p=>tacticalPressure(p,opponents,side).count,all=[],recent=(s.history||[]).filter(h=>h.actorId===actor.id).slice(-5);
 const arrangements=attackingArrangements(s,actor);
 const sceneConfig=cfg.shootScene,keeper=s.players.find(p=>p.side!==side&&p.keeper),goalCentre={x:side===0?116.052631578947:0,y:40.1818181818182};
 const keeperDistance=keeper?D(start,keeper):116.052631578947,keeperAhead=keeper&&dir*(keeper.x-start.x)>-1;
 const chasers=opponents.filter(p=>dir*(p.x-start.x)<3.5&&D(p,start)<=sceneConfig.chaserRadius).map(p=>p.id);
 const oneOnOne=!!keeper&&loc.depth<=sceneConfig.oneOnOneDepth&&Math.abs(loc.offset)<=sceneConfig.oneOnOneOffset&&!geometryLine(start,goalCentre,opponents,sceneConfig.corridorRadius).length;
 const advancePoint=P({col:clip(C(start).col+dir,0,PITCH_COLS-1),row:C(start).row}),advancePath=geometricPath(start,advancePoint,s.players,{side,maxSteps:1});
 const freeAdvance=oneOnOne&&loc.depth>sceneConfig.freeAdvanceMinDepth&&keeperDistance>sceneConfig.keeperClosingRadius&&!!advancePath&&tacticalPressure(advancePoint,opponents,side).count===0;
 const advanceGain=freeAdvance?Math.max(0,shotGridCell(advancePoint,side).baseProbability-shotGridCell(start,side).baseProbability):0;
 const keeperClosing=!!keeperAhead&&keeperDistance<=sceneConfig.keeperClosingRadius,centralWindow=Math.abs(loc.offset)<=3.66&&(!keeperAhead||keeperDistance>=sceneConfig.minimumWindowKeeperDistance||Math.abs(keeper.y-start.y)>sceneConfig.minimumWindowLateralGap);
 const shotScene={oneOnOne,freeAdvance,advancePoint:freeAdvance?advancePoint:null,advanceGain,chasers,keeperDistance,keeperClosing,centralWindow};
 const ownGoal={x:side===0?0:116.052631578947,y:40.1818181818182},ownDepth=side===0?start.x:116.052631578947-start.x,ownGoalDistance=D(start,ownGoal),ownDanger=ownDepth<=cfg.safety.ownLineCells*PITCH_CW&&tacticalPressure(start,opponents,side,cfg.safety.opponentRadius).count>0,maxPreciseRange=passRangeForRating(actor.passing,{keeper:actor.keeper}),kickPressure=adjacentKickPressure(start,opponents,side);
 const forwardOutlets=at=>mates.filter(p=>!p.keeper&&dir*(p.x-at.x)>3.5&&D(p,at)<=35&&!geometryLine(at,p,opponents).length).length;
 const defenders=s.players.filter(p=>p.side!==side).map(p=>dir*p.x).sort((a,b)=>b-a),line=defenders[1]??116.052631578947;const onside=p=>dir*p.x<=Math.max(dir*start.x,line,dir*58.0263157894737)+.01;
 const inOpponentBox=inGridPenaltyArea(1-side,start);let rejectedBoxBackpasses=0;
 function isCutback(target){const depth=side===0?116.052631578947-start.x:start.x,receiverDepth=side===0?116.052631578947-target.x:target.x,retreat=dir*(target.x-start.x);return depth<=14&&Math.abs(start.y-40.1818181818182)>=11&&retreat<0&&retreat>=-21&&receiverDepth<=31.5&&Math.abs(target.y-40.1818181818182)<Math.abs(start.y-40.1818181818182)&&D(start,target)<=28;}
 function add(a){if(a.type==='pass'&&!allowsAttackingPass(side,start,a.target,{cutback:a.tacticalIntent==='cutback'})){rejectedBoxBackpasses++;return;}if(actor.keeper&&a.type!=='pass')return;if(!Number.isFinite(a.utility))throw Error('候选分数无效');a.id=all.length;a.zone=zone;all.push(a);}
 if(!actor.stunned)for(const y of [37.1818181818182,40.1818181818182,43.1818181818182]){const shotTarget={x:side===0?116.052631578947:0,y},blockers=geometryLine(start,shotTarget,opponents,2.6),keeper=s.players.find(p=>p.side!==side&&p.keeper),clear=loc.smallBox&&!blockers.length&&centralWindow;add({type:'shoot',category:'shoot',target:shotTarget,utility:-blockers.length*25+(keeper?Math.abs(keeper.y-y)*1.5:5),shotWeight:(shotGridCell(start,side).baseProbability/(1-shotGridCell(start,side).baseProbability))*cfg.choice.continueReference*cfg.shoot.blockFactor**blockers.length,shotScene,gridShot:shotGridCell(start,side),clearSmallBox:clear,blockers:blockers.map(p=>p.id),reason:'按逐格射门意愿表、封堵和门将站位选择方向；偏好与执行能力分离'});}
 const lastHistory=(s.history||[]).at(-1);
 for(const receiver of mates){const feet={x:receiver.x,y:receiver.y},length=D(start,feet);if(length<2||length>maxPreciseRange+.01||!onside(feet))continue;const targets=[{target:feet,mode:'feet'}];if(!receiver.keeper&&!receiver.stunned)for(const steps of cfg.attacking.runSteps)for(const dy of [-1,0,1]){const t=P({col:clip(C(feet).col+dir*steps,0,PITCH_COLS-1),row:clip(C(feet).row+dy,0,PITCH_ROWS-1)});if(dir*(t.x-feet.x)>0&&!s.players.some(p=>K(p)===K(t))&&!targets.some(a=>K(a.target)===K(t)))targets.push({target:t,mode:'space'});}
  const proposal=arrangements.find(p=>p.playerId===receiver.id);if(proposal&&!s.players.some(p=>K(p)===K(proposal.target))&&!targets.some(a=>K(a.target)===K(proposal.target))&&geometricPath(feet,proposal.target,s.players,{side,maxSteps:MOVEMENT_PROFILE.maxSteps}))targets.push({target:proposal.target,mode:'space'});
  const pingPongKeeper=receiver.keeper&&lastHistory?.actorId===receiver.id&&lastHistory?.type==='pass'&&pressure<2?18:0;
  for(const {target,mode}of targets){const length=D(start,target);if(length>maxPreciseRange+.01)continue;const progress=dir*(target.x-start.x),tc=crowd(target),hits=geometryLine(start,target,opponents),quality=geometryLocation(target,side),blockedRepeat=hits.length?recent.filter(h=>h.type==='pass'&&K(h.target)===K(target)).length:0;const resetOutlet=pressure>0&&progress<=0&&tc<2&&!hits.length;const utility=(resetOutlet?cfg.outlet.backPassBonus+pressure*cfg.outlet.pressureBonus:0)+cfg.pass.base+clip(progress,-20,25)*cfg.pass.progress-length*cfg.pass.distance+near(target)*cfg.pass.receiverSpace-tc*cfg.pass.adjacentCosts[zone]-hits.length*cfg.pass.lineCosts[zone]+(quality.value-loc.value)*cfg.pass.locationGain-blockedRepeat*cfg.pass.repeatBlocked-pingPongKeeper;
   if(!actor.keeper||length<cfg.delivery.longDistance)add({type:'pass',category:'pass',target,mode,receiverId:receiver.id,utility:utility+wallReturnValue(s,actor,receiver,target,hits)+(s.pair?.aId===receiver.id&&s.pair?.bId===actor.id?(cfg.pass.wallBonus+(progress>0&&hits.length===0?WALL_PASS.forwardClearReturnBonus:0)):0),wallPhase:s.pair?.aId===receiver.id&&s.pair?.bId===actor.id?'return':null,wallSource:s.pair?.sourceEventId,progress,pressure:tc,blockers:hits.map(p=>p.id),repeatBlocked:blockedRepeat,reason:'比较向前发展、接球空间与线路；不按个人射程过滤',loft:false});
   if(mode==='feet'&&isCutback(target))add({type:'pass',category:'pass',target,mode,receiverId:receiver.id,utility:utility+8,tacticalIntent:'cutback',progress,pressure:tc,blockers:hits.map(p=>p.id),loft:false,reason:'底线附近向中路或弧顶做短倒三角，为队友创造攻门；不属于无收益回撤'});
   // Normal high reception is independent of the two-action aerial-shot sequence.
   if(!receiver.keeper&&!receiver.stunned&&length>=cfg.delivery.minDistance&&(progress>=cfg.delivery.minForward||(progress>=-7&&length>=cfg.delivery.longDistance&&Math.abs(target.y-start.y)>=21)||(actor.keeper&&length>=cfg.delivery.longDistance&&progress>0))&&(hits.length||length>=cfg.delivery.longDistance)){
    const utility=cfg.delivery.base+clip(progress,0,42)*cfg.delivery.progress-length*cfg.delivery.distance+near(target)*cfg.delivery.space-tc*cfg.delivery.pressureCost-cfg.delivery.flightCost;
    add({type:'pass',category:'pass',target,mode,receiverId:receiver.id,utility,progress,pressure:tc,blockers:[],loft:true,aerialMode:'receive',deliveryKind:length>=cfg.delivery.longDistance?'long-pass':'chip',tacticalIntent:length>=cfg.delivery.longDistance?'long-pass':'chip',reason:'正常进攻高球：越过中段地面防线，落点仍可能争抢；不依赖第一行动槽或门前攻门'});
   }
   if(mode==='feet'&&(s.actionSlot<NORMAL_ACTIONS_PER_ROUND||s.round!==s.totalRounds/2&&s.round<s.totalRounds)&&!receiver.keeper&&length>=cfg.loft.minPassDistance&&quality.depth<=cfg.loft.maxGoalDepth&&Math.abs(quality.offset)<=cfg.loft.maxOffset){add({type:'pass',category:'pass',target,mode,receiverId:receiver.id,utility:utility+hits.length*cfg.pass.lineCosts[zone]-8,progress,pressure:tc,blockers:[],loft:true,aerialMode:(receiver.preferences.volley||0)>0?'volley':'header',reason:'地面线路受阻且落点处于可终结区域，考虑高球'});}
  }
  // A cross can lead an onside teammate into the box; it need not wait for him to stand still there.
  if(wingCrossContext(start,side,cfg)&&!receiver.keeper&&!receiver.stunned&&geometryLocation(feet,side).depth<=42){
   for(const depth of [10.5,17.5])for(const y of [32.6218181818182,40.1818181818182,47.7418181818182]){
    const target=P(C({x:(side===0?116.052631578947:0)-dir*depth,y}));if(K(target)===K(feet)||!geometricPath(feet,target,s.players,{side,maxSteps:cfg.cross.maxReceiverApproach}))continue;
    const q=geometryLocation(target,side),tc=crowd(target);add({type:'pass',category:'pass',target,mode:'space',receiverId:receiver.id,utility:cfg.pass.base+cfg.cross.deliveryBonus+(q.value-loc.value)*cfg.carry.locationGain-D(start,target)*cfg.pass.distance-D(feet,target)*.3-tc*cfg.pass.adjacentCosts.front,loft:true,aerialMode:(s.actionSlot<NORMAL_ACTIONS_PER_ROUND||s.round!==s.totalRounds/2&&s.round<s.totalRounds)?((receiver.preferences.volley||0)>0?'volley':'header'):'receive',deliveryKind:(s.actionSlot<NORMAL_ACTIONS_PER_ROUND||s.round!==s.totalRounds/2&&s.round<s.totalRounds)?undefined:'chip',tacticalIntent:'cross',progress:dir*(target.x-start.x),pressure:tc,blockers:[],reason:'下底传向禁区可达空当，让处于非越位位置的队友迎球；执行速度不足仍可能错过'});
   }
  }
  if(wingCrossContext(start,side,cfg)&&!receiver.keeper&&!receiver.stunned){
   const q=geometryLocation(feet,side);if(q.depth<=21&&Math.abs(q.offset)<=15&&length>=cfg.loft.minPassDistance){
    const blockers=geometryLine(start,feet,opponents);add({type:'pass',category:'pass',target:feet,mode:'feet',receiverId:receiver.id,utility:cfg.pass.base+cfg.cross.deliveryBonus+q.value*cfg.pass.locationGain-length*cfg.pass.distance-crowd(feet)*cfg.pass.adjacentCosts.front,loft:true,aerialMode:(s.actionSlot<NORMAL_ACTIONS_PER_ROUND||s.round!==s.totalRounds/2&&s.round<s.totalRounds)?((receiver.preferences.volley||0)>0?'volley':'header'):'receive',deliveryKind:(s.actionSlot<NORMAL_ACTIONS_PER_ROUND||s.round!==s.totalRounds/2&&s.round<s.totalRounds)?undefined:'chip',tacticalIntent:'cross',progress:dir*(feet.x-start.x),pressure:crowd(feet),blockers:[],reason:'边路下底后寻找禁区内接应点传中；实际线路与争顶单独结算'});
   }
  }
 }
 if(!actor.stunned){const c=C(start);for(let dy=-MOVEMENT_PROFILE.maxSteps;dy<=MOVEMENT_PROFILE.maxSteps;dy++)for(let dx=-MOVEMENT_PROFILE.maxSteps;dx<=MOVEMENT_PROFILE.maxSteps;dx++){if(!dx&&!dy)continue;const end={col:c.col+dx,row:c.row+dy};if(end.col<0||end.col>=PITCH_COLS||end.row<0||end.row>=PITCH_ROWS)continue;const target=P(end),path=geometricPath(start,target,s.players,{side,allowOpponents:true,maxSteps:MOVEMENT_PROFILE.maxSteps});if(!path)continue;const contact=path.some(pt=>opponents.some(p=>G(p,pt)<=1)),category=contact?'dribble':'carry',progress=dir*(target.x-start.x),q=geometryLocation(target,side),reversal=recent.at(-1)?.type==='carry'&&K(recent.at(-1).start)===K(target),repeat=recent.filter(h=>h.type==='carry'&&K(h.start)===K(target)).length,tc=crowd(target);const wideRun=zone==='front'&&wingCrossContext(target,side,cfg)&&progress>3.5&&Math.abs(target.y-start.y)<=8&&mates.some(p=>!p.keeper&&!p.stunned&&geometryLocation(p,side).depth<=42);const utility=(wideRun?cfg.cross.runBonus:0)+cfg.carry.base+Math.max(0,progress)*cfg.carry.progress+Math.min(0,progress)*cfg.carry.backwardCosts[zone]+((Math.log1p(q.value*sceneConfig.locationSaturation)-Math.log1p(loc.value*sceneConfig.locationSaturation))/sceneConfig.locationSaturation)*cfg.carry.locationGain-tc*cfg.carry.adjacentCosts[zone]-(q.corner&&!wideRun&&!loc.corner?cfg.carry.cornerCost:q.corner&&!wideRun?cfg.carry.cornerCost*.6:0)-(reversal?cfg.carry.reverseCost:0)-repeat*cfg.carry.repeatCost+near(target)*cfg.carry.spaceBonus[zone];add({type:'carry',category,target,path,tacticalIntent:wideRun?'wing-run':null,moveIntent:contact?'dribble':'advance',utility,progress,pressure:tc,reason:'评价推进目的、角度变化和往返；前场不奖励更安全的空当'});}}
 const waiting=s.waitingSupport===true||(s.previousDuties||[]).some(t=>t.phaseSide===side&&t.purpose==='short-support'&&t.lastExecution!=='arrived'),manage=s.round/s.totalRounds>=cfg.lateFraction&&s.score[side]>s.score[1-side];
 add({type:'carry',category:'protect',target:start,moveIntent:'protect',utility:pressure>=2?-38:waiting||manage?8:-cfg.outlet.unpressuredProtectCost,progress:0,reason:waiting||manage?'等待接应或末段领先控局，保留原地护球':'没有明确等待或控局目的，基础评价降低原地护球意愿'});
 // In our own half, deliberate development, a reset and relief clearances coexist.
 if(actor.keeper||(side===0?start.x:116.052631578947-start.x)<58.0263157894737){
  const ownBox=inGridPenaltyArea(side,start),intent=outletIntent({ownDepth,ownBox,pressure:kickPressure,nearThreat:ownDepth<=21&&tacticalPressure(start,opponents,side,2).count>0});
  if(actor.keeper){
   const nearPressers=opponents.filter(p=>G(p,start)<=2);
   for(const row of [2,4,6,8,10]){
    const target=P({col:clip(C(start).col+dir*8,0,PITCH_COLS-1),row});if(D(start,target)>maxPreciseRange+.01)continue;
    const earlyBlocked=nearPressers.filter(p=>geometryLine(start,target,[p],2.5).length).length;
    const friends=Math.min(2,mates.filter(p=>!p.keeper&&G(p,target)<=2).length),foes=Math.min(3,opponents.filter(p=>G(p,target)<=2).length);
    add({type:'pass',category:'pass',target,mode:'feet',clearanceKind:'long',outletIntent:intent,utility:cfg.clearance.base+pressure*cfg.clearance.pressureBonus-earlyBlocked*9+friends*3.5-foes*3.5+(row===2||row===10?1.2:0),progress:dir*(target.x-start.x),blockers:[],deliveryKind:'clearance',reason:intent==='clearance'?'本方球门前受压，避开封堵向边路或前场支点走廊开大脚解围':'向前场多走廊择优开大脚，落点和二点球另行争抢'});
   }
  }else{
   const target=P({col:clip(C(start).col+dir*6,0,PITCH_COLS-1),row:C(start).row}),hits=geometryLine(start,target,opponents);
   add({type:'pass',category:'pass',target,mode:'feet',clearanceKind:'long',outletIntent:intent,utility:cfg.clearance.base+pressure*cfg.clearance.pressureBonus-hits.length*cfg.clearance.lineCost,progress:dir*(target.x-start.x),blockers:[],deliveryKind:'clearance',reason:intent==='clearance'?'本方球门前直接危险，优先把球踢离危险区':'向前场区域开大脚，落点和二点球另行争抢'});
  }
  if(pressure>0)for(const y of [-3,83.3636363636364]){const target={x:clip(start.x+dir*PITCH_CW,3.5,112.552631578947),y};add({type:'pass',category:'pass',target,mode:'feet',clearanceKind:'touchline',utility:cfg.clearance.base+pressure*cfg.clearance.pressureBonus-cfg.clearance.touchlineCost-D(start,target)*.4,progress:7,blockers:geometryLine(start,target,opponents).map(p=>p.id),reason:'本方半场受压时可主动破坏出边线；若实际踢不到边线仍保持活球，不直接判出界'});}
 }
 // Goal-distance risk is evaluated from the goal centre, not from distance to the end line.
 const continuous=[];for(const h of [...(s.history||[])].reverse()){if(h.actorId!==actor.id||h.type!=='carry'||h.moveIntent==='protect'||h.retained===false)break;continuous.unshift(h);}
 const stalled=continuous.length>=cfg.safety.stagnationWindow&&dir*(start.x-continuous[0].start.x)<7;
 for(const a of all){
  if(a.type==='shoot'||a.category==='protect')continue;
  const goalAfter=D(a.target,ownGoal),delta=goalAfter-ownGoalDistance,ground=a.type==='carry'||(!a.loft&&!a.clearanceKind),nearDanger=ownDanger||(ownDepth<=cfg.safety.ownLineCells*PITCH_CW&&tacticalPressure(a.target,opponents,side,cfg.safety.opponentRadius).count>0);
  let goalTerm=0,spaceTerm=0,pathTerm=0,stagnationTerm=0;
  if(ground&&nearDanger){const relieved=Math.max(0,crowd(start)-crowd(a.target))*cfg.safety.pressureRelief+Math.max(0,forwardOutlets(a.target)-forwardOutlets(start))*cfg.safety.outletRelief;goalTerm=delta<0?-Math.max(0,-delta*cfg.safety.closerCost-relieved):Math.min(21,delta)*cfg.safety.fartherBonus;a.utility+=goalTerm;}
  if(a.type==='carry'){
   // Reward improvement in room, rather than indefinitely rewarding an already-empty rear corner.
   spaceTerm=(clip(near(a.target)-near(start),-14,14)-near(a.target))*cfg.carry.spaceBonus[zone];
   const crossed=opponents.filter(p=>(a.path||[]).slice(1).some(pt=>G(p,pt)<=1)).length;pathTerm=-crossed*cfg.safety.pathCosts[zone];
   if(stalled&&zone!=='front')stagnationTerm=-cfg.safety.stagnationCost*Math.min(3,continuous.length-cfg.safety.stagnationWindow+1)*(forwardOutlets(a.target)<=forwardOutlets(start)?1:.25);
   const keeperEncounter=keeper?Math.max(0,...(a.path||[]).slice(1).map(pt=>G(pt,keeper)===0?1:G(pt,keeper)===1?.55:0)):0;a.keeperEncounter=keeperEncounter;a.utility-=keeperEncounter*sceneConfig.keeperEncounterCost;
   const routeRisk=Math.max(0,...(a.path||[]).slice(1).map((point,i)=>geometryTransitRisk(a.path[i],point,opponents,{config:cfg}).risk));a.routeRisk=routeRisk;a.utility+=spaceTerm+pathTerm+stagnationTerm-routeRisk*cfg.risk.transitCosts[zone]*.5;
  }else if(stalled&&zone!=='front'&&(a.progress>3.5||a.loft||a.clearanceKind))a.utility+=cfg.safety.stagnationCost;
  a.safety={active:nearDanger,ownGoalBefore:ownGoalDistance,ownGoalAfter:goalAfter,goalDistanceDelta:delta,goalTerm,spaceTerm,pathTerm,stagnationTerm,continuousCarries:continuous.length,stalled};
 }
 const passSidePlayers=s.players.filter(p=>p.side===side),passOutletCache=createOutletQualityCache(passSidePlayers,passOpponents,side);
 for(const a of all.filter(a=>a.type==='pass'&&!a.clearanceKind)){
  const transit=geometryTransitRisk(start,a.target,passOpponents,{loft:a.loft,config:cfg}),outlet=geometryOutletQuality(a.target,a.receiverId,passSidePlayers,passOpponents,side,cfg,passOutletCache);
  const length=D(start,a.target),lateral=length>=cfg.risk.longFlightFreeMetres&&Math.abs(a.target.y-start.y)>=21&&Math.abs(a.target.y-start.y)>=Math.abs(a.target.x-start.x);
  const nearbyLanding=passOpponents.filter(p=>!p.keeper&&G(p,a.target)<=2).length;
  const longFlight=a.loft?Math.max(0,length-cfg.risk.longFlightFreeMetres)*cfg.risk.longFlightCostPerMetre:0;
  const landingContest=a.loft&&lateral&&nearbyLanding?cfg.risk.longSwitchNearbyCost*Math.min(2,nearbyLanding):0;
  a.utility-=transit.risk*cfg.risk.transitCosts[zone]+outlet.penalty+longFlight+landingContest;a.passRisk={...transit,outlet,longFlight,landingContest,nearbyLanding};
  // Technical execution is resolved only after the decision. Distance and pressure
  // may constrain a legal route, but an estimated completion percentage never scores it.
  a.outletIntent=length>=28?'long-pass':'short-pass';
  const receiver=mates.find(p=>p.id===a.receiverId),run=receiver?Math.max(0,dir*(a.target.x-receiver.x)):0,through=a.mode==='space'&&a.progress>3.5&&run>3.5,runCells=Math.max(1,run/PITCH_CW),throughBonus=through?cfg.attacking.throughBonus[zone]-Math.max(0,runCells-1)*1.5:0,combination=D(start,a.target)<=21&&a.progress>=-14&&outlet.hasExit?cfg.attacking.combinationBonus[zone]:0,advanceBonus=outlet.advanceExit&&a.progress>3.5?cfg.attacking.advanceExitBonus[zone]:0;
  a.utility+=throughBonus+combination+advanceBonus;a.attackOpportunity={throughBonus,combinationBonus:combination,advanceExitBonus:advanceBonus,receiverCanAdvance:outlet.advanceExit};
  if(through){a.tacticalIntent=a.tacticalIntent||'through-pass';a.coordinationIntent={receiverId:a.receiverId,purpose:'run-onto-through-ball',target:{...a.target},receiverAtDecision:{x:receiver.x,y:receiver.y},intentionOnly:true};}
  a.organization=plannedConnectionValue(s,actor,a,arrangements);a.utility+=a.organization.bonus;
  const proposed=arrangements.find(p=>p.playerId===a.receiverId&&K(p.target)===K(a.target));if(proposed&&a.mode==='space')a.coordinationIntent={receiverId:a.receiverId,purpose:proposed.purpose,target:{...a.target},receiverAtDecision:{x:receiver.x,y:receiver.y},intentionOnly:true};
  a.reason+='；比较球路、接球后带球空间、附近配合及射门，不把可再传球作为唯一出路';
 }
 // A long backwards pass pays for surrendering field position; sideways switches are separate.
 const ordinary=all.filter(a=>a.type==='pass'&&!a.clearanceKind),bp=cfg.backpass;
 if(bp){
  const safe=a=>a.pressure<=1&&(a.passRisk?.risk??Infinity)<bp.riskLimit&&(a.passRisk?.outlet.hasExit);
  const shortExit=ordinary.some(a=>D(start,a.target)<=bp.shortOutletMax&&dir*(C(a.target).col-C(start).col)*PITCH_CW>=-bp.freeRetreat&&safe(a));
  const direct=new Set(ordinary.filter(a=>safe(a)).map(a=>a.receiverId));
  for(const a of ordinary){
   const retreat=Math.max(0,-dir*(C(a.target).col-C(start).col)*PITCH_CW),excess=Math.max(0,retreat-bp.freeRetreat),raw=excess*bp.costPerMetre[zone]*(cfg.longBackpassMultipliers?.[side]??1);
   if(!excess){a.backpass={retreatMetres:retreat,excessMetres:0,rawCost:0,reduction:0,netCost:0,reasons:[]};continue;}
   const receiver=mates.find(p=>p.id===a.receiverId),line=Math.max(dir*a.target.x,...passOpponents.map(p=>dir*p.x).sort((x,y)=>y-x).slice(1,2),dir*58.0263157894737);
   const exits=mates.filter(p=>p.id!==a.receiverId&&!p.stunned&&dir*(p.x-a.target.x)>=bp.forwardProgress&&D(a.target,p)<=28&&dir*p.x<=line+.01&&crowd(p)<=1&&geometryTransitRisk(a.target,p,passOpponents,{config:cfg}).risk<bp.riskLimit);
   const newExits=exits.filter(p=>!direct.has(p.id)&&dir*(p.x-start.x)>=-bp.freeRetreat),reasons=[];let reduction=0;
   const landingSafe=receiver&&!receiver.stunned&&a.pressure<=1&&(a.passRisk?.risk??Infinity)<bp.riskLimit;
   if(landingSafe&&pressure>=bp.pressureMinimum&&!shortExit){reduction+=bp.escapeReduction;reasons.push('包夹下无可用短出口，长回传解除困境');}
   if(landingSafe&&newExits.length){reduction+=bp.newOutletReduction;reasons.push('接球后可连接此前不可直达的向前接应点');}
   if(landingSafe&&Math.abs(a.target.y-start.y)>=bp.switchWidth&&newExits.length){reduction+=bp.switchReduction;reasons.push('跨侧转移后存在实际向前出口');}
   if(landingSafe&&s.round/s.totalRounds>=cfg.lateFraction&&s.score[side]>s.score[1-side]){reduction+=bp.lateLeadReduction;reasons.push('领先末段有控球管理收益');}
   reduction=Math.min(bp.maxReduction,reduction);const net=raw*(1-reduction);a.utility-=net;
   a.backpass={retreatMetres:retreat,excessMetres:excess,zone,rate:bp.costPerMetre[zone],rawCost:raw,reduction,netCost:net,shortExitAvailable:shortExit,forwardExitIds:exits.map(p=>p.id),newForwardExitIds:newExits.map(p=>p.id),reasons};
   a.reason+='；长回撤按区域承担场地损失，真实脱困/新出口/控局收益只减免部分成本';
  }
 }
 for(const a of ordinary)if(dir*(C(a.target).col-C(start).col)<0){const factor=roleDecisionFactor(actor,'backpass',cfg);a.utility+=cfg.choice.temperature*Math.log(factor);a.backpassPreference={factor,value:cfg.roleTuning?.[side],independentOfPassingAbility:true};}
 // Preserve an open one-on-one advantage; never force a unique action or use ability.
 if(shotScene.freeAdvance&&!actor.keeper&&cfg.oneOnOneChoice){
  const policy=cfg.oneOnOneChoice,startGrid=shotGridCell(start,side).baseProbability;
  for(const a of all){
   if(a.type==='carry'&&a.category!=='protect'&&a.progress>=policy.minimumAdvance&&shotGridCell(a.target,side).baseProbability>startGrid&&(a.keeperEncounter||0)===0&&(a.routeRisk||0)<policy.benefitRiskLimit){
    const gain=shotGridCell(a.target,side).baseProbability-startGrid,bonus=policy.advanceBonus*Math.min(1,gain/Math.max(.01,shotScene.advanceGain));a.utility+=bonus;a.oneOnOneChoice={kind:'preserve-forward-window',bonus,gain};
   }
   if(a.type==='pass'&&!a.clearanceKind&&dir*(C(a.target).col-C(start).col)<0){
    const gain=shotGridCell(a.target,side).baseProbability-startGrid,benefits=[];
    if(gain>0)benefits.push('better-shot-position');
    if((a.backpass?.newForwardExitIds||[]).length)benefits.push('new-forward-outlet');
    if(Math.abs(a.target.y-start.y)>=cfg.backpass.switchWidth&&(a.passRisk?.outlet.openExits||0)>0&&(a.passRisk?.risk??Infinity)<policy.benefitRiskLimit)benefits.push('open-switch');
    if(s.round/s.totalRounds>=cfg.lateFraction&&s.score[side]>s.score[1-side])benefits.push('late-leading-control');
    const cost=benefits.length?0:policy.unproductiveBackpassCost;a.utility-=cost;a.oneOnOneChoice={kind:'backward-opportunity-cost',cost,benefits,gain};
   }
  }
 }
 // Independent probability-weight reduction for obstructed lateral/backward passes in the back third.
 for(const a of ordinary){const lateralOrBack=dir*(C(a.target).col-C(start).col)<=0,blocked=!!a.blockers?.length,applies=zone==='back'&&lateralOrBack&&blocked,reduction=cfg.riskyRetainPassReduction?.[side]??60,multiplier=applies?Math.max(0,1-reduction/100):1;a.riskyRetainPass={applies,reduction,weightMultiplier:multiplier,zone,lateralOrBack,blockers:a.blockers||[],forwardUnaffected:true};}
 // Clear geometric domination receives a penalty, without making one option compulsory.
 // Goalkeepers have a hard pass-only action set, independent of preferences/coach/draws.
 if(actor.keeper&&!all.some(a=>a.type==='pass')){
  const target=P({col:clip(C(start).col+dir*8,0,PITCH_COLS-1),row:C(start).row});
  add({type:'pass',category:'pass',target,mode:'feet',clearanceKind:'long',outletIntent:'long-kick',utility:cfg.clearance.base,progress:dir*(target.x-start.x),blockers:[],reason:'门将只允许传球；无合法接应时向可达的前方区域开大脚'});
 }
 const feet=all.filter(a=>a.type==='pass'&&a.mode==='feet'&&!a.loft&&!a.clearanceKind);
 // A legal no-contact path is itself evidence that the lane ahead is open.
 // A defender elsewhere in the next column must not cancel a diagonal run.
 for(const a of all)if(a.type==='carry'&&a.category==='carry'&&a.progress>=PITCH_CW*.9&&a.pressure===0){a.utility+=cfg.carry.openForwardBonus||0;a.openForward=true;}
 // Reward a useful wide destination, independently of pass length or the
 // eventual success of this action.
 for(const a of all)if((a.type==='carry'&&a.category!=='protect'||a.type==='pass'&&!a.clearanceKind)&&a.progress>0&&Math.abs(a.target.y-40.1818181818182)>80.3636363636364/6){a.utility+=cfg.attacking.wingBallBonus||0;}
 for(const a of all)if((a.type==='carry'&&a.category!=='protect'||a.type==='pass'&&!a.clearanceKind)&&a.progress>0){
  const gap=(s.vacatedGaps||[]).find(g=>G(a.target,g.point)<=1&&(a.type==='pass'||a.path?.some(point=>G(point,g.point)===0)));
  if(gap){a.utility+=cfg.attacking.vacatedGapBonus||0;a.vacatedGap={...gap};}
 }
 for(const a of feet)if(zone!=='front'&&a.pressure>=2&&feet.some(b=>b!==a&&b.pressure===0&&b.blockers.length<=a.blockers.length&&b.progress>=a.progress-7&&D(start,b.target)<=D(start,a.target)+14)){a.utility-=cfg.outlet.dominatedCost;a.reason+='；同类接应更空，降低包夹落点权重';}
 // Read only the occupied cells and the currently available forward step.
 const openingRuns=keeper&&!actor.keeper?all.filter(a=>{
  if(a.type!=='carry'||a.path?.length!==2||a.progress<=0||a.keeperEncounter||a.pressure||a.routeRisk>=cfg.oneOnOneChoice.benefitRiskLimit)return false;
  const q=geometryLocation(a.target,side);
  if(q.depth>sceneConfig.oneOnOneDepth||Math.abs(q.offset)>sceneConfig.oneOnOneOffset||q.depth>=loc.depth)return false;
  if(dir*(keeper.x-a.target.x)<0||D(keeper,a.target)<=sceneConfig.keeperClosingRadius)return false;
  if(opponents.some(p=>G(p,a.target)<=1&&dir*(p.x-start.x)>=0))return false;
  return !geometryLine(a.target,goalCentre,opponents,sceneConfig.corridorRadius).length;
 }):[];
 shotScene.breakawayStep=openingRuns.length>0;
 for(const run of openingRuns)run.opensBreakaway=true;
 if(shotScene.breakawayStep){
  const offsideLine=Math.max(dir*start.x,passOpponents.map(p=>dir*p.x).sort((a,b)=>b-a)[1]??dir*start.x);
  for(const a of ordinary){
   const receiver=s.players.find(p=>p.id===a.receiverId);
   if(!receiver||dir*receiver.x>offsideLine+.01||G(receiver,a.target)!==0||a.loft||a.blockers?.length||a.pressure||D(a.target,goalCentre)>16)continue;
   if(opponents.some(p=>G(p,a.target)<=1)||geometryLine(a.target,goalCentre,opponents,sceneConfig.corridorRadius).length)continue;
   const keeperBeaten=dir*(a.target.x-keeper.x)>PITCH_CW||D(keeper,goalCentre)>14&&D(keeper,a.target)>14&&!geometryLine(a.target,goalCentre,[keeper],8).length;
   a.openGoalPass=keeperBeaten;
  }
 }
 const shots=all.filter(a=>a.type==='shoot');if(shots.length){const least=Math.min(...shots.map(a=>a.blockers.length));for(const a of shots)if(a.blockers.length>least){a.utility-=45;a.shotWeight*=.15;}}
 const pressureInfo=tacticalPressure(start,opponents,side);
 return {scene:s,actor,start,zone,pressure,pressureContext:{count:pressure,activeIds:pressureInfo.active.map(p=>p.id),ignoredRearIds:pressureInfo.behind.map(p=>p.id),reference:pressureInfo.reference},location:loc,shotScene,boxAttackPolicy:{active:inOpponentBox,rejectedBackpasses:rejectedBoxBackpasses,sidewaysAndForwardAllowed:true,gridColumnsDefineDirection:true},candidates:all};}
export function chooseIntent(input,cfg,draws={coach:.5,category:.5,target:.5}){const responses=input.coachResponses||Object.fromEntries(input.players.map(p=>[p.id,coachResponse({settings:input.teamCoaching,side:p.side,order:input.orders?.[p.side],focus:input.focus?.[p.side],personal:p.preferences?.xObey||0,hasPersona:!!p.hasPersona,roll:p.id===input.actorId?draws.coach:.5})]));const built=buildIntentCandidates({...input,coachResponses:responses},cfg),{actor,scene:s,start,zone}=built;const coach=s.coachResponses?.[actor.id]||coachResponse({settings:s.teamCoaching,side:actor.side,order:s.orders?.[actor.side]||'attack',focus:s.focus?.[actor.side]||'balanced',personal:actor.preferences?.xObey||0,hasPersona:!!actor.hasPersona,roll:draws.coach}),{order,heard}=coach,prefs=effectivePreferences(actor,order,heard,cfg,coach.strength),urgent=lateTrailing(s,actor.side,cfg),leadingLate=s.round/s.totalRounds>=cfg.lateFraction&&s.score[actor.side]>s.score[1-actor.side];const groups=new Map();
 const xWidth=Number(prefs.xWidth)||0,xFinish=Number(prefs.xFinish)||0,xRisk=Number(prefs.xRisk)||0,xBall=Number(prefs.xBall)||0;
 for(const a of built.candidates){if(!groups.has(a.category))groups.set(a.category,[]);let utility=a.utility;a.shotReferenceUtility=a.utility-(a.organization?.bonus||0);if(a.type!=='shoot'){a.laneInfluence=laneInfluence(actor,a.target,coach,cfg,actionLaneFit(built,a));utility+=cfg.choice.temperature*Math.log(a.laneInfluence.multiplier);if(a.loft)utility+=cfg.choice.temperature*Math.log(preferenceMultiplier(prefs.aerial,cfg)*(a.deliveryKind?cfg.delivery.weightRatio:cfg.loft.weightRatio));if(a.category==='protect'&&leadingLate)utility+=8;
   if(a.type==='carry'&&a.category!=='protect'){const inwardDelta=Math.abs(start.y-40.1818181818182)-Math.abs(a.target.y-40.1818181818182);utility+=(-xWidth)*inwardDelta*.85+(a.tacticalIntent==='wing-run'?xWidth*7:0);}
   else if(a.type==='pass'&&!a.clearanceKind){
    if(a.tacticalIntent==='cross'||a.tacticalIntent==='cutback')utility+=Math.max(0,xWidth)*6.5+Math.max(0,-xFinish)*7.5-(xFinish>=1.2&&xWidth<=-.8?11:0);
    else if(a.tacticalIntent==='through-pass'||(a.loft&&Math.abs(a.target.y-start.y)>=21))utility+=xRisk*5.5+Math.max(0,-xBall)*3.5;
    else if(!a.loft&&D(start,a.target)<=22&&!(a.blockers?.length))utility+=Math.max(0,-xRisk)*4.5+Math.max(0,-xBall)*3;
   }
   const ownRecent=(s.history||[]).filter(h=>String(h.actorId).startsWith(actor.side+'-')).slice(-cfg.urgency.recycleWindow);if(urgent&&ownRecent.length===cfg.urgency.recycleWindow&&ownRecent.every(h=>h.start&&h.target&&(actor.side===0?1:-1)*(h.target.x-h.start.x)<=3.5)&&(a.progress||0)<=3.5)utility-=cfg.urgency.repeatRetainCost;}
  a.tacticalInfluence=actionTacticalInfluence(built,a,coach);utility+=cfg.choice.temperature*Math.log(a.tacticalInfluence.multiplier);
  if(a.category==='dribble'||a.type==='pass'&&(a.blockers||[]).length)utility+=cfg.choice.temperature*Math.log(preferenceMultiplier(prefs.risk,cfg))*.4;a.contextUtility=utility;a.weight=Math.exp(clip(utility/cfg.choice.temperature,-12,12))*(a.riskyRetainPass?.weightMultiplier??1);if(a.weight>0)groups.get(a.category).push(a);}
 const passFamilies=normalisePassFamilies(built.candidates);
 const categories=[];for(const [category,options]of groups){if(!options.length)continue;const sorted=options.slice().sort((a,b)=>b.contextUtility-a.contextUtility);const base=options.reduce((n,a)=>n+a.weight,0)/(category==='pass'?passFamilies:options.length);let weight=base*preferenceMultiplier(prefs[category],cfg);if(category==='shoot')weight=Math.max(...options.map(a=>a.shotWeight))*shotPreference(prefs.xFinish);categories.push({category,weight,baseWeight:base,options:normalise(options)});}
 // Terminal probability is evaluated before urgency; urgency redistributes continuation only.
 const shot=categories.find(c=>c.category==='shoot'),cont=categories.filter(c=>c.category!=='shoot'),clear=shot?.options.some(a=>a.clearSmallBox),reference=cfg.choice.continueReference;const bestPass=Math.max(0,...cont.filter(c=>c.category==='pass').flatMap(c=>c.options.map(a=>a.shotReferenceUtility??a.utility))),bestCarry=Math.max(0,...cont.filter(c=>['carry','dribble'].includes(c.category)).flatMap(c=>c.options.map(a=>a.shotReferenceUtility??a.utility))),bestContinuation=Math.max(bestPass,bestCarry),alternativeCost=clear?1:1+clip((bestPass-cfg.shoot.alternativeReference)/cfg.shoot.alternativeScale,0,cfg.shoot.alternativeMaximum)+.35*clip((bestCarry-80)/80,0,1);const windowCost=built.shotScene.freeAdvance?1+Math.min(cfg.shootScene.advanceCostMaximum,built.shotScene.advanceGain*cfg.shootScene.advanceCostGain):1;let pShot=shot?shot.weight/(windowCost)/(shot.weight/windowCost+cfg.choice.continueReference*shotPreference(-prefs.xFinish)*alternativeCost):0;if(clear)pShot=Math.max(pShot,cfg.shoot.clearSmallBoxMinimum);const finishingWindow=finishWindow(built.scene);if(finishingWindow.active)pShot=Math.max(pShot,finishingWindow.minimumProbability);
 for(const c of cont){if(!urgent)continue;for(const a of c.options){const boost=c.category==='pass'?(a.progress>3.5?cfg.urgency.forwardPass:cfg.urgency.retainPass):c.category==='carry'?cfg.urgency.forwardCarry:c.category==='dribble'?cfg.urgency.forwardDribble:cfg.urgency.protect;a.weight*=boost;}
  // Category boost is a weighted mean, not a sum over candidate count.
  const sum=c.options.reduce((n,a)=>n+a.weight,0),orig=c.options.reduce((n,a)=>n+a.weight/(c.category==='pass'?(a.progress>3.5?cfg.urgency.forwardPass:cfg.urgency.retainPass):c.category==='carry'?cfg.urgency.forwardCarry:c.category==='dribble'?cfg.urgency.forwardDribble:cfg.urgency.protect),0);c.weight*=sum/orig;c.options=normalise(c.options);}
 const running=cont.filter(c=>['carry','dribble'].includes(c.category));if(running.length===2){const total=running.reduce((n,c)=>n+c.weight,0),family=Math.max(...running.map(c=>c.weight));for(const c of running)c.weight*=family/total;}// Open forward lanes should produce a clear carry tendency without predicting
 // whether this particular dribble will succeed. Keep the shot decision separate.
 const openCarry=cont.find(c=>c.category==='carry');
 if(openCarry){const share=openCarry.options.filter(a=>a.openForward).reduce((n,a)=>n+a.probability,0);
  if(share>0){const target=clip((cfg.carry.openForwardTarget??.7)+.11*(prefs.carry||0),.35,.88),openMass=openCarry.weight*share,otherMass=cont.reduce((n,c)=>n+c.weight,0)-openMass;
   const factor=clip(target*otherMass/Math.max(.00001,(1-target)*openMass),.1,100);
   openCarry.weight*=1-share+share*factor;
   openCarry.options=normalise(openCarry.options.map(a=>({...a,weight:a.weight*(a.openForward?factor:1)})));
  }
 }
 // Move the removed pass weight specifically to runs which open a one-on-one.
 // Keeping the continuation total fixed preserves the shot and open-net pass shares.
 if(built.shotScene.breakawayStep){
  const passes=cont.find(c=>c.category==='pass');
  const receivers=running.flatMap(c=>c.options.filter(a=>a.opensBreakaway).map(a=>c.weight*a.probability));
  const runMass=receivers.reduce((sum,w)=>sum+w,0);
  if(passes&&runMass>0){
   const keep=cfg.oneOnOneChoice.ordinaryPassWeight;
   const removed=passes.weight*passes.options.reduce((sum,a)=>sum+(a.clearanceKind||a.openGoalPass?0:a.probability*(1-keep)),0);
   for(const c of [passes,...running]){
    const adjusted=c.options.map(a=>{
     const factor=c===passes?(a.clearanceKind||a.openGoalPass?1:keep):(a.opensBreakaway?1+removed/runMass:1);
     return {...a,weight:c.weight*a.probability*factor};
    });
    c.weight=adjusted.reduce((sum,a)=>sum+a.weight,0);
    c.options=normalise(adjusted);
   }
  }
 }
 const probs=normalise(cont).map(c=>({...c,probability:c.probability*(1-pShot)}));if(shot)probs.unshift({...shot,probability:pShot});let category=sample(probs,draws.category);let selected={...sample(category.options,draws.target)};const choiceTrace={baseCategory:category.category,baseCandidateId:selected.id,categoryDraw:draws.category,targetDraw:draws.target,categories:probs.map(c=>({category:c.category,probability:c.probability,options:c.options.map(a=>({id:a.id,weight:a.weight,probability:a.probability}))}))};const keeperPressure=actor.keeper&&tacticalPressure(start,built.scene.players.filter(p=>p.side!==actor.side),actor.side,cfg.keeper.pressureRadius).count>0;let keeperDecision=null;const patchCandidates=built.candidates.map(a=>{const category=probs.find(c=>c.category===a.category),total=built.candidates.filter(b=>b.category===a.category).reduce((n,b)=>n+b.weight,0);return {...a,baseChoiceWeight:a.weight,weight:built.shotScene.breakawayStep?(category?.probability||0)*(category?.options.find(option=>option.id===a.id)?.probability||0):total?(category?.probability||0)*a.weight/total:0};});const patch=choosePossessionPatch({built:{...built,candidates:patchCandidates,safeKeeperOutletIds:actor.keeper?built.candidates.filter(a=>safeKeeperOutlet(a,s,actor,cfg)).map(a=>a.id):[]},selected,config:cfg,draws});let behaviourDecision=patch?.decision||null;if(patch?.selected)selected=patch.selected;if(keeperPressure){const clearances=built.candidates.filter(a=>a.clearanceKind==='long'),safe=built.candidates.filter(a=>safeKeeperOutlet(a,s,actor,cfg)),force=!safe.length&&draws.category<cfg.keeper.clearanceProbability;if(force&&clearances.length)selected={...sample(normalise(clearances.map(a=>({...a,weight:Math.max(.00001,a.weight)}))),draws.target)};else if(safe.length&&!safe.some(a=>a.id===selected.id)){const pool=[...safe,...clearances];selected={...sample(normalise(pool.map(a=>({...a,weight:Math.max(.00001,a.weight)}))),draws.target)};}keeperDecision={pressured:true,radius:cfg.keeper.pressureRadius,clearanceProbability:cfg.keeper.clearanceProbability,safeForwardOutlets:safe.map(a=>a.id),forcedClearance:force,selectedClearance:!!selected.clearanceKind};}if(selected.type==='pass'&&selected.mode==='feet'&&!actor.stunned&&!selected.loft&&!selected.clearanceKind&&!selected.wallPhase&&!s.pair&&tacticalPressure(start,s.players.filter(p=>p.side!==actor.side&&!p.keeper),actor.side,2).count>0&&Math.hypot(selected.target.x-start.x,selected.target.y-start.y)<24&&(draws.method??.5)<.5){const wall=wallRunProposal(s,start,s.players.find(p=>p.id===selected.receiverId),geometricPath);if(wall){selected.wallPhase='first';selected.wallRunTarget=wall.target;selected.wallDefenderId=wall.defenderId;selected.wallDefenderFrom=wall.defenderFrom;}}if(selected.type==='pass'&&selected.loft&&['header','volley'].includes(selected.aerialMode)){const receiver=s.players.find(p=>p.id===selected.receiverId),v=receiver?.preferences?.volley||0;selected.aerialMode=(draws.method??.5)<clip(.5+v*.15,.15,.85)?'volley':'header';}const randomChoice=assessRandomChoice({selected,baseCandidateId:choiceTrace.baseCandidateId,categories:choiceTrace.categories,candidates:built.candidates,correctionApplied:!!behaviourDecision?.forced},cfg);return {finishingWindow,pressureContext:built.pressureContext,randomChoice,selected:{...selected},choiceTrace:{...choiceTrace,finalCandidateId:selected.id,patchPool:patch?.decision?.pool||null,patchRule:patch?.decision?.rule||null,keeperOverride:keeperDecision},keeperDecision,behaviourDecision,boxAttackPolicy:built.boxAttackPolicy,shotScene:built.shotScene,windowCost,alternativeCost,bestContinuation,zone,urgent,coach:{...coach,basePreferences:{...actor.preferences},effectivePreferences:{...prefs}},positionInstruction:actor.positionInstruction||null,preferences:prefs,shotProbability:pShot,baseCategoryProbabilities:probs.map(c=>({category:c.category,probability:c.probability,weight:c.weight})),categoryProbabilities:patch?.probabilities||probs.map(c=>({category:c.category,probability:c.probability,weight:c.weight})),candidates:built.candidates,draws:{...draws,coach:coach.roll},mechanism:'geometry + preference + coach; no ability or fatigue input',continueIntent:true};}

// Describe rare weighted choices; do not turn one stochastic decision into a bug.
export function assessRandomChoice({selected,baseCandidateId,categories,candidates,correctionApplied=false},config){
 if(correctionApplied||selected.id!==baseCandidateId)return {kind:'scene-correction',ignorable:false,basis:'行为规则纠正，不能以基础概率判定小概率事件'};
 const category=categories.find(c=>c.category===selected.category),option=category?.options.find(a=>a.id===selected.id),probability=(category?.probability??0)*(option?.probability??0),best=Math.max(...candidates.filter(a=>a.category===selected.category).map(a=>a.contextUtility)),gap=best-selected.contextUtility,rare=probability>0&&probability<=config.rareChoice.jointProbability&&(gap>=config.rareChoice.scoreGap||(category?.probability??1)<=config.rareChoice.jointProbability);
 return {kind:rare?'rare-choice':'ordinary-choice',ignorable:rare,probability,categoryProbability:category?.probability??null,targetProbability:option?.probability??null,scoreGap:gap,basis:'基础类别概率 × 该类别内目标概率；不是执行成功率',label:rare?'小概率选择，可忽略；持续重复再复核':null};
}

// New landing variants refine a pass; their count must not manufacture preference.
export function normalisePassFamilies(candidates){
 const families=new Map();for(const a of candidates){if(a.type!=='pass'||!(a.weight>0))continue;const key=[a.receiverId||a.clearanceKind||'unassigned',a.mode||'feet',!!a.loft,a.tacticalIntent==='cross'?'cross':a.clearanceKind||'normal'].join('|');if(!families.has(key))families.set(key,[]);families.get(key).push(a);}
 for(const group of families.values())for(const a of group){a.targetMultiplicity=group.length;a.uncorrectedChoiceWeight=a.weight;a.weight/=group.length;}
 return Math.max(1,families.size);
}
