import {member,exchange,age} from './world.js';
import {clamp,group,rating,years,club,wage,price,retiring,sign,release,scout,fairWage,eventLog,pay,random,mood} from './talent.js';
export const marketOpen=s=>s.day<0||s.day===56&&s.weeks[10].games.every(f=>f.result);
export const payroll=(s,t)=>t.shirts.reduce((a,id)=>a+s.world.contracts[id].wageK,0);
export const ceiling=t=>1780+Math.min(340,Math.max(0,Math.floor((t.balance-(t.debt||0))/80)));
export const pending=(s,id)=>s.promises.some(q=>q.uid===id&&!q.done);
export const roster=(s,c)=>club(s,c).shirts.map(id=>s.world.people[id]);
export function renewal(s,p){
 const a=s.world.contracts[p.id],t=club(s,a.club);
 const salary=Math.max(fairWage(s,p),Math.round(a.wageK*(years(s,p)>=31?.83:1.04)))+Math.ceil((60-p.trust)/3);
 const cost=salary*4;
 const reason=retiring(s,p)?'决定退役':a.until!==s.season?'合同还未到期':p.trust<28?'拒绝谈判':t.balance<cost?'签字费不足':salary>a.wageK&&payroll(s,t)-a.wageK+salary>ceiling(t)?'超出周薪上限':'';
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
 const deal=quote(s,c,uid,out);
 if(deal.reason)return false;
 const {cost,source,youth,salary}=deal,t=club(s,c),w=s.world;
 const p=w.people[uid],q=w.people[out],n=t.shirts.indexOf(out)+1;
 if(source!=null){
  const d=club(s,source);
  const m=d.shirts.indexOf(uid)+1;
  exchange(s,c,n,source,m);d.trades++;
  pay(d,s.day,'交换 · '+q.name,cost);
  delete d.training[uid];q.trust=55;w.contracts[out].homegrown=false;
  eventLog(s,source,'交换',out,'送出 '+p.name+' 至'+t.name);
 }else release(s,q,retiring(s,q));
 sign(s,c,n,p,salary,3,youth);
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
  const longView=t.operations==='safe'?.5:.25;
  const quality=p=>rating(p)+Math.min(8,p.room*longView)-Math.max(0,years(s,p)-28);
  const ordered=squad.sort((a,b)=>quality(a)-quality(b));
  const weak=ordered.slice(0,9);
  const best=s.world.free.flatMap(id=>{
   const p=s.world.people[id],q=weak.find(a=>group(p)===group(a));
   if(!q||quality(p)-quality(q)<4)return [];
   const deal=quote(s,c,id,q.id);
   if(deal.reason||t.balance-deal.cost<7000)return [];
   return [{id,out:q.id,gain:quality(p)-quality(q)-deal.cost/700-(deal.salary-wage(s,q))/6}];
  }).sort((a,b)=>b.gain-a.gain)[0];
  if(!readOnly&&best&&best.gain>1&&rng()<(t.operations==='push'?.88:.68))recruit(s,best.id,best.out,c);
  const available=roster(s,c).filter(p=>!s.signed.includes(p.id)&&!retiring(s,p)).sort((a,b)=>rating(b)-rating(a));
  for(const tier of [3,10]){
   const p=available[tier+Math.floor(rng()*5)];
   if(p)s.listed.push(p.id);
  }
 }
}
