import {resolveIncident,situation,reaction} from './dynamics.js';
import {club,years,rating,group,improve,pay,eventLog,note,mood,retiring,random} from './talent.js';
import {roster,pending} from './deals.js';
import {remember} from './honours.js';
const apps=(s,uid)=>s.stats[uid]?.teams[s.club]?.games||0;
export function repairPlan(s,p){
 const r=s.weeks.filter(w=>w.kind==='league'&&w.games.every(f=>f.result)).length;
 const t=club(s);
 return p&&p.exitCoach===t.boss&&p.trust<60&&p.repairSeason!==s.season&&group(p)!==0&&!retiring(s,p)&&
  t.shirts.includes(p.id)&&r<=15&&!pending(s,p.id)&&!s.inbox.some(m=>m.choices&&!m.answer&&m.uid===p.id)?r+3:0;
}
export function repair(s,uid){
 const p=s.world.people[uid],deadline=repairPlan(s,p);
 if(!deadline)return false;
 p.repairSeason=s.season;
 s.promises.push({uid,deadline,start:apps(s,uid),need:2,repair:true});
 eventLog(s,s.club,'挽留',uid,'和教练约定在第 '+deadline+' 轮结束前再出场 2 次，含杯赛');
 return true;
}
function offer(s,p,round,title,need,period){
 if(!p)return;
 const id='request-'+round;
 const detail=p.name+'（'+p.primaryPos+'，'+years(s,p)+' 岁）希望到联赛第 '+(round+period)+' 轮结束前再出场 '+need+' 次，杯赛和替补也算。兑现信任 +16、训练积累 +25，失信 −28。';
 note(s,id,title,detail,[['yes','给出承诺'],['no','坦诚拒绝 · 信任 −5']],{story:'request',uid:p.id,deadline:round+period,need});
}
export function resolveStory(s,item,key){
 const t=club(s),p=s.world.people[item.uid];
 switch(item.story){
 case 'incident':return resolveIncident(s,item,key);
 case 'request':
  if(!p)return false;
  if(key==='yes')s.promises.push({uid:p.id,start:apps(s,p.id),need:item.need,deadline:item.deadline});
  else {mood(p,-5);item.follow=reaction(s,p,item.id)}
  break;
 case 'camp':
  if(key==='rest'){
   for(const uid of t.shirts)if(s.energy?.[uid])s.energy[uid].value=Math.min(100,s.energy[uid].value+14);
  }else{if(!Object.keys(t.training).length)for(const p of roster(s,s.club).sort((a,b)=>b.room-a.room).slice(0,2))t.training[p.id]=0;for(const uid of Object.keys(t.training))s.world.people[uid].xp+=25;}
  break;
 case 'team':
  if(key==='back'){
   for(const a of roster(s,s.club))mood(a,4);
   if(item.crisis)s.crisis={pts:item.pts,deadline:item.deadline};
  }else{for(const a of roster(s,s.club)){mood(a,-3);a.xp+=10}}
  break;
 case 'bonus':
  if(key==='offer'){
   if(t.balance<900)throw Error('奖金预算不足，请调整决定');
   pay(t,s.day,'冲刺奖金',-900);
   for(const a of roster(s,s.club))mood(a,8);
  }
  break;
 case 'mentor':
  if(key==='pair'){mood(s.world.people[item.senior],9);p.xp+=32}
  else for(const uid of Object.keys(t.training))s.world.people[uid].xp+=12;
  break;
 default:return false;
 }
 return true;
}
export function storyRound(s,w,rows){
 if(w.kind!=='league')return;
 const r=w.round,t=club(s),squad=roster(s,s.club),rank=rows.findIndex(x=>x.club===s.club)+1,me=rows[rank-1];
 for(const a of s.promises.filter(a=>!a.done&&a.deadline<=r)){
  const p=s.world.people[a.uid],n=apps(s,a.uid)-a.start;
  a.done=n>=a.need?'兑现':'失信';a.actual=n;mood(p,n>=a.need?16:-28);
  if(n>=a.need){
   p.xp+=25;
   if(a.repair||p.exitCoach===t.boss){delete p.exitCoach;p.trust=Math.max(35,p.trust)}
  }else reaction(s,p,'broken-'+r);
  eventLog(s,s.club,a.done,p.id,n+' / '+a.need+' 场');
  note(s,'outcome-'+r+'-'+p.id,p.name+' · '+a.done,'实际出场 '+n+' 次。'+(n>=a.need?(a.repair?'愿意继续合作。':'')+'信任上升，额外获得 25 点训练积累。':'信任下降，续约要价可能上升，信任低于 28 将拒绝续约。'));
 }
 if(s.crisis?.deadline===r&&me.pts-s.crisis.pts>=8){
  remember(s,'dressingRoom','力挺球队后四轮拿到 '+(me.pts-s.crisis.pts)+' 分');
  note(s,'crisis','更衣室重拾信心','球队四轮拿下至少八分，教练履历已更新。');
 }
 const juniors=squad.filter(p=>p.exitCoach!==t.boss&&!pending(s,p.id)&&years(s,p)<=22&&group(p)!==0).sort((a,b)=>b.room-a.room||rating(b)-rating(a));
 const pick=a=>a[Math.floor(random(s,'request'+r)()*a.length)];
 if(r===1)offer(s,pick(juniors.slice(0,3)),r,'小将来敲门',3,5);
 situation(s,w,rows);
 if(r===11)offer(s,pick(squad.filter(p=>!pending(s,p.id)&&years(s,p)>22&&apps(s,p.id)<6&&group(p)!==0&&!retiring(s,p)).sort((a,b)=>rating(b)-rating(a)).slice(0,3)),r,'替补希望回到场上',3,4);
}
