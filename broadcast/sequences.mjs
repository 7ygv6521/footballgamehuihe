// Cut on an ownership change or a discontinuity. Keep every attempt, also
// recording attempts immediately following a rebound or the half-time break.
export function sequences({events,seed}){
 const out=[];
 for(let j=0;j<events.length;j++){
  const a=events[j];
  if(a.type!=='shoot'&&a.scoreAfter.every((v,k)=>v===a.score[k]))continue;
  let start=j, end=j;
  const sameRoster=b=>b&&Object.keys(a.squad).join()===Object.keys(b.squad).join();
  const valid=b=>sameRoster(b)&&b.index+1===events[b.offset+1]?.index&&b.side===a.side&&
    b.actor&&b.next&&b.next===events[b.offset+1].actor&&
    (b.type==='pass'&&b.curve||b.type==='carry'&&b.actor===b.next)&&b.score.join()===b.scoreAfter.join();
  while(start>0&&start>j-6&&valid(events[start-1]))start--;
  const scored=a.score.findIndex((x,i)=>a.scoreAfter[i]>x);
  const next=events[j+2];
  if(scored>=0&&events[j+1]?.type==='preparation'&&sameRoster(next)&&next.type==='pass'&&next.curve&&next.actor&&next.next&&a.index+2===next.index&&next.side!==scored&&Math.hypot(next.start[0]-52.5,next.start[1]-34)<1.5)end=j+2;
  const list=events.slice(start,end+1).map(({squad,...b})=>b);
  out.push({seed,begin:start,shot:a.index,end:events[end].index,squad:a.squad,list,title:'比赛 '+seed+' · '+a.index})
 }
 return out
}
export function outcome(a){
 if(a.scoreAfter.some((x,j)=>x>a.score[j]))return 'goal';
 if(a.actual===false)return 'duel';
 if(a.outcome==='saved')return a.caught?'caught':'parried';
 if(a.origin==='saved')return 'parried';
 return a.outcome||'loose'
}
