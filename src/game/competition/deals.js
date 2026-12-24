import {createOffice,traits,culture,rememberBond,restoreBond,salaryFactor,discover} from './people.js';
import {member,exchange,age} from './world.js';
import {clamp,group,rating,years,club,wage,price,retiring,sign,release,scout,fairWage,eventLog,pay,random,mood} from './talent.js';
export const marketOpen=s=>s.day<0||s.day===56&&s.weeks[10].games.every(f=>f.result);
export const payroll=(s,t)=>t.shirts.reduce((a,id)=>a+s.world.contracts[id].wageK,0);
export const ceiling=t=>1780+Math.min(340,Math.max(0,Math.floor((t.balance-(t.debt||0))/80)));
export const pending=(s,id)=>s.arcs?.some(q=>!q.done&&q.key==='game'&&q.uid===id)||s.promises.some(q=>q.uid===id&&!q.done);
export const roster=(s,c)=>club(s,c).shirts.map(id=>s.world.people[id]);
export function renewal(s,p){
 const a=s.world.contracts[p.id],t=club(s,a.club);
 const salary=Math.max(fairWage(s,p),Math.round(a.wageK*(years(s,p)>=31?.83:1.04)))+Math.ceil((60-p.trust)/3)+salaryFactor(s,p,a.club);
 const cost=salary*4;
 const reason=retiring(s,p)?'决定退役':a.until!==s.season?'合同还未到期':p.exitCoach===t.boss&&p.trust<60?'希望离队':p.trust<28?'拒绝谈判':t.balance<cost?'签字费不足':salary>a.wageK&&payroll(s,t)-a.wageK+salary>ceiling(t)?'超出周薪上限':'';
 return {reason,cost,salary};
}
export function renew(s,uid,c=s.club){
 const a=s.world.contracts[uid];
 if(a?.club!==c||a.job!=='player')return false;
 const p=s.world.people[uid],{salary,cost,reason}=renewal(s,p);
 if(reason)return false;
 const t=club(s,c);
 pay(t,s.day,'续约 · '+p.name,-cost);
 Object.assign(a,{until:s.season+2,wageK:salary});
 mood(p,8);eventLog(s,c,'续约',uid,'续签两季 · 周薪 '+salary/10+' 万');
 return true;
}
export const trainingLimit=t=>2+t.facilities.training;
export const grounds={
 academy:['青训中心',5500,'下一届新秀成长空间增加，初始能力也有机会更高'],
 training:['训练基地',4800,'多一个专项训练名额，训练积累更快'],
 stand:['球场看台',7200,'每个主场增收 12 万门票']
};
export function project(s,k,c=s.club,preview=false){
 if(!Object.hasOwn(grounds,k))return false;
 const t=club(s,c),[name,base]=grounds[k],level=t.facilities[k],cost=base+1200*level;
 const reason=level>=3?'已满级':t.built?'本季已建设':t.balance-cost<3500?'需保留 350 万周转金':'';
 if(preview)return {cost,reason};
 if(reason)return false;
 t.facilities[k]++;t.built=true;pay(t,s.day,'扩建'+name,-cost);
 eventLog(s,c,'基建',null,name+' 升至 '+(level+1)+' 级');
 return true;
}
export function focusPlayer(s,uid,index,c=s.club){
 const t=club(s,c);
 if(!t.shirts.includes(uid)||!Number.isInteger(index)||index< -1||index>4)return false;
 if(index===-1){delete t.training[uid];return true}
 if(!Object.hasOwn(t.training,uid)&&Object.keys(t.training).length>=trainingLimit(t))return false;
 t.training[uid]=index;return true;
}
// A registration vacancy is settled atomically. No empty squad, no duplicate ownership.
export function quote(s,c,uid,out){
 const t=club(s,c),p=s.world.people[uid],q=s.world.people[out];
 const source=s.world.contracts[uid]?.club,youth=s.prospects.includes(uid)&&c===s.club;
 if(!p||!q||!t.shirts.includes(out)||group(p)!==group(q)||uid===out)return {reason:'请选同位置组球员'};
 const other=source!=null?club(s,source):null;
 const listed=s.listed.includes(uid)&&other?.shirts.includes(uid)&&source!==c;
 const fee=youth?0:other?Math.round(price(s,p)*1.1-price(s,q)*.68):Math.round(price(s,p)*.23);
 const exit=other?0:(s.world.contracts[out].until===s.season?2:6)*wage(s,q);
 const cost=fee+exit, salary=youth?52:fairWage(s,p),wageOut=wage(s,q);
 const reason=!marketOpen(s)?'窗口关闭':(!youth&&!s.world.free.includes(uid)&&!listed)?'不在名单':
  pending(s,out)?'仍有承诺待兑现':t.trades>=2||other?.trades>=2?'本窗口已成交两笔':
  s.signed.includes(out)||s.signed.includes(uid)?'本窗口已签约':
  retiring(s,p)||other&&retiring(s,q)?'即将退役':
  t.balance<cost+1500||other&&other.balance+fee<1500?'一方周转金不足':
  salary>wageOut&&payroll(s,t)+salary-wageOut>ceiling(t)?'超过周薪上限':
  other&&(payroll(s,other)+wageOut-wage(s,p)>ceiling(other)||rating(q)+12<rating(p)&&years(s,q)>22)?'对方拒绝交换':'';
 return {fee,exit,cost,salary,reason,source,youth};
}
export function recruit(s,uid,out,c=s.club){
 if(c===s.club&&liveBid(s,uid))return false;
 return execute(s,uid,out,c);
}
function execute(s,uid,out,c){
 const deal=quote(s,c,uid,out);
 if(deal.reason)return false;
 const {cost,source,youth,salary}=deal,t=club(s,c),w=s.world;
 const p=w.people[uid],q=w.people[out],n=t.shirts.indexOf(out)+1;
 rememberBond(s,q,c);
 if(source!=null){
  rememberBond(s,p,source);
  const d=club(s,source);
  const m=d.shirts.indexOf(uid)+1;
  exchange(s,c,n,source,m);d.trades++;
  pay(d,s.day,'交换 · '+q.name,cost);
  delete d.training[uid];restoreBond(s,q,d.boss,55);w.contracts[out].homegrown=false;
  eventLog(s,source,'交换',out,'送出 '+p.name+' 至'+t.name);
 }else release(s,q,retiring(s,q));
 delete p.exitCoach;delete q.exitCoach;sign(s,c,n,p,salary,3,youth);restoreBond(s,p,t.boss,p.trust);delete s.bids[uid];
 delete t.training[out];t.trades++;
 s.signed.push(out,uid);
 s.listed=s.listed.filter(id=>id!==out&&id!==uid);
 s.prospects=s.prospects.filter(id=>id!==uid);
 pay(t,s.day,'签下 '+p.name,-cost);
 eventLog(s,c,youth?'提拔':source!=null?'交换':'签约',uid,'接替 '+q.name+' · '+(cost>=0?'支出 ':'收入 ')+Math.abs(cost)/10+' 万');
 return true;
}
export function market(s,readOnly=false){
 s.signed=[];s.listed=[];
 for(const t of s.world.clubs)t.trades=0;
 for(let i=0;i<16;i++)s.world.free.push(scout(s,i%4).id);
 const rng=random(s,'market/'+s.day);
 // AI clubs target a weak link, but cannot ignore their wage bill or bid twice for one player.
 for(const t of s.world.clubs.filter(t=>t.id!==s.club).sort((a,b)=>a.balance-b.balance)){
  const c=t.id, squad=roster(s,c);
  const [,,win,youth,loyal,frugal]=culture(c);
  const longView=.26+youth*.15-win*.04;
  const quality=p=>rating(p)+Math.min(8,p.room*longView)-Math.max(0,years(s,p)-28);
  const ordered=squad.sort((a,b)=>quality(a)-quality(b));
  const weak=ordered.slice(0,9);
  const best=s.world.free.flatMap(id=>{
   const p=s.world.people[id],q=weak.find(a=>group(p)===group(a));
   if(!q||quality(p)-quality(q)<4)return [];
   const deal=quote(s,c,id,q.id);
   if(deal.reason||t.balance-deal.cost<7000+frugal*2100-win*1050)return [];
   return [{id,out:q.id,gain:quality(p)-quality(q)-deal.cost/(700+win*180)-(deal.salary-wage(s,q))/(6-frugal)+win}];
  }).sort((a,b)=>b.gain-a.gain)[0];
  if(!readOnly&&best&&best.gain>1&&rng()<(.68+win*.12))recruit(s,best.id,best.out,c);
  const available=roster(s,c).filter(p=>!s.signed.includes(p.id)&&!retiring(s,p)).sort((a,b)=>rating(b)-rating(a));
  for(const tier of [3,10]){
   const p=available[tier+Math.floor(rng()*5)];
   if(p)s.listed.push(p.id);
  }
 }

 if(!readOnly)offers(s);
}
export function offers(s){
 s.windowNo=s.day<0?1:2;s.discovered=[];s.bids={};s.lost=[];
 discover(s,club(s));
 // Reserve at most one credible counter-offer per club. Recheck solvency before settlement.
 for(const t of s.world.clubs.filter(t=>t.id!==s.club&&t.trades<2&&t.balance>9000).sort((a,b)=>b.reputation-a.reputation)){
  const [,,win,youth,,frugal]=culture(t.id);
  const pool=roster(s,t.id).filter(p=>!s.signed.includes(p.id));
  const value=p=>rating(p)+youth*p.room*.32-Math.max(0,years(s,p)-28);
  const choices=s.world.free.flatMap(uid=>{
   if(s.bids[uid]||s.discovered.includes(uid))return [];
   const p=s.world.people[uid];
   const q=pool.filter(x=>group(x)===group(p)).sort((a,b)=>value(a)-value(b))[0];
   if(!q)return [];
   const deal=quote(s,t.id,uid,q.id),extra=2+win*2;
   if(deal.reason||t.balance-deal.cost<7300+frugal*1800||payroll(s,t)-wage(s,q)+deal.salary+extra>ceiling(t))return [];
   return [{uid,out:q.id,c:t.id,salary:deal.salary+extra,gain:value(p)-value(q)-deal.cost/900-(deal.salary-wage(s,q))/7}];
  }).sort((a,b)=>b.gain-a.gain);
  const best=choices[0];if(best&&best.gain>0)s.bids[best.uid]=best;
 }
}
export function liveBid(s,uid){
 const b=s.bids?.[uid];if(!b||!s.windowNo||!marketOpen(s))return null;
 const t=club(s,b.c),deal=quote(s,b.c,uid,b.out);
 if(deal.reason||payroll(s,t)-s.world.contracts[b.out].wageK+b.salary>ceiling(t))return null;
 return b;
}
function settleOpponent(s,uid){
 const b=liveBid(s,uid);
 if(!b||!execute(s,uid,b.out,b.c))return false;
 s.world.contracts[uid].wageK=b.salary;
 return true;
}
export function closeWindow(s){
 if(!s.windowNo||!marketOpen(s))return;
 for(const k of Object.keys(s.bids))settleOpponent(s,k);
 s.windowNo=0;s.bids={};
}
export const terms=['正常合同','提高周薪','承诺出场'];
export function proposal(s,uid,out,kind){
 const deal=quote(s,s.club,uid,out);
 const b=liveBid(s,uid);
 if(!b||deal.reason||![0,1,2].includes(kind))return {...deal,reason:deal.reason||'报价已失效'};
 const p=s.world.people[uid],t=club(s),person=traits(s,p);
 const salary=deal.salary+[0,12,-3][kind];
 const budget=payroll(s,t)-s.world.contracts[out].wageK+salary;
 const role=s.plan.starters.some(n=>t.shirts[n-1]===out);
 const difference=(t.reputation-club(s,b.c).reputation)*person.ambition*.13+(salary-b.salary)*person.money*.65+(role?4:-2)+(kind===2?11+person.ambition*2:0)+(p.contacts?.[t.boss]!=null?(p.contacts[t.boss]-50)/3:0);
 const reason=b.ask&&kind!==b.ask?'经纪人只接受还价条件':budget>ceiling(t)?'超出周薪上限':kind===2&&group(p)===0?'门将不接受轮换出场承诺':'';
 return {...deal,b,reason,salary,edge:difference>9?'更倾向我方':difference< -9?'更倾向对方':'双方接近',difference};
}
export function withdraw(s,uid){
 const b=liveBid(s,uid);
 if(!b?.ask||!settleOpponent(s,uid))return false;
 s.lost.push(uid);eventLog(s,s.club,'退出竞价',uid,'拒绝还价，转投'+club(s,b.c).name);return true;
}
export function bid(s,uid,out,term){
 const d=proposal(s,uid,out,term);
 if(d.reason)return false;
 const p=s.world.people[uid];
 const margin=d.difference+random(s,'bid/'+s.windowNo+'/'+uid)()*20-10;
 if(margin<0){
  // A near miss can lead to one request. There is no reroll when negotiating.
  if(term===0&&margin>=-12&&!d.b.ask){
   const a=traits(s,p);
   const preference=a.money>a.ambition?[1,2]:[2,1];
   const request=preference.find(k=>!proposal(s,uid,out,k).reason);
   if(request){
    d.b.ask=request;
    eventLog(s,s.club,'还价',uid,'基础合同未被接受，希望改为'+terms[request]+'，本窗口内有效');
    return 'counter';
   }
  }
  if(!settleOpponent(s,uid))return false;
  s.lost.push(uid);eventLog(s,s.club,'竞价落败',uid,'接受了'+club(s,d.b.c).name+'的合同');
  return 'lost';
 }
 if(!execute(s,uid,out,s.club))return false;
 s.world.contracts[uid].wageK=d.salary;
 if(term===2)s.promises.push({uid,start:s.stats[uid]?.teams[s.club]?.games||0,need:4,deadline:s.windowNo===1?6:15,contract:true});
 return 'won';
}
