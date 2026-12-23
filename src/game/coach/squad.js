import {fitness} from '../fitness.js';
const group=role=>/门将/.test(role)?'GK':/前卫|边锋|翼卫|[左右]攻击中场/.test(role)?'W':/中卫|后卫/.test(role)?'D':/锋/.test(role)?'F':'M';
function suitability(pos,role){
 const a=group(pos),b=group(role);
 if(a==='GK'||b==='GK')return a===b?5:0;
 if(pos.replace('替补','')===role.replace(/[AB]/g,''))return 5;
 if(a===b)return 4;
 if(a==='W'&&b==='F'||a==='F'&&b==='W'||a==='M'&&b==='W'||a==='W'&&b==='M')return 2;
 if(a==='D'&&/后腰|翼卫/.test(role)||/后腰/.test(pos)&&b==='D')return 2;
 return 0;
}
export const fit=(p,role)=>Math.max(suitability(p.primaryPos||p.role,role),p.secondaryPos&&p.secondaryPos!=='—'?Math.max(0,suitability(p.secondaryPos,role)-1):0);
const ability=(p,group)=>group==='D'?p.pressing+p.strength:group==='W'?p.carrying+p.dribbling:group==='M'?p.passing+p.control:p.shooting+p.running;

// Maximum total positional fit, at setup or half time only. Never move the ball or player coordinates.
export function assignRoles(players,preset){
 if(players.length!==11||players.some(p=>p.sentOff||p.emergencyKeeper))return null;
 const memo=new Map();
 function solve(slot,mask){
  if(slot===11)return {total:0,indices:[]};
  if(memo.has(mask))return memo.get(mask);
  let best=null;
  const role=preset.roles[slot];
  for(let i=0;i<players.length;i++){
   if(mask&(1<<i))continue;
   const p=players[i],f=fit(p,role);
   if(!f||(slot===0)!==/门将/.test(p.role))continue;
   const next=solve(slot+1,mask|1<<i);
   if(!next)continue;
   const total=next.total+f*10+ability(p,group(role))+(slot===p.formationSlot?1:0);
   if(!best||total>best.total)best={total,indices:[i,...next.indices]};
  }
  memo.set(mask,best);return best;
 }
 return solve(0,0)?.indices;
}

export function substitution(plan,players,bench,view,advice,order,lane){
 const {time,t,opp,star,weak}=view;
 if(time<45||plan.out.length>=5||time-plan.lastSub<6)return;
 const high=plan.level===2,trained=plan.level>0;
 const reserve=time<58?2:time<72?1:0;
 const choices=[];
 for(const p of players){
  if(p.sentOff||p.emergencyKeeper||group(p.role)==='GK'||plan.subs.some(s=>s.in===p.num))continue;
  const g=group(p.role),energy=p.currentStamina;
  const slope=Math.max(0,(plan.energy[p.num]??energy)-energy)/Math.max(1,time-plan.energyAt);
  const projected=energy-slope*Math.min(10,90-time);
  const target=/左/.test(p.role)?'left':/右/.test(p.role)?'right':'center';
  const exposed=star&&view.flank===(target==='left'?'right':target==='right'?'left':'center');
  const yellow=trained&&p.yellowCards>0&&g==='D'&&(opp.high>=5||exposed);
  // A trailing team can field a faster second striker before the last few
  // minutes. Only change a striker who offers less in the current match.
  const refresh=trained&&view.diff<0&&time>=45&&g==='F'&&(view.diff<=-2||!t.close||p.formTier<0);
  const attack=refresh||advice.chase&&time>=60&&(g==='W'||g==='F');
  const protect=advice.protect&&(g==='D'||/后腰/.test(p.role));
  const matchup=high&&weak&&!advice.protect&&weak.lane===target&&target===lane&&order!=='defend'&&g==='W'&&weak.runner===p.num;
  const tired=energy<=[54,64,64][plan.level]||high&&projected<60;
  const poor=p.formTier<=-2||trained&&(t.failures[p.num]||0)>=3;
  if(!tired&&!poor&&!yellow&&!(trained&&(attack||protect||matchup)))continue;
  if(plan.out.length>=5-reserve&&energy>22&&!poor)continue;
  for(const q of bench){
   if(q.sentOff||plan.out.includes(q.num)||group(q.role)==='GK')continue;
   const f=fit(q,p.role);
   if(f<3)continue;
   const match=matchup&&weak.reserve===q.num;
   if(matchup&&weak.reserve&&q.num!==weak.reserve&&!tired&&!poor)continue;
   const edge=ability(q,g)-ability(p,g),fresh=q.currentStamina-energy;
   if(fresh<10&&!poor&&!yellow&&edge<3&&!(match&&edge>=1)&&!refresh)continue;
   const effective=a=>ability(a,g)*(g==='D'?fitness(a).defence:g==='M'?(fitness(a).defence+fitness(a).attack)/2:fitness(a).attack)*(1+(a.formTier||0)*.06);
   const gain=(effective(q)-effective(p))*3+fresh*.24+(f-4)*2;
   if(effective(q)<effective(p)*.93&&!yellow&&energy>35)continue;
   const exploit=match&&effective(q)>effective(p)+.7;
   if(!exploit&&!tired&&!poor&&!yellow&&!attack&&!protect)continue;
   if(refresh&&!poor&&!tired&&(effective(q)<effective(p)+.75||q.shooting<p.shooting-1))continue;
   const tactical=exploit?15:refresh?12:attack||protect?5:0;
   const urgency=(yellow?10:0)+(poor?9:0)+(tired?9:0)+tactical;
   if(gain+urgency<16||gain<0&&energy>22)continue;
   choices.push({out:p.num,in:q.num,fit:f,role:p.role,energy:Math.round(energy),score:gain+urgency,
    target:exploit?weak.num:null,lane:exploit?target:null,reason:yellow?'有牌且持续受压':energy<=[54,64,64][plan.level]?'体能下降':poor?'近期表现低迷':tired?'预计体能不足':exploit?'换上边路突击手':attack?'追分补强进攻':'增强防守'});
  }
 }
 return choices.sort((a,b)=>b.score-a.score)[0];
}
