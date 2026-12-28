import {compareApproach} from '../open-play.js';
export function createSlotPlanner(runtime){
function chooseAutoAction(side){
 if(runtime.state.event)return;let prep=runtime.v434PrepareState();const rules=runtime.v415Rules();
 if(rules.ballState==='dead'&&!runtime.validRestart(rules.pending)){
  runtime.recoverDeadBall(prep?.restart,'死球缺少有效重开信息');prep=null;
 }
 if(!prep&&rules.pending)runtime.beforeRestart?.();
 if(!prep&&rules.pending&&runtime.PHASE_CONFIG[rules.pending.kind])prep=runtime.v434OpenPreparation(rules.pending.kind,runtime.v434Taker(rules.pending),rules.pending);
 if(!prep&&runtime.state.carrier&&runtime.isGoalkeeper(runtime.state.carrier)&&runtime.state.keeperBallMode==='hands'&&runtime.state.v434KeeperReady!==runtime.state.carrier&&!rules.pending){if(runtime.tryQuickKeeperRelease(runtime.state.carrier))return;prep=runtime.v434OpenPreparation('keeper_hold',runtime.state.carrier);}
 if(prep){if(prep.completed<prep.total)return runtime.v434BeginPreparation(prep);runtime.state.v434Preparation=null;if(prep.kind==='keeper_hold'){runtime.state.v434KeeperReady=prep.holder;runtime.state.keeperBallMode='hands';return runtime.distributeHeldBall(prep.holder);}else prep.restart.v434PreparedRounds=prep.completed;}
 runtime.v429CommitTuning();runtime.v424CommitChemistry();runtime.v422PossessionBoundary();
 if(!rules.pending&&runtime.tryRoutine?.())return;
 if(!runtime.state.carrier&&!rules.pending&&!runtime.state.pendingAerial){
  const point={x:runtime.state.ball.tx,y:runtime.state.ball.ty};
  // In open play the preceding contact test already decided that nobody
  // controls this ball. Always show the resulting approach, even within a cell.
  if(!runtime.continuousPitch){
   const occupant=runtime.teams.flat().find(p=>runtime.v46CellEqual(runtime.playerPoint(p),point));
   if(occupant){runtime.setPossession(occupant);return chooseAutoAction(occupant.side);}
  }
  const pool=runtime.teams.flat().filter(p=>!runtime.isGoalkeeper(p)||runtime.inGridPenaltyArea(p.side,point))
    .map(p=>({p,gap:runtime.continuousPitch?runtime.pitchDistance(runtime.playerPoint(p),point):
       runtime.cellDistance(runtime.cellOf(runtime.playerPoint(p)),runtime.cellOf(point))}))
    .sort((a,b)=>runtime.continuousPitch?compareApproach(a.gap,b.gap,a.p,b.p):a.gap-b.gap||runtime.dist(runtime.playerPoint(a.p),point)-runtime.dist(runtime.playerPoint(b.p),point));
  const actor=pool[0]?.p;
  if(actor)return runtime.beginEvent({side:actor.side,actor,type:'scramble',target:point,result:{},
    description:runtime.nameOf(actor)+'接近松球；双方各派一人追球',
    decision:{type:'loose-ball-recovery',reason:runtime.continuousPitch?'双方按场上距离各选一人，到达时间决定先后':'双方各选最近的合法追球者；单次最多跑两格，已规划的到达时间决定能否争球',abilitiesAffectChoice:false}});
 }

 runtime.v429CommitTuning();runtime.v424CommitChemistry();runtime.v422PossessionBoundary();
 if(rules.pending||runtime.state.pendingAerial){
  runtime.state.v419NextIntent=null;
  if(rules.pending)return runtime.v415RestartAction(rules.pending);
  const pending=runtime.state.pendingAerial;runtime.state.specialAerialPoint=pending.contactPoint;runtime.state.pendingAerial=null;const layoff=runtime.v445AerialChoice(pending);if(layoff){delete runtime.state.specialAerialPoint;return runtime.beginEvent(layoff);}
  const result=runtime.beginEvent({side:pending.attackSide,actor:pending.receiver,type:'shoot',target:runtime.chooseShotTarget(pending.attackSide),description:runtime.nameOf(pending.receiver)+'迎接高球',result:{aerial:pending},decision:{type:'charged-aerial-contact',sourceEventId:pending.sourceEventId,actionSlot:runtime.state.actionsInRound+1,reason:'高球后的空中接触占正常槽；守方同次争顶、封堵与扑救'}});delete runtime.state.specialAerialPoint;return result;
 }
 runtime.state.pendingShot=null;
 if(!runtime.state.carrier)throw Error('没有可用控球者或松球参与者');
 const actor=runtime.state.carrier,pending=runtime.state.v419NextIntent;runtime.state.v419NextIntent=null;runtime.state.pendingRandomDraws.length=0;
 const selection=pending?.actor===actor?pending.selection:runtime.v419Select(actor);
 return runtime.v419StartIntent(actor,selection);
}
return {chooseAutoAction};
}
