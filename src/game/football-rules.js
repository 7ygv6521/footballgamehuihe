import {BALANCE} from './config/balance-config.js';
// Pure simplified rules. No RNG, rendering or possession mutation.
export const RULES_VERSION='v4.15-core-rules';
export const RESTART_NAMES={kickoff:'中圈开球',throw_in:'界外球',goal_kick:'球门球',corner:'角球',direct_free:'直接任意球',indirect_free:'直接任意球',penalty:'点球'};
export const BALL_RADIUS=.11;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function wholeBallBoundary(p,{length=116.052631578947,width=80.3636363636364,radius=BALL_RADIUS}={}){
 if(p.x < -radius)return 'left';if(p.x>length+radius)return 'right';
 if(p.y < -radius)return 'top';if(p.y>width+radius)return 'bottom';return null;
}
// Earliest full crossing, including a curved route that exits then returns.
export function firstWholeCrossing(points,options={}){
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],boundary=wholeBallBoundary(b,options);if(!boundary)continue;
  let lo=0,hi=1;for(let n=0;n<32;n++){const q=(lo+hi)/2,p={x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q};if(wholeBallBoundary(p,options))hi=q;else lo=q;}
  const q=hi,p={x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q,z:(a.z||0)+((b.z||0)-(a.z||0))*q};
  return {...p,boundary,t:(a.t??(i-1)/(points.length-1))+((b.t??i/(points.length-1))-(a.t??(i-1)/(points.length-1)))*q};
 }
 return null;
}
export function boundaryRestart(cross,lastTouch,{length=116.052631578947,width=80.3636363636364,radius=BALL_RADIUS,goalWidth=7.32,goalHeight=2.44}={}){
 if(!cross)return null;
 const lastSide=lastTouch?.side??0;
 if(['top','bottom'].includes(cross.boundary))return {kind:'throw_in',side:1-lastSide,point:{x:clamp(cross.x,.2,length-.2),y:cross.boundary==='top'?0:width},cross};
 const defendingSide=cross.boundary==='left'?0:1,goalSide=1-defendingSide;
 if(Math.abs(cross.y-width/2)+radius<=goalWidth/2&&(cross.z||0)+radius<=goalHeight)return {kind:'goal',side:goalSide,point:{x:cross.boundary==='left'?0:length,y:cross.y},cross};
 if(lastSide===defendingSide)return {kind:'corner',side:goalSide,point:{x:cross.boundary==='left'?0:length,y:cross.y<width/2?0:width},cross};
 const gkY=cross.y<width/2-.5?34.0:cross.y>width/2+.5?46.3636363636364:width/2;
 return {kind:'goal_kick',side:defendingSide,point:{x:defendingSide===0?5.8:length-5.8,y:gkY},cross};
}
export function offsideSnapshot(side,ball,attackers,opponents,{length=116.052631578947,exempt=false}={}){
 const dir=side===0?1:-1,sorted=opponents.map(p=>dir*p.x).sort((a,b)=>b-a),secondLast=sorted[1]??(side===0?length:0),ballLine=dir*ball.x;
 return {side,ball:{...ball},secondLastX:secondLast/dir,exempt,players:attackers.map(p=>({...p,offside:!exempt&&dir*(p.x-length/2)>1e-5&&dir*p.x>ballLine+1e-5&&dir*p.x>secondLast+1e-5}))};
}
export function combinedFoulRisk({pressing=5,awareness=5,stamina=100,slide=false,late=false,behind=false,wonBall=false}={}){
 const standing=clamp(BALANCE.rules.foul.base+(10-pressing)*BALANCE.rules.foul.pressing+(10-awareness)*BALANCE.rules.foul.awareness+(100-stamina)*BALANCE.rules.foul.stamina+(late?BALANCE.rules.foul.late:0)+(behind?BALANCE.rules.foul.behind:0)-(wonBall?BALANCE.rules.foul.wonBallDiscount:0),BALANCE.rules.foul.min,BALANCE.rules.foul.max);
 return slide?Math.min(1,standing+BALANCE.rules.foul.slide):standing;
}
export function classifyCombinedFoul({roll,chance,inOwnPenaltyArea=false,dogso=false,promising=false,attemptBall=true}={}){
 if(!(roll<chance))return {foul:false};
 const severity=roll/Math.max(.00001,chance),violent=severity<BALANCE.rules.card.excessive,reckless=severity<BALANCE.rules.card.reckless;
 const card=violent||dogso&&(!inOwnPenaltyArea||!attemptBall)?'red':reckless||dogso||promising?'yellow':null;
 return {foul:true,category:'body_contact',severity:violent?'excessive':reckless?'reckless':'careless',card,restart:inOwnPenaltyArea?'penalty':'direct_free',dogso,promising};
}
export function cardResult(yellows,card){const next=yellows+(card==='yellow'?1:0);return {yellows:next,sentOff:card==='red'||next>=2,reason:card==='red'?'直接红牌':next>=2?'两黄变红':null};}
export function restartExemptsOffside(kind){return ['throw_in','goal_kick','corner'].includes(kind);}
