import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
// Nominal responsibility, present location and the ball are separate inputs.
// Team-relative coordinates rotate both axes for the opposite attacking direction.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lane=y=>y<80.3636363636364/3?'left':y>160.727272727273/3?'right':'center';
const labels={back:'后场',middle:'中场',front:'前场',left:'左',center:'中',right:'右'};
export function positionResponsibility(p){
 const side=p.side,depth=x=>side===0?x:116.052631578947-x,lateral=y=>side===0?y:80.3636363636364-y;
 const home={depth:depth(Number.isFinite(p.hx)?p.hx:p.x),lateral:lateral(Number.isFinite(p.hy)?p.hy:p.y)};
 const role=p.role||'',band=role.includes('门将')?'keeper':role.includes('锋')?'front':/后腰|中场|前腰|前卫|翼卫/.test(role)?'middle':/后卫|中卫/.test(role)?'back':home.depth<38.6842105263158?'back':home.depth<77.3684210526316?'middle':'front';
 const homeLane=lane(home.lateral);
 return {band,lane:homeLane,label:(labels[band]||'门将')+labels[homeLane],home,current:{depth:depth(p.x),lateral:lateral(p.y),lane:lane(lateral(p.y))},source:'formation-role-and-home-position'};
}
export function responsibilityContext(p,players){
 const base=positionResponsibility(p),exchanged=base.current.lane!==base.lane&&players.find(q=>{
  if(q.id===p.id||q.side!==p.side)return false;const other=positionResponsibility(q);
  return other.band===base.band&&other.lane===base.current.lane&&other.current.lane===base.lane;
 });
 return {...base,effectiveLane:exchanged?base.current.lane:base.lane,exchangeWith:exchanged?.id||null};
}
export function responsibilityTargets(p,slot,ball,region,settings){
 const base=slot.targets,kind=slot.kind;
 if(!settings.enabled||!['FORWARD_RUN','SUPPORT'].includes(kind)||slot.extra.crossingRun||kind==='SUPPORT'&&slot.purpose!=='between-lines')return base;
 const anchor=region.exchangeWith?region.current.lateral:region.home.lateral;
 const ballLateral=p.side===0?ball.y:80.3636363636364-ball.y;
 // Weak side narrows moderately; it does not follow the ball across the pitch.
 const y=clamp(anchor+clamp(ballLateral-40.1818181818182,-22,22)*settings.ballShift,80.3636363636364/(2*PITCH_ROWS),80.3636363636364-80.3636363636364/(2*PITCH_ROWS)),worldY=p.side===0?y:80.3636363636364-y;
 const out=[...base,...base.map(t=>({x:t.x,y:Math.round(worldY/(80.3636363636364/PITCH_ROWS)-.5)*(80.3636363636364/PITCH_ROWS)+80.3636363636364/(2*PITCH_ROWS)}))];
 return [...new Map(out.map(t=>[t.x.toFixed(2)+','+t.y.toFixed(2),t])).values()];
}
export function responsibilityScore(p,slot,target,region,{attacking,emergency,ball,effPrefs=null},settings){
 if(!settings.enabled)return {total:0,bandBonus:0,laneCost:0,relaxed:false};
 const targetLane=lane(p.side===0?target.y:80.3636363636364-target.y),nearBall=Math.hypot(p.x-ball.x,p.y-ball.y)<=settings.localHelpRadius;
 const rescue=!attacking&&(emergency||nearBall&&['APPROACH','MARK','COVER'].includes(slot.kind));
 const boxRun=attacking&&!!slot.extra.crossingRun,relaxed=rescue||boxRun;
 const affinity=settings.bandAffinity[region.band]?.[slot.kind]||0;
 let bandBonus=rescue?0:affinity*settings.bandGain;
 const xRun=Number(effPrefs?.xRun)||0,xWidth=Number(effPrefs?.xWidth)||0,xDef=Number(effPrefs?.xDefense)||0;
 if(attacking&&!rescue){
  if(slot.kind==='FORWARD_RUN')bandBonus+=xRun*7;
  else if(slot.kind==='REST_DEFENCE')bandBonus+=(-xRun)*6+(-xDef)*4;
  else if(slot.kind==='SUPPORT')bandBonus+=(-xRun)*4;
 }
 const separation=targetLane===region.effectiveLane?0:targetLane==='center'||region.effectiveLane==='center'?settings.centerTransition:1;
 const cutInside=attacking&&xWidth<-.4&&region.effectiveLane!=='center'&&targetLane==='center';
 const widthDiscount=cutInside?clamp(1+xWidth*.42,.15,1):1;
 const laneCost=separation*settings.laneCost*(relaxed?settings.exceptionMultiplier:1)*widthDiscount;
 return {total:bandBonus-laneCost,bandBonus,laneCost,targetLane,relaxed,reason:rescue?'附近救险或紧急防守优先':boxRun?'传中抢点允许离开原通道':cutInside?'个人偏好内切进入肋部与中路走廊':region.exchangeWith?'队友已经互换通道，保留临时换位':'按主要责任区域选择职责与跑位通道'};
}
