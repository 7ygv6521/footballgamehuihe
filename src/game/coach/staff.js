import {levels,styles,minute,reviewMinutes,cooldown,recommend,inspect,profile} from './policy.js';
import {assignRoles,substitution,fit} from './squad.js';

import {selectXI,liveShape} from './selection.js';
const blank=({level,style,preferredFormation})=>({level,style,preferredFormation:Number.isInteger(preferredFormation)?preferredFormation:null,label:levels[level]+'·'+styles[style],
 changes:0,history:[],lastRound:0,reviews:0,lastChange:-100,lastLane:-100,next:0,
 subs:[],out:[],lastSub:-100,formation:0,formations:[],energy:{},energyAt:0,notes:[]});
const fitness=team=>Object.fromEntries(team.map(p=>[p.num,p.currentStamina]));
export function createStaff({state,teams,benches,prepareSwap,swap,apply,log,labels,lanes,presets}){
 function shape(p,side,view,order,half){
  if(teams[side].length!==11)return;
  if(half&&p.level===0)return;
  let index=p.formation;
  if(!half){
   const candidates=[p.preferredFormation,({defend:5,attack:0,counter:1,wing:0,possession:3})[order],0].filter(x=>Number.isInteger(x)&&presets[x]);
   for(const cand of candidates){
    if(cand===p.formation){index=cand;break}
    if(assignRoles(teams[side],presets[cand])){index=cand;break}
   }
  }
  else if(p.level===1){
   // Reorganize the front six only. Keep established width, five defenders
   // and productive attacks. Under pressure a counter needs its midfield.
   const support=order==='attack'||(order==='counter'&&view.opp.shots<2);
   if(index!==0||view.diff!==-1||view.shortHanded||!support||
       view.t.close>=2||view.t.shots>=3)return;
   index=1;
  }
  // A two-goal deficit calls for width and another line of pressure.
  // Keep productive attacks and do not take a defender away when outnumbered.
  else if(view.diff<=-2&&view.t.close<2&&view.t.shots<3&&!view.shortHanded)index=7;
  else if(view.diff===-1&&view.opp.shots>=3&&!view.t.close&&view.t.shots<3)index=3;
  else if(view.diff<0&&view.t.shots<2)index=view.defenders>=5?7:6;
  else if(view.diff>0&&view.under)index=4;
  else if(view.threat)index=3;
  // Medium managers can keep two natural wingers with possession.
  if(!half&&p.level===1&&order==='possession'&&!Number.isInteger(p.preferredFormation)&&teams[side].filter(q=>/边锋/.test(q.primaryPos)).length>=2)index=0;
  if(index===p.formation)return;
  const ids=assignRoles(teams[side],presets[index]);
  if(!ids)return;
  apply(side,index,ids);
  p.formation=index;p.formations.push({round:state.round,index});
  log(side,p,'调整为 '+presets[index].name);
 }
 function review(side,trigger){
  const p=state.touchline.plans[side];if(!p)return;
  const time=minute(state.round),opening=trigger==='setup',half=trigger==='half';
  const score=state.score.join('-'),other=1-side;
  const alert=score!==p.score||teams.map(t=>t.length).join('-')!==p.numbers;
  const opposition=[state.coachOrders[other],state.focusLane[other],state.subsUsed[other],teams[other].map(a=>a.role).join()].join('/');
  const reacted=p.level>0&&p.opposition!==opposition&&time-p.lastReview>=3;
  const final=time>=82&&!p.final;
  if(!opening&&!half&&!alert&&!final&&!reacted&&time<p.next)return;
  if(!opening&&!half&&!alert&&p.lastReview===time)return;
  if(time>=82)p.final=true;
  // Live orders must be feasible with the players already on the pitch.
  // Only windowForSubs can weigh a reserve and commit a matching lane switch.
  const v=inspect(state,teams,side,p),before={order:state.coachOrders[side],lane:state.focusLane[side]};
  // Record a half-time diagnosis once. A later missed shot must not turn
  // an otherwise productive first half into a reason to reorganize.
  if(half&&p.level===1)p.stalledAtBreak=v.diff===-1&&v.t.shots===0;
  const a=recommend(v,p,before);
  const reason=alert?'比分或人数变化':half?'中场':opening?'开场':final?'最后阶段':reacted?'对手调整':'阶段复盘';
  const urgent=alert&&(v.shortHanded||v.time>=75||Math.abs(v.diff)>=2);
  // A score change is a reason to look again, not necessarily to abandon the plan.
  const canAct=opening||half||urgent||final;
  let order=canAct||time-p.lastChange>=cooldown[p.level]?a.order:before.order;
  let lane=opening||half||time-p.lastLane>=cooldown[p.level]?a.lane:before.lane;
  if(!opening&&p.level===2){
   const critical=urgent||a.failedWing||v.shortHanded&&alert||a.protect&&before.order!=='defend'&&before.order!=='counter'||
     a.chase&&!['wing','attack'].includes(before.order)||final&&v.must;
   const previous=p.history.findLast(h=>h.before.order!==h.after.order);
   const sameScore=previous?.score===score;
   const undo=previous&&order===previous.before.order;
   const justChanged=time-p.lastChange<12;
   const solid=v.t.shots>=2&&v.t.shots>=v.opp.shots;
   const sameGoal=(a.chase&&['wing','attack'].includes(before.order))||
     (a.protect&&['counter','defend'].includes(before.order));
   const canImprove=!!v.weak&&lane===v.weak.lane&&order==='wing'&&!a.protect;
   // Keep a productive plan; a new flank is often enough.
   if(!critical&&((justChanged&&!half)||(sameScore&&undo&&time-p.lastChange<19)||
     (sameGoal&&(solid||!canImprove&&time-p.lastChange<18))||
     (solid&&v.diff===0&&!v.threat)))order=before.order;
   if(!critical&&redirectTooSoon()&&!v.weak)lane=before.lane;
   function redirectTooSoon(){return time-p.lastLane<12||v.t.shots>=2&&v.t.shots>=v.opp.shots}
  }
  if(!opening&&!half&&!urgent&&!final&&adjustTooSoon())order=before.order;
  function adjustTooSoon(){
   const last=p.history.findLast(h=>h.before.order!==h.after.order);
   return last&&order===last.before.order&&time-p.lastChange<14&&!a.chase&&!a.protect;
  }
  // A clock crossing alone is not a new tactical event. Example: reverting
  // a recent response to box pressure at 82' with the same score and numbers.
  if(p.level===1&&final&&!alert&&!v.must&&time-p.lastChange<8&&
      (v.diff===0||a.protect&&['defend','counter','possession'].includes(before.order))){
   order=before.order;
  }
  const adjusted=order!==before.order,redirect=lane!==before.lane;
  if(opening||half)shape(p,side,v,order,half);
  if(opening){p.opening=order;p.lastChange=0;p.lastLane=0}
  state.coachOrders[side]=order;state.focusLane[side]=lane;
  const why=adjusted||opening?a.reason:redirect?(lane==='balanced'?'恢复均衡推进':v.weak?.lane===lane?'针对'+v.weak.num+'号':'寻找推进空间'):a.reason;
  if(!opening&&(adjusted||redirect)){
   p.history.push({round:state.round,before,after:{order,lane},score,failedWing:a.failedWing,reason:why,trigger:reason});
   if(adjusted){p.changes++;p.lastChange=time}
   if(redirect)p.lastLane=time;
   p.lastRound=state.round;
   state.coachSlot=null;
   log(side,p,why+'，'+labels[order]+' · '+lanes[lane]);
  }
  p.notes.push({round:state.round,reason,shots:[v.t.shots,v.opp.shots],high:[v.t.high,v.opp.high],order,lane,
   why:!adjusted&&!redirect&&!opening&&(a.order!==order||a.lane!==lane)?'等待前次调整生效':why});
  p.reviews++;p.next=time+reviewMinutes[p.level];p.lastReview=time;
  p.score=score;p.opposition=opposition;p.numbers=teams.map(t=>t.length).join('-');
 }
 function planStart(side){
  const p=state.touchline.plans[side];
  if(!p||!prepareSwap)return;
  const field=teams[side],bench=benches[side],other=1-side,op=teams[other];
  const order=state.coachOrders[other],calendar=state.selectionCalendar?.[side];
  const ctx={...calendar,important:calendar?.important||state.mustNotLoseSide===side,
   aggressive:order==='attack',wide:order==='wing',
   fast:op.some(q=>/锋/.test(q.role)&&q.running>=8),
   deep:order==='defend'||op.filter(q=>/卫/.test(q.role)&&!/前卫/.test(q.role)).length>=5,
   order:state.coachOrders[side]};
  const preset=presets[p.formation],xi=selectXI(field,bench,preset,p.level,ctx);
  if(!xi)return;
  const outgoing=field.filter(q=>!xi.includes(q));
  const rotation=xi.filter(q=>!field.includes(q)).map(q=>{
   const out=outgoing.find(t=>t.role.includes('门将')===q.role.includes('门将'));
   outgoing.splice(outgoing.indexOf(out),1);
   const reason=out.currentStamina<80?'轮休疲劳球员':ctx.soon&&!ctx.important&&out.currentStamina<93?'密集赛程轮换':'位置与战术适配';
   return {out,incoming:q,reason};
  });
  return ()=>{
   const changes=[];
   for(const {out,incoming,reason} of rotation){
    if(!prepareSwap(side,bench.indexOf(incoming),field.indexOf(out)))continue;
    changes.push({out:out.num,in:incoming.num,reason});
   }
   const ids=xi.map(q=>field.indexOf(q));
   if(ids.every(i=>i>=0)&&ids.some((i,j)=>(field[i].formationSlot??i)!==j||changes.length))
    apply(side,p.formation,ids);
   p.lineup={starters:field.slice().sort((a,b)=>a.formationSlot-b.formationSlot).map(q=>q.num),
    bench:bench.map(q=>q.num),changes};
   if(changes.length)log(side,p,'首发调整 · '+changes.map(c=>c.in+'号首发，'+c.out+'号替补').join('、'));
  };
 }
 function atRestart(side,p){
  if(!p.level||p.shapeRound===state.round||minute(state.round)<58)return;
  p.shapeRound=state.round;
  const view=inspect(state,teams,side,p);
  const field=teams[side],pick=liveShape(p,view,field,presets);
  if(!pick)return;
  const {index,ids,reason}=pick;
  apply(side,index,ids);
  p.formations.push({index,from:p.formation,round:state.round,time:view.time,dead:state.rules.pending.kind,
   duties:ids.map((id,slot)=>[field[id].num,Math.round(field[id].currentStamina),fit(field[id],presets[index].roles[slot])]),reason,diff:view.diff,shots:[view.t.shots,view.opp.shots],close:view.t.close});
  p.formation=index;state.coachSlot=null;
  log(side,p,reason+'，调整为 '+presets[index].name);
 }
 function windowForSubs(half=false){
  if(!state.touchline||(!half&&(!state.rules?.pending||state.rules.ballState!=='dead'||state.v434Preparation)))return;
  for(const side of [0,1]){
   const p=state.touchline.plans[side];if(!p)continue;
   const time=minute(state.round);
   if(!half&&time<45)continue;
   if(!half){review(side,'stoppage');atRestart(side,p)}
   if(time-p.lastSub<6||state.subsUsed[side]>=5)continue;
   const v=inspect(state,teams,side,p,benches[side]),order=state.coachOrders[side],lane=state.focusLane[side];
   const advice=recommend(v,p,{order,lane});
   const flank=v.weak;
   const target=flank&&order!=='defend'&&!advice.protect&&
     (flank.lane===lane||advice.lane===flank.lane&&time-p.lastLane>=cooldown[p.level]);
   const pick=substitution(p,teams[side],benches[side],v,advice,order,target?flank.lane:lane);
   // Two stoppages can share a round. Keep the evidence for the actual
   // substitution even if an earlier review identified the other flank.
   const previous=p.flanks?.at(-1);
   const newTarget=pick?.target&&(!previous?.open||previous.no!==pick.target||
    previous.side!==pick.lane||previous.option!==pick.in);
   if(flank&&(p.flankRound!==state.round||newTarget)){
    p.flankRound=state.round;
    (p.flanks??=[]).push({round:state.round,side:flank.lane,no:flank.num,option:flank.reserve,open:!!target});
   }
   if(pick){
    const i=teams[side].findIndex(a=>a.num===pick.out),b=benches[side].findIndex(a=>a.num===pick.in);
    if(i>=0&&b>=0&&swap(side,b,i)){
     if(pick.target&&target&&lane!==flank.lane){
      state.focusLane[side]=flank.lane;
      p.lastLane=time;
      p.history.push({round:state.round,before:{order,lane},after:{order,lane:flank.lane},
       reason:'换人后主攻对方'+flank.num+'号一侧',trigger:'边路换人'});
     }
     p.out.push(pick.out);p.subs.push({...pick,round:state.round,dead:half?'half':state.rules.pending.kind});
     p.lastSub=time;state.coachSlot=null;
     log(side,p,(pick.target?'针对'+pick.target+'号，':'')+pick.reason+'，'+pick.in+'号换下'+pick.out+'号');
    }
   }
   if(half||time-p.energyAt>=8){p.energy=fitness(teams[side]);p.energyAt=time}
  }
 }
 return {
  start(){
   const profiles=state.coachProfiles||[null,profile()];
   state.touchline={recent:[],plans:profiles.map(c=>c?blank(c):null)};
   state.aiTacticalPlan=state.touchline.plans[1];
   for(const side of [0,1])review(side,'setup');
   // Both benches make a decision before either side reveals the final XI.
   for(const commit of [0,1].map(planStart))commit?.();
  },
  round(){if(state.touchline)for(const side of [0,1])review(side,'round')},
  half(){if(!state.touchline)return;for(const side of [0,1])review(side,'half');windowForSubs(true)},
  restart:()=>windowForSubs(false)
 };
}
