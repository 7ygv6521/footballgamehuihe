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
export function archive(s,rows,champion){
 const stats=Object.entries(s.stats).flatMap(([id,v])=>Object.entries(v.teams).map(([c,t])=>[id,+c,t.no,t.games,t.goals,t.assists]));
 const matches=s.weeks.flatMap(w=>w.games.filter(g=>g.result).map(g=>[g.id,g.home,g.away,g.result.home,g.result.away,g.result.penaltyWinner??null]));
 return {season:s.season,rank:rows.findIndex(t=>t.club===s.club)+1,league:rows[0].club,cup:champion,best:s.best,
  table:rows,matches,stats,news:s.news.filter(n=>n.c===s.club),decisions:s.inbox.filter(m=>m.answer).map(m=>[m.title,m.answer]),coaches:s.world.clubs.map(t=>s.world.changes?.find(e=>e.season===s.season&&e.c===t.id)?.prior||t.boss),balances:s.world.clubs.map(t=>t.balance)};
}

// Compact, screen-independent record. Preserves scorer permanent UID and shirt number worn on the day.
export function matchReport(game,ids,f){
 const goals=[],counts=[[0,0,0],[0,0,0]],score=[0,0];
 const home=ids.indexOf(f.home);
 for(const e of game.state?.actionHistory||[]){
  const i=['shoot','carry','pass'].indexOf(e.action);
  if(i>=0&&counts[e.side])counts[e.side][i]++;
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
 return {goals,counts:[counts[home],counts[1-home]]};
}
