import {personId,shirtOf} from './world.js';
const validShirt=n=>Number.isInteger(n)&&n>=1&&n<=99;
function scorer(e,t){
 const n=e.actorProfile?.number;
 if(e.side===t&&validShirt(n))return [t,n,'goal'];
 const last=e.rules?.lastTouch;
 const confirmed=e.rules?.verdict?.kind==='goal'&&e.rules.verdict.side===t;
 if(confirmed&&last?.side===t&&validShirt(last.num))return [t,last.num,'goal'];
 if(confirmed&&last?.side===1-t&&validShirt(last.num))return [1-t,last.num,'own'];
 return [t,null,'unknown'];
}
function uidFor(game,side,num){
 const mapped=game.state?.matchRoster?.[side]?.[num];
 if(mapped)return mapped;
 const found=[...(game.teams?.[side]||[]),...(game.benches?.[side]||[])].find(p=>p.num===num);
 return found?.entityId||null;
}
// Match numbers only cross this boundary once. Store who actually played (permanent UID) and the shirt on the day.
export function appearances(game,ids){
 const out={},state=game.state;
 const ensure=(side,club,num)=>{
  if(!validShirt(num)||!out[club])return null;
  const uid=uidFor(game,side,num);
  if(!uid)return null;
  out[club][uid]??=[0,0,num];
  return uid;
 };
 for(const [side,club] of ids.entries()){
  out[club]={};
  for(const p of game.teams[side])ensure(side,club,p.num);
  for(const p of state.rules?.sentOff||[])if(p.side===side)ensure(side,club,p.number??p.num);
  for(const [team,n] of state.careerChanges||[])if(team===side)ensure(side,club,n);
 }
 for(const e of state.actionHistory||[]){
  const n=e.actorProfile?.number;
  if(ids[e.side]!=null&&validShirt(n))ensure(e.side,ids[e.side],n);
 }
 const score=[0,0];let pass;
 for(const e of state.actionHistory||[]){
  const side=e.side,num=e.actorProfile?.number;
  if(e.scoreAfter){
   for(let t=0;t<2;t++){
    if(e.scoreAfter[t]>score[t]){
     const [,shooterNum,kind]=scorer(e,t);
     if(kind==='goal'&&validShirt(shooterNum)){
      const shooterId=ensure(t,ids[t],shooterNum);
      if(shooterId){
       out[ids[t]][shooterId][0]++;
       if(side===t&&pass?.side===t&&pass.to===e.actor&&pass.num!==shooterNum){
        const passId=uidFor(game,t,pass.num);
        if(passId&&passId!==shooterId&&out[ids[t]][passId])out[ids[t]][passId][1]++;
       }
      }
     }
    }
    score[t]=e.scoreAfter[t];
   }
  }
  if(e.action==='pass'){
   const to=e.passControl?.actualOwner||e.result?.receiver;
   pass=to&&!e.passControl?.initialReceptionFailed?{side,num,to}:null;
  }else if(e.action==='shoot'||side!==pass?.side||pass?.to!==e.actor)pass=null;
 }
 return out;
}
export function enterStats(s,f,result){
 for(const [c,rows] of Object.entries(result.appearances||{})){
  if(![f.home,f.away].includes(+c))continue;
  for(const [key,[goals,assists,shirtOnDay]] of Object.entries(rows)){
   const uid=personId(s,+c,key);if(!uid)continue;
   const no=validShirt(shirtOnDay)?shirtOnDay:(shirtOf(s,+c,uid)||Number(key)||1);
   const row=s.stats[uid]??={games:0,goals:0,assists:0,teams:{}};
   const stint=row.teams[c]??={games:0,goals:0,assists:0,no};
   stint.no=no;
   for(const item of [row,stint]){item.games++;item.goals+=goals;item.assists+=assists}
  }
 }
}
export function archive(s,rows,champion,allTables=null){
 const myDiv=s.world.clubs[s.club]?.div??0;
 const myDivSet=new Set(s.world.clubs.filter(t=>(t.div??0)===myDiv).map(t=>t.id));
 const stats=Object.entries(s.stats).flatMap(([id,v])=>Object.entries(v.teams)
  .filter(([c])=>myDivSet.has(+c)||+c===s.club)
  .map(([c,t])=>[id,+c,t.no,t.games,t.goals,t.assists]));
 const matches=s.weeks.flatMap(w=>w.games.filter(g=>g.result).map(g=>[g.id,g.home,g.away,g.result.home,g.result.away,g.result.penaltyWinner??null]));
 const tables=Array.isArray(allTables)&&allTables.length===3?allTables.map(tb=>tb.map(r=>({club:r.club,pts:r.pts,gf:r.gf,ga:r.ga}))):null;
 return {
  season:s.season,div:myDiv,rank:rows.findIndex(t=>t.club===s.club)+1,league:rows[0].club,cup:champion,best:s.best,
  champs:tables?tables.map(tb=>tb[0]?.club??0):[rows[0].club],
  movements:s.seasonMovements||null,
  awards:(s.seasonAwards||[]).map(a=>({...a})),
  bestXI:(s.seasonBestXI||[]).map(x=>({...x})),
  table:rows,
  ...(tables?{tables}:{}),
  matches,stats,
  news:s.news.filter(n=>n.c===s.club).slice(0,20),
  decisions:s.inbox.filter(m=>m.answer).map(m=>[m.title,m.answer]),
  coaches:s.world.clubs.map(t=>s.world.changes?.find(e=>e.season===s.season&&e.c===t.id)?.prior||t.boss),
  balances:s.world.clubs.map(t=>t.balance),
 };
}

