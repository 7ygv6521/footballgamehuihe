export function reboundOrigin(history=[]){
 for(let i=history.length-1;i>=Math.max(0,history.length-4);i--){const e=history[i],r=e.result||{};
  if(e.rules?.verdict)return null;
  if(e.action==='scramble')continue;
  if(e.action!=='shoot')return null;
  if(!((r.outcome==='saved'&&!r.caught)||(r.outcome==='blocked'&&!r.controlled)))return null;
  const keeper=e.positionsBefore?.[1-e.side]?.find(p=>p.role?.includes('门将')||p.num===1);
  return {sourceEventId:e.eventId,side:e.side,keeper:r.outcome==='saved'?(keeper?(keeper.team==='我方'?'我方':'对手')+keeper.num+'号'+keeper.role:null):null};
 }return null;
}
