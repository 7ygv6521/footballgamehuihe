import {EXECUTION_DICE,EXECUTION_WEIGHTS} from './config/execution-dice.default.js';
import {formMultiplier} from './mental-form.js';
// One cached continuous uniform execution roll per actor and action.
export const DICE_CONFIG=EXECUTION_DICE;
export const WEIGHTS=EXECUTION_WEIGHTS;
const defenceKinds=new Set(['tackle','intercept','block','keeper','keeperIntercept']);
export function rating(player,kind){
 const basic=player.auditModifiers?.[2]??1;
 const factor=defenceKinds.has(kind)?(player.auditDef??basic):basic;
 player.auditRecord?.(kind,factor,defenceKinds.has(kind));
 return Object.entries(WEIGHTS[kind]).reduce((n,[k,w])=>n+Math.max(1,Math.min(10,player[k]??5))*w,0)*formMultiplier(player)*factor;}
export function upper(player,kind,factor=1){return rating(player,kind)*DICE_CONFIG.scale*Math.max(.25,Math.min(1,factor));}
export function roll(ceiling,u){if(!(ceiling>0)||!(u>=0&&u<1))throw Error('Invalid dice input');return ceiling*u;}
export function winProbability(attack,defenders){
 if(!defenders.length)return 1;
 const cuts=[0,...new Set(defenders.filter(x=>x>0&&x<attack)),attack].sort((a,b)=>a-b);let area=0;
 for(let i=1;i<cuts.length;i++){
  const lo=cuts[i-1],hi=cuts[i],active=defenders.filter(x=>x>lo),power=active.length,den=active.reduce((n,x)=>n*x,1);
  area+=(hi**(power+1)-lo**(power+1))/((power+1)*den);
 }
 return area/attack;
}
export function once(event,key,ceiling,random,meta={}){
 const cache=event._executionDice??=new Map();
 if(cache.has(key))return cache.get(key);
 const u=random('执行骰:'+key,event),value={key,upper:ceiling,u,score:roll(ceiling,u),...meta};cache.set(key,value);
 (event.trace.executionDice??=[]).push(value);return value;
}
