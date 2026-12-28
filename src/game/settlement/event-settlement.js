import {NORMAL_ACTIONS_PER_ROUND} from '../config/turn-budget.js';
import {COMBINATION_SKILL_LABELS} from '../config/combination-skills.js';
import {inGridPenaltyArea} from '../pitch-zones.js';
export function createEventSettlement(runtime){
function commitLiveOutcome(){
  const event = runtime.state.event;
  if (!event) return;
  const { side, type, result } = event;
  if (type === 'pass') {
    if (result.outcome === 'complete') {
      runtime.setPossession(result.winner || result.receiver);
      runtime.state.passSuccess[side]++;
      runtime.addLog(`${runtime.nameOf(result.winner || result.receiver)}在多人跑位后接到传球。`);
    } else if (result.outcome === 'aerial_pending') {
      runtime.setLooseBall(result.landing);
      runtime.addLog('高球仍在飞行，下一行动接续争顶或凌空，不提前判定接球。');
    } else if (result.outcome === 'intercept') {
      runtime.setPossession(result.intercepter);
      runtime.state.stats[1 - side].interceptions++;
      runtime.addLog(`${runtime.nameOf(result.intercepter)}判断线路并完成拦截！`);
    } else {
      runtime.setLooseBall(result.landing);
      runtime.addLog('传球落入空当，双方开始争抢第二落点。');
    }
  } else if (type === 'duel') {
    // 对抗事件：一次结算，攻守双方的结果一起呈现
    const carrier = result.carrier || event.actor;
    const challenger = result.challenger;
    if (result.outcome === 'won') {
      runtime.setPossession(result.turnoverPlayer||challenger);
      // The attempt was already counted in beginEvent. Success is separate below.
      runtime.addLog(`${runtime.nameOf(challenger)}抢下球权，带离接触位置！`);
    } else if (result.outcome === 'beaten' || result.outcome === 'unreached') {
      runtime.setPossession(carrier);
      runtime.addLog(result.outcome === 'unreached' ? `${runtime.nameOf(challenger)}未能贴身，${runtime.nameOf(carrier)}保住球权。` : `${runtime.nameOf(carrier)}变向晃过${runtime.nameOf(challenger)}，继续推进！`);
    } else {
      runtime.setLooseBall(result.landing);
      runtime.addLog(`${runtime.nameOf(carrier)}与${runtime.nameOf(challenger)}对脚相持，球脱离控制！`);
    }
  } else if (type === 'carry') {
    if (result.outcome === 'tackled') {
      runtime.setPossession(result.turnoverPlayer);
      runtime.addLog(`${runtime.nameOf(result.turnoverPlayer)}利用贴身逼抢断下球权！`);
    } else if (result.outcome === 'loose') {
      runtime.setLooseBall(result.landing);
      runtime.addLog('带球对抗造成球权松动，双方球员争抢！');
    } else {
      runtime.setPossession(event.actor);
      runtime.addLog(`${runtime.nameOf(event.actor)}利用空间完成推进，队友同步前插。`);
    }
  } else if (type === 'tackle') {
    if (result.outcome === 'won') {
      runtime.setPossession(result.turnoverPlayer||event.actor);
      runtime.addLog(`${runtime.nameOf(result.turnoverPlayer||event.actor)}断球成功，防守球员参与改变了球权！`);
    } else if (result.outcome === 'loose') {
      runtime.setLooseBall(result.turnoverSpot);
      runtime.addLog('逼抢令球脱离控制，双方球员冲向第二落点！');
    } else {
      runtime.setPossession(result.opponent);
      runtime.addLog(`${runtime.nameOf(result.opponent)}凭借控球摆脱逼抢。`);
    }
  } else if (type === 'shoot') {
    if (result.outcome === 'goal') {
      const prevA = runtime.state.score[0], prevB = runtime.state.score[1];
      runtime.state.score[side]++;
      const [curA, curB] = runtime.state.score;
      const myBefore = side === 0 ? prevA : prevB, oppBefore = side === 0 ? prevB : prevA;
      const myAfter = side === 0 ? curA : curB, oppAfter = side === 0 ? curB : curA;
      const goalTag = (prevA + prevB === 0) ? '首开纪录'
        : myAfter === oppAfter ? '扳平比分'
        : (myBefore === oppBefore ? '反超领先' : '扩大优势');
      runtime.state.flash = 2.2;
      runtime.state.goalShake = 0.38;
      runtime.state.goalBanner = {
        side,
        num: event.actor?.num || 0,
        scorer: runtime.nameOf(event.actor),
        score: [curA, curB],
        tag: goalTag,
      };
      if (typeof runtime.playCue === 'function') runtime.playCue('goal');
      else runtime.playSfx(runtime.goalSfx);
      runtime.resetAfterGoal(1 - side);
      runtime.addLog(`${runtime.nameOf(event.actor)}射门打正并得分！门将与防守线未能阻止进球。`);
    } else if (result.outcome === 'aerial_defended' || result.outcome === 'aerial_redirected' || result.outcome === 'aerial_missed') {
      runtime.setLooseBall(result.landing);
      runtime.addLog(result.outcome === 'aerial_defended'?'守方赢下空中接触，将球顶离争抢点。':result.outcome==='aerial_redirected'?'进攻队友赢下空中接触，将球顶向后续落点。':'进攻球员未能有效接触来球，球继续落向空当。');
    } else if (result.outcome === 'blocked') {
      runtime.playCue?.('save', { volumeScale: 0.78 });
      if (result.blocker && result.controlled) runtime.setPossession(result.blocker);
      else runtime.setLooseBall(result.landing);
      runtime.addLog(result.controlled?`${runtime.nameOf(result.blocker)}封堵后控制住球。`:result.blocker?`${runtime.nameOf(result.blocker)}封堵射门，球弹向第二落点。`:'射门被封堵，球弹向第二落点。');
    } else if (result.outcome === 'saved') {
      runtime.playCue?.('save');
      runtime.state.stats[1 - side].saves++;
      if (result.caught) {
        runtime.setPossession(runtime.v415RolePlayer(1 - side,0));
        runtime.addLog('射门打正，门将稳稳抱住球。');
      } else {
        runtime.setLooseBall(result.landing);
        runtime.addLog('射门打正，门将扑出！双方立即冲向第二落点。');
      }
    } else {
      runtime.setLooseBall(result.landing);
      runtime.addLog(result.outcome==='high'?'射门打高，球越过横梁后落向边界格。':'射门打偏，球从门柱外侧飞过并落向边界格。');
    }
  } else if (type === 'scramble') {
    if (result.winner) {
      runtime.setPossession(result.winner);
      runtime.addLog(`${runtime.nameOf(result.winner)}从${event.looseArrivals?.length||1}人的共同争抢中获球并带走。`);
    } else {
      runtime.setLooseBall(result.landing);
      runtime.addLog('球仍无人控制，争抢继续。');
    }
  }

  if(event.gridPickup){runtime.setPossession(event.gridPickup.owner);runtime.state.ball.tx=event.gridPickup.finalBall.x;runtime.state.ball.ty=event.gridPickup.finalBall.y;runtime.state.ball.x=runtime.state.ball.tx;runtime.state.ball.y=runtime.state.ball.ty;runtime.addLog(runtime.nameOf(event.gridPickup.owner)+'所在格接到球，直接获得球权并衔接下一行动。');}
  if(result.contactOccurred && event.motion.owner && (event.contact?.challenger===event.motion.owner || event.contact?.helper===event.motion.owner))runtime.state.stats[event.motion.owner.side].tackleWins++;
  for (const p of runtime.teams.flat()) { p.x=p.tx; p.y=p.ty; p.motionPose=null; }
  if(result.outcome!=='goal' && runtime.state.carrier){runtime.state.controlOffset={x:runtime.state.ball.x-runtime.state.carrier.x,y:runtime.state.ball.y-runtime.state.carrier.y};}
  else{runtime.state.controlOffset=null;if(result.outcome!=='goal'){runtime.state.ball.x=runtime.state.ball.tx;runtime.state.ball.y=runtime.state.ball.ty;}}
  
  event.v47Committed=true;runtime.recordCompletedEvent(event);
  queueMicrotask(()=>runtime.projectRecords.update());
  runtime.diagnostics.record('event-finish',{type,outcome:result.outcome,checks:event.trace.checks});
  for (const team of runtime.teams) for (const p of team){p.anim=null;p.reaction='';}
  if (runtime.state.possession >= 0) runtime.state.possessionTicks[runtime.state.possession]++;
  runtime.state.event = null;
  if(event.v500HoldsSlot){
    if(event.type==='scramble'&&runtime.state.carrier)runtime.state.nextSide=runtime.state.carrier.side;
    runtime.state.phase='autoWait';runtime.state.timer=0;
    return;
  }
  runtime.state.nextSide = 1 - side;
  runtime.state.actionsInRound+=1+(event.v510PaidRunCount||0);
  if (runtime.state.actionsInRound >= NORMAL_ACTIONS_PER_ROUND) {
    runtime.state.actionsInRound = 0;
    runtime.finishRound();
  } else {
    runtime.state.phase = 'autoWait';
    runtime.state.timer = 0.48;
  }
}

function settleLiveEvent(e){
 if(e.type==='scramble')e.v500HoldsSlot=true;
 const follow=!!e.contact&&!!(e.gridPickup?.owner||e.motion.owner),contactOwner=e.gridPickup?.owner||e.motion.owner;
 const comboOwner=e.gridPickup?.owner||e.motion.owner||e.result?.winner||e.result?.intercepter||e.result?.turnoverPlayer;
 const comboSkill=e.v510PaidRunCount?null:e.v500PlannedOwner===comboOwner?e.v500PlannedSkill:null;
 if(e.v510PaidRunCount&&e.v500PlannedSkill)e.trace.comboSkippedForPaidRun=e.v500PlannedSkill;
 if(comboSkill){e.v500HoldsSlot=true;e.trace.comboSkill={skill:comboSkill,owner:runtime.nameOf(comboOwner),part:1,activeSlot:e.actionSlot};comboOwner.v500ComboRound=runtime.state.round;}
 runtime.state.v47Carryovers=e.gridPickup?.carryovers||[];
 const pickup=e.gridPickup,continueShot=e.chainShot&&e.result.outcome==='kept'&&e.motion.owner===e.actor;
 {
 const event=runtime.state.event;if(!event)return;const r=event.result,owner=event.motion.owner;
 const finalBall={x:runtime.state.ball.x,y:runtime.state.ball.y,z:runtime.state.ballZ};
 const aerialPending=r.outcome==='aerial_pending',aerialNoShot=r.aerialAttempt&&!r.aerialAttempt.actualShot;
 const beforeShots=runtime.state.stats[event.side].shots;
 if(aerialNoShot)runtime.state.stats[event.side].shots=runtime.Math.max(0,beforeShots-1);
commitLiveOutcome();
 // All records below enrich the already committed single result; no new contest.
 const record=runtime.state.actionHistory.at(-1);record.v4=JSON.parse(JSON.stringify(event.trace.v4||{}));record.comboSkill=event.trace.comboSkill||null;
 record.highlightAdmission=event.trace.highlightAdmission||null;
 record.pressPolicy={...event.trace.pressPolicy};record.looseBallRace=event.trace.looseBallRace?JSON.parse(JSON.stringify(event.trace.looseBallRace)):null;record.animationTriggers=JSON.parse(JSON.stringify(event.trace.animationTriggers||[]));record.directionPolicy='actual-path-segment / real-flight-target / physical-contact';record.result.aerialAttempt=r.aerialAttempt||null;record.result.slide=!!r.slide;record.result.feint=!!r.feint;record.result.doubleTeam=event.trace.v4?.branch.doubleTeam||null;record.result.wallPhase=r.wallPhase||null;
 if(aerialPending){
  runtime.state.pendingAerial={...event.v4Aerial};runtime.state.carrier=null;runtime.state.possession=-1;runtime.state.controlOffset=null;
  runtime.state.ball.x=finalBall.x;runtime.state.ball.y=finalBall.y;runtime.state.ballZ=finalBall.z;runtime.state.nextSide=event.side;runtime.state.timer=0;
  record.ballStateAfter=runtime.snapshotBallState();
 }else if(event.type==='shoot'&&r.aerial&&aerialNoShot){runtime.state.ball.x=finalBall.x;runtime.state.ball.y=finalBall.y;runtime.state.ballZ=finalBall.z;}
 if(owner&&runtime.isGoalkeeper(owner)){
  const canUseHands=inGridPenaltyArea(owner.side,runtime.playerPoint(owner))&&(event.type==='shoot'&&r.outcome==='saved'&&r.caught||event.type==='scramble'||event.type==='pass'&&event.side!==owner.side);
  runtime.state.keeperBallMode=canUseHands?'hands':'feet';
  runtime.state.ballZ=runtime.v4KeeperHeight(owner);
 }else runtime.state.keeperBallMode='feet';
 if(event.type==='pass'&&r.wallPhase==='first'&&r.outcome==='complete'&&owner===r.receiver){
  runtime.state.wallPair={side:event.side,a:event.actor,b:r.receiver,sourceEventId:record.eventId,expires:runtime.state.actionHistory.length+2,sourcePoint:{...event.start},defenderFrom:r.wallDefenderFrom||event.decision?.selected?.wallDefenderFrom||null,defenderId:r.wallDefenderId||event.decision?.selected?.wallDefenderId||null};
 }else if(runtime.state.wallPair&&(r.wallPhase==='return'||runtime.state.carrier!==runtime.state.wallPair.b||runtime.state.actionHistory.length>runtime.state.wallPair.expires)){
  record.v4.cancelled.push('wall-pair-ended-or-possession-changed');runtime.state.wallPair=null;
 }
 const createsLoose=event.type==='shoot'&&(r.outcome==='blocked'&&!r.controlled||r.outcome==='saved'&&!r.caught);
 if(createsLoose)runtime.state.looseOrigin={sourceEventId:record.eventId,side:event.side,keeper:r.outcome==='saved'?runtime.nameOf(runtime.v415RolePlayer(1-event.side,0)):null};
 else if(event.type==='scramble'&&owner)runtime.state.looseOrigin=owner.side===runtime.state.looseOrigin?.side?runtime.state.looseOrigin:null;
 else if(event.type!=='scramble')runtime.state.looseOrigin=null;
 record.ballStateAfter=runtime.snapshotBallState();record.keeperBallMode=runtime.state.keeperBallMode;
}
 {const record=runtime.state.actionHistory.at(-1);
 record.performance=e.trace.performance;record.postControl=e.trace.postControl||null;record.executionQuality=e.trace.quality;record.abilityContests=e.trace.abilityContests;record.reachability=e.trace.reachability;record.timing=e.trace.timing;record.continuation=e.trace.continuation||null;record.result.receiveQuality=e.result.receiveQuality||null;record.result.shotQuality=e.result.shotQuality??null;
 if(continueShot&&!comboSkill&&runtime.state.phase!=='end'&&runtime.state.phase!=='halftime'){
  runtime.state.pendingShot={actor:e.actor,side:e.side,sourceEventId:record.eventId};runtime.state.nextSide=e.side;runtime.state.timer=0;
  runtime.chooseAutoAction(e.side);
 }
}
 {const record=runtime.state.actionHistory.at(-1);record.gridControl=e.trace.gridControl||null;record.tackleTrigger=e.trace.tackleTrigger||null;record.moveIntent=e.result.moveIntent||null;
 if(runtime.state.carrier)runtime.state.nextSide=runtime.state.carrier.side;
 if(pickup&&!comboSkill&&runtime.state.carrier===pickup.owner&&!runtime.state.event&&runtime.state.phase!=='end'&&runtime.state.phase!=='halftime'){
  // The next action remains immediate on the playback clock, but it starts
  // after the completed action has had its final defensive reposition check.
  runtime.state.timer=0;
 }
}
 {if(runtime.state.phase==='halftime'||runtime.state.phase==='end')runtime.state.v47Carryovers=[];const record=runtime.state.actionHistory.find(r=>r.eventId===(e.trace.v47EventId||runtime.state.actionHistory.length));
 if(record){record.dribbleContinuation=e.trace.dribbleContinuation||null;record.skippedContact=e.trace.skippedContact||null;record.result.secondaryControl=e.trace.gridControl||null;}
}
 {const record=runtime.state.actionHistory.find(r=>r.eventId===e.trace.v47EventId);if(record)record.secondBall=e.trace.secondBall;}
 {const record=runtime.state.actionHistory.find(r=>r.eventId===e.trace.v47EventId);if(record)record.keeperReturns=e.trace.keeperReturns||[];}
 {const record=runtime.state.actionHistory.find(r=>r.eventId===e.trace.v47EventId);if(record)record.teamMovement=e.trace.teamMovement;}
 {const record=runtime.state.actionHistory.find(r=>r.eventId===e.trace.v47EventId);if(record){record.shootingDecision=e.type==='shoot'?e.trace.shootingChoiceAtStart||null:null;record.result.positionShotModel=e.result.positionShotModel||null;}}
 {const owner=contactOwner;
 if(follow&&runtime.state.carrier===owner&&!false&&!['end','halftime','setup'].includes(runtime.state.phase)){
  if(runtime.state.phase==='tactics')runtime.advanceRound();
  if(runtime.state.phase==='autoWait'){runtime.state.nextSide=owner.side;runtime.state.timer=0;}
  const record=runtime.state.actionHistory.find(r=>r.eventId===e.trace.v47EventId);if(record)record.immediateOwnerContinuation={player:runtime.nameOf(owner),oldBallCell:runtime.cellOf(e.contact.a),newBallCell:runtime.cellOf(runtime.playerPoint(owner)),nextSide:owner.side,delay:0,usesNormalActionSlot:true};
 }
 if(comboSkill&&runtime.state.carrier===comboOwner&&!runtime.state.event&&runtime.state.phase==='autoWait'){
  const prior=runtime.state.v419NextIntent,selection=prior?.actor===comboOwner?prior.selection:e.v500PlannedSelection;
  runtime.state.v419NextIntent=null;runtime.state.nextSide=comboOwner.side;
  runtime.state.v500ComboStarting=true;
  try{runtime.v419StartIntent(comboOwner,selection);}finally{runtime.state.v500ComboStarting=false;}
  if(!runtime.state.event)throw Error('连续动作技能未启动第二动作');
  runtime.state.event.v500ComboPart=2;
  runtime.state.event.trace.comboSkill={skill:comboSkill,owner:runtime.nameOf(comboOwner),part:2,activeSlot:e.actionSlot,sourceEventId:e.trace.v47EventId};
  runtime.addLog(`${runtime.nameOf(comboOwner)}发动${COMBINATION_SKILL_LABELS[comboSkill]}：两段动作共用第${e.actionSlot}槽。`);
 }
}
}

function settleRulesOrLiveEvent(){
 const e=runtime.state.event;if(!e)return;const rules=runtime.v415Rules(),verdict=e.rules?.verdict;
 if(verdict?.restart==='indirect_free')verdict.restart='direct_free';
 if(verdict&&verdict.kind!=='goal'){
  const point=verdict.restart==='penalty'?runtime.penaltySpot(1-verdict.side):verdict.restartPoint||verdict.point;
  runtime.v415Award({kind:verdict.restart,side:verdict.side,point:{x:point.x,y:point.y}},verdict.reason||'身体接触犯规');rules.lastTouch=e.rules.lastTouch;
  for(const p of runtime.teams.flat()){p.x=p.tx;p.y=p.ty;p.motionPose=null;p.anim=null;p.reaction='';}
  Object.assign(runtime.state.ball,{x:e.end.x,y:e.end.y,tx:e.end.x,ty:e.end.y});runtime.state.ballZ=e.end.z||0;
  if(verdict.offender)e.rules.card=runtime.v415ApplyCard(verdict.offender,verdict.card);
  runtime.state.whistleCue={
   startedAt:runtime.state.motionClock||0,
   duration:.62,
   kind:verdict.kind,
   restart:verdict.restart,
   restartLabel:runtime.RESTART_NAMES[verdict.restart]||'定位球',
   side:verdict.side,
   spot:{x:verdict.point?.x??e.end.x,y:verdict.point?.y??e.end.y},
   offenderId:verdict.offender?`${verdict.offender.side}-${verdict.offender.num}`:null,
   victimId:verdict.kind==='foul'&&e.actor&&e.actor!==verdict.offender?`${e.actor.side}-${e.actor.num}`:null,
   card:verdict.card||null
  };
  runtime.playCue?.('whistle_foul');
  runtime.addLog((verdict.kind==='offside'?verdict.player+'越位；':verdict.kind==='foul'?runtime.nameOf(verdict.offender)+'身体接触犯规；':'球出界；')+(verdict.side===0?'我方':'对手')+'获得'+runtime.RESTART_NAMES[verdict.restart]+'。');
  e.v47Committed=true;runtime.recordCompletedEvent(e);rules.decisions.push({eventId:runtime.state.actionHistory.length,kind:verdict.kind,restart:verdict.restart,side:verdict.side});runtime.v415ChargeEvent(e);return;
 }
 // A legal pass can score directly; the original engine only scores shoot.
 if(verdict?.kind==='goal'&&(e.type!=='shoot'||e.result.outcome!=='goal'||verdict.side!==e.side)){
  runtime.state.score[verdict.side]++;runtime.state.flash=2.2;runtime.resetAfterGoal(1-verdict.side);for(const p of runtime.teams.flat()){p.x=p.tx;p.y=p.ty;}runtime.syncControlledBall();e.result.outcome='goal';e.v47Committed=true;runtime.recordCompletedEvent(e);runtime.v415ChargeEvent(e);return;
 }
 if(e.gridPickup?.owner)e.rules.lastTouch=runtime.v415Touch(e.gridPickup.owner,'settled-control');rules.lastTouch=e.rules?.lastTouch||rules.lastTouch;
 if(e.result.outcome==='aerial_pending')rules.aerialOffside=e.rules.offside;
 else if(e.result.aerial)rules.aerialOffside=null;
 if(rules.indirect&&rules.lastTouch&&rules.lastTouch.player!==rules.indirect.taker)rules.indirect=null;
 settleLiveEvent(e);
 if(rules.pending&&!['end','halftime','setup'].includes(runtime.state.phase)){runtime.state.nextSide=rules.pending.side;if(runtime.state.phase==='autoWait')runtime.state.timer=.25;}
}

function finishEvent(){
 const e=runtime.state.event;if(!e)return;
 runtime.applyEventFatigue(e);
 if(e.v434Preparation)return runtime.v434FinishPreparation(e);
 if(e.v513FormationReset)return runtime.v513FinishFormationReset(e);
 if(runtime.isGoalkeeper(e.actor)&&e.type==='pass')runtime.state.v434KeeperReady=null;
 if(e.trace.possessionEpoch?.changed){runtime.v422ClearOldIntent();e.v419Continuation=null;e.chainShot=false;}
 runtime.state.v419NextIntent=e.v419Continuation?{actor:e.actor,selection:e.v419Continuation}:null;
 settleRulesOrLiveEvent();
 runtime.state.pendingShot=null;
 if(runtime.state.event||runtime.state.carrier!==e.actor||runtime.v415Rules().pending||['end','halftime'].includes(runtime.state.phase))runtime.state.v419NextIntent=null;
 if(e.trace.routine){const expected=e.trace.routine.expectedSettlement,actual=runtime.state.actionHistory.find(r=>r.eventId===e.trace.v47EventId);const mismatches=[];if(expected&&actual){if(actual.action!==expected.action||actual.result.outcome!==expected.outcome)mismatches.push('outcome');for(const q of expected.positions){const p=runtime.teams.flat().find(p=>p.side+'-'+p.num===q.id);if(!p||Math.hypot(p.tx-q.x,p.ty-q.y)>.01)mismatches.push('position:'+q.id);}if(runtime.state.score.some((v,i)=>v!==expected.score[i]))mismatches.push('score');}e.trace.routine.playbackVerified=!mismatches.length;if(actual)actual.routine={...e.trace.routine,expectedSettlement:undefined};if(mismatches.length)runtime.state.routineRuntimeStats?.playbackMismatches.push({eventId:actual?.eventId,mismatches});}
 if(!runtime.state.wholeFlowRehearsal)delete runtime.state.routineRandomState;
 const completed=runtime.state.actionHistory.find(r=>r.eventId===e.trace.v47EventId);if(completed)completed.phaseStateAfter={phase:runtime.state.phase,round:runtime.state.round,slot:runtime.state.actionsInRound,carrier:runtime.state.carrier?runtime.nameOf(runtime.state.carrier):null,nextActionStarted:!!runtime.state.event};
 if(e.type==='carry'){const m=runtime.v45Movement(e,e.actor),from=e.initialPositions.get(e.actor);if(m&&runtime.dist(from,m.to)>.1)e.actor.lastLogicalFacing={x:m.to.x-from.x,y:m.to.y-from.y};}
 runtime.v530AfterAttackAction(e);
}
return {commitLiveOutcome,settleLiveEvent,settleRulesOrLiveEvent,finishEvent};
}