// Compact, screen-independent record. Preserves scorer permanent UID and shirt number worn on the day.
export function matchReport(game,ids,f){
 const goals=[],counts=[[0,0,0],[0,0,0]],score=[0,0];
 const onTarget=[0,0],passOk=[0,0];
 const home=ids.indexOf(f.home);
 for(const e of game.state?.actionHistory||[]){
  const i=['shoot','carry','pass'].indexOf(e.action);
  if(i>=0&&counts[e.side])counts[e.side][i]++;
  if(e.action==='shoot'&&onTarget[e.side]!=null&&(e.result?.shotAccuracy==='on_target'||['goal','saved'].includes(e.result?.outcome)))onTarget[e.side]++;
  if(e.action==='pass'&&passOk[e.side]!=null&&e.passControl?.actualOwner&&!e.passControl?.initialReceptionFailed)passOk[e.side]++;
  if(!e.scoreAfter)continue;
  for(let t=0;t<2;t++){
   if(e.scoreAfter[t]>score[t]){
    const [actorSide,n,kind]=scorer(e,t);
    const uid=validShirt(n)?uidFor(game,actorSide,n):null;
    goals.push([e.round||0,ids[t],uid,e.scoreAfter[home],e.scoreAfter[1-home],kind,validShirt(n)?n:null]);
   }
   score[t]=e.scoreAfter[t];
  }
 }
 const metrics=[0,1].map(side=>{
  const team=game.teams?.[side]||[];
  let tired=0,cold=0,hot=0;
  for(const p of team){
   if((p.currentStamina??100)<=45)tired++;
   const tier=Number(p.formTier)||0;
   if(tier<=-1)cold++;
   if(tier>=1)hot++;
  }
  const subs=Number(game.state?.subsUsed?.[side]||0);
  return [onTarget[side],passOk[side],tired,cold,hot,subs];
 });
 const out={goals,counts:[counts[home],counts[1-home]],metrics:[metrics[home],metrics[1-home]]};
 if(game.state?.isHumanCoached&&typeof game.getCoachingReview==='function'){
  const rev=game.getCoachingReview();
  if(rev?.notes?.length)out.coachNotes=rev.notes.slice(0,3).map(t=>String(t).replaceAll('<','‹').replaceAll('>','›').slice(0,170));
  if(rev?.turnaround)out.turnaround=1;
 }
 return out;
}

