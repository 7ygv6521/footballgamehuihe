import {createLife,prepareLife,dayLife,answerLife,reviewLife,closeLife,afterMatch} from './life.js';
import {matchDay,ban,waiting} from './calendar.js';
import {group,friends,roster} from './talent.js';
import {exchange} from './world.js';

const next=s=>s.weeks.find(w=>!w.games.length||w.games.some(f=>f.away!==null&&!f.result));
export function blocked(s){return !!(s.life?.queue?.length||s.life?.note)}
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
  dayLife(L,s,++L.today,L.H,null);
  if(L.queue.length){s.day=L.today;return false}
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
 let watch=[...L.open];
 afterMatch(L,s,c,f,matchDay(w));
 L.badges=watch.filter(id=>!L.open.includes(id));
}
export function endLifeYear(s){
 const L=s.life;if(!L)return;
 const ids=s.world.clubs[s.club].shirts;
 L.badges.push(...L.open);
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
  const protectedIds=new Set(L.open.map(id=>L.history[id-1].a));
  const options=s.plan.starters.filter(slot=>slot!==n&&((n===1||n===16)===(slot===1||slot===16))&&!protectedIds.has(t.shirts[slot-1]));
  const role=num=>group(s.world.people[t.shirts[num-1]]);
  const target=n&&options.find(v=>role(v)===role(n))||options.at(-1);
  return {id:e.id,a:e.a,n,name:L.people[e.a].name,final,out,message,can:can&&!!n&&!out&&!held&&!starter&&!!target,starter,held,left:e.left,target,old:s.world.people[t.shirts[target-1]]?.name};
 });
}
export function fulfil(s,id){
 const q=plans(s).find(p=>p.id===id);
 if(!q?.can)throw Error('请确认阵容及比赛资格');
 if(q.n>16){
  if(s.cover?.length||!exchange(s,s.club,q.n,s.club,q.target))throw Error('请先到球队页调整比赛名单');
 }else s.plan.starters[s.plan.starters.indexOf(q.target)]=q.n;
}
export function validateLife(s){
 const L=s.life;if(!L)return;
 if(!Array.isArray(L.history)||!Array.isArray(L.queue)||!Array.isArray(L.open)||!L.people||!Array.isArray(L.calls)||L.serial!==L.history.length+L.queue.length)throw Error('事件记录不完整');
 if(L.open.some(id=>!L.history[id-1]?.track)||L.history.some((e,i)=>e.id!==i+1||!e.answer||!e.result)||L.queue.some((e,i)=>e.id!==L.history.length+i+1||!Array.isArray(e.choices)||e.choices.length!==3||!e.actors.every(id=>L.people[id])))throw Error('事件进度不完整');
}
