import {createOffice,traits,culture,level} from './people.js';
import {exchange} from './world.js';
import {remember} from './honours.js';
import {clamp,group,rating,years,club,initPlayer,retiring,sign,release,scout,eventLog,cleanPool,note,mood,random,improve,pay,skills} from './talent.js';
import {renew,market,roster,project,trainingLimit} from './deals.js';
export function beginCareer(s,previous=null,migrated=false){
 if(s.directorVersion){createOffice(s,previous,true);return}
 s.directorVersion=1;
 const w=s.world;
 w.free??=[];w.alumni??={};w.sequence??=0;
 s.news=[];s.promises=[];s.prospects=[];s.listed=[];s.signed=[];s.day??=-7;
 createOffice(s,previous,migrated);
 for(const t of w.clubs){
  const c=t.id;
  t.facilities={training:0,stand:0,academy:0,...t.facilities};
  t.built=false;t.trades=0;t.training={};
  t.shirts.forEach((id,i)=>{
   const p=w.people[id],contract=w.contracts[id];
   initPlayer(s,p,c,i+1);
   if(!previous)return;
   if(contract.until<s.season||retiring(previous,p)){
    const retired=retiring(previous,p);
    release(s,p,retired);
    const candidate=(c===s.club?previous.prospects:[]).map(k=>w.people[k]).find(a=>group(a)===group(p)&&w.contracts[a.id]?.club===null);
    const kid=candidate||scout(s,group(p),'academy',t.facilities.academy);
    sign(s,c,i+1,kid,candidate?52:62,3,true);
    pay(t,s.day,'补员培养费 · '+kid.name,candidate?-350:-650);
    eventLog(s,c,retired?'退役':'离队',id,'由 '+kid.name+' 接班');
   }else{
    const rng=random(s,'age/'+id);
    const decline=years(s,p)-(group(p)===0?32:29);
    if(decline>0){
     const lost=[];
     for(let j=0;j<Math.min(4,decline);j++){
      const k=[0,1,2,8,group(p)===0?11:0][Math.floor(rng()*5)];
      if(p.attributes[k]>1&&rng()<.65){p.attributes[k]--;lost.push(skills[k])}
     }
     if(lost.length)eventLog(s,c,'年龄变化',id,lost.map(x=>x+' −1').join(' · '));
    }
    p.trust=Math.round(p.trust*.8+11);
   }
  });
  if(t.balance<0){
   const advance=-t.balance;
   t.debt=(t.debt||0)+advance;
   pay(t,s.day,'董事会无息垫款',advance);
  }
  if(c!==s.club&&previous){
   for(let i=0;i<16;i++){
    const a=w.people[t.shirts[i]];
    const b=roster(s,c).slice(16).filter(p=>group(p)===group(a)).sort((a,b)=>rating(b)-rating(a))[0];
    if(b&&rating(b)>rating(a)+2)exchange(s,c,i+1,c,t.shirts.indexOf(b.id)+1);
   }
  }
 }
 s.prospects=[0,1,2,3].map(g=>scout(s,g,'academy',club(s).facilities.academy).id);
 cleanPool(s);
 if(!migrated)market(s);
 else if(s.day<0||s.day===56)market(s,true);
 for(const t of w.clubs)if(t.id!==s.club){
  const squad=roster(s,t.id).sort((a,b)=>b.room-a.room||rating(b)-rating(a));
  for(const p of squad.slice(0,trainingLimit(t)))t.training[p.id]=0;
 }
 
}
export function experience(s,c,played){
 const t=club(s,c);
 for(const id of played){
  const p=s.world.people[id];
  p.xp+=years(s,p)<=22?6:years(s,p)<=28?4:1;
 }
}
function train(s,t,round){
 const c=t.id,rng=random(s,'coaching/'+round+'/'+c);
 for(const p of roster(s,c)){
  const apps=s.stats[p.id]?.teams[c]?.games||0;
  if(Object.hasOwn(t.training,p.id))p.xp+=24+t.facilities.training*4+level(t,2)*4+2*(traits(s,p).work-3);
  if(p.room&&p.xp>=80){
   const before=rating(p);
   const upgrades=improve(s,p,t.training[p.id]??0);
   if(upgrades.length){
    p.xp-=80;
    eventLog(s,c,'成长',p.id,upgrades.join(' · '));
    if(c===s.club&&before<90&&rating(p)>=90&&s.world.contracts[p.id].homegrown)remember(s,'worldClass',p.name+' 位置评分达到 90');
   }
  }
  p.xp=Math.min(p.room?159:0,p.xp);
  if(apps>=round*.65)mood(p,4);
  else if(apps<round*.2&&years(s,p)>21)mood(p,p.drive==='好强'?-10:-5);
 }
 if(c===s.club)return;
 if(round===12&&t.balance>23500&&!t.debt){
  const types=['training','academy','stand'];
  const [,,win,youth,,frugal]=culture(c);
  const priority=youth>=2?'academy':win?'training':frugal?'stand':types[Math.floor(rng()*3)];
  const choice=[priority,...types].find(k=>!project(s,k,c,true).reason);
  if(choice)project(s,choice,c);
 }
 if(round===18){
  const squad=roster(s,c).sort((a,b)=>rating(b)-rating(a));
  for(const [i,p] of squad.entries())if((i<14+culture(c)[4]||years(s,p)<=22||t.balance>26000)&&t.balance>2500)renew(s,p.id,c);
 }
}
export function closeRound(s,w){
 if(w.kind!=='league')return;
 if(w.round%6===0){
  for(const t of s.world.clubs)train(s,t,w.round);
  const news=s.news.filter(n=>n.c===s.club&&n.what==='成长'&&n.day===s.day);
  note(s,'coach-'+w.round,'训练报告 · 第 '+w.round+' 轮',news.map(n=>n.name+' '+n.detail).join('，')||'本阶段尚无人提升。比赛和专项训练积累会保留到下一阶段。');
 }
 if(w.round===9){market(s);cleanPool(s);for(const id of Object.keys(s.bids))if(!s.world.free.includes(id))delete s.bids[id];note(s,'window','冬窗开放','推进至第 10 轮时关窗。球探带回了新的自由球员和交换名单。')}
 if(w.round===18){
  const expiring=roster(s,s.club).filter(p=>s.world.contracts[p.id].until===s.season||retiring(s,p));
  note(s,'deadline','季末合同清单',expiring.length?expiring.map(p=>p.name+(retiring(s,p)?'（退役）':'')).join('、')+'。进入下赛季时，未续约和退役的位置由青训补上。':'所有人都还有合同。');
 }
}
