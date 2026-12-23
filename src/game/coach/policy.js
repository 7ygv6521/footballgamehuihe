import {fitness} from '../fitness.js';
import {channel,summarize} from './observe.js';
export const levels=['初级','中级','高级'];
export const styles=['均衡','进攻','保守','控球','反击','激进'];
export const preferences=['possession','wing','defend','possession','counter','attack'];
export const reviewMinutes=[15,10,5],cooldown=[15,10,8];
// Stable identities independent of fixture and home/away order.
const clubs=[[2,3],[1,4],[2,1],[0,2],[1,0],[2,5],[0,1],[1,2],[1,3],[0,4]];
export function profile(club){
 const [level,style]=clubs[club]||[2,0];return {level,style};
}
export const minute=r=>(r-1)*90/80;
const top=s=>Object.keys(s).sort((a,b)=>s[b]-s[a])[0];
const wide=p=>/后卫|翼卫/.test(p.role);
// Compare the actual wide attacker and an available winger against the fullback.
// Preserve the coach's chosen style: the flank instruction also works with
// possession, pressing and counter-attacks.
function flankMatch(own,op,bench,plan,side){
 let best=null;
 const valid=q=>!q.sentOff&&!q.emergencyKeeper;
 const reserves=bench.filter(q=>valid(q)&&!plan.out?.includes(q.num)&&/边锋|前卫/.test(q.primaryPos||q.role));
 const burst=q=>(q.dribbling*.6+q.carrying*.4)*fitness(q).attack*(1+(q.formTier||0)*.06);
 for(const p of op.filter(wide)){
  if(!valid(p))continue;
  const lane=/左/.test(p.role)?'right':/右/.test(p.role)?'left':channel(p.hy,side);
  if(lane==='center')continue;
  const runner=own.filter(q=>valid(q)&&/前卫|边锋|[左右]攻击中场/.test(q.role)&&
    (lane==='left'?/左/:/右/).test(q.role)).sort((a,b)=>burst(b)-burst(a))[0];
  if(!runner)continue;
  const reserve=reserves.find(q=>burst(q)>burst(runner)+.45);
  const defense=(p.pressing*.75+p.strength*.25)*fitness(p).defence*(1+(p.formTier||0)*.06);
  const advantage=Math.max(burst(runner),reserve?burst(reserve):0)-defense;
  // A weak opponent needs an observable vulnerability in addition to a skill gap.
  const flag=p.yellowCards>0||p.currentStamina<=80||p.formTier<0||p.pressing<=5;
  const value=advantage+(p.yellowCards?1.5:0);
  if(flag&&advantage>0&&value>=2.7&&(!best||best.advantage<value)){
   best={lane,num:p.num,advantage:value,runner:runner.num,reserve:reserve?.num??null};
  }
 }
 return best;
}
export function inspect(state,teams,side,plan,bench=[]){
 const other=1-side,op=teams[other],own=teams[side],r=state.round;
 const totals=summarize(state.touchline.recent,r),t=totals[side],opp=totals[other];
 const short=plan.level===2?summarize(state.touchline.recent,r,5):null;
 const attempts=plan.level===1?state.touchline.recent.filter(a=>
  a.side===side&&a.shot&&!a.penalty&&(r-a.round)*90/80<=15&&minute(a.round)>=plan.lastChange):[];
 const lowReturn=attempts.length>=2&&attempts.every(a=>!a.scored&&(a.blocked||!a.boxShot));
 const lanes={left:0,center:0,right:0};
 for(const p of own)if(!p.role.includes('门将'))lanes[channel(p.y,side)]+=.4;
 for(const p of op)if(!p.role.includes('门将'))lanes[channel(p.y,side)]-=.65;
 // Match the opponent's left to our right and vice versa, even after a switch.
 const weak=plan.level===2?flankMatch(own,op,bench,plan,side):null;
 if(plan.level>0)for(const l in lanes)lanes[l]+=Math.min(3,t.lanes[l]*.28);
 if(weak&&state.score[side]<=state.score[other])lanes[weak.lane]+=4;
 const star=top(opp.danger),flank=top(opp.lanes);
 return {t,opp,lowReturn,weak,lanes,star:star&&opp.danger[star]>=5?star:null,flank,
   diff:state.score[side]-state.score[other],time:minute(r),short:short?.[side],
   under:opp.shots>=3||opp.high>=10||short?.[other].shots>=2,
   threat:opp.counters>=2,shortHanded:own.length<op.length,
   must:state.mustNotLoseSide===side,opOrder:state.coachOrders[other],
   defenders:op.filter(p=>/后卫|中卫/.test(p.role)).length,
   tired:own.filter(p=>p.currentStamina<40).length};
}
export function recommend(view,p,current){
 const {t,opp,time,diff,weak,lanes,star,under,threat,shortHanded,must,opOrder,defenders,tired}=view;
 const high=p.level===2,trained=p.level>0;
 const chase=diff<0&&(time>=([68,62,62,66,69,55][p.style])||diff<-1||must&&time>=55);
 const protect=diff>0&&time>=[72,80,60,74,68,78][p.style];
 const stalled=p.level===1&&view.lowReturn&&diff<=0&&!shortHanded&&!under&&!threat&&
  !must&&time>=12&&time<80&&time-p.lastChange>=12;
 const flowing=!stalled&&(t.shots>=3||t.close>=2);
 const stuck=trained&&time>=15&&time-p.lastChange>=12&&t.shots===0;
 const behind=diff<0&&!shortHanded;
 const now=current.order;
 const failedWing=stuck&&now==='wing'&&time-p.lastChange>=15;
 const triedWing=p.history?.findLast(h=>h.before.order==='wing'&&h.after.order!=='wing');
 const wingRest=triedWing&&time-minute(triedWing.round)<18&&triedWing.failedWing;
 const blunt=t.plays>=12&&!t.shots&&time-p.lastChange>=12;

 // During the first spell after the break, diagnose the supply to the box
 // before escalating risk. Evaluate the current lineup, never future outcomes.
 // A shot drought alone cannot justify overriding the wide response.
 // Keep the ordinary policy against wing play. Against a settled block,
 // circulate first. Against pressure use the outlet behind the press.
 const pressure=under||threat||opOrder==='attack';
 // Repeating the same unsuccessful order is not a new adjustment. Only
 // protect a plan which was actually introduced after the break.
 const alreadyTried=now===(pressure?'counter':'possession')&&p.lastChange<45;
 const rebuild=!alreadyTried&&p.level===1&&opOrder!=='wing'&&(pressure||opOrder==='defend')&&p.stalledAtBreak&&time>=45&&time<61&&diff===-1&&!shortHanded&&!flowing&&!t.close;
 const stay=why=>[now,why];
 const decide=()=>{
  if(rebuild){
   if(time>45&&time-p.lastChange<14&&['counter','possession'].includes(now))return stay('等待中场接应形成');
   if(pressure)return ['counter','落后且对手压上，先打身后'];
   return ['possession','落后且缺少近门机会，先把球送进危险区'];
  }
  if(stalled){
   if(now==='wing')return ['possession','边路起脚受限，转入短传配合'];
   return ['wing','连续外围起脚或被封堵，拉开防线'];
  }
  if(failedWing&&diff<=0&&!shortHanded&&!(must&&diff===0&&time>=80))return ['attack','边路持续没有射门，前场施压'];
  if(wingRest&&diff<0&&now==='attack')return stay('给新的推进方式留出时间');
  if(diff<0&&time>=82){
   if(trained&&flowing&&!['defend','counter'].includes(now))return stay('继续创造机会，保持攻势');
   if(trained&&now==='wing'&&(time-p.lastChange<10||t.shots>0))return stay('边路仍有机会，维持追分部署');
   if(high&&now!=='wing'&&(weak||defenders>=5))return ['wing','最后阶段拉开防线'];
   return ['attack','最后阶段抢回球权'];
  }
  if(time>0&&time<12&&!chase&&!shortHanded)return stay('观察开场部署');
  if(trained&&shortHanded&&!chase)return [diff>0?'defend':'counter','少打一人，优先保护身后'];
  if(protect){
   if(high&&under&&opOrder==='attack'&&diff===1&&!shortHanded)return ['counter','对手压上，保留反击出口'];
   if(diff>=2||time>=84||p.style===2)return ['defend','保护领先，收紧防线'];
   return [p.style===3&&!under?'possession':'counter','降低丢球风险'];
  }
  if(chase){
   if(trained&&flowing&&now!=='defend')return stay('正在形成好机会，保持打法');
   if(high&&weak)return ['wing','针对对方'+weak.num+'号的防区'];
   if(trained&&now==='wing'&&!stuck)return stay('继续拉开防线');
   if(trained&&(defenders>=5&&now!=='attack'||blunt&&now==='attack'&&t.high>=4))return ['wing','追分时拉开密集防线'];
   if(high&&tired>=4&&time<78)return ['possession','体能不足，先用传接组织'];
   return ['attack','需要追分，前场施压'];
  }
  if(diff===0&&time>=80&&must)return ['defend','平局足够，优先保分'];
  if(stuck&&['defend','counter'].includes(now)&&!shortHanded&&diff<=0&&(behind||!under)){
   if(defenders>=5||t.high>=4)return ['wing','收回来后没有射门，拉开防线'];
   return ['attack','反击找不到出口，前场争回球权'];
  }
  if(trained&&threat&&(!flowing||diff>0))return ['counter','对手多次打到身后，先回收'];
  if(trained&&opp.close>=2&&(!flowing||diff>0))return ['counter','禁区连续受压，回收后找反击出口'];
  if(trained&&under&&!flowing&&opp.shots>t.shots)return ['counter',star?'限制对方'+star+'号的进攻空间':'连续受压，回收后寻找反击'];
  if(high&&weak&&!flowing&&(!under||diff<0)&&stuck&&!wingRest)return ['wing','对方'+weak.num+'号一侧有突破机会'];
  if(trained&&blunt){
   if(t.directLoss>=2)return ['possession','长传反复被断，改短传组织'];
   if(t.high>=4&&now!=='wing')return ['wing','已到前场但没有射门，拉开宽度'];
   if(now==='wing')return ['possession','边路没有形成射门，改打渗透'];
   if(now==='defend'||now==='counter')return ['attack','抢回主动权'];
  }
  if(trained&&behind&&time>=45&&now==='defend')return ['attack','落后时主动争取机会'];
  if(high&&time===0&&(opOrder==='attack'||defenders>=5))
   return [defenders>=5?'wing':'counter',defenders>=5?'对方五后卫，拉开宽度':'针对高位压迫保留反击出口'];
  
  if(diff===0&&time>=76&&[1,5].includes(p.style))return ['attack','平局争胜'];
  if(trained&&flowing)return stay('进攻有效');
  if(time>0&&(time-p.lastChange<18||t.shots>=1||diff!==0))return stay('继续观察调整效果');
  return [preferences[p.style],'采用惯用打法'];
 };
 const [order,reason]=decide();
 let lane=current.lane;
 const best=top(lanes),gap=lanes[best]-(lanes[lane]??(trained?0:-1.3));
 if(high&&weak&&order!=='defend'&&!protect&&(order==='wing'||!flowing||lane===weak.lane))lane=weak.lane;
 else if((!trained||!flowing)&&gap>=(trained?1.3:.55)&&lanes[best]>-.5)lane=best;
 else if(lane!=='balanced'&&trained&&!flowing&&t.shots===0&&t.lanes[lane]===0&&t.plays>=9)lane='balanced';
 return {order,lane,reason,chase,protect,failedWing:!rebuild&&failedWing&&order==='attack'};
}
