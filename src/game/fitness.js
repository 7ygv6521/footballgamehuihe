import {PITCH_CW as W,PITCH_CH as H} from './config/pitch.default.js';

// Remaining energy, running speed, high movement tier, attack, defence (%).
// The calibrated defence column replaces the attack factor for defensive rolls.
const curve=[
 [100,100,100,100,100],[90,100,100,100,100],[85,99,95,98,93.5],
 [80,98,85,95,80],[75,96,65,90,70.5],[70,93,45,82,61],
 [60,88,25,70,47.5],[50,82,10,60,37.5],[30,75,0,45,22.5],[0,75,0,45,22.5]
];
const full=Object.freeze({speed:1,high:1,attack:1,defence:1});
const cache=new WeakMap();
export function fitness(p){
 const value=p?.currentStamina??100;
 if(value>=90)return full;
 const prev=cache.get(p);
 if(prev?.value===value)return prev;
 const v=Math.max(0,value);
 const i=curve.findIndex((x,i)=>i>0&&v>=x[0]),a=curve[i-1],b=curve[i],t=(v-a[0])/(b[0]-a[0]);
 const at=k=>(a[k]+(b[k]-a[k])*t)/100;
 const result={value,speed:at(1),high:at(2),attack:at(3),defence:at(4)};
 cache.set(p,result);
 return result;
}
export function restAtHalf(p){
 if(p.halftimeRested)return;
 p.halftimeRested=true;
 p.currentStamina+=.25*Math.max(0,(p.kickoffStamina??100)-p.currentStamina);
}

const hardRuns=new Set(['PRESS','DOUBLE_PRESS','FORWARD_RUN','WALL_RUN','OVERLAP','PENETRATE','CHALLENGE','INTERCEPT','CHASE','RECOVERY_RUN','BREAKAWAY','DRIBBLE','SECOND_BALL','REBOUND_READY','AERIAL_ATTACK','AERIAL_DEFEND']);
const id=p=>p.side+'-'+p.num;

// Charge a completed action before settlement can remove a player or start the next action.
// Sample the solved motion, never replay an event or consume additional random draws.
export function chargeEvent(e,ps,sample,name){
 if(e.v417FatigueApplied)return;
 e.v417FatigueApplied=true;
 if(e.v434Preparation||e.v445Static||e.type==='preparation')return;
 const pos=[],d=ps.map(()=>0);
 const ticks=[0,e.duration];for(let i=1;i<8;i++)ticks.push(e.duration*i/8);
 for(const t of [e.releaseTime,e.impactTime,e.v437Collection?.touchAt,e.rules?.stop?.at])if(t>0&&t<e.duration)ticks.push(t);
 for(const t of [...new Set(ticks)].sort((a,b)=>a-b)){
   ps.forEach((p,i)=>{
    const {x,y}=sample(e,p,t).point;
    if(t>0)d[i]+=Math.max(Math.abs(x-pos[i].x)/W,Math.abs(y-pos[i].y)/H);
    pos[i]={x,y};
   });
 }
 const touched=new Map();const mark=(p,v)=>{if(p)touched.set(p,Math.max(touched.get(p)||0,v))};
 const executed=!e.rules?.stop||e.rules.stop.at>=(e.releaseTime||0)-.0001;
 if(executed&&e.type==='pass')mark(e.actor,1);
 if(executed&&e.type==='shoot')mark(e.actor,2);
 if(e.result.contactOccurred&&e.contact){mark(e.contact.carrier,2);mark(e.contact.challenger,2);if(e.contact.helper&&e.trace?.tackleAllowance?.attempts?.some(x=>x.player===e.contact.helper.displayName))mark(e.contact.helper,2)}
 if(!e.rules?.verdict)mark(e.v437Collection?.owner||e.gridPickup?.owner,e.result.aerial?2:1);
 if(e.type==='shoot'&&e.result.outcome==='saved')mark(ps.find(p=>p.side!==e.side&&p.role.includes('门将')),2);
 if(e.result.aerial&&executed)mark(e.actor,2);
 const moves=e.trace?.movements||[];
 for(const [i,p] of ps.entries()){
  const m=moves.findLast(m=>m.playerId===id(p)&&m.pathSteps>0)||moves.find(m=>m.playerId===id(p));
  const resp=(e.responses||[]).find(r=>r.player===p)?.kind;
  const fast=!e.v513FormationReset&&d[i]>=1.95&&(m?.defensiveBurst||hardRuns.has(m?.duty)||hardRuns.has(resp)||e.type==='carry'&&p===e.actor);
  const movement=d[i]*(fast ? .30:.195);
  const action=touched.has(p)?(touched.get(p)===2 ? .30:.12):0;
  if(!movement&&!action)continue;
  const before=p.currentStamina??100;
  const cost=(movement+action)*(1-.07*((p.stamina??5)-5));
  p.currentStamina=Math.max(0,before-cost);
  if(e.trace)(e.trace.fatigue??=[]).push({player:name(p),before,after:p.currentStamina,
    loss:before-p.currentStamina,actionEffort:action,movementEffort:movement,cells:d[i],fast:!!fast});
 }
}
