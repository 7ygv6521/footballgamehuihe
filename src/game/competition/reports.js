import {personId} from './world.js';
// Match numbers only cross this boundary once. Store who actually played and the shirt on the day.
export function appearances(game,ids){
 const out={},state=game.state;
 for(const [side,club] of ids.entries()){
  const shirt=new Set(game.teams[side].map(p=>p.num));
  for(const p of state.rules?.sentOff||[])if(p.side===side)shirt.add(p.number??p.num);
  for(const [team,n] of state.careerChanges||[])if(team===side)shirt.add(n);
  out[club]=Object.fromEntries([...shirt].filter(Boolean).map(n=>[n,[0,0]]));
 }
 const score=[0,0];let pass;
 for(const e of state.actionHistory||[]){
  const side=e.side,num=e.actorProfile?.number,team=out[ids[side]];
  if(e.scoreAfter){
   for(let t=0;t<2;t++){
    if(e.scoreAfter[t]>score[t]&&side===t&&team?.[num]){
     team[num][0]++;
     if(pass?.side===t&&pass.to===e.actor&&pass.num!==num&&team[pass.num])team[pass.num][1]++;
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
  table:rows,matches,stats,news:s.news.filter(n=>n.c===s.club),decisions:s.inbox.filter(m=>m.answer).map(m=>[m.title,m.answer]),coaches:s.world.clubs.map(t=>t.boss),balances:s.world.clubs.map(t=>t.balance)};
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
    const n=e.side===t&&Number.isInteger(e.actorProfile?.number)?e.actorProfile.number:null;
    goals.push([e.round||0,ids[t],n,e.scoreAfter[home],e.scoreAfter[1-home]]);
   }
   score[t]=e.scoreAfter[t];
  }
 }
 return {goals,counts:[counts[home],counts[1-home]]};
}
