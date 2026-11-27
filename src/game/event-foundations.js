import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
import {BALANCE} from './config/balance-config.js';
// Pure probabilities and deflection vectors. Inputs contain all randomness.
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function tackleModel(carrier,defenders,params=BALANCE.tackle){
 const attack=carrier.dribbling*params.attackWeights.dribbling+carrier.control*params.attackWeights.control+carrier.strength*params.attackWeights.strength+carrier.awareness*params.attackWeights.awareness;
 const scores=defenders.map(p=>p.pressing*params.defenceWeights.pressing+p.awareness*params.defenceWeights.awareness+p.strength*params.defenceWeights.strength),support=defenders.length>1?clamp((Math.min(...scores)-params.support.reference)/params.support.divisor+params.support.base,params.support.min,params.support.max):0,defence=Math.max(...scores)+support;
 const carrierWin=clamp(1/(1+Math.exp(-(attack-defence)/params.temperature)),params.minProbability,params.maxProbability);
 return {version:1,scale:'1–10 effective ratings',attack,defence,defenders:scores,support,carrierWin,defenderWin:1-carrierWin,temperature:params.temperature};
}
export function deflectionVector({point,incoming,speed=BALANCE.deflection.defaultSpeed,kind='block',roll=.5,rangeRoll=.5},params=BALANCE.deflection){
 const norm=Math.hypot(incoming.x,incoming.y)||1,heading=Math.atan2(incoming.y/norm,incoming.x/norm),outward=point.y>=40.1818181818182?1:-1,forwardX=incoming.x>=0?1:-1,side=outward*forwardX;
 let family,turn,retention;if(roll<params.backShare){family='back';turn=Math.PI+(roll/params.backShare-.5)*params.backSpread;retention=params.retention.back;}else if(roll<params.lateralUpper){family='lateral';turn=side*(params.angle.lateralBase+(roll-params.backShare)/params.lateralShare*params.angle.lateralSpread)*Math.PI/180;retention=kind==='parry'?params.retention.lateralParry:params.retention.lateralBlock;}else{family='glancing';turn=side*(params.angle.glancingBase+(roll-params.lateralUpper)/params.glancingShare*params.angle.glancingSpread)*Math.PI/180;retention=kind==='parry'?params.retention.glancingParry:params.retention.glancingBlock;}
 const length=clamp(speed*retention*(params.range.base+params.range.spread*rangeRoll),params.range.min,params.range.max),direction={x:Math.cos(heading+turn),y:Math.sin(heading+turn)},target={x:point.x+direction.x*length,y:point.y+direction.y*length,z:0};
 return {kind,family,point:{...point},incoming:{...incoming},speed,direction,length,roll,rangeRoll,target,source:'incoming tangent and contact deflection; unclipped endpoint'};
}

// Percentage-point shifts apply only to an existing execution probability.
export function shiftProbability(base,points=0){return Math.max(0,Math.min(1,base+points/100));}
// Uses the original radius roll: zero is bit-for-bit the old scatter model.
export function adjustPassScatter({target,angle,scatter,roll,minShare,share,points=0}){
 const oldRadius=scatter*(minShare+share*roll),dx=Math.cos(angle),dy=Math.sin(angle),cx=Math.min(PITCH_COLS-1,Math.max(0,Math.floor(target.x/PITCH_CW))),cy=Math.min(PITCH_ROWS-1,Math.max(0,Math.floor(target.y/(80.3636363636364/PITCH_ROWS))));
 let edge=Infinity;
 if(Math.abs(dx)>1e-9)edge=Math.min(edge,((dx>0?(cx+1)*PITCH_CW:cx*PITCH_CW)-target.x)/dx);
 if(Math.abs(dy)>1e-9)edge=Math.min(edge,((dy>0?(cy+1)*80.3636363636364/PITCH_ROWS:cy*80.3636363636364/PITCH_ROWS)-target.y)/dy);
 edge=Math.max(0,edge);const low=scatter*minShare,high=scatter*(minShare+share),baseChance=Math.max(0,Math.min(1,(edge-low)/Math.max(1e-9,high-low))),chance=shiftProbability(baseChance,points);
 if(points===0)return {radius:oldRadius,baseChance,chance,points,roll,accurate:oldRadius<edge,model:'original-scatter'};
 const accurate=roll<chance,radius=accurate?Math.max(0,Math.min(edge-.001,edge*.95*(roll/Math.max(chance,1e-9)))):edge+.15+(Math.max(high,edge+3)-edge)*((roll-chance)/Math.max(1-chance,1e-9));
 return {radius,baseChance,chance,points,roll,accurate,model:'same-angle conditional accuracy; range and interceptions still apply'};
}