export function matchDiagnosis(s,f,clubId=s.club){
 if(!f?.result||!f.report)return {lines:[],pills:[]};
 const idx=f.home===clubId?0:f.away===clubId?1:-1;
 if(idx<0)return {lines:[],pills:[]};
 const oppIdx=1-idx;
 const gf=idx===0?f.result.home:f.result.away;
 const ga=idx===0?f.result.away:f.result.home;
 const c=f.report.counts?.[idx]||[0,0,0];
 const oc=f.report.counts?.[oppIdx]||[0,0,0];
 const m=f.report.metrics?.[idx]||null;
 const shots=c[0]||0,passes=c[2]||0,oppShots=oc[0]||0;
 const [onTarget,passOk,tired,cold,hot,subs]=m||[0,0,0,0,0,0];
 const passPct=passes>0&&m?Math.round(passOk*100/passes):null;
 const h2Conceded=(f.report.goals||[]).filter(([r,side])=>r>40&&side!==clubId).length;
 const lines=[];
 if(m&&tired>=3&&h2Conceded>=1){
  lines.push(`下半场体能吃紧（终场 ${tired} 人体能 ≤45%），40 回合后丢了 ${h2Conceded} 球；建议下轮适度轮换或更早换人。`);
 }else if(m&&tired>=4){
  lines.push(`全队消耗偏大（终场 ${tired} 人体能 ≤45%），下轮注意检查体能与替补轮换。`);
 }
 if(shots>=9&&gf<=1&&shots>=oppShots+3){
  lines.push(`场面占优但转化偏低（${shots} 次射门仅进 ${gf} 球${m?`，射正 ${onTarget} 次`:''}），可调整进攻方向或启用射门/精神更高的前锋。`);
 }else if(oppShots>=shots+5&&ga>=2){
  lines.push(`防线承压过重（被对手轰出 ${oppShots} 脚射门、丢 ${ga} 球），建议改稳守/反击阵型或补强防守位。`);
 }
 if(m&&cold>=2&&gf<=ga&&lines.length<2){
  lines.push(`终场有 ${cold} 名场上球员状态低迷（↓/↓↓），逆风下执行打折，遇强敌建议多用高精神球员或半场及时换人。`);
 }else if(m&&hot>=2&&gf>ga&&lines.length<2){
  lines.push(`全队士气在线（${hot} 人状态火热 ↑/↑↑），乘势连胜更容易把主力状态延续到下轮。`);
 }
 if(!lines.length){
  if(passPct!==null&&passes>=12&&passPct<65){
   lines.push(`出球受阻（传球成功率仅 ${passPct}%），建议降低冒险度或调整进攻通道避开对手强侧。`);
  }else if(gf>ga){
   lines.push(`攻防节奏把控稳健（射门 ${shots}–${oppShots}${passPct!==null?`，传球成功率 ${passPct}%`:''}），保持当前阵型框架即可。`);
  }else if(gf===ga){
   lines.push(`双方势均力敌（射门 ${shots}–${oppShots}${passPct!==null?`，传球成功率 ${passPct}%`:''}），微调边路主攻或下半场冲刺换人有望破局。`);
  }else{
   lines.push(`整体机会略处下风（射门 ${shots}–${oppShots}${passPct!==null?`，传球成功率 ${passPct}%`:''}），赛前可针对对手弱侧调整阵型与战术指令。`);
  }
 }
 if(m&&subs===0&&tired>=2&&lines.length<2){
  lines.push('本场未动用换人名额，体能下滑阶段可善用 5 个换人名额提速。');
 }
 const pills=[m?`射门 ${shots}（正 ${onTarget}）`:`射门 ${shots}`];
 if(passPct!==null)pills.push(`传球 ${passPct}%`);
 if(m){
  pills.push(`换人 ${subs}`);
  if(tired>0)pills.push(`疲惫 ${tired}人`);
  if(cold>0)pills.push(`低迷 ${cold}人`);
 }
 if(clubId===s.club&&f.report?.coachNotes?.length){
  const merged=[...f.report.coachNotes];
  if(merged.length<3&&lines.length)merged.push(lines[0]);
  return {lines:merged.slice(0,3),pills:['★ 本场执教手笔',...pills]};
 }
 return {lines:lines.slice(0,2),pills};
}
