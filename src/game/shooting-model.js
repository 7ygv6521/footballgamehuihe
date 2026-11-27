import {BALANCE} from './config/balance-config.js';
import {inGridGoalArea} from './pitch-zones.js';
// Position quality and willingness are independent. No state changes or random draws.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const sigmoid=x=>1/(1+Math.exp(-x));
const logit=p=>Math.log(clamp(p,.000001,.999999)/(1-clamp(p,.000001,.999999)));
export function shotLocation(point,side){
 const goalX=side===0?116.052631578947:0,depth=Math.abs(goalX-point.x),offset=point.y-40.1818181818182,distance=Math.hypot(depth,offset);
 const angle=Math.abs(Math.atan2(3.66-offset,Math.max(depth,.001))-Math.atan2(-3.66-offset,Math.max(depth,.001)));
 const frontal=2*Math.atan2(3.66,Math.max(depth,.001)),visibility=clamp(angle/frontal,0,1);
 // Acute byline angles are penalised beyond mere distance; direct central shots stay valuable.
 const baseGoal=clamp(1-Math.exp(-BALANCE.shooting.location.goalCoefficient*angle*Math.exp(-BALANCE.shooting.location.distanceDecay*distance)*visibility**BALANCE.shooting.location.visibilityPower),.000001,BALANCE.shooting.location.maxGoal);
 const onTarget=clamp(BALANCE.shooting.location.onTargetBase-BALANCE.shooting.location.distanceCost*distance-BALANCE.shooting.location.angleCost*(1-clamp(angle/(Math.PI/2),0,1)),BALANCE.shooting.location.minOnTarget,BALANCE.shooting.location.maxOnTarget);
 const smallBox=inGridGoalArea(1-side,point);
 const corner=depth<=BALANCE.shooting.location.cornerDepth&&Math.abs(offset)>=BALANCE.shooting.location.cornerOffset;
 const arc=depth>=BALANCE.shooting.location.arcMinDepth&&depth<=BALANCE.shooting.location.arcMaxDepth&&Math.abs(offset)<=BALANCE.shooting.location.arcOffset;
 const locationBias=corner?BALANCE.shooting.location.cornerBias:baseGoal<BALANCE.shooting.location.weakChance?BALANCE.shooting.location.weakBias:arc?BALANCE.shooting.location.arcBias:depth>BALANCE.shooting.location.longDepth?BALANCE.shooting.location.longBias:depth>BALANCE.shooting.location.mediumDepth?BALANCE.shooting.location.mediumBias:depth<=BALANCE.shooting.location.closeDepth&&Math.abs(offset)<=BALANCE.shooting.location.closeOffset?BALANCE.shooting.location.closeBias:0;
 return {depth,offset,distance,angle,visibility,baseGoal,onTarget,smallBox,corner,arc,locationBias};
}
export function shotRole(role=''){
 if(role.includes('门将'))return {category:'keeper',bonus:BALANCE.shooting.role.keeper};
 if(role.includes('锋'))return {category:'forward',bonus:role.includes('边锋')?BALANCE.shooting.role.wing:BALANCE.shooting.role.centre};
 if(role.includes('后腰'))return {category:'midfield',bonus:BALANCE.shooting.role.holdingMidfield};
 if(role.includes('中场')||role.includes('前腰')||role.includes('前卫'))return {category:'midfield',bonus:BALANCE.shooting.role.midfield};
 return {category:'defender',bonus:role.includes('中卫')?BALANCE.shooting.role.centreBack:BALANCE.shooting.role.defender};
}
export function shotPreference(habit){return habit==='shoot'?BALANCE.shooting.preference.shoot:habit==='pass'?BALANCE.shooting.preference.pass:habit==='dribble'?BALANCE.shooting.preference.dribble:BALANCE.shooting.preference.balanced;}
export function clearShotLine(from,target,opponents,reach=BALANCE.shooting.lineReach){
 const dx=target.x-from.x,dy=target.y-from.y,length=dx*dx+dy*dy;
 if(!length)return [];
 return opponents.filter(p=>{const t=((p.x-from.x)*dx+(p.y-from.y)*dy)/length;if(t<=.02||t>=1)return false;return Math.hypot(p.x-from.x-t*dx,p.y-from.y-t*dy)<=reach;});
}
export function shotChoiceProfile(player,point,target,opponents){
 const location=shotLocation(point,player.side),role=shotRole(player.role),preference=shotPreference(player.habit);
 const blockers=clearShotLine(point,target,opponents),clearSmallBox=location.smallBox&&blockers.length===0;
 const situationBonus=clearSmallBox?BALANCE.shooting.smallBoxBonus:location.locationBias;
 return {location,role,preference,clearSmallBox,situationBonus,blockers:blockers.map(p=>p.name||p.num),abilityIsIndependent:true};
}
export function calibratedShot(point,side,{shooting=5,heading=5,control=5,awareness=5,keeper=5,pressure=0,mode='foot'}={}){
 const location=shotLocation(point,side),technique=mode==='header'?heading:shooting;
 const aerial=mode==='header'?BALANCE.shooting.calibration.header:mode==='volley'?BALANCE.shooting.calibration.volley:0;
 const shotShift=BALANCE.shooting.calibration.technique*(technique-BALANCE.shooting.calibration.reference)+BALANCE.shooting.calibration.control*(control-BALANCE.shooting.calibration.reference)+BALANCE.shooting.calibration.awareness*(awareness-BALANCE.shooting.calibration.reference)-BALANCE.shooting.calibration.pressure*pressure+aerial;
 const onTarget=sigmoid(logit(location.onTarget)+BALANCE.shooting.calibration.onTargetTechnique*(technique-BALANCE.shooting.calibration.reference)+BALANCE.shooting.calibration.onTargetControl*(control-BALANCE.shooting.calibration.reference)-BALANCE.shooting.calibration.onTargetPressure*pressure+aerial);
 const goalWithReferenceKeeper=sigmoid(logit(location.baseGoal)+shotShift);
 const goalWithKeeper=sigmoid(logit(location.baseGoal)+shotShift-BALANCE.shooting.calibration.keeper*(keeper-BALANCE.shooting.calibration.reference));
 const goalGivenOnTarget=clamp(goalWithKeeper/onTarget,BALANCE.shooting.calibration.minGivenTarget,BALANCE.shooting.calibration.maxGivenTarget);
 return {location,mode,ratings:{technique,control,awareness,keeper},pressure,onTarget,goalWithReferenceKeeper,goalWithKeeper,goalGivenOnTarget,saveChance:1-goalGivenOnTarget};
}
