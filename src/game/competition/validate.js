import {library} from './events.js';
import {isKeeper} from './world.js';
import {group} from './talent.js';
import {divOfClub} from './pyramid.js';
import {isValidAceSkill} from '../ace-skills.js';
const assert=(ok,name)=>{if(!ok)throw Error('存档中的'+name+'不完整，请换用备份')};
const list=a=>Array.isArray(a);
const int=(x,l,h)=>Number.isSafeInteger(x)&&x>=l&&x<=h;
const validID=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(s);
export function validateSeason(s){
 const nClubs=s.world?.clubs?.length||10;
 const maxC=Math.max(9,nClubs-1);
 const seeded6=s.cupFormat==='seeded6'||s.weeks.filter(w=>w.kind==='cup').length===6;
 const cupAfter=seeded6?[1,3,6,10,14,18]:[2,6,12,18];
 const cupCounts=seeded6?[8,6,8,4,2,1]:[8,4,2,1];
 const order=[],pairs=new Set();
 for(let i=1;i<=18;i++){
  order.push(['league',i,5]);
  const cupIndex=cupAfter.indexOf(i);
  if(cupIndex>=0)order.push(['cup',cupIndex,cupCounts[cupIndex]]);
 }
 assert(s.weeks.length===order.length,'赛历周数');
 let open=false,prior;
 const winOf=f=>f.away===null?f.home:f.result.home===f.result.away?f.result.penaltyWinner:f.result.home>f.result.away?f.home:f.away;
 for(const [i,w] of s.weeks.entries()){
  const [kind,n,count]=order[i];
  const cup=kind==='cup',expected=cup&&n>0&&(!prior.length||!prior.every(f=>f.away===null||f.result))?0:count;
  assert(w.kind===kind&&w.round===n&&w.games.length===expected,'赛程次序');
  if(cup&&n===0&&!seeded6)assert(w.games.filter(g=>g.away===null).length===6,'轮空安排');
  if(cup&&n>0&&w.games.length&&seeded6){
   const incoming=n===1?(s.cupSeeds?.q2Byes||[]):n===2?(s.cupSeeds?.r16Byes||[]):[];
   const expectedSet=new Set([...prior.map(winOf),...incoming]);
   const actualSet=new Set(w.games.flatMap(g=>[g.home,g.away]));
   assert(expectedSet.size===actualSet.size&&[...actualSet].every(c=>expectedSet.has(c)),'杯赛晋级');
  }
  for(const [j,g] of w.games.entries()){
   assert(int(g.home,0,maxC)&&(int(g.away,0,maxC)||cup&&n===0&&!seeded6&&g.away===null&&!g.result),'对阵');
   assert(g.id===kind+'-'+n+'-'+j,'比赛编号');
   if(open)assert(!g.result,'日期进度');
   if(!cup)pairs.add(g.home+'-'+g.away);
   if(cup&&n>0&&!seeded6){
    assert(g.home===winOf(prior[2*j])&&g.away===winOf(prior[2*j+1]),'杯赛晋级');
   }
   if(g.report){
    assert(g.report.counts?.length===2&&g.report.counts.every(a=>a.length===3&&a.every(v=>int(v,0,5000))),'比赛动作');
    assert(list(g.report.goals)&&g.report.goals.every(([r,c,id,a,b,,shirt])=>int(r,0,300)&&[g.home,g.away].includes(c)&&(!id||validID(id))&&int(a,0,500)&&int(b,0,500)&&(shirt==null||int(shirt,1,99))),'进球时间线');
    assert(g.report.metrics==null||(g.report.metrics.length===2&&g.report.metrics.every(a=>a.length===6&&a.every(v=>int(v,0,5000)))),'比赛诊断');
    assert(g.report.coachNotes==null||(list(g.report.coachNotes)&&g.report.coachNotes.length<=4&&g.report.coachNotes.every(t=>typeof t==='string'&&t.length<=180)),'执教复盘');
    assert(g.report.turnaround==null||g.report.turnaround===0||g.report.turnaround===1,'逆转标记');
   }
   if(g.lineups)for(const c of [g.home,g.away])assert(list(g.lineups[c])&&g.lineups[c].every(v=>list(v)&&validID(v[0])&&int(v[1],0,500)&&int(v[2],0,500)&&(v[3]==null||int(v[3],1,99))),'出场记录');
  }
  open||=w.games.some(g=>g.away!==null&&!g.result);
  if(cup)prior=w.games;
 }
 assert(pairs.size===90,'双循环');
}
export function validateDirector(s){
 const w=s.world,all=new Set(w.clubs.flatMap(t=>t.shirts)),d=s.draft;
 const maxC=Math.max(9,w.clubs.length-1);
 assert(s.career63&&w.alumni&&w.bonds&&list(w.free)&&list(s.requests)&&list(s.arcs)&&list(s.news)&&list(s.inbox),'生涯版本');
 assert(s.requests.every(r=>validID(r.id)&&int(r.points,0,100)&&int(r.amount,0,500000)),'年度财务记录');
 assert(int(s.points,0,s.allowance)&&int(s.allowance,30,100)&&s.requests.reduce((a,r)=>a+r.points,0)+s.points===s.allowance,'威望点');
 for(const t of w.clubs){
  const div=divOfClub(s,t.id);
  const baseLo=div===0?10000:div===1?6000:4000;
  const baseHi=div===0?30000:div===1?16000:11000;
  const midLo=div===0?4800:div===1?2500:1500;
  const midHi=div===0?21600:div===1?10000:5000;
  assert(t.staff.every((m,i)=>w.people[m.id]?.level===m.level&&w.people[m.id].role===i),'职员档案');
  assert(t.staff.length===5&&t.staff.every(m=>validID(m.id)&&int(m.level,1,10)),'董事会');
  assert(int(t.cash,0,500000)&&t.balance===t.cash,'俱乐部真实金库');
  assert(t.opCash==null||(int(t.opCash,0,500000)&&int(t.salesCash,0,500000)&&t.opCash+t.salesCash===t.cash),'双口径金库');
  assert(t.basePool==null||(int(t.basePool,baseLo,baseHi)&&int(t.midPool,midLo,midHi)),'固定大盘份额');
  assert(int(t.boardInjectCap,0,60000)&&int(t.boardInjectUsed,0,t.boardInjectCap),'年度股东加拨池');
  assert(t.listed==null||(list(t.listed)&&t.listed.length<=4&&t.listed.every(id=>validID(id)&&t.shirts.includes(id))),'挂牌名单');
  let gk=0;
  for(const id of t.shirts){
   assert(validID(id)&&int(w.people[id].aim,0,4)&&list(w.people[id].life)&&int(t.numbers?.[id],1,99),'注册球员 '+id);
   const ret=t.retiredNumbers?.[t.numbers[id]];
   assert(!ret||ret.uid===id,'封存球衣号保护');
   if(isKeeper(w.people[id]))gk++;
  }
  assert(gk===2,'门将数量');
  assert(list(t.youth)&&t.youth.length===5,'青年队人数');
  for(const yid of t.youth){
   assert(validID(yid)&&w.people[yid]?.job==='player'&&!all.has(yid)&&w.contracts[yid]?.club===null&&w.contracts[yid]?.youthClub===t.id,'青年队成员');
   all.add(yid);
  }
 }
 assert(d.entrants.length===50&&new Set(d.entrants).size===50&&list(d.pool)&&list(d.queue)&&d.active===!!d.queue.length,'选秀');
 const order=[...d.picks,...d.queue];
 assert(d.order.length===10&&new Set(d.order).size===10&&d.order.every(k=>int(k,0,maxC)),'顺序');
 assert(order.every((x,i)=>int(x.n,1,99)&&int(x.c,0,maxC)&&int(x.round,1,18)&&(!i||order[i-1].round<x.round||order[i-1].round===x.round&&d.order.indexOf(order[i-1].c)<d.order.indexOf(x.c))),'选秀轮次');
 assert(d.entrants.every(id=>validID(id)&&w.people[id])&&new Set(d.picks.map(x=>x.id)).size===d.picks.length,'选秀记录');
 if(d.active)assert(d.queue[0].c===s.club&&s.inbox.some(m=>m.story==='draft'&&!m.answer&&m.choices?.length&&m.choices.every(([id])=>d.pool.includes(id))),'选秀决定');
 for(const id of [...w.free,...d.pool]){
  assert(validID(id)&&w.people[id]?.job==='player'&&!all.has(id)&&w.contracts[id]?.club===null,'候选人');all.add(id);
 }
 for(const uid of all){
  const p=w.people[uid];
  assert(p.attributes?.length===12&&p.attributes.every(x=>int(x,1,10))&&p.preferences&&p.tendency&&list(p.portrait)&&int(p.aim,0,4)&&list(p.life)&&typeof p.name==='string'&&typeof p.born==='string','球员资料');
   assert(p.special==null||[3,4,5,6,7,8,10,11].includes(p.special),'技能');
   assert(p.aceSkill==null||isValidAceSkill(p.aceSkill),'王牌绝活');
   assert(p.xp==null||int(p.xp,0,99),'成长进度');
   assert(p.breakCount==null||int(p.breakCount,0,3),'突破次数');
   assert(p.lcSeed==null||int(p.lcSeed,0,999),'周期种子');
   if(p.lc!=null){
    assert(typeof p.lc==='object'&&!Array.isArray(p.lc),'周期状态');
    for(const k of ['gBonus','dBonus','rBonus'])assert(p.lc[k]==null||int(p.lc[k],-3,3),'周期修正');
    for(const k of ['gEv','dEv','aEv'])assert(p.lc[k]==null||int(p.lc[k],0,1),'周期事件');
    for(const k of ['shieldYear','halfShieldYear','riskYear'])assert(p.lc[k]==null||int(p.lc[k],1,999),'周期年份');
    assert(p.lc.tag==null||(typeof p.lc.tag==='string'&&p.lc.tag.length<=24&&!/[<>]/.test(p.lc.tag)),'周期标签');
   }
  }
  for(const t of w.clubs){
   assert(t.cohesion==null||int(t.cohesion,0,100),'球队磨合');
  }
  if(s.injuries!=null){
   assert(typeof s.injuries==='object'&&!Array.isArray(s.injuries),'伤病记录');
   for(const [uid,rec] of Object.entries(s.injuries)){
    assert(validID(uid)&&rec&&int(rec.rounds,1,6)&&int(rec.total,1,6)&&typeof rec.name==='string','伤病条目');
   }
  }
  assert(Object.values(w.bonds).every(x=>int(x,0,100)),'关系');
  assert(s.inbox.every(m=>validID(m.id)&&(!m.choices||list(m.choices)&&m.choices.every(v=>validID(v[0])))),'信箱');
  assert(s.arcs.every(q=>list(q.ids)&&q.ids.every(validID)&&library[q.index]),'事件');
  assert(s.draftWatch==null||(list(s.draftWatch)&&s.draftWatch.every(validID)),'选秀关注');
  if(s.offers!=null){
   const myShirts=new Set(w.clubs[s.club].shirts);
   assert(list(s.offers)&&s.offers.length<=12&&s.offers.every(o=>o&&validID(o.id)&&validID(o.uid)&&myShirts.has(o.uid)&&int(o.buyerClub,0,maxC)&&o.buyerClub!==s.club&&int(o.fee,1,500000)),'收到转会报价');
  }
  if(s.preContracts!=null){
   assert(list(s.preContracts)&&s.preContracts.length<=16&&s.preContracts.every(pc=>pc&&validID(pc.id)&&validID(pc.outId)&&int(pc.toClub,0,maxC)&&int(pc.wageK,15,250)),'免签预签协议');
  }
  if(s.shortlist!=null){
   const myShirts=new Set(w.clubs[s.club].shirts);
   assert(list(s.shortlist)&&s.shortlist.length<=12&&new Set(s.shortlist).size===s.shortlist.length&&s.shortlist.every(id=>validID(id)&&w.people[id]?.job==='player'&&!myShirts.has(id)),'引援目标');
  }
  if(s.growthAlerts!=null){
   assert(list(s.growthAlerts)&&s.growthAlerts.length<=6&&s.growthAlerts.every(a=>a&&validID(a.id)&&validID(a.uid)&&typeof a.detail==='string'),'突破喜报');
  }
  if(s.lastGrowth!=null){
   assert(typeof s.lastGrowth==='object'&&!Array.isArray(s.lastGrowth)&&list(s.lastGrowth.top)&&list(s.lastGrowth.breaks),'赛后成长摘要');
  }
  if(s.focusTraining!=null){
   assert(typeof s.focusTraining==='object'&&!Array.isArray(s.focusTraining),'重点培养');
   const entries=Object.entries(s.focusTraining);
   const myShirts=new Set(w.clubs[s.club].shirts);
   assert(entries.length<=3&&entries.every(([uid,v])=>validID(uid)&&myShirts.has(uid)&&v&&typeof v==='object'&&int(v.apps||0,0,100)&&int(v.events||0,0,5)&&int(v.gains||0,0,5)),'重点培养设置');
  }
  if(s.offseason!=null){
   assert(typeof s.offseason==='object'&&['stay','offers','fired'].includes(s.offseason.status)&&list(s.offseason.offers),'休赛期状态');
   assert(s.offseason.offers.every(o=>o&&int(o.club,0,maxC)&&o.club!==s.club),'执教邀约');
  }
  if(s.buzz!=null){
   assert(list(s.buzz)&&s.buzz.length<=30,'球圈热议');
  }
  if(w.pundits!=null){
   assert(list(w.pundits)&&w.pundits.length<=16&&w.pundits.every(id=>validID(id)&&w.people[id]?.job==='pundit'),'评论席');
  }
  if(w.staffPool!=null){
   assert(list(w.staffPool)&&w.staffPool.length<=40&&w.staffPool.every(id=>validID(id)&&w.people[id]?.job==='staff'&&int(w.people[id].level,1,10)&&int(w.people[id].role,0,4)),'待聘职员池');
  }
  if(w.coachPool!=null){
   assert(list(w.coachPool)&&w.coachPool.length<=40&&w.coachPool.every(id=>validID(id)&&w.people[id]?.job==='coach'),'待聘教练池');
  }
  return true;
}
