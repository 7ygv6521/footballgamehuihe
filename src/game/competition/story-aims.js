// These targets belong to players. They never change selection or constitute
// an additional promise by the coach. Count only fixtures the player could play.
export function startAim(e,L,s){
 const A=L.people[e.a];
 if(!A||e.c!==L.focus||e.day>95||e.year!==s.season)return;
 const history=L.history.slice(-80).filter(v=>v.aimLog&&v.c===e.c);
 if(history.some(v=>v.a===e.a&&e.year-v.year<2))return;
 const type=e.k==='机会'?'place':e.k==='低谷'?(e.assistReview?'involve':'finish'):null;
 if(!type||history.some(v=>v.aimLog.type===type&&v.year===e.year))return;
 const target=type==='place'?2:1,span=type==='place'?5:3;
 const label=type==='place'?'接下来有资格上的五场里，至少踢两场':type==='involve'?'接下来有资格上的三场里，至少进一球或送出一次助攻':'接下来有资格上的三场里，至少进一球';
 e.aimLog={type,target,span,label,checks:[]};
 (L.aims??=[]).push(e.id);
}
export function checkAims(L,s,c,f,day){
 if(!L.aims?.length)return;
 L.aims=L.aims.filter(id=>{
  const e=L.history[id-1],g=e?.aimLog;
  if(!g||g.status||e.year!==s.season||e.c!==c)return false;
  if(!s.world.clubs[c].shirts.includes(e.a)){g.status='left';g.note='球员已离队。';return false}
  if(e.day>=day||!L.elig?.[e.a]||g.checks.some(r=>r.id===f.id))return true;
  const line=f.lineups[c].find(r=>r[0]===e.a);
  const hit=!!line&&(g.type==='place'||line[1]>0||g.type==='involve'&&line[2]>0);
  g.checks.push({id:f.id,day,played:!!line,hit});
  const got=g.checks.filter(r=>r.hit).length;
  if(got<g.target&&g.checks.length<g.span)return true;
  g.status=got>=g.target?'met':'missed';g.day=day;
  const played=g.checks.filter(r=>r.played).length;
  g.note=g.type==='place'?'有资格上场的前'+g.checks.length+'场里，实际出场'+played+'次。':
   '有资格上场的前'+g.checks.length+'场里，出场'+played+'次，'+(hit?(line[1]?'进了球。':'送出了助攻。'):g.type==='finish'?'没进球。':'没有进球或助攻。');
  return false;
 });
}
export function finishAims(L){
 for(const id of L.aims||[]){
  const g=L.history[id-1]?.aimLog;
  if(g&&!g.status){g.status='ended';g.note='赛季结束，可参赛场次不足。'}
 }
 L.aims=[];
}
