import {library} from './events.js';
import {keep} from './world.js';
import {group} from './talent.js';
const assert=(ok,name)=>{if(!ok)throw Error('存档中的'+name+'不完整，请换用备份')};
const list=a=>Array.isArray(a);
const int=(x,l,h)=>Number.isSafeInteger(x)&&x>=l&&x<=h;
const validID=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{1,64}$/.test(s);
export function validateSeason(s){
 const order=[],pairs=new Set();
 for(let i=1;i<=18;i++){
  order.push(['league',i,5]);
  const cupIndex=[2,6,12,18].indexOf(i);
  if(cupIndex>=0)order.push(['cup',cupIndex,8>>cupIndex]);
 }
 let open=false,prior;
 for(const [i,w] of s.weeks.entries()){
  const [kind,n,count]=order[i];
  const cup=kind==='cup',expected=cup&&n>0&&(!prior.length||!prior.every(f=>f.away===null||f.result))?0:count;
  assert(w.kind===kind&&w.round===n&&w.games.length===expected,'赛程次序');
  if(cup&&n===0)assert(w.games.filter(g=>g.away===null).length===6,'轮空安排');
  for(const [j,g] of w.games.entries()){
   assert(int(g.home,0,9)&&(int(g.away,0,9)||cup&&n===0&&g.away===null&&!g.result),'对阵');
   assert(g.id===kind+'-'+n+'-'+j,'比赛编号');
   if(open)assert(!g.result,'日期进度');
   if(!cup)pairs.add(g.home+'-'+g.away);
   if(cup&&n>0){
    const win=f=>f.away===null?f.home:f.result.home===f.result.away?f.result.penaltyWinner:f.result.home>f.result.away?f.home:f.away;
    assert(g.home===win(prior[2*j])&&g.away===win(prior[2*j+1]),'杯赛晋级');
   }
   if(g.report){
    assert(g.report.counts?.length===2&&g.report.counts.every(a=>a.length===3&&a.every(v=>int(v,0,5000))),'比赛动作');
    assert(list(g.report.goals)&&g.report.goals.every(([r,c,id,a,b])=>int(r,0,300)&&[g.home,g.away].includes(c)&&(!id||validID(id))&&int(a,0,500)&&int(b,0,500)),'进球时间线');
   }
   if(g.lineups)for(const c of [g.home,g.away])assert(list(g.lineups[c])&&g.lineups[c].every(v=>list(v)&&validID(v[0])&&int(v[1],0,500)&&int(v[2],0,500)),'出场记录');
  }
  open||=w.games.some(g=>g.away!==null&&!g.result);
  if(cup)prior=w.games;
 }
 assert(pairs.size===90,'双循环');
}
export function validateDirector(s){
 const w=s.world;
 if(w.mandate)assert(['free','roots','rebuild','crown'].includes(w.mandate.type)&&list(w.mandate.rows)&&w.mandate.rows.length<=3,'执教委托');
 assert(s.directorVersion===1&&int(w.sequence,0,10000000)&&w.alumni&&list(w.free)&&list(s.prospects)&&list(s.promises)&&list(s.news)&&list(s.signed)&&list(s.listed),'生涯版本');
 assert(s.startBalance?.length===10&&s.strength?.length===10,'开季资料');
 assert(s.career62===1&&int(s.windowNo,0,2)&&list(s.arcs)&&list(s.featured)&&list(s.discovered)&&list(s.lost)&&list(w.changes)&&w.press&&s.bids&&typeof s.bids==='object','办公室');
 for(const [id,b] of Object.entries(s.bids))assert(validID(id)&&int(b.c,0,9)&&b.c!==s.club&&validID(b.out)&&int(b.salary,1,10000)&&[undefined,1,2].includes(b.ask),'竞价');
 for(const q of s.arcs)assert(validID(q.id)&&validID(q.uid)&&int(q.from,1,16)&&q.end===q.from+2&&int(q.need,1,4)&&['game','goals','clean','points'].includes(q.key),'回访');
 for(const t of w.clubs){
  assert(int(t.reputation,18,96)&&int(t.scoutGroup,0,3)&&Number.isFinite(t.recovered)&&list(t.crew)&&t.crew.length===5,'员工');
  for(const a of t.crew)assert(a===null||typeof a.name==='string'&&int(a.level,1,3)&&a.season===s.season&&int(a.fee,0,2000),'员工合同');
 }
 const registered=new Set(w.clubs.flatMap(t=>t.shirts));
 const outside=[...w.free,...s.prospects];
 assert(new Set(outside).size===outside.length&&outside.every(id=>!registered.has(id)&&w.contracts[id]?.club===null),'自由球员');
 assert(s.listed.every(id=>registered.has(id)&&w.contracts[id].club!==s.club),'交换名单');
 for(const id of [...outside,...registered]){
  const p=w.people[id],a=w.contracts[id];
  assert(validID(id)&&p?.id===id&&p.job==='player'&&typeof p.name==='string'&&typeof p.primaryPos==='string'&&/^\d{4}-\d\d-\d\d/.test(p.born),'球员身份');
  assert(p.attributes?.length===12&&p.attributes.every(x=>int(x,1,10))&&p.preferences&&Object.values(p.preferences).every(x=>int(x,-2,2))&&list(p.portrait),'球员能力');
  assert(!p.contacts||Object.values(p.contacts).every(x=>int(x,0,100)),'人际关系');
  assert(int(p.room,0,40)&&int(p.xp,0,2000)&&int(p.trust,0,100)&&int(a.until,1,1000000)&&int(a.wageK,0,10000),'薪资和成长');
 }
 for(const t of w.clubs){
  assert(t.shirts.every((id,i)=>keep(i+1)===(group(w.people[id])===0)),'门将注册');
  assert(typeof t.name==='string'&&t.training&&Object.entries(t.training).every(([id,v])=>t.shirts.includes(id)&&int(v,0,4)),'训练名单');
  assert(['stand','training','academy'].every(k=>int(t.facilities?.[k],0,3))&&int(t.trades,0,2),'设施与转会');
  assert(list(t.ledger)&&t.ledger.every(e=>Number.isSafeInteger(e.amount)&&typeof e.reason==='string')&&t.ledger.reduce((v,e)=>v+e.amount,s.startBalance[t.id])===t.balance,'账本');
 }
 for(const m of s.inbox){
  assert(validID(m.id)&&typeof m.title==='string'&&(!m.choices||list(m.choices)&&m.choices.every(a=>list(a)&&validID(a[0]))),'收件箱');
  if(m.story==='incident')assert(int(m.index,0,library.length-1)&&validID(m.uid)&&int(m.round,2,16)&&list(m.choices)&&m.choices.length===2&&m.choices.every(([k],i)=>library[m.index].options[i]===k),'情境');
  if(m.choices&&!m.answer)assert(['board','sponsor'].includes(m.id)||['incident','request','camp','team','bonus','mentor'].includes(m.story),'待办决定');
 }
 for(const q of s.promises)assert(q.done||registered.has(q.uid)&&w.contracts[q.uid].club===s.club,'承诺');
 for(const k of Object.keys(s.stats))assert(validID(k)&&s.stats[k].teams,'个人统计');
 for(const a of s.history)assert(int(a.season,1,s.season-1)&&(!a.stats||list(a.stats))&&(!a.news||list(a.news))&&(!a.table||list(a.table)),'历史');
}
