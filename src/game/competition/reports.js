import {personId} from './world.js';
function scorer(e,t){
 const n=e.actorProfile?.number;
 if(e.side===t&&Number.isInteger(n)&&n>=1&&n<=16)return [t,n,'goal'];
 const last=e.rules?.lastTouch;
 const confirmed=e.rules?.verdict?.kind==='goal'&&e.rules.verdict.side===t;
 if(confirmed&&last?.side===t&&Number.isInteger(last.num)&&last.num>=1&&last.num<=16)return [t,last.num,'goal'];
 if(confirmed&&last?.side===1-t&&Number.isInteger(last.num)&&last.num>=1&&last.num<=16)return [1-t,last.num,'own'];
 return [t,null,'unknown'];
}
// Match numbers only cross this boundary once. Store who actually played and the shirt on the day.
export function appearances(game,ids){
 const out={},state=game.state;
 for(const [side,club] of ids.entries()){
  const shirt=new Set(game.teams[side].map(p=>p.num));
  for(const p of state.rules?.sentOff||[])if(p.side===side)shirt.add(p.number??p.num);
  for(const [team,n] of state.careerChanges||[])if(team===side)shirt.add(n);
  out[club]=Object.fromEntries([...shirt].filter(Boolean).map(n=>[n,[0,0]]));
 }
 // An actor in a completed event actually appeared, even if the final roster
 // no longer contains them and an older substitution log omitted the exit.
 for(const e of state.actionHistory||[]){
  const n=e.actorProfile?.number;
  if(out[ids[e.side]]&&Number.isInteger(n)&&n>=1&&n<=16)out[ids[e.side]][n]??=[0,0];
 }
 const score=[0,0];let pass;
 for(const e of state.actionHistory||[]){
  const side=e.side,num=e.actorProfile?.number;
  if(e.scoreAfter){
   for(let t=0;t<2;t++){
    if(e.scoreAfter[t]>score[t]){
     const [,shooter,kind]=scorer(e,t);
     if(kind==='goal'){
      const scored=out[ids[t]];
      (scored[shooter]??=[0,0])[0]++;
      if(side===t&&pass?.side===t&&pass.to===e.actor&&pass.num!==shooter&&scored[pass.num])scored[pass.num][1]++;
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
  for(const [shirt,[goals,assists]] of Object.entries(rows)){
   const uid=personId(s,+c,+shirt);if(!uid)continue;
   const row=s.stats[uid]??={games:0,goals:0,assists:0,teams:{}};
   const stint=row.teams[c]??={games:0,goals:0,assists:0,no:+shirt};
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

// Compact, screen-independent record. Keep event rounds as-is, including stoppages,
// rather than inventing minute stamps from a rounded display clock.
export function matchReport(game,ids,f){
 const goals=[],counts=[[0,0,0],[0,0,0]],score=[0,0];
 const home=ids.indexOf(f.home);
 for(const e of game.state?.actionHistory||[]){
  const i=['shoot','carry','pass'].indexOf(e.action);
  if(i>=0&&counts[e.side])counts[e.side][i]++;
  if(!e.scoreAfter)continue;
  for(let t=0;t<2;t++){
   if(e.scoreAfter[t]>score[t]){
    const [actor,n,kind]=scorer(e,t);
    goals.push([e.round||0,ids[t],n,e.scoreAfter[home],e.scoreAfter[1-home],kind,ids[actor]]);
   }
   score[t]=e.scoreAfter[t];
  }
 }
 return {goals,counts:[counts[home],counts[1-home]]};
}
