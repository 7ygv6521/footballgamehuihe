import {EXECUTION_DICE,EXECUTION_WEIGHTS} from './config/execution-dice.default.js';
import {formMultiplier} from './mental-form.js';
// One cached continuous uniform execution roll per actor and action.
export const DICE_CONFIG=EXECUTION_DICE;
export const WEIGHTS=EXECUTION_WEIGHTS;
export function rating(player,kind){return Object.entries(WEIGHTS[kind]).reduce((n,[k,w])=>n+Math.max(1,Math.min(10,player[k]??5))*w,0)*formMultiplier(player);}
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
 const p=event.actor,kind=meta.kind;
 let affected=null;
 if(p&&!event.result?.restart){
   if(kind==='pass'&&event.target&&event.start&&Math.hypot(event.target.x-event.start.x,event.target.y-event.start.y)>=28)affected=p;
   if(kind==='shot'&&event.start&&Math.abs((p.side===0?116.05263158:0)-event.start.x)>=16)affected=p;
   if(kind==='tackle'&&event.contact){
    const c=event.contact;
    if(c.challenger&&event.result.slide&&key==='tackle:'+c.challenger.side+'-'+c.challenger.num)affected=c.challenger;
    if(c.helper&&c.helperSlide&&key==='tackle:'+c.helper.side+'-'+c.helper.num)affected=c.helper;
   }
 }
 const exhaustion=Math.max(0,Math.min(1,(90-(affected?.workloadFitness??100))/30));
 if(exhaustion>0){ceiling*=1-.06*exhaustion;event.fatigueHits=(event.fatigueHits||0)+1}
 const u=random('执行骰:'+key,event),value={key,upper:ceiling,u,score:roll(ceiling,u),...meta};cache.set(key,value);
 (event.trace.executionDice??=[]).push(value);return value;
}
