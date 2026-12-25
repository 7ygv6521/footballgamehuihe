import {initiative,observeFixture,archiveSquad,settleInitiative} from './story-consequences.js';
import {nextIntent,replyIntent} from './story-aims.js';
import {nextBeat} from './story-echo.js';
import {subject,recentTopics,cost} from './story-memory.js';
import {compose,quote} from './story-context.js';
import {personal,agree,checkHome,finishGesture} from './private-life.js';
import {timetable,roomList,available,reserve} from './routine.js';
import {createLife,prepareLife,dayLife,answerLife,reviewLife,closeLife,afterMatch} from './life.js';
import {matchDay,ban,waiting} from './calendar.js';
import {group,friends,roster} from './talent.js';

const next=s=>s.weeks.find(w=>!w.games.length||w.games.some(f=>f.away!==null&&!f.result));
export function blocked(s){return !!(s.life?.stage||s.life?.queue?.length||s.life?.note)}
const mine=(s,w)=>w?.games.find(f=>!f.result&&f.away!==null&&[f.home,f.away].includes(s.club));
function ready(s){
 const L=s.life??=createLife();
 L.focus=s.club;L.queue??=[];L.H??={};L.badges??=[];
 prepareLife(L,s);
 const ids=s.world.clubs[s.club].shirts;
 for(const p of roster(s,s.club)){
   let h=L.H[p.id];
   if(!h||h.year!==s.season){
    const gone=h?.year===s.season-1?h.friends?.find(id=>!ids.includes(id)):null;
    L.H[p.id]={year:s.season,gone,last:[],prevGoals:0,latest:-99,streak:0,dry:0,now:{played:0,goals:0}};
   }
 }
 if(L.year!==s.season){
  L.badges=[];
  L.year=s.season;L.today=Math.max(-1,s.day);
  if(s.day===0&&!s.prepared)L.today=-1;
  reviewLife(L,s);
 }
 return L;
}
export function advanceLife(s,w){
 if(blocked(s))return false;
 const L=ready(s);
 for(const id of L.open.slice()){
  const e=L.history[id-1];
  if(s.world.clubs[s.club].shirts.includes(e.a))continue;
  e.follow='球员已离队，约定终止。';L.open=L.open.filter(v=>v!==id);delete L.people[e.a].chance;
 }
 while(L.today<matchDay(w)){
  L.today++;checkHome(s,L.today,change);
  dayLife(L,s,L.today,L.H,null);
  const q=timetable(s,s.club,L.today);
  if(q.road){
   const ids=s.world.clubs[s.club].shirts;
   const rel=(a,b)=>Math.max(-2,Math.min(2,Math.round((bond(s,a,b)-50)/20)));
   L.lodging={d:L.today,y:s.season,pairs:roomList(L,s,s.club,q,ids,rel,k=>draw(s.world.seed+'/'+s.season+'/'+L.today+k))};
  }
  if(L.queue.length||brief(s,L.today)){s.day=L.today;return false}
 }
 return true;
}
export function response(s,id,j){
 const L=s.life;
 if(!L||L.note||L.queue[0]?.id!==id||!Number.isInteger(j)||!L.queue[0].choices[j])throw Error('该决定已更新');
 const e=L.queue.shift();
 answerLife(L,s,e,j);
 L.note=e.id;
}
export function checkEligible(s,w,f){
 if(!s.life||![f.home,f.away].includes(s.club))return;
 const L=ready(s);
 L.elig=Object.fromEntries(s.world.clubs[s.club].shirts.map((a,i)=>[a,!ban(s,w.kind,s.club,i+1)]));
}
export function finishFixture(s,w,f){
 if(!s.life||![f.home,f.away].includes(s.club))return;
 const L=s.life,c=s.club,played=f.lineups[c];
 const opponent=s.world.clubs[f.home===c?f.away:f.home].name;
 for(const p of roster(s,c)){
  const a=p.id,h=L.H[a],row=played.find(v=>v[0]===a);
  if(!h)continue;
  if(row){
   h.now.played++;h.now.goals+=row[1];h.prevGoals=row[1];h.latest=matchDay(w);
   h.oppo=opponent;h.lastScoringGap=h.dry;h.dry=row[1]?0:h.dry+1;h.streak++;
  }else h.streak=0;
  if(L.elig[a])h.last=[...h.last,{g:!!row}].slice(-5);
 }
 observeFixture(s,f,matchDay(w));
 finishGesture(s,f,matchDay(w),change);
 L.recent={d:matchDay(w),y:s.season,rows:played,eligible:{...L.elig}};
 let watch=[...L.open];
 afterMatch(L,s,c,f,matchDay(w));
 L.badges=watch.filter(id=>!L.open.includes(id));
 // Resolve only against the lineup actually recorded. Never plan a lucky outcome.
 for(let i=L.history.length-1;i>=0;i--){
  const e=L.history[i];if(e.year!==s.season||e.day<matchDay(w)-7)break;
  if(e.follow||e.day>=matchDay(w))continue;
  const review=(e.stake?.together||e.support?.accepted)&&['机会','身体','交棒'].includes(e.k);
  if(!review&&e.audit?.mode!=='squad')continue;
  const a=e.a,z=e.b,row=played.find(v=>v[0]===a),second=played.find(v=>v[0]===z);
  const x=L.people[a].name,y=L.people[z].name;
  const appearance=(p,r,id)=>!L.elig?.[id]&&!r?p+'本场没有出场资格':!r?p+'没有出场':p+'出场'+(r[1]?'，进了'+r[1]+'球':'')+(r[2]?'，有'+r[2]+'次助攻':'');
  let line;
  if(review){
   if(!s.world.clubs[c].shirts.includes(e.b)||!s.world.clubs[c].shirts.includes(e.a))continue;
   line=appearance(x,row,a)+'，'+appearance(y,second,z)+'。';
  }else switch(e.key){
   case 'moment/roomVideo':
    line='客场同住的'+x+'和'+y+'聊过防守。'+appearance(x,row,a)+'。';break;
   case 'moment/finishing':
    line='射门训练时，'+x+'请教过门将'+y+'。'+appearance(x,row,a)+(row&&!row[1]?'，这场没进球':'')+'。';break;
   case 'moment/reserve':case 'moment/recovery':
    line='“'+e.title+'”里的两名队友，'+appearance(x,row,a)+'，'+appearance(y,second,z)+'。';break;
   default:continue;
  }
  e.follow='对'+opponent+'。'+line;e.followDay=matchDay(w);e.followFixture=f.id;
  L.badges.push(e.id);
 }
}
export function endLifeYear(s){
 const L=s.life;if(!L)return;
 const ids=s.world.clubs[s.club].shirts;
 L.badges.push(...L.open);
 archiveSquad(s);
 closeLife(L,s);
 for(const a of ids){
  const A=L.people[a];
  if(L.H[a])L.H[a].friends=friends(s,a,s.club).map(p=>p.id);
  if(A?.release?.club===s.club&&A.release.end<=s.season){
    s.world.contracts[a].leaveAtEnd=true;delete A.release;
  }
 }
}
export function plans(s){
 const L=s.life,w=next(s),f=mine(s,w),t=s.world.clubs[s.club];
 if(!L)return [];
 return L.open.map(id=>L.history[id-1]).filter(e=>e.k==='机会'||e.k==='婚礼'&&e.leave).map(e=>{
  const n=t.shirts.indexOf(e.a)+1,out=e.k==='婚礼',held=!!(f&&n&&ban(s,w.kind,s.club,n)),starter=s.plan.starters.includes(n);
  const can=!!(f&&s.prepared===w.kind+'-'+w.round);
  let message=!n?'已离队':out?'婚礼请假，缺席本场':!f?'等待下一场本队比赛':held?'本场不可出场，期限顺延':n>16?'还在储备名单':starter?'已排入首发，赛后核对':'尚未首发，替补实际登场也算';
  const final=e.left===1&&!held&&!starter&&!out&&can;
  return {id:e.id,a:e.a,n,name:L.people[e.a].name,final,out,message,starter,held,left:e.left};
 });
}
export function validateLife(s){
 const L=s.life;if(!L)return;
 if(!Array.isArray(L.history)||!Array.isArray(L.queue)||!Array.isArray(L.open)||!L.people||!Array.isArray(L.calls)||L.serial!==L.history.length+L.queue.length)throw Error('事件记录不完整');
 if(L.open.some(id=>!L.history[id-1]?.track)||L.history.some((e,i)=>e.id!==i+1||!e.answer||!e.result)||L.queue.some((e,i)=>e.id!==L.history.length+i+1||!Array.isArray(e.choices)||e.choices.length!==3||!e.actors.every(id=>L.people[id])))throw Error('事件进度不完整');
}


