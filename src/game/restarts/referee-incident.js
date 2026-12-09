const isSide=side=>side===0||side===1;
const finitePoint=p=>!!p&&Number.isFinite(p.x)&&Number.isFinite(p.y);
const kinds=new Set(['kickoff','goal_kick','corner','throw_in','direct_free','penalty']);

export function validRestart(r){
 return !!r&&isSide(r.side)&&finitePoint(r.point)&&kinds.has(r.kind);
}

// A caution belongs to the technical area. Restart ownership is independent.
export function recoverRestart({state,rules,award,random,log,width,height,existing,reason}){
 const prior=state.actionHistory.at(-1);
 const attack=[state.v530AttackSeries?.side,state.carrier?.side,state.possession,prior?.side,rules.lastTouch?.side].find(isSide);
 const defending=isSide(attack)?1-attack:(isSide(state.nextSide)?state.nextSide:0);
 const point=finitePoint(state.ball)?state.ball:{x:width/2,y:height/2};
 const restart=validRestart(existing)?{...existing}:{kind:'direct_free',side:defending,point:{
  x:Math.min(width-.12,Math.max(.12,point.x)),y:Math.min(height-.12,Math.max(.12,point.y))}};
 const repeated=restart.coachIncident;
 if(!repeated){
  const coach=random('裁判兜底：领黄牌教练')<.5?0:1;
  const incident={round:state.round,slot:state.actionsInRound+1,coach,card:'yellow',restart:restart.kind,restartSide:restart.side,point:{...restart.point},reason};
  (rules.coachCautions??=[]).push(incident);restart.coachIncident=incident;
  log('场上突发情况，裁判向'+(coach===0?'我方':'对方')+'教练出示黄牌，由'+(restart.side===0?'我方':'对方')+'恢复比赛。');
 }
 state.v434Preparation=null;state.v419NextIntent=null;state.nextSide=restart.side;
 award(restart,reason);return rules.pending;
}
