import {PITCH_COLS,PITCH_ROWS} from '../config/pitch.default.js';
// A formation reset follows a completed three-action possession series.
// Every player confirms an intent; only players with a useful legal target
// become movers. This phase has no ball contest or new attacking action.
export function postSeriesDraws(players,seriesId){
 const fraction=key=>{let hash=2166136261;for(const character of key)hash=Math.imul(hash^character.charCodeAt(0),16777619);return (hash>>>0)/4294967296;};
 return Object.fromEntries(players.flatMap((p,i)=>{const id=`${p.side}-${p.num}`;return [[id,fraction(`${seriesId}:${id}:habit`)],[`task-${i}`,fraction(`${seriesId}:${id}:task`)],[`patch:${id}`,fraction(`${seriesId}:${id}:patch`)]];}));
}
export function postSeriesCandidates({players,owner,tasks,ball,point,cell,cellPoint,performance}){
 const attackingSide=owner.side,ballCell=cell(ball),ballDepth=attackingSide===0?ballCell.col:PITCH_COLS-1-ballCell.col;
 const candidates=[];
 for(const player of players){
  if(player===owner||player.role.includes('门将'))continue;
  const id=`${player.side}-${player.num}`,task=tasks.get(id);
  if(!task?.target||task.kind==='PRIMARY'||task.kind==='STUN')continue;
  const from={...point(player)},origin=cell(from),desired=cell(task.target),perf=performance(player,'run');
  const maxSteps=Math.min(2,perf.maxSteps);
  if(!maxSteps)continue;
  // During possession the back line follows the team as a line, not the
  // unrelated attacking slot that happened to be assigned to one fullback.
  const backlineFollow=player.side===attackingSide&&/后卫|中卫/.test(player.role)&&task.kind!=='MARK';
  if(player.side===attackingSide&&/后卫|中卫/.test(player.role)){
   const home=cell({x:player.hx??from.x,y:player.hy??from.y}),homeDepth=attackingSide===0?home.col:PITCH_COLS-1-home.col;
   const lineDepth=Math.min(Math.floor(PITCH_COLS/2),Math.max(homeDepth,ballDepth-5));
   if(backlineFollow){
    desired.col=attackingSide===0?lineDepth:PITCH_COLS-1-lineDepth;
    desired.row=Math.max(0,Math.min(PITCH_ROWS-1,home.row+Math.max(-1,Math.min(1,ballCell.row-Math.floor(PITCH_ROWS/2)))));
   }else{
    const markDepth=attackingSide===0?desired.col:PITCH_COLS-1-desired.col;
    desired.col=attackingSide===0?Math.min(markDepth,lineDepth):PITCH_COLS-1-Math.min(markDepth,lineDepth);
   }
  }
  desired.col=Math.max(1,Math.min(PITCH_COLS-2,desired.col));desired.row=Math.max(0,Math.min(PITCH_ROWS-1,desired.row));
  const target=cellPoint(desired.col,desired.row),gap=Math.max(Math.abs(origin.col-desired.col),Math.abs(origin.row-desired.row));
  // Duties name a useful region, not an exact cell to chase every three
  // actions. A player already within a small tolerance keeps playing there.
  const ownBallDepth=player.side===0?ballCell.col:PITCH_COLS-1-ballCell.col;
  const urgentDefence=player.side!==attackingSide&&ownBallDepth<=8&&['MARK','COVER','APPROACH','CUT_LANE'].includes(task.kind);
  const kind=backlineFollow?'REST_DEFENCE':task.kind;
  const required=kind==='SUPPORT_WIDE'?1:urgentDefence?2:['FORWARD_RUN','SHAPE'].includes(kind)?4:3;
  if(gap<required)continue;
  candidates.push({id,side:player.side,player,from,maxSteps,gap,required,performance:perf,intent:{...task,kind,purpose:backlineFollow?'post-series-backline-follow':task.purpose,target,protectionAnchor:backlineFollow?ball:task.protectionAnchor,shapeWeight:0.16}});
 }
 return candidates;
}
