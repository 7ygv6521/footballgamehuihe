import {fitness as staminaFactors} from './fitness.js';
import {EXECUTION_DICE} from './config/execution-dice.default.js';
import {MOVEMENT_PROFILE} from './config/movement-profile.default.js';
import {shortestGridPath} from './grid-path.js';
import {PLAYER_DATA} from './data/player-data.js';
import {PLAYER_ENTITIES} from './data/player-entities.js';
import {BALANCE} from './config/balance-config.js';
import {formMultiplier} from './mental-form.js';
// Pure 1–10 ratings, movement performance and execution quality. No game state/RNG.
export const ATTRIBUTE_KEYS=['running','carrying','stamina','passing','control','dribbling','shooting','pressing','strength','awareness','heading','goalkeeping'];
export const ATTRIBUTE_LABELS={running:'无球跑动',carrying:'带球速度',stamina:'体能',passing:'传球',control:'停球',dribbling:'盘带',shooting:'射门',pressing:'抢断',strength:'身体',awareness:'精神',heading:'头球',goalkeeping:'守门'};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const profiles=PLAYER_DATA.attributes;
export function initialiseAttributes(p,index,side=0,clubEntity=null){
 const entity=clubEntity||PLAYER_ENTITIES?.[side===1?1:0]?.[index%16]||null;
 const base=entity?entity.attributes:profiles[index%profiles.length];
 for(let i=0;i<ATTRIBUTE_KEYS.length;i++){
  const key=ATTRIBUTE_KEYS[i];
  const value=clamp(base[i],1,10);
  if(key==='awareness'){p.mental=value;p.awareness=5;}else p[key]=value;
 }
 p.formTier=0;
 p.formReason='平稳开局';
 p.frustrationCount=0;
 if(entity){
  p.hasPersona=true;
  p.entityId=entity.entityId;
  p.archetypeId=entity.archetypeId;
  p.archetypeLabel=entity.archetypeLabel;
  p.personaSummary=entity.summary;
  p.marketValueM=entity.marketValueM;
  p.wageK=entity.wageK;
  p.primaryPos=entity.primaryPos;
  p.secondaryPos=entity.secondaryPos;
  p.age=entity.age;
  p.foot=entity.foot;
  p.habit=entity.tendency.habit;
  p.leading=entity.tendency.leading;
  p.coachability=entity.tendency.coachability;
 }else{
  p.hasPersona=false;
 }
 p.currentStamina=p.kickoffStamina=100;p.halftimeRested=false;return p;
}
export function effectiveRating(p,key){const base=clamp(p?.[key]??5,1,10),fitness=EXECUTION_DICE.fatigueEnabled?clamp((p?.currentStamina??100)/100,0,1):1;return base*(BALANCE.ability.fitness.floor+BALANCE.ability.fitness.share*fitness)*formMultiplier(p);}
export function movementPerformance(p,mode,tierRoll,stepRoll,variationRoll,pressure=0){
 const key=mode==='carry'?'carrying':'running',rating=clamp(p[key]??5,1,10),fitness=EXECUTION_DICE.fatigueEnabled?clamp((p.currentStamina??100)/100,0,1):1;
 const factors=staminaFactors(p);
 const highChance=factors.high*clamp(BALANCE.ability.movement.highBase+BALANCE.ability.movement.highAbility*(rating-1)/9-BALANCE.ability.movement.highFatigue*(1-fitness)-BALANCE.ability.movement.highPressure*pressure,BALANCE.ability.movement.minChance,BALANCE.ability.movement.maxChance);
 const high=tierRoll<highChance,maxSteps=MOVEMENT_PROFILE.bonusSteps+(high?2:1)+(stepRoll<BALANCE.ability.movement.extraStepChance?1:0);
 // Logical seconds; the entire event is played at the same 1.8x playback rate.
 const speed=factors.speed*(BALANCE.ability.movement.speedBase+BALANCE.ability.movement.speedRating*rating)*(BALANCE.ability.movement.speedFitnessBase+BALANCE.ability.movement.speedFitnessShare*fitness)*(BALANCE.ability.movement.speedVariationBase+BALANCE.ability.movement.speedVariationShare*variationRoll)*(1-BALANCE.ability.movement.speedPressure*pressure);
 return {mode,attribute:key,rating,fitness:Number(fitness.toFixed(3)),highChance:Number(highChance.toFixed(4)),tier:high?MOVEMENT_PROFILE.highTier:MOVEMENT_PROFILE.lowTier,maxSteps,speed:Number(speed.toFixed(4)),playbackSpeed:Number((speed*BALANCE.ability.movement.playbackFactor).toFixed(4)),rolls:{tier:tierRoll,steps:stepRoll,variation:variationRoll},pressure};
}
export function executionQuality(p,kind,{pressure=0,distance=0,roll=.5,aerial=false}={}){
 const r=k=>effectiveRating(p,k)/10;
 const weights=kind==='pass'?BALANCE.ability.quality.weights.pass:kind==='receive'?BALANCE.ability.quality.weights.receive:kind==='header'?BALANCE.ability.quality.weights.header:kind==='shot'?BALANCE.ability.quality.weights.shot:BALANCE.ability.quality.weights.carry;
 const ability=Object.entries(weights).reduce((sum,[k,w])=>sum+r(k)*w,0);
 const difficulty=pressure*BALANCE.ability.quality.pressure+(kind==='pass'?Math.max(0,distance-BALANCE.ability.quality.passDistance)*BALANCE.ability.quality.passDistanceCost:kind==='shot'?Math.max(0,distance-BALANCE.ability.quality.shotDistance)*BALANCE.ability.quality.shotDistanceCost:0)+(aerial&&kind!=='header'?BALANCE.ability.quality.aerialCost:0);
 const quality=clamp(ability-difficulty+(roll-.5)*BALANCE.ability.quality.variation,BALANCE.ability.quality.min,BALANCE.ability.quality.max);
 return {kind,weights,ability:Number(ability.toFixed(4)),pressure:Number(pressure.toFixed(3)),distance:Number(distance.toFixed(3)),difficulty:Number(difficulty.toFixed(4)),roll,quality:Number(quality.toFixed(4))};
}
export function gridSteps(a,b){return Math.max(Math.abs(a.col-b.col),Math.abs(a.row-b.row));}
export function findGridPath(start,target,occupied,budget,options={}){return shortestGridPath(start,target,occupied,budget,options);}
export function pathPosition(points,time,speed){
 let distance=Math.max(0,time)*speed;
 for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],length=Math.hypot(b.x-a.x,b.y-a.y);
  if(distance<=length){const q=length?distance/length:1;return {x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q};}distance-=length;
 }
 return {...points.at(-1)};
}
export function pathLength(points){return points.slice(1).reduce((n,b,i)=>n+Math.hypot(b.x-points[i].x,b.y-points[i].y),0);}
