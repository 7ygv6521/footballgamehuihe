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
 const w=s.world,all=new Set(w.clubs.flatMap(t=>t.shirts)),d=s.draft;
 assert(s.career63&&w.alumni&&w.bonds&&list(w.free)&&list(s.requests)&&list(s.arcs)&&list(s.news)&&list(s.inbox),'生涯版本');
 assert(int(s.points,0,s.allowance)&&int(s.allowance,30,100)&&s.requests.reduce((a,r)=>a+r.points,0)+s.points===s.allowance,'威望点');
 for(const t of w.clubs){
  assert(t.staff.length===5&&t.staff.every(m=>validID(m.id)&&int(m.level,1,10))&&int(t.spent,0,t.budget),'董事会');
  for(const [i,id] of t.shirts.entries())assert(validID(id)&&int(w.people[id].aim,0,4)&&list(w.people[id].life)&&keep(i+1)===(group(w.people[id])===0),'注册球员 '+id);
 }
 assert(d.entrants.length===50&&new Set(d.entrants).size===50&&list(d.pool)&&list(d.queue)&&d.active===!!d.queue.length,'选秀');
 for(const id of [...w.free,...d.pool]){
  assert(validID(id)&&w.people[id]?.job==='player'&&!all.has(id)&&w.contracts[id]?.club===null,'候选人');all.add(id);
 }
 assert(Object.values(w.bonds).every(x=>int(x,0,100)),'关系');
 assert(s.inbox.every(m=>validID(m.id)&&(!m.choices||list(m.choices)&&m.choices.every(v=>validID(v[0])))),'信箱');
 assert(s.arcs.every(q=>list(q.ids)&&q.ids.every(validID)&&library[q.index]),'事件');
 return true;
}
