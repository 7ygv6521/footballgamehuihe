import {PITCH_COLS,PITCH_ROWS,PITCH} from './config/pitch.default.js';
import {winProbability} from './dice-model.js';
import {CALIBRATION} from './config/execution-dice.default.js';
export {CALIBRATION};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function technicalPass({upper,distance,pressure=0,loft=false,points=0}){
 const c=CALIBRATION.pass,difficulty=2*(c.base+Math.max(0,distance-c.freeMetres)*c.perMetre+c.pressure*pressure+(loft?c.loft:0));
 const baseChance=winProbability(upper,[difficulty]),chance=clamp(baseChance+points/100,0,1);
 return {upper,difficulty,baseChance,chance,threshold:upper*(1-chance),points};
}
export function targetCellEdge(target,angle,cols=PITCH_COLS,rows=PITCH_ROWS){
 const dx=Math.cos(angle),dy=Math.sin(angle),cw=PITCH.width/cols,ch=PITCH.height/rows,cx=clamp(Math.floor(target.x/cw),0,cols-1),cy=clamp(Math.floor(target.y/ch),0,rows-1);
 let edge=Infinity;
 if(Math.abs(dx)>1e-9)edge=Math.min(edge,((dx>0?(cx+1)*cw:cx*cw)-target.x)/dx);
 if(Math.abs(dy)>1e-9)edge=Math.min(edge,((dy>0?(cy+1)*ch:cy*ch)-target.y)/dy);
 return Math.max(0,edge);
}
export function passScatter({target,angle,die,distance,pressure=0,loft=false,points=0}){
 const profile=technicalPass({upper:die.upper,distance,pressure,loft,points}),accurate=die.score>=profile.threshold&&profile.chance>0,edge=targetCellEdge(target,angle),c=CALIBRATION.pass;
 const margin=accurate?(die.score-profile.threshold)/Math.max(1e-9,die.upper-profile.threshold):0;
 const radius=accurate?edge*(c.insideBase+c.insideShare*(1-margin)**2):edge+c.missBase+c.missRange*Math.min(1,(profile.threshold-die.score)/Math.max(1e-9,profile.threshold));
 return {...profile,radius,accurate,edge,roll:1-die.u,model:'single-execution-die-technical-accuracy'};
}
export function inverseWin(attack,p){
 if(p<=0)return 1e12;if(p>=1)return 0;
 return p>=.5?2*attack*(1-p):attack/(2*p);
}
// Conditional quality is uniform on [threshold, upper] after passing the aim test.
export function conditionalWin(attack,threshold,defender){
 if(defender<=threshold)return 1;
 if(defender>=attack)return (attack+threshold)/(2*defender);
 return ((defender*defender-threshold*threshold)/(2*defender)+attack-defender)/Math.max(1e-12,attack-threshold);
}
export function inverseConditional(attack,threshold,p){
 if(p<=0)return 1e12;if(p>=1)return 0;
 let lo=0,hi=Math.max(attack,(attack+threshold)/(2*p));
 for(let i=0;i<55;i++){const mid=(lo+hi)/2;if(conditionalWin(attack,threshold,mid)>p)lo=mid;else hi=mid;}
 return (lo+hi)/2;
}
export function shootingProfile({attack,keeper,referenceOnTarget,referenceGivenTarget,onTargetPoints=0,keeperPoints=0}){
 const ref=CALIBRATION.reference,aimDifficulty=inverseWin(ref,referenceOnTarget),baseOnTarget=winProbability(attack,[aimDifficulty]),onTarget=clamp(baseOnTarget+onTargetPoints/100,0,1),threshold=attack*(1-onTarget);
 const refThreshold=ref*(1-referenceOnTarget),referenceKeeperUpper=inverseConditional(ref,refThreshold,referenceGivenTarget),rawKeeperUpper=referenceKeeperUpper*keeper/5;
 const baseGivenTarget=conditionalWin(attack,attack*(1-baseOnTarget),rawKeeperUpper),goalGivenOnTarget=clamp(baseGivenTarget+keeperPoints/100,0,1),keeperUpper=inverseConditional(attack,threshold,goalGivenOnTarget);
 return {onTarget,goalGivenOnTarget,goalWithKeeper:onTarget*goalGivenOnTarget,saveChance:1-goalGivenOnTarget,diceModel:{version:'single-shot-quality-with-conditional-keeper',attack,keeper,aimDifficulty,aimThreshold:threshold,referenceOnTarget,referenceGivenTarget,referenceKeeperUpper,keeperUpper,baseOnTarget,baseGivenTarget,onTargetPoints,keeperPoints}};
}
export function rescaleDefenders(attack,defenders,points=0){
 const baseWin=winProbability(attack,defenders),desired=clamp(baseWin-points/100,0,1);
 if(!points)return {baseWin,desired,scale:1};
 if(desired<=0)return {baseWin,desired,scale:1e12};if(desired>=1)return {baseWin,desired,scale:0};
 let lo=0,hi=1;while(winProbability(attack,defenders.map(x=>x*hi))>desired)hi*=2;
 for(let i=0;i<55;i++){const mid=(lo+hi)/2;if(winProbability(attack,defenders.map(x=>x*mid))>desired)lo=mid;else hi=mid;}
 return {baseWin,desired,scale:(lo+hi)/2};
}