import {book,readDate,settle} from './chapters.js';
import {quick,draw} from './director-events.js';
import {change} from './life.js';
import {years,retiring,bond} from './talent.js';
function frame(s){
 const L=s.life,c=s.club,t=s.world.clubs[c];
 const squad={},names={};
 for(const team of s.world.clubs)for(const id of team.shirts){
  const p=s.world.people[id];if(!p)continue;
  names[id]=p.name;squad[id]=[team.id,group(p),years(s,p),0,retiring(s,p)?1:0];
 }
 const assistant=t.staff[0].id,doctor=t.staff[3].id,chair='board'+c,fan='fans'+c;
 // A short sliding window also covers the break between two seasons.
 const recentStories=L.history.slice(-12).filter(e=>e.c===c);
 return {agreements:L.history.filter(v=>v.c===c&&v.agreed),topics:recentTopics(L,c),rhythm:recentStories.map(e=>[e.family||e.k,e.audit?.mode,e.a,e.choices.length>0]),y:s.season,team:c,seed:s.world.seed,clubs:s.world.clubs.map(v=>v.name),squad,names,
    people:L.people,coach:t.boss,assistant,doctor,chair,fan,
    jobs:{[assistant]:'助教',[doctor]:'队医',[chair]:'董事长',[fan]:'球迷会代表'},
    rel:(i,k)=>Math.max(-2,Math.min(2,Math.round((bond(s,i,k)-50)/20))),
    drafts:s.draftMemory||[],acts:L.history.filter(v=>['机会','物品'].includes(v.k)).map(v=>({y:v.year,d:v.day,k:v.k,a:v.a,b:v.b,fo:v.follow,item:v.item,fight:v.fight}))};
}
function brief(s,d){
 const L=s.life;
 if(d<3||d>118||!L.book||L.queue.length||L.stage)return false;
 const q=timetable(s,s.club,d);
 if(q.today||q.kind==='赛前准备'||q.kind==='短恢复')return false;
 const base=L.history.filter(v=>v.year===s.season&&!v.prev&&!v.later).length;
 const target=16;
 if(base>=target)return false;
 const regular=d>=Math.round((base+1)*105/target)-Math.floor(draw(s.world.seed+'starts'+s.season+base)*4);
 const gap=!regular&&(!q.free||d<7||base>(d/7)+1);
 const due=q.recovery||L.reunion?.y===s.season&&d-L.reunion.day<=4||L.history.slice(-40).some(v=>v.consider?.status==='ask'&&v.year>=s.season-1);
 if(gap&&!q.road&&!due)return false;
 const F=frame(s),ids=s.world.clubs[s.club].shirts;
 F.schedule=q;F.record=L.H;F.allowWarm=L.warmYear!==s.season;
 F.present=ids.filter(a=>available(L,s,s.club,q,a,q.free));
 F.fit=F.present.filter(a=>available(L,s,s.club,q,a,true));
 F.rooms=L.lodging?.y===s.season&&L.lodging.d===d?L.lodging.pairs:[];
 F.recent=L.recent?.y===s.season&&L.recent.d===q.before?.day?L.recent.rows:[];
 F.eligible=L.recent?.eligible||{};
 const heavy=F.rhythm.slice(-3).filter(v=>v[3]).length>=2;
 // After two requests a small, self-contained moment gets first refusal.
 // Keep pending consequences in the calendar; never synthesize a response.
 const own=initiative(s,F,heavy);
 if(own){stage(s,F,own);return true}
 if(gap)return false;
 const echo=regular&&(nextIntent(L,F,d,draw,heavy)||nextBeat(L,F,L.book,d,draw));
 const e=echo?echo:regular&&heavy&&!L.homeLife?.pending?.length
   ?quick(L.book,F,d)||personal(s,F)
   :personal(s,F)||(regular?quick(L.book,F,d):null);
 if(!e)return false;
 stage(s,F,e);return true;
}
export function chapters(s,w,rows){
 const L=s.life,c=s.club;
 const f=w.games.find(g=>g.away!==null&&g.result&&[g.home,g.away].includes(c));
 if(!L||s.trialLife||!f)return;
 const op=f.home===c?f.away:f.home,rank=rows.findIndex(v=>v.club===c)+1;
 const {home,away,penaltyWinner:pen}=f.result;
 const b=L.book??=book(),F=frame(s);
 const date=matchDay(w);
 F.schedule=timetable(s,c,date);
 if(!b.pending){
   const t=s.world.clubs[c],q=timetable(s,c,date+2);
   const onTrip=a=>f.home===c||!!L.elig?.[a]||f.lineups[c].some(row=>row[0]===a);
   F.present=t.shirts.filter(a=>onTrip(a)&&!L.people[a]?.out);
   F.breakDay=q.free?q.d:null;
   F.freeIds=F.present.filter(a=>q.free&&available(L,s,c,q,a,true));
 }
 const e=readDate(b,F,{date,r:w.round,kind:w.kind,g:f.home===c?[home,away]:[away,home],op,pen,rank,
    gap:rows[0].pts-rows[rank-1].pts,us:f.lineups[c],them:f.lineups[op]});
 if(e)stage(s,F,e);
}
function stage(s,F,e){
 const L=s.life,c=s.club,t=s.world.clubs[c],{squad,names}=F;
 if(!e.follow&&F.schedule){
   e.period=F.schedule.kind;
   if(e.family==='short'&&e.audit?.mode!=='squad')e.stamp='第'+F.y+'季 · '+e.period;
   if(e.family==='visit'&&F.breakDay!=null){
    const plan=e.plan||{};
    const ids=[...new Set([e.a,e.b,plan.helper,plan.h,...(e.participants||[]),...e.lines.map(v=>v.id)])].filter(a=>a&&squad[a]?.[0]===c);
    reserve(L,s.season,F.breakDay,ids);
    e.booking={d:F.breakDay,ids};
    e.recall='后天休息，'+e.recall;
   }
  }
 const script=e.follow?(e.lines||[]):compose(e,F);
 const paras=script.map(v=>{
   if(typeof v==='string')return v;
   const p=s.world.people[v.id];
   return {...v,job:F.jobs[v.id]||v.job,name:p?.name||L.people[v.id]?.name||names[v.id],portrait:squad[v.id]?p?.portrait:null};
 });
 if(e.follow){
  const q=L.history[e.follow-1];
  q.follow=(q.family==='forecast'||q.audit?.mode==='pledge'||!q.family?e.fixture+'。':'')+e.text;q.followDay=e.date;q.outcome=e.path;q.checksStory=e.chances;
  if(e.sign)change(L,s,q,q.a,t.boss,e.sign);
  for(const [i,k,by] of e.effects||[]){
    if(!q.actors.includes(i))q.actors.push(i);
    if(!q.actors.includes(k))q.actors.push(k);
    change(L,s,q,i,k,by);
  }
  if(e.effects?.some(([a,b,d])=>d<0&&[q.a,q.b].includes(a)&&[q.a,q.b].includes(b))&&e.date<115&&F.rel(q.a,q.b)<=-1&&t.shirts.includes(q.a)&&t.shirts.includes(q.b)){
   L.calls.push({due:e.date+2,k:'破冰',parent:q.id});
  }
  L.stage={...e,paras};return;
 }
 (L.lastChapter??={})[e.a]=s.season*130+e.date;
 const reminder=e.plan?.reminder|| (e.plan?.claim?L.people[e.a].name+'想'+e.plan.claim.first+'。'+(['stake','rescue','swap'].includes(e.plan.mode)?'当时提到的条件是“'+e.plan.other.do+'”。':''):e.plan?.label?'预测是“'+e.plan.label.replace(/。$/,'')+'”':e.family==='object'?e.lines.map(v=>typeof v==='string'?v:L.people[v.id].name+'说“'+v.text+'”').slice(0,1).join(''):'');
 const actors=[...new Set([e.a,e.b,(['private','social'].includes(e.family)||e.audit?.autonomous)&&!e.choices.length?null:t.boss,...(e.participants||[]),...e.lines.map(v=>v.id)].filter(id=>id&&L.people[id]))];
 const lines=paras.map(v=>typeof v==='string'?v:quote((v.job||'')+v.name,v.text));
 L.stage={...e,reminder,id:L.serial+1,k:'手记',year:s.season,c,day:e.date,coach:t.boss,actors,paras,lines,contextText:e.recall,
   effects:[],role:'场外',u:t.staff[0].id,options:e.choices,choices:e.choices.map(v=>v.text)};
}
export function resolveChapter(s,id,j){
 const L=s.life,e=L?.stage;
 if(!e||(e.follow||e.id)!==id||!Number.isInteger(j)||j<0||j>=Math.max(1,e.choices?.length||0))throw Error('故事进度已更新');
 if(e.follow){L.stage=null;return}
 if(L.queue.length||L.note||e.id!==L.serial+1)throw Error('请先处理上一件事');
 const pick=e.options[j];
 e.j=j;e.answer=pick?.text||'读完了';e.result=pick?.result||'已收录在执教手记。';
 if(e.thread&&pick)e.result=replyIntent(s,e,pick.code,draw,change);
 if(pick?.sign)change(L,s,e,e.a,e.coach,pick.sign);
 if(e.family==='clash'&&e.audit.autonomous)e.result=e.lines.at(-1);
 else if(e.family==='social')settleInitiative(s,e,pick,change);
 else if(e.family==='private')agree(s,e,pick,change);
 else settle(L.book,e,j,id,s.world.seed);
 if(e.story?.tone==='温情')L.warmYear=s.season;
 for(const [i,k,by] of e.effects0||[])change(L,s,e,i,k,by);
 delete e.plan;delete e.effects0;
 L.serial++;L.history.push(e);L.stage=null;
 if(pick)L.note=id;
}
