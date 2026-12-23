import {observe} from '../coach/observe.js';
import {EXECUTION_DICE,EXECUTION_BALANCE} from '../config/execution-dice.default.js';
import {TACTICAL_VERSION} from '../tactical-policy.js';
import {PITCH} from '../config/pitch.default.js';
import {MOVEMENT_PROFILE} from '../config/movement-profile.default.js';
import {TACTICAL_POLICY} from '../config/tactical-policy.default.js';
import {RELEASE} from '../release.js';
import {NORMAL_ACTIONS_PER_ROUND} from '../config/turn-budget.js';
import {JOINT_HIGHLIGHTS} from '../config/joint-highlights.default.js';
export function createRuntimeRecorder(runtime){
function recordCompletedEvent(event){
 const e=event;runtime.v430ActualTaskResults(e);e.trace.stunApplied=[];
 const marker=runtime.v415Rules().secondTouch,touch=e.rules?.lastTouch;if(marker&&touch&&touch.player!==marker.taker)runtime.v415Rules().secondTouch=null;
 const facts=runtime.v416BakeFacts(e);

  const result = event.result;
  const record = {
    eventId: runtime.state.actionHistory.length + 1,
    round: runtime.state.round,
    actionSlot: event.actionSlot,
    activeSlotCost:event.v500HoldsSlot?0:1+(event.v510PaidRunCount||0),
    attackSeries:event.v530SeriesId==null?null:{id:event.v530SeriesId,action:event.v530SeriesAction},
    defensiveRunBeforeVerdict:event.trace.defensiveRunBeforeVerdict||null,
    defensiveRunAfterVerdict:event.trace.defensiveRunAfterVerdict||null,
    offballRunPolicy:event.trace.offballRunPolicy||null,
    // 绝对时间轴：回合内第几拍 + 对应的比赛分钟数，便于把记录对齐到真实比赛进程
    matchMinute: Number(Math.min(90, (runtime.state.round - 1) * (90/runtime.TOTAL_ROUNDS)).toFixed(1)),
    side: event.side,
    team: event.side === 0 ? '我方' : '对手',
    coachOrder: event.coachOrder,
    focusLane: event.focusLane,
    action: event.type,
    comboSkill: event.trace.comboSkill||null,
    actor: runtime.nameOf(event.actor),
    actorProfile: runtime.playerExportSnapshot(event.actor),
    start: event.start,
    intendedTarget: event.target,
    ballFlightTarget: event.flightTarget || null,
    ballRoute:event.trace.ballRoute||null,
    ballRecovery:(event.ballAfter||[]).map(runtime.routeSummary),
    controlTouches:event.motion.controlTouches||[],physicalStart:event.physicalStart,
    ranges: event.ranges,
    decision: event.decision,
    responseTasks: event.trace.tasks,
    playerMovements: event.trace.movements,
    contests: event.trace.contests,
    executionDice:event.trace.executionDice||[],diceTackle:event.trace.diceTackle||null,abilityContests:event.trace.abilityContests||[],executionQuality:event.trace.quality||[],
    animations: event.trace.animations,
    // 全场站位：事件结束那一刻的 22 人坐标
    positionsBefore:event.trace.positionsBefore,positionsPlanned:event.trace.positionsPlanned,ballStateBefore:event.trace.ballBefore,
    motionSamples:event.trace.motionSamples,checks:runtime.checkCompletedEvent(event),
    positionsAfter: runtime.snapshotAllPositions(),
    ballStateAfter: runtime.snapshotBallState(),
    timeline: event.timeline ? {
      config: event.timeline.config,
      phases: { windEnd: event.timeline.windEnd, responseEnd: event.timeline.responseEnd, flightEnd: event.timeline.flightEnd, total: event.timeline.total },
    } : null,
    randomDraws: event.trace.randomDraws,
    fatigue: event.trace.fatigue,
    result: {
      outcome: result.outcome || (result.winner ? 'won' : 'loose'),
      receiver: result.receiver ? runtime.nameOf(result.receiver) : null,
      winner: result.winner ? runtime.nameOf(result.winner) : result.intercepter ? runtime.nameOf(result.intercepter) : null,
      blocker: result.blocker ? runtime.nameOf(result.blocker) : null,
      turnoverPlayer: result.turnoverPlayer ? runtime.nameOf(result.turnoverPlayer) : null,
      landing: result.landing || result.turnoverSpot || event.end,
      actualRange: result.actualRange ?? null,
      actualPathRange:result.actualPathRange??null,passError:result.passError||null,
      interceptAttempts:result.interceptAttempts||[],blockAttempts:result.blockAttempts||[],controlled:result.controlled??null,
      impactT:result.impactT??null,impactFraction:result.impactFraction??null,
      onTargetChance: result.onTargetChance ?? null,
      onTargetRoll: result.onTargetRoll ?? null,
      caught: result.caught ?? null,
      doubleSave:result.doubleSave||false,secondShooterId:result.secondShooterId||null,preShotPoke:result.preShotPoke||false,
      catchChance:result.catchChance??null,catchRoll:result.catchRoll??null,
      // duel（对抗）专用字段
      carrier: result.carrier ? runtime.nameOf(result.carrier) : null,
      challenger: result.challenger ? runtime.nameOf(result.challenger) : null,
      approachDistance: result.approachDistance ?? null,
      contactFactor: result.contactFactor ?? null,
      margin: result.margin ?? null,
      controlPoint: result.controlPoint ?? null,
      beatenSlide: result.beatenSlide ?? null,
      participants: result.participants ?? null,
      contactOccurred: result.contactOccurred ?? null, contactPoint: result.contactPoint ?? null,
      impactPoint: result.impactPoint ?? null, impactTime: event.impactTime, releaseTime: event.releaseTime ?? null,
      retentionMode:result.retentionMode||null,keeperRace:result.keeperRace||false,flowReceive:event.motion.flowReceive||false,
      recoveryReason: result.recoveryReason ?? null, whiffReason: result.whiffReason ?? null,
    },
    scoreAfter: [...runtime.state.score],
    possessionAfter: runtime.state.possession === -1 ? 'loose' : runtime.state.possession === 0 ? '我方' : '对手',
  };
  runtime.state.actionHistory.push(record);

 Object.assign(record,{
 tackleDecisions:e.trace.tackleDecisions||[],recoveryDecision:e.trace.recoveryDecision||null,
 rules:{version:runtime.RULES_VERSION,restart:e.result.restart||null,lastTouch:e.rules?.lastTouch||null,offside:e.rules?.offside||null,foulChecks:e.rules?.foulChecks||[],verdict:e.rules?.verdict?{...e.rules.verdict,offender:e.rules.verdict.offender?runtime.nameOf(e.rules.verdict.offender):undefined,victim:e.rules.verdict.victim?runtime.nameOf(e.rules.verdict.victim):undefined}:null,whistleTime:e.rules?.stop?.at??null,previousOutcome:e.rules?.previousOutcome||null,card:e.rules?.card||null,ballStateAfter:runtime.v415Rules().ballState,pendingRestart:runtime.v415Rules().pending,playersOnField:runtime.teams.map(t=>t.length)},
 performance:e.trace.performance||[],teamMovement:e.trace.teamMovement,timing:e.trace.timing,eventFacts:facts,sharedTackle:e.trace.sharedTackle||null,deflections:e.trace.deflections||[],routine:e.trace.routine||null,routinePreferences:e.routinePreferenceSnapshot||[[],[]],spectacles:e.trace.spectacles||[],spectacleEligibility:e.trace.spectacleEligibility||[],spectacleDraws:e.trace.spectacleDraws||[],highlight:e.trace.highlight||null,longPassBlock:e.trace.longPassBlock||null,fatiguePolicy:EXECUTION_DICE.fatigueEnabled?'actual metres plus action costs; once per event':'disabled for execution-dice calibration',penaltyTimingProtected:e.result.restart?.kind==='penalty'?e.trace.movements.filter(m=>m.ordinaryOffBall).every(m=>m.startTime>=e.releaseTime):null,
 configuration:{executionDice:{...EXECUTION_DICE,balance:{...EXECUTION_BALANCE}},pitch:{...PITCH},movementProfile:{...MOVEMENT_PROFILE},tacticalPolicyVersion:TACTICAL_VERSION,balanceVersion:runtime.BALANCE_VERSION,playerDataVersion:runtime.PLAYER_DATA.version,settings:e.configurationSettings||runtime.v418Settings.snapshot()},
 possessionEpoch:e.trace.possessionEpoch||null,ownershipTaskHistory:e.trace.ownershipTaskHistory||null,cancelledLooseChases:e.trace.cancelledLooseChases||[],keeperHold:e.trace.keeperHold||null,keeperNoCarry:!!e.trace.keeperNoCarry,looseControl:e.trace.looseControl||null,highDelivery:e.trace.highDelivery||null,
 teamChemistry:[...(e.teamChemistry||runtime.v424Chemistry())],teamCoaching:JSON.parse(JSON.stringify(e.teamCoaching||runtime.v446Coaching())),coachResponses:JSON.parse(JSON.stringify(e.coachContext?.responses||{})),dribbleEncounter:e.trace.dribbleEncounter||null,coachTuning:JSON.parse(JSON.stringify(e.routineTuningSnapshot||runtime.v429Tuning())),confirmedDecisions:e.trace.confirmedDecisions,passRunCoordination:e.trace.passRunCoordination||null,turnExecution:e.trace.turnExecution,adjacentReactions:e.trace.adjacentReactions||[],rearTackleDecisions:[...(e.v434RearChoices?.values()||[])],preparationBefore:e.result.restart?.v434PreparedRounds??null,
 tackleAllowance:e.trace.tackleAllowance,tackleOutcome:e.trace.tackleOutcome,controlExecution:e.trace.controlExecution||null,executionTuning:e.result.executionTuning||null,behaviourDecision:e.decision?.behaviourDecision||null,contactBehaviourPatches:[...(e.v434Willing?.values()||[])].filter(x=>x.behaviourPatch).map(x=>({player:x.player,...x.behaviourPatch}))
 });
 record.result.deliveryKind=e.result.deliveryKind||null;record.result.headerLayoff=!!e.result.headerLayoff;
 if(e.type==='shoot'){const noShot=e.result.aerialAttempt?.actualShot===false;record.result.shotAccuracy=noShot?'no_contact':e.result.outcome==='blocked'||e.result.outcome==='aerial_defended'?'blocked':['goal','saved'].includes(e.result.outcome)?'on_target':e.result.shotAim?.kind||'wide';record.result.shotAim=e.result.shotAim||null;record.result.goalPlanePoint=e.result.shotAim?.target||null;}
 if(e.type==='pass'){const owner=e.gridPickup?.owner||e.motion?.owner;record.passReception=e.trace.passReception?{...e.trace.passReception,controlFailed:!!e.result.receiveFailure}:null;record.passControl={intendedReceiver:e.result.receiver?runtime.nameOf(e.result.receiver):null,actualOwner:owner?runtime.nameOf(owner):null,cause:e.gridPickup?.cause||e.trace.passReception?.reason||e.result.outcome,targetMissed:!runtime.v46CellEqual(e.flightTarget,e.target),pickupAt:e.gridPickup?.time??null,initialReceptionFailed:!!e.result.receiveFailure};}
 observe(runtime.state,record);
 runtime.state.dutyMemory=e.trace.dutyMemory||[];
 record.actionOutcomeState={ball:record.ballStateAfter,score:[...record.scoreAfter],positionsRef:'positionsAfter',scope:'action settlement before scoring-round transition; goal settlement may already include mandatory restart'};
 record.matchMinute=Number(((record.round-1+(record.actionSlot-1)/NORMAL_ACTIONS_PER_ROUND)*90/runtime.TOTAL_ROUNDS).toFixed(2));
}

function buildMatchRecord(){
 const statistics=runtime.countMatchStatistics(runtime.state.actionHistory,{rounds:runtime.TOTAL_ROUNDS,phase:runtime.state.phase}),rules=runtime.v415Rules();
 return {...runtime.RECORD_CONTRACT,format:'rosebud-football-analysis',version:RELEASE.recordFormat,gameVersion:runtime.GAME_VERSION,eventEngineVersion:runtime.state.eventEngineVersion,eventVersions:{...runtime.state.eventVersions},startedAt:runtime.state.matchStartedAt||null,completedAt:runtime.state.matchCompletedAt||null,exportedAt:new Date().toISOString(),runtimeFailure:!!runtime.state.runtimeFailure,failureContext:runtime.state.runtimeFailure?{type:runtime.state.event?.type,actor:runtime.state.event?.actor?runtime.nameOf(runtime.state.event.actor):null,decision:runtime.state.event?.decision,trace:runtime.state.event?.trace}:null,
 match:{round:runtime.state.round,phase:runtime.state.phase,score:[...runtime.state.score],tactics:[runtime.snapshotTactics(0),runtime.snapshotTactics(1)],stats:runtime.state.stats,passSuccess:[...runtime.state.passSuccess],substitutions:[...runtime.state.subsUsed],totalRounds:runtime.TOTAL_ROUNDS,normalActions:runtime.TOTAL_ROUNDS*NORMAL_ACTIONS_PER_ROUND,minutesPerRound:90/runtime.TOTAL_ROUNDS,halftimeAfterRound:runtime.TOTAL_ROUNDS/2,playersOnField:runtime.teams.map(t=>t.length),cards:rules.cards},
 teams:runtime.teams.map(t=>t.map(runtime.playerExportSnapshot)),benches:runtime.benches.map(t=>t.map(runtime.playerExportSnapshot)),currentPositions:runtime.snapshotAllPositions(),currentBall:runtime.snapshotBallState(),
 rounds:runtime.state.roundHistory.map(({positions,...row})=>({...row,positionSource:'last event of this round'})),events:runtime.state.actionHistory,preparationRounds:runtime.state.preparationHistory||[],preparationCurrent:runtime.state.v434Preparation?{kind:runtime.state.v434Preparation.kind,total:runtime.state.v434Preparation.total,completed:runtime.state.v434Preparation.completed}:null,
 statistics:{...statistics,preparationRounds:runtime.state.preparationHistory?.length||0},footballRules:{...rules},
 configuration:{executionDice:{...EXECUTION_DICE,balance:{...EXECUTION_BALANCE}},pitch:{...PITCH},movementProfile:{...MOVEMENT_PROFILE},tacticalPolicyVersion:TACTICAL_VERSION,tacticalPolicy:TACTICAL_POLICY,schemaVersion:2,mechanismVersion:'v4.41-refactor',balanceVersion:runtime.BALANCE_VERSION,balanceFingerprint:runtime.balanceFingerprint(runtime.BALANCE),balance:runtime.BALANCE,playerDataVersion:runtime.PLAYER_DATA.version,playerData:runtime.PLAYER_DATA,settingsInitial:runtime.state.configurationInitial||runtime.v418Settings.snapshot(),settingsCurrent:runtime.v418Settings.snapshot(),settingsChanges:runtime.state.configurationChanges||[],randomness:{source:'Math.random',recordedDraws:true,seededRuntime:false}},
 decisionPolicy:{version:runtime.DECISION_CONFIG.version,config:runtime.DECISION_CONFIG,tacticalPolicy:TACTICAL_POLICY,abilitiesAffectIntent:false},coachReport:runtime.state.touchline?.plans??null,opponentTacticalChanges:runtime.state.aiTacticalPlan?.history||[],
 highlightTesting:{mode:runtime.state.highlightMode||'normal',changes:runtime.state.highlightModeChanges||[],normalEvents:30,mangaEvents:10,jointScenes:8,jointPolicy:JOINT_HIGHLIGHTS},routinePreferences:{current:runtime.state.routinePreferences||[[],[]],changes:runtime.state.routinePreferenceChanges||[],scope:'team-wide selection bias; legal rehearsal and native result retained'},coachTuning:{initial:runtime.state.roleTuningInitial||runtime.v429Tuning(),active:runtime.v429Tuning(),pending:runtime.state.pendingRoleTuning||null,changes:runtime.state.roleTuningChanges||[]},teamCoaching:{initial:runtime.state.teamCoachingInitial||runtime.v446Coaching(),active:runtime.v446Coaching(),pending:runtime.state.pendingTeamCoaching,changes:runtime.state.teamCoachingChanges||[],levels:[-2,-1,0,1,2],mergedChemistry:true,personalObedienceUsed:false},
 diagnostics:runtime.diagnostics.snapshot(),playbackDiagnostics:runtime.state.playbackDiagnostics||null,cloudRecordPolicy:{automatic:true,retention:5,format:RELEASE.recordFormat,localStorage:false},stunPolicy:{enabled:false},
 randomNumbers:'Actual decision and execution draws are recorded. A probability is not a guarantee of success.'};
}
return {recordCompletedEvent,buildMatchRecord};
}
