import {sizePassLead,planReception,approachWindow,followLanding,collectionAtTouch} from './continuous-reception.js';
import {canTouch,syncTouch} from './continuous-touch.js';
import {createStaff} from './coach/staff.js';
import {startForm,settleForm} from './match-form.js';
import {fitness,chargeEvent,restAtHalf} from './fitness.js';
import {tackleRates} from './config/tackle-rates.js';
import {createTeamCommands} from './formation/team-commands.js';
import {keeperTouchAt} from './keeper-contact.js';
import {KEEPER_SAVE_SPEED} from './config/keeper-save-speed.js';
import {validRestart,recoverRestart} from './restarts/referee-incident.js';
import {EXECUTION_DICE,EXECUTION_BALANCE} from './config/execution-dice.default.js';
import {passScatter as calibratedPassScatter,shootingProfile,inverseConditional,CALIBRATION} from './calibration-model.js';
import {adjacentKickPressure,passRangeForRating} from './outlet-policy.js';
import {once as executionDie,upper as diceUpper,rating as diceRating} from './dice-model.js';
import {SCENE_POLICY,defaultSceneSkills} from './config/scene-policy.default.js';
import {specialFinish,enhanceShot} from './special-rewards.js';
import {resetSpecialMoves,tryTriggerShotSpecial,tryTriggerSaveSpecial,finalizeSpecialMoveOutcome,formatSpecialMoveLog} from './special-moves.js';
import {createRoutineRuntime} from './routines/runtime.js';
import {setRoutinePreference} from './routines/preferences.js';
import {routineTasks,prepositionRoutine} from './routine-tasks.js';
import {counterOpportunity} from './tactical-organization.js';
import {MOVEMENT_PROFILE} from './config/movement-profile.default.js';
import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
import {allowsAttackingPass} from './pitch-zones.js';
import {TACTICAL_POLICY} from './config/tactical-policy.default.js';
import {COACHING_DEFAULTS,COACHING_LEVELS,validateCoaching,coordinationLevels} from './config/coaching.default.js';
import {coachResponse,preferenceMultiplier,laneInfluence} from './coach-influence.js';
import {createHighlightRuntime} from './highlight-runtime.js';
import {HIGHLIGHT_BODY_IDS,sampleHighlightBody} from './highlight-body.js';
import {technicalPlayerPoint,technicalBallPoint,spinDirection} from './presentation/highlight-choreography.js';
import {RELEASE} from './release.js';
import {createRollingChains} from './rolling-chains.js';
import {createTeamExecution} from './execution/team-execution.js';
import {createEventResolution} from './execution/event-resolution.js';
import {createSlotPlanner} from './decision/slot-planner.js';
import {createEventSettlement} from './settlement/event-settlement.js';
import {createMatchState} from './state/match-state.js';
import {EVENT_ENGINE_VERSION,resolveEventVersions,eventVersion} from './events/registry.js';
import {scheduleRestartPaths} from './events/paths-v02.js';
import {createDecisionController} from './decision/controller.js';
import {createRenderer} from './render/renderer.js';
import {createRuntimeRecorder} from './records/runtime-recorder.js';
import {RECORD_CONTRACT} from './records/contract.js';
import {PATCH_LEVELS,patchDecision} from './behaviour-patches.js';
import {reachableGridPaths,shortestGridPath} from './grid-path.js';
import {PHASE_CONFIG,neighbouringBall,tackleApproach,approachAttemptChance,preparationMoveLegal} from './phase-mechanics.js';
import {TEAM_PLAN} from './config/team-plan.default.js';
import {resolveTurnExecution,executionIntentSatisfied} from './turn-execution.js';
import {postSeriesCandidates,postSeriesDraws} from './formation/post-series.js';
import {createFormationPanel} from './formation/formation-panel.js';
import {positionInstructionFor} from './formation/position-instructions.js';
import {defensiveMoveValue} from './defence/coverage.js';
import {carriedIntoOwnBox,boxCoverage,vacatesBoxThreat} from './defence/box-guard.js';
import {compareApproach,clearBodies,carryLane,chaseSeconds,runRate,pitchDistance,meetAt,advanceDefence} from './open-play.js';
import {runShape,fitShapeTiming,planShape,shapeAt,finishShape} from './defence/continuous-shape.js';
import {createNetPlanner,sanitizeNetPresentation} from './defence/net-planner.js';
import {classifyBallReaction,planFirstBall,planSecondBall,planFormationReaction} from './reactions/flight-planner.js';
import {SHOT_GRID_CONFIG} from './config/shot-grid.default.js';
import {createDecisionConfiguration,TUNING_DEFAULTS,validateTuning,roleDecisionFactor as baseRoleDecisionFactor} from './config/decision.default.js';
import {PREFERENCE_KEYS,PREFERENCE_LABELS,PREFERENCE_DATA,validatePreferences,defaultPreferences} from './data/preferences.js';
import {chooseIntent,buildIntentCandidates,geometryLocation,geometryLine,geometryTransitRisk,geometricPath,projectDecisionPlayer} from './decision-model.js';
import {PLAYER_SETTING_DEFAULTS,PLAYER_SETTING_OPTIONS,bindPlayerSettings} from './config/player-settings.js';
import {NORMAL_ACTIONS_PER_ROUND,isLastNormalSlot} from './config/turn-budget.js';
import {combinationSkills,eligibleCombinationSkill} from './config/combination-skills.js';
import {hasOffballRunSkill,hasDefensiveBurstSkill,DEFENSIVE_RUN_SLOTS,paidRunAvailable,choosePaidRunner,chooseSkilledRunners,chooseWidthRunners,chooseDefensiveRunners} from './config/offball-running.js';
import {isOuterWidth,widthFlank} from './formation/width-duty.js';
import {BALANCE,BALANCE_VERSION,balanceFingerprint} from './config/balance-config.js';
import {PLAYER_DATA} from './data/player-data.js';
import {tackleModel,deflectionVector,shiftProbability,adjustPassScatter} from './event-foundations.js';
import {assignTeamDuties as baseAssignTeamDuties,personalShape,positionCategory,DUTY_LABELS} from './team-duties.js';
import {countMatchStatistics,STAT_LABELS,CORE_STATS,STAT_DEFINITIONS} from './match-statistics.js';
import {RULES_VERSION,RESTART_NAMES,BALL_RADIUS,firstWholeCrossing,boundaryRestart,offsideSnapshot,classifyCombinedFoul,cardResult,restartExemptsOffside} from './football-rules.js';
import {restartPose,throwHandAnchors,throwBallPoint} from './restart-motions.js';
import {gridPenaltyBox,inGridPenaltyArea,gridGoalArea,inGridGoalArea,penaltySpot} from './pitch-zones.js';
import {chooseShotAim} from './shot-aim.js';
import {shotLocation,shotRole,shotPreference,clearShotLine,shotChoiceProfile,calibratedShot} from './shooting-model.js';
import {ATTRIBUTE_KEYS,ATTRIBUTE_LABELS,initialiseAttributes,effectiveRating,movementPerformance,executionQuality,gridSteps,findGridPath,pathPosition,pathLength} from './ability-engine.js';
import {applyHalftimeComposure,applyPreMatchContext,getFormMeta} from './mental-form.js';
import {quickLooseTiming,quickLoosePoint,quickLoosePose} from './loose-ball-motion.js';
import {chooseMotionDirection,projectWorldDirection,nearestDirection8} from './motion-directions.js';
import {sampleFootballPose, FOOTBALL_ACTIONS, FOOTBALL_CONTACT_PHASE, footballPoseAnchors} from './football-actions.js';
import {sampleActionPose} from './presentation/atomic-actions.js';
import {applyMatchAtomicPose,sampleIdleReadyPose} from './presentation/match-atomic.js';
import {mayCloseQuietTail} from './presentation/quiet-tail.js';
import {buildSmoothPath,sampleSmoothPath} from './presentation/smooth-path.js';
import {joinCompatibleRun} from './presentation/ordinary-cadence.js';
import {playbackPause} from './presentation/continuous-flow.js';
import {createContinuousController} from './presentation/continuous-controller.js';
import {playbackTempoRate,validPlaybackTempo} from './presentation/playback-tempo.js';
import {createProjectRecords} from './project-records.js';
import {createDiagnostics} from './game-diagnostics.js';
import {dribble as buildDribbleMotion} from './player-motions.js';
import {buildBallRoute,routePoint,sampleBallRoute,routeTimeAtT,closestOnRoute,contactOnRoute,crossedRouteCells,routeSummary} from './ball-routes.js';
export function createGame(platform=globalThis,{recordFactory=platform.createRecords,continuousPitch=platform.continuousPitch??false}={}){
 const diagnostics=createDiagnostics({listen:!platform.headless});
 const netPlanner=createNetPlanner({supportEnabled:true,continuousPitch:continuousPitch===true});
 const configuration=createDecisionConfiguration(),DECISION_CONFIG=configuration.config,applyDecisionTuning=configuration.apply;
 const roleDecisionFactor=(p,key,cfg=DECISION_CONFIG)=>baseRoleDecisionFactor({...p,coachResponse:v446Response(p)},key,cfg);
 const assignTeamDuties=options=>baseAssignTeamDuties({...options,continuousPitch,config:DECISION_CONFIG,teamCoaching:v446Coaching(),coachResponses:v446Responses(),focus:state.focusLane});
 const {document,window,innerWidth,innerHeight,addEventListener,Image,Audio,Worker,requestAnimationFrame,performance,crypto,Math,location,fetch,setTimeout,clearTimeout}=platform;
 let continuousFlow=null,suspended=false,resuming=false;


const setPossession=setPossessionStage1;
const setLooseBall=setLooseBallStage1;

const roleDutyBonus=roleDutyBonusStage1;
const prepareActualBallRoute=prepareActualBallRouteStage5;
const eventRouteContact=eventRouteContactStage3;
const deflectionSpot=deflectionSpotStage2;
const sampleBallRecovery=sampleBallRecoveryStage1;
const taskResponseScore=taskResponseScoreStage2;
const planEventResponses=planEventResponsesStage9;
const scoreResponsePosition=scoreResponsePositionStage3;
const canReachBall=canReachBallStage1;
const ballContactAnchor=ballContactAnchorStage1;
const planSimultaneousMovement=planSimultaneousMovementStage4;

const contestScore=contestScoreStage2;

const beginEvent=beginEventStage8;
const prepareEventMotion=prepareEventMotionStage16;
const motionWaypoints=motionWaypointsStage1;
const bakeControlMotions=bakeControlMotionsStage1;
function samplePlayerMotion(e,p,t){
 const original=e.flowHandoff?.original;
 if(original==null||e.duration===original)return samplePlayerMotionStage19(e,p,t);
 const boundary=e.duration;
 try{e.duration=original;return samplePlayerMotionStage19(e,p,Math.min(t,boundary));}
 finally{e.duration=boundary;}
}
const updateEventMotion=continuousPitch?(e)=>{updateRunningHandoff(e);syncTouch(e);clearBodies(e,teams)}:updateRunningHandoff;

const applyEventFatigue=e=>chargeEvent(e,teams.flat(),samplePlayerMotion,nameOf);
const playerExportSnapshot=playerExportSnapshotStage4;
const captureMotionSample=captureMotionSampleStage3;
const checkCompletedEvent=checkCompletedEventStage14;
const syncControlledBall=syncControlledBallStage1;

const resetAfterGoal=resetAfterGoalStage2;
const finishRound=finishRoundStage2;
const startMatch=startMatchStage8;
function finishEvent(){if(continuousPitch){
 advanceDefence(state.event,teams,state.round);
 finishShape(state.event,teams,state.netMemory,samplePlayerMotion);
}return settleForm(game,settleAction);}
const advanceRound=advanceRoundStage2;
const applyFormation=applyFormationStage2;
const beginHalftime=beginHalftimeStage2;
const laneDefenders=laneDefendersStage1;
const chooseShotTarget=chooseShotTargetStage1;


const render=renderStage1;
const update=updateStage1;
const v4CanAerial=v4CanAerialStage1;
const v4DoubleSupport=v4DoubleSupportStage1;
const v45Performance=v45PerformanceStage1;
const v45PointAt=v45PointAtStage1;
const v45ShotDecision=v45ShotDecisionStage2;
const v46StopAtEncounter=v46StopAtEncounterStage3;
const v46FreezeAtPickup=v46FreezeAtPickupStage1;

const v48RaceCandidates=v48RaceCandidatesStage1;
const v410PlanTeamMovement=v410PlanTeamMovementStage5;
const v411ShotCalibration=v411ShotCalibrationStage2;

const v413TackleChoice=v413TackleChoiceStage6;
const v415ChargeEvent=v415ChargeEventStage1;
const v415RestartAction=v415RestartActionStage2;
const v417Model=v417ModelStage1;
const v419Scene=v419SceneStage1;
const v434RearChoice=v434RearChoiceStage1;

// Automatic football match with a pre-match formation board.

const GAME_VERSION=RELEASE.gameVersion;
const W = 1920;
const H = 1080;
let TOTAL_ROUNDS = PLAYER_SETTING_DEFAULTS.rounds;
const FIELD_L = 116.052631578947;
const FIELD_W = 80.3636363636364;
const GRID_COLS = PITCH_COLS;
const GRID_ROWS = PITCH_ROWS;
const CELL_X = FIELD_L / GRID_COLS;
const CELL_Y = FIELD_W / GRID_ROWS;
const MAX_RESPONDERS_PER_EVENT = 6;
const MAX_PLAYER_STEPS = MOVEMENT_PROFILE.maxSteps;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const SKILL_KEYS = ATTRIBUTE_KEYS;
// Every player has 12 integer ratings (1–10). Goalkeeping only contributes for the keeper.
const SKILL_PROFILES = PLAYER_DATA.legacySkillProfiles;
const PLAYER_TENDENCIES = PLAYER_DATA.tendencies;
const SKILL_LABELS = ATTRIBUTE_LABELS;
const HABIT_LABELS = { balanced: '均衡', pass: '偏传球', shoot: '偏射门', dribble: '偏带球' };
const LEADING_LABELS = { attack: '领先时更激进', protect: '领先时护球', spread: '领先时避开密集区' };
const COACH_LABELS = { attack: '高位压迫', possession: '控球渗透', wing: '边路进攻', defend: '低位固守', counter: '防守反击' };
const COACH_STYLES = PLAYER_SETTING_OPTIONS.coachOrders;
const COACH_HINTS = {
  attack: '前场压迫，封出口并保护身后',
  possession: '地面渗透：短传接应、三角连接',
  defend: '防线回收，盯人与保护优先',
  counter: '保留前方出口，夺球后向前',
  wing: '拉宽、套边，中路接应传中',
};
const LANE_LABELS = { balanced: '平衡', left: '左路', center: '中路', right: '右路' };
const LANE_KEYS = PLAYER_SETTING_OPTIONS.focusLane;
let HALFTIME_ROUND = PLAYER_SETTING_DEFAULTS.rounds/2+1;
const MAX_SUBS = 5;
// 阵型预设：格子为 [列, 行]，列 0 是我方球门、列 14 是对方球门
const FORMATION_PRESETS = PLAYER_DATA.formations;
const SUB_PROFILES = PLAYER_DATA.legacyBenchProfiles;
const SUB_ROLES = PLAYER_DATA.benchRoles;
const SUB_TENDENCIES = PLAYER_DATA.benchTendencies;
function cellOf(point) {
  return {
    col: clamp(Math.floor(point.x / CELL_X), 0, GRID_COLS - 1),
    row: clamp(Math.floor(point.y / CELL_Y), 0, GRID_ROWS - 1),
  };
}
function cellPoint(col, row) {
  return { x: (col + 0.5) * CELL_X, y: (row + 0.5) * CELL_Y };
}
function snapped(point) {
  const cell = cellOf(point);
  return cellPoint(cell.col, cell.row);
}
function cellDistance(a,b){return gridSteps(a,b);}
// 进攻方向：以持球方视角划分左/中/右三路，side 0 向 +x 进攻（左路在画面上方）
function laneOf(side, point) {
  const t = side === 0 ? point.y / FIELD_W : 1 - point.y / FIELD_W;
  if (t < 1 / 3) return 'left';
  if (t > 2 / 3) return 'right';
  return 'center';
}
function laneRange(side, lane) {
  const band = FIELD_W / 3;
  if (lane === 'center') return [band, FIELD_W - band];
  return side === 0
    ? (lane === 'left' ? [0, band] : [FIELD_W - band, FIELD_W])
    : (lane === 'left' ? [FIELD_W - band, FIELD_W] : [0, band]);
}


const canvas = document.createElement('canvas');
canvas.width = W;
canvas.height = H;
document.getElementById('game-container').appendChild(canvas);
const ctx = canvas.getContext('2d');
let fieldLayer=null,fieldHasBackdrop=false,fieldContext=ctx;
function resize() {
  const box=document.getElementById('game-container');
  const scale = Math.min((box?.clientWidth||innerWidth) / W, (box?.clientHeight||innerHeight) / H);
  canvas.style.width = `${W * scale}px`;
  canvas.style.height = `${H * scale}px`;
}
addEventListener('resize', resize);
if(!platform.headless&&typeof platform.ResizeObserver==='function')new platform.ResizeObserver(resize).observe(document.getElementById('game-container'));
resize();

const bg = new Image();
bg.src = platform.assetUrl?.('stadium-bg.webp')??'./assets/stadium-bg.webp';
const music = new Audio(platform.assetUrl?.('audio/match-music.mp3')??'./assets/audio/match-music.mp3');
music.loop = true;
music.volume = 0.22;
const kickSfx = new Audio(platform.assetUrl?.('audio/kick.mp3')??'./assets/audio/kick.mp3');
const goalSfx = new Audio(platform.assetUrl?.('audio/goal-cheer.mp3')??'./assets/audio/goal-cheer.mp3');
let muted = true;
let audioStarted = false;
function playSfx(audio) {
  if (muted) return;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

// ---------- 2.5D field projection ----------
const P_TOP = 300;
const P_BOT = 860;
function project(x, y) {
  const t = y / FIELD_W;
  const half = (560 + t * 260) * 0.82;
  return {
    x: W / 2 + (x / FIELD_L - 0.5) * 2 * half,
    y: P_TOP + t * (P_BOT - P_TOP),
    s: 0.75 + t * 0.35,
  };
}
function unproject(sx, sy) {
  const t = clamp((sy - P_TOP) / (P_BOT - P_TOP), 0, 1);
  const half = (560 + t * 260) * 0.82;
  return {
    x: clamp(((sx - W / 2) / (2 * half) + 0.5) * FIELD_L, 0, FIELD_L),
    y: t * FIELD_W,
  };
}

// ---------- Teams and pre-match formation ----------
// A high-pressing 4-3-3 spans the pitch: the front line starts beyond midfield.
const FORMATION = PLAYER_DATA.initialFormation;
const ROLES = PLAYER_DATA.initialRoles;
function makeTeam(side) {
  return FORMATION.map(([fc, fr], i) => {
    const templateCol=i===0?0:Math.floor((fc+.5)*GRID_COLS/15);
    const col = side === 0 ? templateCol : GRID_COLS - 1 - templateCol;
    const row = side === 0 ? Math.floor((fr+.5)*GRID_ROWS/9) : GRID_ROWS - 1 - Math.floor((fr+.5)*GRID_ROWS/9);
    const { x, y } = cellPoint(col, row);
    const tendencies = { ...PLAYER_TENDENCIES[i] };
    return initialiseAttributes({
      side, num: i + 1, displayName:PLAYER_DATA.names[side][i], role: ROLES[i], positionInstruction:positionInstructionFor(FORMATION_PRESETS[0],i), ...tendencies,
      hx: x, hy: y, x, y, tx: x, ty: y, reaction: '',
    }, i, side);
  });
}
function makeBench(side) {
  return SUB_PROFILES.map((profile, i) => {
    return initialiseAttributes({
      side, num: 12 + i, displayName:PLAYER_DATA.names[side][11+i], role: SUB_ROLES[i], ...SUB_TENDENCIES[i],
      hx: 0, hy: 0, x: 0, y: 0, tx: 0, ty: 0, reaction: '', onBench: true,
    }, 11+i, side);
  });
}
const teams = [makeTeam(0), makeTeam(1)];
const benches = [makeBench(0), makeBench(1)];
const state = createMatchState(v415RolePlayer(0,9),PLAYER_SETTING_DEFAULTS);
const pinnedEventVersions=resolveEventVersions(platform.eventVersions);
state.eventVersions={...pinnedEventVersions};state.eventEngineVersion=EVENT_ENGINE_VERSION;
state.customFormationCells=FORMATION_PRESETS[state.formationIndex].cells.map(c=>[...c]);

diagnostics.configure({version:GAME_VERSION,getContext:()=>({phase:state.phase,round:state.round,actionSlot:state.actionsInRound+1,eventType:state.event?.type||null,elapsed:state.event?.elapsed||0,score:[...state.score]})});
for(const [asset,path] of [[bg,'./assets/stadium-bg.webp'],[music,'./assets/audio/match-music.mp3'],[kickSfx,'./assets/audio/kick.mp3'],[goalSfx,'./assets/audio/goal-cheer.mp3']])diagnostics.watchAsset(asset,path);

const initialState=JSON.parse(JSON.stringify(state));
const projectRecords=platform.records||recordFactory?.(()=>buildMatchRecord(),()=>({phase:state.phase,events:state.actionHistory.length}))||createProjectRecords(()=>buildMatchRecord(),()=>({phase:state.phase,events:state.actionHistory.length}));
diagnostics.setFailureSaver(()=>projectRecords.archive());

function restartSavedMatch(){
 continuousFlow?.reset();
 // Freeze the old archive before any reset clears preparation rounds or settings.
 projectRecords.archive();
 const wasFailure=!!state.runtimeFailure,values=JSON.parse(JSON.stringify(state.pendingRoleTuning?.values||v429Tuning())),playbackTempo=state.playbackTempo;
 const coaching=validateCoaching(v446Coaching());for(const side of [0,1]){const pending=state.pendingTeamCoaching[side];if(pending)for(const key of ['familiarity','discipline'])coaching[key][side]=pending.values[key];}
 const savedMorale=[...(state.preMatchMoraleContext||['normal','normal'])];
 const identities=new Map([...teams.flat(),...benches.flat()].map(p=>[v416PlayerId(p),{...(p.preferences||defaultPreferences(p))}]));
 const savedFormation={index:state.formationIndex,cells:state.customFormationCells?.map(c=>[...c]),slots:teams[0].map((p,i)=>p.formationSlot??i),starters:teams[0].map(p=>p.num),substitutes:benches[0].map(p=>p.num)};
 teams[0]=makeTeam(0);teams[1]=makeTeam(1);benches[0]=makeBench(0);benches[1]=makeBench(1);
 const myRoster=[...teams[0],...benches[0]],byNumber=new Map(myRoster.map(p=>[p.num,p]));
 teams[0]=savedFormation.starters.map(num=>byNumber.get(num));benches[0]=savedFormation.substitutes.map(num=>byNumber.get(num));
 teams[0].forEach(p=>{p.onBench=false;});benches[0].forEach(p=>{p.onBench=true;p.x=0;p.y=0;p.tx=0;p.ty=0;});
 for(const key of Object.keys(state))delete state[key];Object.assign(state,JSON.parse(JSON.stringify(initialState)));state.playbackTempo=validPlaybackTempo(playbackTempo);
 state.preMatchMoraleContext=savedMorale;
 teams[0].forEach((p,i)=>{p.formationSlot=savedFormation.slots[i];});state.formationIndex=savedFormation.index;state.customFormationCells=savedFormation.cells;
 state.carrier=v415RolePlayer(0,9);state.selectedPlayer=state.carrier;applyFormation(state.formationIndex);setPossession(state.carrier);syncControlledBall();
 diagnostics.reset();projectRecords.newMatch();state.matchRounds=TOTAL_ROUNDS;state.dutyMemory=[];v418BindSettings();
 state.teamCoaching=coaching;state.pendingTeamCoaching=[null,null];state.teamCoachingChanges=[];state.teamCoachingInitial=validateCoaching(coaching);
 for(const p of [...teams.flat(),...benches.flat()])p.preferences=identities.get(v416PlayerId(p))||defaultPreferences(p);
 for(const side of [0,1])if(savedMorale[side]!=='normal')applyPreMatchContext([...teams[side],...benches[side]],savedMorale[side],nextFormRand);
 state.roleTuning=applyDecisionTuning(values);state.pendingRoleTuning=null;state.roleTuningChanges=[];
 state.v434Preparation=null;state.preparationHistory=[];state.v434KeeperReady=null;state.v434PreparationSequence=0;
 document.getElementById('game-runtime-error')?.remove();document.getElementById('end-controls').hidden=true;
 v416RefreshLengthControl();v424RefreshChemistry();projectRecords.update();last=performance.now();
 if(!platform.headless){render();if(wasFailure)requestAnimationFrame(loop);}
}
document.getElementById('restart-match')?.addEventListener?.('click',()=>restartSavedMatch());
document.getElementById('record-history')?.addEventListener?.('click',()=>projectRecords.show());
// ---------- HUD hit regions ----------
const startButton = { x: 1188, y: 920, w: 286, h: 64 };
const advanceButton = { x: 780, y: 916, w: 290, h: 58 };
const muteButton = { x: 1830, y: 28, w: 58, h: 58 };
const laneButtons = LANE_KEYS.map((lane, i) => ({ lane, x: 42 + i * 72, y: 428, w: 68, h: 42 }));
const styleButtons = COACH_STYLES.map((style, i) => ({
  style, x: 42 + (i % 2) * 144, y: 500 + Math.floor(i / 2) * 38, w: 138, h: 34,
}));
const formationButtons = FORMATION_PRESETS.map((preset, i) => ({ index: i, name: preset.name, x: 372 + (i % 5) * 158, y: 914 + Math.floor(i / 5) * 40, w: 148, h: 34 }));
const halftimeFormationButtons = FORMATION_PRESETS.map((preset, i) => ({ index: i, name: preset.name, x: 280 + (i % 5) * 190, y: 848 + Math.floor(i / 5) * 44, w: 178, h: 38 }));
const halftimeContinueButton = { x: 1280, y: 856, w: 360, h: 66 };
const halftimeFieldRows = teams[0].map((_, i) => ({ index: i, x: 280, y: 268 + i * 52, w: 620, h: 46 }));
const halftimeBenchRows = benches[0].map((_, i) => ({ index: i, x: 980, y: 268 + i * 52, w: 620, h: 46 }));
// 最下方的我方阵容带：11 人两行。放在 y=1008 之后 —— 球场投影最深只到 860，
// 控制面板压缩到 884~1002，所以这一段是完全空的，不会压到任何可点击区域。
const SQUAD_STRIP = { x: 24, y: 1008, w: 1872, h: 68 };
function inRect(point, rect) {
  return point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h;
}
function anyRect(point, rects) { return rects.find((rect) => inRect(point, rect)) || null; }

function isGoalkeeper(player) { return !!player?.role?.includes('门将'); }
function attackDir(side) { return side === 0 ? 1 : -1; }
function goalX(side) { return side === 0 ? FIELD_L : 0; }
function inBounds(x, y) {
  if (typeof x === 'object') ({ x, y } = x);
  return { x: clamp(x, 2, FIELD_L - 2), y: clamp(y, 2, FIELD_W - 2) };
}
function playerPoint(player) { return { x: player.tx, y: player.ty }; }
function closestOnSegment(point, a, b) {
  const vx = b.x - a.x;
  const vy = b.y - a.y;
  const denom = vx * vx + vy * vy || 1;
  const t = clamp(((point.x - a.x) * vx + (point.y - a.y) * vy) / denom, 0, 1);
  const at = { x: a.x + vx * t, y: a.y + vy * t };
  return { point: at, distance: Math.hypot(point.x - at.x, point.y - at.y), t };
}

function addLog(message) {
  state.log.unshift(message);
  state.log.length = Math.min(state.log.length, 12);
}
function findFreeCell(player, target, maxSteps = Infinity) {
  const desired = cellOf(target);
  const start = cellOf({ x: player.tx, y: player.ty });
  const occupied = new Set();
  for (const team of teams) for (const other of team) {
    if (other !== player) {
      const cell = cellOf({ x: other.tx, y: other.ty });
      occupied.add(`${cell.col},${cell.row}`);
    }
  }
  const candidates = [];
  for (let row = 0; row < GRID_ROWS; row++) for (let col = 0; col < GRID_COLS; col++) {
    const cell = { col, row };
    const steps = cellDistance(start, cell);
    if (steps > maxSteps || occupied.has(`${col},${row}`)) continue;
    candidates.push({ cell, steps, distance: cellDistance(desired, cell) });
  }
  candidates.sort((a, b) => a.distance - b.distance || a.steps - b.steps);
  return candidates.length ? cellPoint(candidates[0].cell.col, candidates[0].cell.row) : null;
}
function setPossessionStage0(player) {
  if (!player) return setLooseBall({ x: state.ball.tx, y: state.ball.ty });
  state.possession = player.side;
  state.carrier = player;
  state.controlOffset={x:isGoalkeeper(player)?0:attackDir(player.side)*.9,y:0};
  state.ballZ=isGoalkeeper(player)?.9:0;
  const spot = cellPoint(cellOf(playerPoint(player)).col, cellOf(playerPoint(player)).row);
  state.ball.tx = spot.x;
  state.ball.ty = spot.y;
}
function setLooseBallStage0(point) {
  const spot = {x:clamp(point.x,.1,FIELD_L-.1),y:clamp(point.y,.1,FIELD_W-.1)};
  state.possession = -1;
  state.carrier = null;
  state.controlOffset=null;
  state.ballZ=0;
  state.ball.tx = spot.x;
  state.ball.ty = spot.y;
}
const labelCache=new WeakMap();
function nameOf(p) {
 const prev=labelCache.get(p);
 if(prev&&prev.role===p.role&&prev.num===p.num&&prev.side===p.side)return prev.value;
 const {role,num,side}=p,value=(side===0?'我方':'对手')+num+'号'+role;
 if(p&&typeof p==='object')labelCache.set(p,{role,num,side,value});
 return value;
}
// 随机数统一出口。opts.threshold 用来记录"这次烘焙的阈值"（如听令概率、射正率），
// opts.pass 记录判定结果，这样导出的记录里能直接看出"随机数 < 阈值 → 生效"的因果关系。
function randomFor(label, event = state.event, opts = null) {
  const value = state.routineRandomState==null?Math.random():((state.routineRandomState=(Math.imul(state.routineRandomState,1664525)+1013904223)>>>0)/4294967296);
  const draw = { label, value: Number(value.toFixed(6)) };
  if (opts && Number.isFinite(opts.threshold)) {
    draw.threshold = Number(opts.threshold.toFixed(4));
    draw.comparison = opts.compare || 'lt';
    draw.pass = draw.comparison === 'gt' ? value > draw.threshold : value < draw.threshold;
  }
  if (event?.trace?.randomDraws) event.trace.randomDraws.push(draw);
  else state.pendingRandomDraws.push(draw);
  return value;
}
function skill(player,key){
 if(!player)return 50;
 if(key==='movement')key='running';
 if(key==='goalkeeping'&&!isGoalkeeper(player))return 0;
 if(key==='stamina')return clamp(player.currentStamina??100,0,100);
 return effectiveRating(player,key)*10;
}
function maxPassRange(player) { return passRangeForRating(effectiveRating(player,'passing'),{keeper:isGoalkeeper(player)}); }
function maxShotRange(player) { return BALANCE.main.ranges.shotBase + skill(player, 'shooting') * BALANCE.main.ranges.shotAbility; }
function limitDistance(from, to, maximum) {
  const length = dist(from, to);
  if (length <= maximum || !length) return { ...to };
  const ratio = maximum / length;
  return { x: from.x + (to.x - from.x) * ratio, y: from.y + (to.y - from.y) * ratio };
}

// ---------- Event-driven match simulation ----------
function isMidfieldRole(role) {
  return role.includes('中场') || role.includes('前卫') || role.includes('前腰');
}
function isWideRole(role) {
  return role.includes('边锋') || role.includes('翼卫') || role.includes('边前卫');
}
function isFullBackRole(role) {
  return (role.includes('后卫') || role.includes('翼卫')) && !role.includes('中卫');
}
function roleDutyBonusStage0(player, kind) {
  const role = player.role || '';
  if (role === '门将' || role === '替补门将') return ['SAVE', 'CLAIM', 'COME_OUT'].includes(kind) ? 30 : -1000;
  if ((kind === 'FORWARD_RUN' || kind === 'SHOT') && (role === '中锋' || role.includes('前锋'))) return kind === 'FORWARD_RUN' ? 20 : 15;
  if ((kind === 'FORWARD_RUN' || kind === 'SUPPORT_WIDE' || kind === 'DRIBBLE') && isWideRole(role)) return kind === 'DRIBBLE' ? 10 : 15;
  if ((kind === 'SUPPORT' || kind === 'PASS') && isMidfieldRole(role)) return 15;
  if ((kind === 'INTERCEPT' || kind === 'COVER') && (role === '后腰' || role.includes('后腰'))) return kind === 'INTERCEPT' ? 20 : 15;
  if ((kind === 'MARK' || kind === 'BLOCK' || kind === 'COVER') && role.includes('中卫')) return kind === 'MARK' ? 20 : 15;
  if ((kind === 'PRESS' || kind === 'SUPPORT_WIDE') && isFullBackRole(role)) return kind === 'PRESS' ? 15 : 10;
  if (kind === 'INTERCEPT' && role.includes('中卫')) return 12;
  if ((kind === 'SUPPORT' || kind === 'PASS') && role.includes('替补')) return 6;
  return 0;
}
function addResponse(list, player, kind, target, priority = 0) {
  if (!player || isGoalkeeper(player) && !['SAVE', 'CLAIM', 'COME_OUT'].includes(kind)) return;
  if (list.some((item) => item.player === player)) return;
  list.push({ player, kind, target: inBounds(target.x, target.y), priority: priority + roleDutyBonus(player, kind) });
}
function supportTarget(player, event, forward = true) {
  const side = player.side;
  const direction = attackDir(side);
  // A clearance or pass into space has no named receiver/receiveSpot. Its
  // actual flight endpoint is still a valid anchor for supporting runs.
  const base = event.type === 'pass' ? event.result.receiveSpot || event.flightTarget || event.target || event.start : event.type === 'tackle' ? event.start : event.target || event.start;
  const progress = forward ? 1.2 : 0.35;
  const lane = player.ty < FIELD_W / 2 ? -0.85 : 0.85;
  return inBounds({ x: base.x + direction * CELL_X * progress, y: player.ty + CELL_Y * lane });
}
function goalSideTarget(defendingSide, threat, depth = 0.35, laneShift = 0) {
  const ownGoal = { x: goalX(1 - defendingSide), y: FIELD_W / 2 };
  return inBounds({
    x: threat.x + (ownGoal.x - threat.x) * depth,
    y: threat.y + (ownGoal.y - threat.y) * 0.12 + laneShift * CELL_Y,
  });
}
function isInPenaltyArea(side, point) {
  return inGridPenaltyArea(side, point);
}
function keeperCanArriveFirst(defendingSide, point) {
  const keeper = v415RolePlayer(defendingSide,0);
  const keeperEta = dist(playerPoint(keeper), point) / (0.55 + skill(keeper, 'movement') / 100);
  if (keeperEta > 25) return false;
  const nearestOutfieldEta = teams.flat().filter((p) => !isGoalkeeper(p)).reduce((best, player) => {
    const eta = dist(playerPoint(player), point) / (0.55 + skill(player, 'movement') / 100);
    return Math.min(best, eta);
  }, Infinity);
  return keeperEta + 1.5 < nearestOutfieldEta;
}
const BALL_ROUTE_LABELS={ground:'贴地传球',through:'快速直塞',driven:'直线射门',curve_left:'左弧线',curve_right:'右弧线'};
function routeForEvent(event,target,kind,bend=0){
 return buildBallRoute({...event.physicalStart||event.start,z:event.startHeight||0},{...target,z:event.type==='shoot'?(target.z??.45):0},{kind,bend,apex:event.type==='shoot'?(bend?.20:.06):0,
 speed:event.type==='shoot'?25+skill(event.actor,'shooting')*.08:event.result.mode==='space'?25:18,ratio:event.type==='shoot'?.9:.78});
}
function selectBallRoute(event){
 const intended=event.type==='shoot'?{x:goalX(event.side),y:event.target.y}:event.target;
 const base=event.type==='shoot'?'driven':event.result.mode==='space'?'through':'ground';
 const ability=skill(event.actor,event.type==='shoot'?'shooting':'passing'),length=dist(event.start,intended);
 const candidates=[{kind:base,bend:0}];
 if(ability>=(event.type==='shoot'?65:60)&&length>=13){
  const bend=clamp(length*.16,2.2,5.8)*(.7+.3*ability/95);
  candidates.push({kind:'curve_left',bend:-bend},{kind:'curve_right',bend});
 }
 const maximum=event.type==='shoot'?maxShotRange(event.actor):maxPassRange(event.actor);
 const scored=candidates.map(c=>{
  const route=routeForEvent(event,intended,c.kind,c.bend);let risk=0;
  risk=v47RouteThreats(event.actor,route,event.type).reduce((n,h)=>n+h.risk,0);
  const inside=route.table.every(p=>p.x>=-1e-6&&p.x<=FIELD_L+1e-6&&p.y>=.25&&p.y<=FIELD_W-.25);
  const feasible=inside&&(c.bend===0||route.length<=maximum+.1);
  const cost=c.bend?7+(95-ability)*.12+(route.length/Math.max(1,length)-1)*15:0;
  return {...c,route,feasible,risk,score:feasible?100-risk*24-cost:-10000};
 }).sort((a,b)=>b.score-a.score);
 const selected=scored[0];event.routeKind=selected.kind;event.routeBend=selected.bend;
 event.trace.ballRoute={intendedTarget:{...intended},selected:BALL_ROUTE_LABELS[selected.kind],kind:selected.kind,
 reason:selected.bend?'绕行减少沿途防守压力，计入能力与路程代价':'直接路线更合适，保留普通传球或射门',
 candidates:scored.map(c=>({kind:c.kind,label:BALL_ROUTE_LABELS[c.kind],bend:Number(c.bend.toFixed(3)),score:Number(c.score.toFixed(3)),risk:Number(c.risk.toFixed(3)),feasible:c.feasible,cells:crossedRouteCells(c.route)}))};
}
function prepareActualBallRouteStage0(event){
 selectBallRoute(event);const {actor,start,result}=event;
 if(event.type==='pass'){
  const quality=event.trace.quality.find(q=>q.kind==='pass');const scatter=clamp(BALANCE.main.passScatter.base+(1-quality.quality)*BALANCE.main.passScatter.quality+dist(start,event.target)*BALANCE.main.passScatter.distance,BALANCE.main.passScatter.min,BALANCE.main.passScatter.max);result.passQuality=quality;
  const angle=randomFor(`传球偏移角:${nameOf(actor)}`)*Math.PI*2;
  const radiusRoll=1-event.trace.quality.find(q=>q.kind==='pass').executionDie.u,passKind=dist(start,event.target)>=28||result.clearanceKind==='long'?'longPass':!result.loft?'groundPass':null,points=(passKind?v438Execution()[passKind][event.side]:0)+(passKind==='longPass'?EXECUTION_BALANCE.longAccuracy:EXECUTION_BALANCE.groundAccuracy);
  const adjusted=calibratedPassScatter({target:event.target,angle,die:quality.executionDie,distance:dist(start,event.target),pressure:quality.pressure,loft:!!result.loft,points}),actualScatter=adjusted.radius;result.executionTuning={kind:passKind,...adjusted};
  const scattered=inBounds({x:event.target.x+Math.cos(angle)*actualScatter,y:event.target.y+Math.sin(angle)*actualScatter});
  event.flightTarget=limitDistance(start,scattered,maxPassRange(actor));
  result.passError={radius:Number(actualScatter.toFixed(3)),maxRadius:Number((adjusted.edge+CALIBRATION.pass.missBase+CALIBRATION.pass.missRange).toFixed(3)),angle:Number(angle.toFixed(5)),scatteredTarget:scattered};
 }else{
  const goal={x:goalX(event.side),y:event.target.y};
  const quality=event.trace.quality.find(q=>q.kind==='shot');const calibration=v411ShotCalibration(event);result.positionShotModel=calibration;event.trace.shootingChoiceAtStart=v411Profile(actor,event.result.aerial?.contactPoint||playerPoint(actor),event.target);const chance=calibration.onTarget;
  const roll=Math.min(1-Number.EPSILON,1-quality.executionDie.u);
  result.onTargetChance=Number(chance.toFixed(4));result.onTargetRoll=Number(roll.toFixed(4));result.onTarget=roll<chance;
  const aim=chooseShotAim({goal,onTargetChance:chance,roll,distance:calibration.location.distance,technique:calibration.ratings.technique,pressure:calibration.pressure,mode:calibration.mode});
  result.shotAim=aim;event.flightTarget={...aim.target};result.onTarget=aim.onTarget;
  result.reboundSpot=snapped(inBounds({x:goalX(event.side)-attackDir(event.side)*CELL_X,y:event.target.y+(randomFor(`射门反弹落点:${nameOf(actor)}`)-.5)*10}));
 }
 event.ballRoute=routeForEvent(event,event.flightTarget,event.routeKind,event.routeBend);
 if(event.type==='pass')for(let i=0;i<3&&event.ballRoute.length>maxPassRange(actor)+.001;i++){
  event.flightTarget=limitDistance(start,event.flightTarget,dist(start,event.flightTarget)*maxPassRange(actor)/event.ballRoute.length);
  event.ballRoute=routeForEvent(event,event.flightTarget,event.routeKind,event.routeBend);
 }
 // Reuse the chosen method; never retarget a missed pass towards its receiver.
 event.trace.ballRoute.actual=routeSummary(event.ballRoute);result.actualRange=Number(dist(start,event.flightTarget).toFixed(2));
 result.actualPathRange=Number(event.ballRoute.length.toFixed(2));
 event.trace.ballRoute.targetMissed=cellDistance(cellOf(event.target),cellOf(event.flightTarget))>0;
}
function eventRouteHit(event,point){return event.ballRoute?closestOnRoute(point,event.ballRoute):closestOnSegment(point,event.start,event.flightTarget||event.target);}
function eventRouteContactStage0(event,player,options={}){
 if(!event.ballRoute)return null;
 const minT=options.minT??.04,maxT=options.maxT??.999,maxHeight=options.maxHeight??(isGoalkeeper(player)?2.2:1.35);
 let best=null;
 for(const point of event.ballRoute.table){
  if(point.t<minT||point.t>maxT||point.z>maxHeight||v423HighMiddle(event,point))continue;
  const fraction=routeTimeAtT(event.ballRoute,point.t),time=v45Release(event)+event.ballRoute.duration*fraction,root=v45PointAt(event,player,time);
  const reach=v47ContactReach(player,event.type);
  if(!v47TouchReady(player,root,point,time,event.type,event.initialPositions.get(player)))continue;
  if(dist(root,point)>reach)continue;
  const movement=v45Movement(event,player);if(event.type==='shoot'&&movement?.startTime&&time<movement.startTime)continue;
  const distance=dist(root,point);
  if(!best||distance<best.distance)best={point:{x:point.x,y:point.y,z:point.z},t:point.t,timeFraction:fraction,distance,root,time};
 }
 if(best){const rm=v45Movement(event,player);if(rm&&rm.path?.length&&!rm._reachTiming){const s0=rm.segments?.[0],rs=s0?s0.startTime:(rm.startTime||0),ra=s0?(s0.startTime+(s0.seconds||0)):(rs+pathLength(rm.presentationPath||rm.path)/Math.max(1,rm.presentationSpeed||v45Performance(event,player).playbackSpeed));rm._reachTiming={start:rs,arrival:ra};}}
 event.trace.reachability?.push({player:nameOf(player),kind:event.type,eligible:!!best,contactTime:best?.time??null,root:best?.root??null,reason:best?'实际球路与本时刻身体可达范围相交':'未能在来球时刻赶到可接触范围'});
 return best;
}
function saveRoutePoint(event){
 const ideal={x:goalX(event.side)-attackDir(event.side)*2.5,y:event.flightTarget.y};return eventRouteHit(event,ideal).point;
}

function bakeBallRecovery(event){
 const {result}=event,owner=event.motion.owner;event.ballAfter=[];
 if(owner)return;
 const impact={...result.impactPoint,z:event.ballFlight.end.z||0};
 if(result.outcome==='goal')return;
 const destination={...(result.landing||event.end),z:0};
 if(result.outcome==='blocked'||result.outcome==='saved'||result.passInterceptDeflected){
  const bouncePoint={x:impact.x+(destination.x-impact.x)*.72,y:impact.y+(destination.y-impact.y)*.72,z:0};
  const first=buildBallRoute(impact,bouncePoint,{kind:'deflection',apex:result.outcome==='saved'?.70:.28,speed:13,ratio:.75,duration:result.outcome==='saved'?.36:.26});
  const second=buildBallRoute(bouncePoint,destination,{kind:'bounce',apex:result.outcome==='saved'?.26:.12,speed:6,ratio:0,duration:.25});
  event.ballAfter=[first,second];event.timeline.config.recover=Math.max(event.timeline.config.recover,first.duration+second.duration+.10);
 }else if(dist(impact,destination)>.01||(impact.z||0)>.01)event.ballAfter=[buildBallRoute(impact,destination,{kind:'settle',speed:5,ratio:0,duration:event.timeline.config.recover})];
 event.duration=event.impactTime+event.timeline.config.recover;event.timeline.total=event.duration;
}
function sampleBallRecoveryStage0(event,elapsed){
 let time=Math.max(0,elapsed-event.impactTime);
 for(const leg of event.ballAfter){if(time<leg.duration)return sampleBallRoute(leg,time/leg.duration);time-=leg.duration;}
 return event.ballAfter.length?routePoint(event.ballAfter.at(-1),1):event.ballFlight.end;
}


function assignTask(responses, used, event, task) {
  for (let slot = 0; slot < task.count && v410CanAssign(responses,task.kind); slot++) {
    const pool = task.preferred && slot === 0 && !used.has(task.preferred)
      ? [task.preferred]
      : teams[task.side].filter((p) => !used.has(p) && !isGoalkeeper(p) && (!task.exclude || !task.exclude.has(p)));
    const scored = pool.map((player) => {
      const target = task.targetFor ? task.targetFor(player) : task.target;
      return { player, target, score: taskResponseScore(player, task.kind, target, event, task.tacticalNeed || 0) };
    }).sort((a, b) => b.score - a.score);
    const chosen = scored[0];
    event.trace.tasks.push({
      side: task.side, duty: task.kind, slot, target: task.target || null,
      candidates: scored.slice(0, 5).map((item) => ({ player: nameOf(item.player), target: item.target, score: Number(item.score.toFixed(2)) })),
      selected: chosen ? nameOf(chosen.player) : null,
    });
    if (!chosen) continue;
    addResponse(responses, chosen.player, task.kind, chosen.target, task.priority);
    used.add(chosen.player);
  }
}
function planEventResponsesStage0(event) {
  const { side, actor, type, start, result } = event;
  const opponent = 1 - side;
  const responses = [];
  const used = new Set([actor]);
  const tasks = [];
  const addTask = (teamSide, kind, target, priority, count = 1, extra = {}) => tasks.push({ side: teamSide, kind, target, priority, count, ...extra });
  const flightTarget = event.flightTarget || event.target;
  const routeDefenders = teams[opponent].filter((p) => !isGoalkeeper(p)&&!false)
    .map((p) => ({ player: p, route: eventRouteHit(event,playerPoint(p)) }))
    .filter(item=>!event.ballRoute || item.route.t>.06 && item.route.t<.96 && item.route.distance<CELL_X*2.5)
    .sort((a, b) => a.route.distance - b.route.distance);

  if (type === 'pass') {
    const receivingPoint = result.receiveSpot || flightTarget;
    addTask(side, 'RECEIVE', receivingPoint, 150, 1, { preferred: result.receiver, tacticalNeed: 25 });
    addTask(side, 'SUPPORT', supportTarget(v415RolePlayer(side,5), event, false), 92, 1, { tacticalNeed: 8 });
    addTask(side, 'FORWARD_RUN', supportTarget(v415RolePlayer(side,9), event, true), 88, 1, { tacticalNeed: 10 });
    const routePoint = routeDefenders[0]?.route.point || start;
    addTask(opponent, 'INTERCEPT', routePoint, 120, 1, { preferred:routeDefenders[0]?.player, targetFor:p=>eventRouteHit(event,playerPoint(p)).point, tacticalNeed: 24 });
    addTask(opponent, 'MARK', receivingPoint, 104, 1, { targetFor: (p) => goalSideTarget(opponent, receivingPoint, 0.28, p.ty < FIELD_W / 2 ? -0.25 : 0.25) });
    addTask(opponent, 'COVER', goalSideTarget(opponent, start, 0.38), 82, 1, { tacticalNeed: 14 });
    if (isInPenaltyArea(opponent, receivingPoint) && keeperCanArriveFirst(opponent, receivingPoint)) {
      const keeper = v415RolePlayer(opponent,0);
      addTask(opponent, 'COME_OUT', receivingPoint, 118, 1, { preferred: keeper, tacticalNeed: 30, goalkeeperOnly: true });
    }
  } else if (type === 'duel') {
    // 对抗事件：攻方是持球人，守方是上前抢断的人，两边同时推进
    const carrier = result.carrier || event.actor;
    const challenger = result.challenger || event.actor;
    const attackSide = carrier.side;
    const defendSide = 1 - attackSide;
    // 攻方：持球人变向突破 + 队友接应与前插
    addTask(attackSide, 'BEAT', playerPoint(carrier), 200, 1, { preferred: carrier, exclude: new Set([challenger]), tacticalNeed: 40 });
    addTask(attackSide, 'SUPPORT', supportTarget(v415RolePlayer(attackSide,5), { ...event, type: 'carry' }, false), 78, 1, { tacticalNeed: 10 });
    addTask(attackSide, 'FORWARD_RUN', supportTarget(v415RolePlayer(attackSide,9), { ...event, type: 'carry' }, true), 82, 1, { tacticalNeed: 12 });
    // 守方：上抢者施加对抗 + 队友保护球门、封锁线路
    addTask(defendSide, 'CHALLENGE', playerPoint(carrier), 200, 1, { preferred: challenger, exclude: new Set([carrier]), tacticalNeed: 40 });
    addTask(defendSide, 'COVER', goalSideTarget(defendSide, playerPoint(carrier), 0.38), 104, 1, { tacticalNeed: 18 });
    addTask(defendSide, 'MARK', playerPoint(carrier), 84, 1, { targetFor: (p) => goalSideTarget(defendSide, playerPoint(carrier), 0.22, p.ty < FIELD_W / 2 ? -0.4 : 0.4) });
    for (const item of routeDefenders.slice(0, 2)) {
      addTask(defendSide, 'CUT_LANE', item.route.point, 70, 1, { exclude: new Set([challenger]), tacticalNeed: 8 });
    }
    if (isInPenaltyArea(defendSide, playerPoint(carrier)) && keeperCanArriveFirst(defendSide, playerPoint(carrier))) {
      const keeper = v415RolePlayer(defendSide,0);
      addTask(defendSide, 'COME_OUT', playerPoint(carrier), 112, 1, { preferred: keeper, goalkeeperOnly: true });
    }
  } else if (type === 'carry') {
    addTask(side, 'SUPPORT_WIDE', supportTarget(v415RolePlayer(side,7), event, false), 82, 1, { tacticalNeed: 10 });
    addTask(side, 'FORWARD_RUN', supportTarget(v415RolePlayer(side,9), event, true), 88, 1, { tacticalNeed: 12 });
    addTask(opponent, 'PRESS', event.target, 130, 1, { tacticalNeed: 30 });
    addTask(opponent, 'COVER', goalSideTarget(opponent, event.target, 0.38), 104, 1, { tacticalNeed: 18 });
    addTask(opponent, 'MARK', event.target, 84, 1, { targetFor: (p) => goalSideTarget(opponent, event.target, 0.22, p.ty < FIELD_W / 2 ? -0.4 : 0.4) });
    if (isInPenaltyArea(opponent, event.target) && keeperCanArriveFirst(opponent, event.target)) {
      const keeper = v415RolePlayer(opponent,0);
      addTask(opponent, 'COME_OUT', event.target, 112, 1, { preferred: keeper, goalkeeperOnly: true });
    }
  } else if (type === 'tackle') {
    const attackingSide = opponent;
    addTask(side, 'COVER', goalSideTarget(side, start, 0.38), 100, 1, { tacticalNeed: 18 });
    addTask(side, 'INTERCEPT', closestOnSegment(playerPoint(v415RolePlayer(side,6)), start, playerPoint(result.opponent)).point, 88, 1, { tacticalNeed: 14 });
    addTask(attackingSide, 'SUPPORT', supportTarget(v415RolePlayer(attackingSide,5), { ...event, type: 'carry' }, false), 84, 1, { tacticalNeed: 12 });
    addTask(attackingSide, 'FORWARD_RUN', supportTarget(v415RolePlayer(attackingSide,9), { ...event, type: 'carry' }, true), 78, 1, { tacticalNeed: 8 });
  } else if (type === 'shoot') {
    routeDefenders.slice(0, 2).forEach((item, i) => addTask(opponent, 'BLOCK', item.route.point, 145 - i * 10, 1, { preferred:item.player, targetFor:p=>eventRouteHit(event,playerPoint(p)).point, tacticalNeed: 25 }));
    const keeper = v415RolePlayer(opponent,0);
    const keeperSetPoint = saveRoutePoint(event);
    addTask(opponent, 'SAVE', keeperSetPoint, 160, 1, { preferred: keeper, goalkeeperOnly: true, tacticalNeed: 40 });
    const followZone=v590ShotFollowZone(event),follower=v48NearbyFollowUp(event);if(follower)addTask(side,'REBOUND_READY',followZone,96,1,{preferred:follower,tacticalNeed:16});
    addTask(opponent, 'COVER', goalSideTarget(opponent, followZone, 0.22), 76, 1, { exclude: new Set([keeper]), tacticalNeed: 10 });
  } else if (type === 'scramble') {
    for (const teamSide of [0, 1]) addTask(teamSide, teamSide === side ? 'SECOND_BALL' : 'CHALLENGE', start, 96, 2, { exclude: new Set([actor]), tacticalNeed: 22 });
    for (const teamSide of [0, 1]) {
      if (!isInPenaltyArea(teamSide, start) || !keeperCanArriveFirst(teamSide, start)) continue;
      const keeper = v415RolePlayer(teamSide,0);
      addTask(teamSide, 'CLAIM', start, 108, 1, { preferred: keeper, goalkeeperOnly: true, tacticalNeed: 34 });
    }
  }

  tasks.sort((a, b) => b.priority - a.priority);
  for (const task of tasks) {
    if (task.goalkeeperOnly) {
      const keeper = task.preferred;
      if (keeper && !used.has(keeper) && v410CanAssign(responses,task.kind)) {
        addResponse(responses, keeper, task.kind, task.target, task.priority);
        used.add(keeper);
      }
    } else assignTask(responses, used, event, task);
  }
  return v410LimitResponses(responses);
}
function scoreResponsePositionStage0(player, point, intent, event) {
  const kind = intent.kind;
  const targetDistance = dist(point, intent.target);
  const opponentSide = 1 - player.side;
  const opponents = teams[opponentSide].filter((p) => !isGoalkeeper(p)).map((p) => dist(point, playerPoint(p)));
  const nearestEnemy = opponents.length ? Math.min(...opponents) : 24;
  let score = -targetDistance * (['RECEIVE', 'SECOND_BALL', 'CHALLENGE', 'SAVE', 'CLAIM', 'COME_OUT'].includes(kind) ? 2.0 : 1.15);
  // 对抗中的两名主角必须真正朝对方靠拢，否则会出现"隔空抢断"
  if (kind === 'CHALLENGE' || kind === 'BEAT') score -= targetDistance * 2.6;
  if (['RECEIVE', 'SECOND_BALL', 'SUPPORT', 'SUPPORT_WIDE', 'FORWARD_RUN'].includes(kind)) {
    score += Math.min(nearestEnemy, 22) * 0.72;
    score += attackDir(player.side) * (point.x - player.tx) * (kind === 'FORWARD_RUN' ? 1.1 : 0.45);
    score += Math.log(laneInfluence({...player,preferences:v419Prefs(player)},point,v446Response(player,event),DECISION_CONFIG).multiplier)*8;
  }
  if (['INTERCEPT', 'BLOCK'].includes(kind)) {
    const lane = eventRouteHit(event,point);
    score -= lane.distance * 1.8;
    if(event.ballRoute&&closestOnRoute(point,event.ballRoute).distance<=v47ContactReach(player,event.type))score+=18;
  }
  if(kind==='CONTINUE_RUN')score-=targetDistance*4;
  if (['MARK', 'COVER', 'PRESS'].includes(kind)) {
    const threat = event.actor ? playerPoint(event.actor) : event.start;
    const ownGoal = { x: goalX(1 - player.side), y: FIELD_W / 2 };
    const lane = closestOnSegment(point, threat, ownGoal);
    score -= lane.distance * 1.15;
    if (kind !== 'PRESS') score += Math.max(0, dist(threat, ownGoal) - dist(point, ownGoal)) * 0.22;
  }
  return score;
}
// Carrier root stays fixed. A defender enters the carrier cell for contact and
// exits to an adjacent cell: two real steps, even if the final cell is unchanged.
function adjacentContact(a,b,event=state.event){
 if(continuousPitch){
  const planned=event.tackleTrigger;
  if(planned?.defender===b&&planned.meet)return planned.meet;
  const from=event.initialPositions?.get(b);
  if(!from||isGoalkeeper(b))return null;
  const until=event.contact?.time??(event.result.moveIntent==='protect'?.43:.36);
  const c=meetAt(b,from,playerPoint(a),until,v45Performance(event,b,'run'));
  if(!c||event.contact&&pitchDistance(event.contact.b,c.b)<.72)return null;
  return c;
 }
 const pa=playerPoint(a),pb=playerPoint(b),gap=dist(pa,pb);if(cellDistance(cellOf(pa),cellOf(pb))!==1||!gap)return null;
 const blockers=new Set(teams.flat().filter(p=>p!==a&&p!==b).map(p=>v45CellKey(cellOf(playerPoint(p)))));
 if(!findGridPath(cellOf(pb),cellOf(pa),blockers,1))return null;
 const m=event?.trace.movements.find(x=>x.player===nameOf(b)),spent=m?.pathSteps||0,budget=v45Performance(event,b).maxSteps;
 if(spent+2>budget&&!(continuousPitch&&event.tackleTrigger?.timed))return null;
 const nx=(pb.x-pa.x)/gap,ny=(pb.y-pa.y)/gap,anchor={x:pa.x+nx*1.7,y:pa.y+ny*1.7};
 const arrival=(m?.arrivalTime||0)+dist(pb,anchor)/v45Performance(event,b).playbackSpeed;
 const carrierArrival=v45Movement(event,a)?.arrivalTime||0;
 if(event.type==='carry'&&(event.result.moveIntent==='advance'||continuousPitch&&event.result.moveIntent!=='protect')&&arrival>carrierArrival+.12)return null;
 return {point:{x:pa.x+nx*.9,y:pa.y+ny*.9},a:{...pa},b:anchor,distance:1.7,time:Math.max(arrival,carrierArrival)+.035};
}
function recordContactExcursion(event){
 const c=event.contact,p=c.challenger;let m=v45Movement(event,p);
 if(!m){m={player:nameOf(p),duty:'CHALLENGE',from:{...event.initialPositions.get(p)},to:{...playerPoint(p)},path:[{...event.initialPositions.get(p)}],pathSteps:0,maxSteps:v45Performance(event,p).maxSteps};event.trace.movements.push(m);}
 if(continuousPitch&&event.tackleTrigger?.timed)m.maxSteps=Math.max(m.maxSteps||0,m.pathSteps+2);
 m.approachSteps=m.pathSteps;m.via={...playerPoint(c.carrier)};m.pathSteps+=2;m.contactSteps=1;m.returnSteps=1;
}
function canReachBallStage0(player,point){
 const e=state.event,p=e?.ballRoute&&e.initialPositions?v45PointAt(e,player,v45BallTime(e,point)):playerPoint(player);
 if(e?.result.aerial||e?.v4Aerial&&(point.z||0)>.35)return Math.abs(p.x-point.x)<=CELL_X/2+.35&&Math.abs(p.y-point.y)<=CELL_Y/2+.35;
 return dist(p,point)<=v47ContactReach(player,e?.type||'pass');
}
function ballContactAnchorStage0(player, point) {
  const p = playerPoint(player), d = dist(p, point) || 1;
  const step = Math.max(0, d - 0.8);
  return { x: p.x + (point.x - p.x) / d * step, y: p.y + (point.y - p.y) / d * step };
}
function planSimultaneousMovementStage0(event,responses){
 const all=teams.flat(),occupied=new Set(all.map(p=>v45CellKey(cellOf(playerPoint(p))))),reserved=new Set(),moved=new Set();
 const options=(p,budget=v45Performance(event,p).maxSteps)=>{
  const from=event.initialPositions.get(p),start=cellOf(from),blocked=new Set(reserved);blocked.delete(v45CellKey(start));const cells=[];
  if(event.type==='carry'&&p===event.actor&&event.result.moveIntent==='dribble'){
   for(const d of teams[1-p.side])blocked.delete(v45CellKey(cellOf(event.initialPositions.get(d))));
  }
  const routes=reachableGridPaths(start,blocked,budget);
  for(let row=Math.max(0,start.row-budget);row<=Math.min(GRID_ROWS-1,start.row+budget);row++)for(let col=Math.max(0,start.col-budget);col<=Math.min(GRID_COLS-1,start.col+budget);col++){
   const c={col,row},key=v45CellKey(c);if(reserved.has(key)||occupied.has(key)&&key!==v45CellKey(start))continue;
   // A diving keeper may reach toward an occupied square, but cannot finish
   // inside a teammate's cell. Keep the save contest; choose a free landing.
   if(isGoalkeeper(p)&&event.type==='shoot'&&occupied.has(key)&&key!==v45CellKey(start))continue;
   if(event.type==='carry'&&p===event.actor){
    if(event.result.moveIntent==='protect'&&(c.col!==start.col||c.row!==start.row))continue;
    if(occupied.has(v45CellKey(c))&&(c.col!==start.col||c.row!==start.row))continue;
   }
   const path=routes.get(key)?.path;if(!path)continue;
   if(event.type==='carry'&&p===event.actor&&event.result.moveIntent==='advance'&&path.slice(1).some(v=>teams[1-p.side].some(d=>cellDistance(v,cellOf(event.initialPositions.get(d)))<=1)))continue;
   const points=path.map(c=>cellPoint(c.col,c.row));points[0]={...from};
   if(event.v49ReturningKeepers?.has(p)&&points.length===1&&dist(from,cellPoint(col,row))>.01)points.push(cellPoint(col,row));
   if(event.v49ReturningKeepers?.has(p)&&event.type==='carry'){const actorTime=v45Movement(event,event.actor)?.arrivalTime||event.duration;if(pathLength(points)/v45Performance(event,p).playbackSpeed>actorTime+.02)continue;}
   if(event.type==='pass'&&event.v4Aerial&&pathLength(points)/v45Performance(event,p).playbackSpeed>v45Release(event)+event.ballRoute.duration*event.v4Aerial.handoffFraction)continue;
   if(event.type==='carry'&&p!==event.actor&&!event.v49ReturningKeepers?.has(p)){const actorTime=v45Movement(event,event.actor)?.arrivalTime;if(actorTime!=null&&pathLength(points)/v45Performance(event,p).playbackSpeed>actorTime+.045)continue;}
   cells.push({...c,steps:path.length-1,point:continuousPitch?points.at(-1):cellPoint(col,row),path:points});
  }return cells;
 };
 const assign=(p,kind,c)=>{if(!c||moved.has(p))return;const perf=v45Performance(event,p);
  if(kind==='SAVE'){const target=responses.find(r=>r.player===p&&r.kind==='SAVE')?.target;if(target){const mid=cellPoint(c.col,c.row),guard={x:clamp(target.x,mid.x-CELL_X/2+.12,mid.x+CELL_X/2-.12),y:clamp(target.y,mid.y-CELL_Y/2+.12,mid.y+CELL_Y/2-.12)};c={...c,point:guard,path:[...c.path,...(dist(c.path.at(-1),guard)>.01?[guard]:[])]};}}
  if(continuousPitch&&event.type==='carry'&&p===event.actor&&event.result.moveIntent!=='protect'&&!event.decision?.wholeFlowTerminal)c=oncomingChallenge(event,c);
  else if(event.type==='carry'&&p===event.actor&&event.result.moveIntent==='dribble')c=v46StopAtEncounter(event,c);
  const arrival=pathLength(c.path)/perf.playbackSpeed;
  const startTime=kind==='KEEPER_RETURN'&&p===event.actor&&event.type==='pass'?v45Release(event)+.03:event.type==='shoot'&&['BLOCK','SAVE'].includes(kind)?v45Release(event)+.025+(10-p.awareness)*.006:0;
  event.trace.movements.push({player:nameOf(p),duty:kind,startTime,from:{...event.initialPositions.get(p)},to:c.point,path:c.path,score:Number((c.score||0).toFixed(2)),maxSteps:c.advanceTime?Math.ceil(c.advanceTime*perf.playbackSpeed/Math.min(CELL_X,CELL_Y)):perf.maxSteps,pathSteps:c.steps,arrivalTime:Number((arrival+startTime).toFixed(4)),speed:perf.speed,performance:perf});
  p.tx=c.point.x;p.ty=c.point.y;reserved.add(v45CellKey(c));moved.add(p);p.reaction=p===event.actor?'主动·'+kind:kind;
 };
 if(event.type==='duel'||event.type==='tackle'&&!event.result.outOfRange){const c=event.result.carrier||event.result.opponent,d=event.result.challenger||event.actor;assign(c,'PROTECT',options(c,0)[0]);if(cellDistance(cellOf(playerPoint(c)),cellOf(playerPoint(d)))===1)assign(d,'CHALLENGE',options(d,0)[0]);}
 const intents=[];
 if(event.type==='carry'&&event.result.moveIntent==='protect')assign(event.actor,'PROTECT',options(event.actor,0)[0]);
 if(event.type==='carry')intents.push({player:event.actor,kind:'DRIBBLE',target:event.target,priority:170});
 if(['tackle','duel'].includes(event.type))intents.push({player:event.actor,kind:'PRESS',target:event.target,priority:170});
 if(event.type==='scramble')intents.push({player:event.actor,kind:'SECOND_BALL',target:event.start,priority:170});
 intents.push(...responses);
 event.v49ReturningKeepers=new Set();
 for(const p of all.filter(isGoalkeeper)){
  if(event.result?.restart?.cornerPlan?.keeperUp&&p.side===event.side)continue;
  if(responses.some(r=>r.player===p)||p===event.actor&&event.type!=='pass'||p===state.carrier&&p!==event.actor||dist(event.initialPositions.get(p),{x:p.hx,y:p.hy})<.03)continue;
  event.v49ReturningKeepers.add(p);v45Performance(event,p,'run');intents.push({player:p,kind:'KEEPER_RETURN',target:{x:p.hx,y:p.hy},priority:-10});
 }
 for(const intent of intents.sort((a,b)=>b.priority-a.priority)){
  const p=intent.player;if(moved.has(p))continue;
  if(continuousPitch&&event.type==='carry'&&p===event.actor&&['advance','dribble'].includes(event.result.moveIntent)&&!event.decision?.wholeFlowTerminal){
   const a=event.initialPositions.get(p),b=event.result.requestedTarget||intent.target,perf=v45Performance(event,p,'carry');
   const seconds=clamp(.55+(p.control||5)*.018+Math.min(.38,nearestEnemyDistance(p.side,a)/44),.61,1.10);
   const lane=carryLane(event,teams,p,a,b,perf,seconds,state.netMemory?.flow?.motion);
   if(lane){
    const probe=event.pitchProbes??={};probe.metric=1;
    if(lane.turn)probe.cutAround=1;
    const point=lane.length>.3?lane.point:{...a};
    const steps=lane.length>.3?Math.max(1,Math.ceil(lane.length/4)):0;
    const path=steps?Array.from({length:steps+1},(_,i)=>({x:a.x+(point.x-a.x)*i/steps,y:a.y+(point.y-a.y)*i/steps})):[a];
    perf.playbackSpeed=lane.worldSpeed;
    assign(p,intent.kind,{...cellOf(point),point,path,steps,advanceTime:seconds});continue
   }
  }
  const adjacent=cellDistance(cellOf(playerPoint(p)),cellOf(intent.target))===1;
  if(event.type==='carry'&&['PRESS','DOUBLE_PRESS'].includes(intent.kind)){assign(p,intent.kind,options(p,0)[0]);continue;}
  if(event.type==='scramble'&&cellDistance(cellOf(playerPoint(p)),cellOf(event.start))<=1||intent.kind==='DOUBLE_PRESS'&&adjacent||intent.kind==='PRESS'&&event.type==='carry'&&cellDistance(cellOf(playerPoint(p)),cellOf(event.initialPositions.get(event.actor)))===1){assign(p,intent.kind,options(p,0)[0]);continue;}
  const choices=options(p).map(c=>({...c,score:scoreResponsePosition(p,c.point,intent,event)-(intent.kind==='DRIBBLE'?dist(c.point,intent.target)*6:intent.kind==='RECEIVE'&&event.result.mode==='feet'?dist(c.point,intent.target)*3:0)+skill(p,'awareness')*.015}));
  choices.sort((a,b)=>b.score-a.score||a.steps-b.steps||a.row-b.row||a.col-b.col);assign(p,intent.kind,choices[0]);
 }
 event.trace.keeperReturns=event.trace.movements.filter(m=>m.duty==='KEEPER_RETURN').map(m=>({...m,consumesResponseSlot:false}));
 return responses;
}
// Reserve a real adjacent recovery cell, paying for both approach and escape.


function contestScoreStage0(player,point,type,attackingSide=-1,distanceOverride=null){
 const diceEvent=state.event;
 if(['SHOT_BLOCK','SAVE'].includes(type)&&diceEvent?.type==='shoot'&&diceEvent.result.positionShotModel?.diceModel){
  const projectile=player.num===0,actual=projectile?diceEvent.actor:player,kind=projectile?'shot':isGoalkeeper(player)?'keeper':'block';
  let effectiveBeatKeeper=diceEvent.result.positionShotModel.goalGivenOnTarget;
  let ceiling=projectile?diceUpper(actual,diceEvent.result.aerial?.mode==='header'?'headerShot':'shot'):kind==='keeper'?diceEvent.result.positionShotModel.diceModel.keeperUpper:diceUpper(actual,'block')*(v46CellEqual(v434ReactionRoot(diceEvent,actual,v45BallTime(diceEvent,point)),point)?CALIBRATION.block.sameCell:EXECUTION_BALANCE.adjacentBlock);
  if(kind==='keeper'){
   const saveSpecial=tryTriggerSaveSpecial(diceEvent,actual,{state,isGoalkeeper,randomFor,halftimeRound:HALFTIME_ROUND});
   if(saveSpecial){
    const m=diceEvent.result.positionShotModel;
    effectiveBeatKeeper=clamp(m.goalGivenOnTarget-saveSpecial.keeperSavePoints/100,.06,.92);
    ceiling=inverseConditional(m.diceModel.attack,m.diceModel.aimThreshold,effectiveBeatKeeper);
    m.keeperSpecialSave={id:saveSpecial.id,name:saveSpecial.name,beforeBeatKeeper:m.goalGivenOnTarget,afterBeatKeeper:effectiveBeatKeeper,keeperUpper:ceiling};
   }
  }
  const die=executionDie(diceEvent,kind+':'+actual.side+'-'+actual.num,Math.max(1e-9,ceiling),randomFor,{kind,player:nameOf(actual),geometryFactor:kind==='block'?ceiling/diceUpper(actual,'block'):1});
  const p=effectiveBeatKeeper,score=kind==='keeper'&&p>=1?-1:kind==='keeper'&&p<=0?1e12:die.score;
  diceEvent.trace.abilityContests??=[];diceEvent.trace.abilityContests.push({type,player:nameOf(player),ability:die.upper,roll:die.u,score,model:'single-shot-quality',cachedKey:die.key,geometryFactor:die.geometryFactor});return score;
 }

 if(type==='PASS'&&diceEvent?.type==='pass'){
  const projectile=player.num===0,actual=projectile?diceEvent.actor:player,kind=projectile?'pass':player.side!==diceEvent.side?'intercept':null;
  if(kind){
   const q=diceEvent.trace.quality?.find(q=>q.kind==='pass'),factor=1;
   const die=executionDie(diceEvent,kind+':'+actual.side+'-'+actual.num,diceUpper(actual,kind==='intercept'&&isGoalkeeper(actual)?'keeperIntercept':kind,factor),randomFor,{kind,player:nameOf(actual),rating:diceRating(actual,kind==='intercept'&&isGoalkeeper(actual)?'keeperIntercept':kind)});
   const multiplier=projectile?EXECUTION_BALANCE.passContest:1,score=die.score*multiplier;diceEvent.trace.abilityContests??=[];diceEvent.trace.abilityContests.push({type,player:nameOf(player),ability:die.upper,roll:die.u,score,rawScore:die.score,multiplier,model:'one-execution-die',cachedKey:die.key});return score;
  }
 }

 const attacker=player.side===attackingSide,e=state.event;
 let w;
 if(type==='TACKLE')w=attacker?BALANCE.main.contest.weights.tackleAttack:BALANCE.main.contest.weights.tackleDefence;
 else if(type==='HEADER')w=BALANCE.main.contest.weights.header;
 else if(type==='VOLLEY')w=BALANCE.main.contest.weights.volley;
 else if(type==='PASS')w=player.num===0?BALANCE.main.contest.weights.passer:attacker?BALANCE.main.contest.weights.receiver:isGoalkeeper(player)?BALANCE.main.contest.weights.keeperPass:BALANCE.main.contest.weights.intercept;
 else if(type==='SAVE')w=isGoalkeeper(player)?BALANCE.main.contest.weights.keeperSave:e?.result.aerial?.mode==='header'?BALANCE.main.contest.weights.headerShot:BALANCE.main.contest.weights.footShot;
 else if(type==='SHOT_BLOCK')w=attacker?(e?.result.aerial?.mode==='header'?BALANCE.main.contest.weights.headerShot:BALANCE.main.contest.weights.footShot):BALANCE.main.contest.weights.block;
 else if(type==='LOOSE'&&isGoalkeeper(player))w=BALANCE.main.contest.weights.keeperLoose;
 else if(type==='CLAIM')w=isGoalkeeper(player)?BALANCE.main.contest.weights.keeperClaim:BALANCE.main.contest.weights.claim;
 else w=BALANCE.main.contest.weights.loose;
 const components=Object.entries(w).map(([key,weight])=>({key,rating:player[key],effective:skill(player,key),weight}));
 const activeDefence=player.num!==0&&(attackingSide===0||attackingSide===1)&&!attacker&&['TACKLE','PASS','CLAIM','SAVE','SHOT_BLOCK','HEADER','VOLLEY'].includes(type);
 const defFactor=activeDefence?(fitness(player).defence):1;
 const ability=components.reduce((n,c)=>n+c.effective*c.weight,0)*defFactor,roll=randomFor('执行发挥:'+type+':'+nameOf(player),e),variation=(roll-.5)*BALANCE.main.contest.variation+(roll<BALANCE.main.contest.badRollChance?-BALANCE.main.contest.badRollCost:0);
 let context=0;
 if(player.num===0&&e?.trace.quality){const q=e.trace.quality.find(x=>x.kind===(e.type==='shoot'?'shot':'pass'));if(q)context=-q.difficulty*100;}
 if(type==='SAVE'&&isGoalkeeper(player))context+=BALANCE.main.contest.keeperBonus;
 if(type==='LOOSE'&&!e?.v546Race){const arrival=e?.looseArrivals?.find(x=>x.player===player);if(arrival)context-=Math.max(0,arrival.arrivalTime-e.looseEarliest)*BALANCE.main.contest.arrivalCost;}
 const score=ability+variation+context;
 e?.trace.abilityContests?.push({type,player:nameOf(player),components,ability:Number(ability.toFixed(3)),roll,variation:Number(variation.toFixed(3)),context:Number(context.toFixed(3)),score:Number(score.toFixed(3))});return score;
}
// distanceOverride：对抗事件里双方坐标已被吸附到网格中心，
// 直接用坐标算 proximity 会退化成一格/两格（7/14 米）。传入真实接触距离即可。


function contestProxy(source,point) { return {...source,num:0,tx:point.x,ty:point.y}; }

// 每个事件有自己的阶段化时间轴：蓄力(wind) → 响应/执行(response) → 球飞行(flight) → 余韵(recover)
// 动画挂在阶段上，主循环只负责推进 elapsed 并按阶段派发。
// duel（对抗）是唯一一条攻防双方并行动作的时间轴：
//   wind     防守者冲刺靠近   ‖ 带球人观察、调整重心
//   response 防守者伸脚       ‖ 带球人变向          ← 两条轨道同时推进
//   recover  结果余韵：抢到球 / 被过人 / 松球
const EVENT_TIMELINES = {
  pass: { wind: 0.18, response: 0.42, flight: 0.44, recover: 0.34 },
  shoot: { wind: 0.22, response: 0.38, flight: 0.34, recover: 0.55 },
  duel: { wind: 0.26, response: 0.40, flight: 0, recover: 0.58 },
  carry: { wind: 0.16, response: 0.44, flight: 0, recover: 0.26 },
  tackle: { wind: 0.14, response: 0.40, flight: 0, recover: 0.42 },
  scramble: { wind: 0.12, response: 0.44, flight: 0, recover: 0.32 },
};
function timelineFor(type) {
  const base = EVENT_TIMELINES[type] || EVENT_TIMELINES.pass;
  return { ...base };
}
// 把阶段配置编译成绝对时间点，方便主循环按 elapsed 派发
function buildTimeline(type) {
  const cfg = timelineFor(type);
  const marks = { windEnd: cfg.wind, responseEnd: cfg.wind + cfg.response, flightEnd: cfg.wind + cfg.response + cfg.flight };
  return {
    config: cfg,
    windEnd: Number(marks.windEnd.toFixed(4)),
    responseEnd: Number(marks.responseEnd.toFixed(4)),
    flightEnd: Number(marks.flightEnd.toFixed(4)),
    total: Number((marks.flightEnd + cfg.recover).toFixed(4)),
  };
}
function phaseAt(event, elapsed) {
  const t = event.timeline;
  if (elapsed < t.windEnd) return 'wind';
  if (elapsed < t.responseEnd) return 'response';
  if (elapsed < t.flightEnd) return 'flight';
  return 'recover';
}
function beginEventStage0({ side, actor, type, target, description, result = {}, decision = null }) {
 if(state.routinePlan&&state.routineTerminal)decision={...decision,wholeFlowTerminal:true,routineId:state.routinePlan.id};
 const attackSeries=type==='scramble'?null:v530CurrentAttackSeries(side);
  state.phase = 'resolving';
  for (const team of teams) for (const p of team) p.reaction = '';
  const ballPoint = state.carrier ? playerPoint(state.carrier) : { x: state.ball.tx, y: state.ball.ty };
  const start = type==='scramble'||continuousPitch&&!result.restart&&['carry','pass'].includes(type)?{...ballPoint}:snapped(ballPoint);
  const eventTarget = target ? type==='shoot'?{x:goalX(side),y:target.y}:type==='scramble'||type==='pass'&&result.clearanceKind==='touchline'?{x:target.x,y:target.y}:snapped(target) : start;
  const timeline = buildTimeline(type);
  const event = {
    side, actor, type, start, physicalStart:{x:state.ball.x,y:state.ball.y,z:state.ballZ||0}, startHeight:state.carrier?v4KeeperHeight(state.carrier):0, target: eventTarget, end: { ...eventTarget }, result, decision,
    actionSlot: state.actionsInRound + 1, coachOrder: state.coachOrders[side], focusLane: state.focusLane[side],
    ranges: { pass: Number(maxPassRange(actor).toFixed(2)), shot: Number(maxShotRange(actor).toFixed(2)) },
    trace: { randomDraws: state.pendingRandomDraws.splice(0), tasks: [], movements: [], contests: [], fatigue: [], animations: [] },
    timeline,
    elapsed: 0, responseDuration: timeline.responseEnd, flightDuration: timeline.flightEnd - timeline.responseEnd,
    duration: timeline.total,
    resolved: false, responsesComplete: false, stageFired: {},
  };
  event.v530SeriesAction=attackSeries?Math.min(3,attackSeries.used+1):null;
  event.v530SeriesId=attackSeries?.id??null;
  event.flightTarget = type === 'shoot' ? { x: goalX(side), y: eventTarget.y } : eventTarget;
  state.event = event;
  if(continuousPitch&&type==='pass'&&result.receiver&&!result.restart&&!result.clearanceKind&&!result.secureOutlet){
    v45PrepareTiming(event);
    sizePassLead(event,v45Release(event),movementPerformance(result.receiver,'run',.5,.5,.5,0).playbackSpeed);
    // The receiver reads the intended destination, not scatter, opposition
    // rolls, the eventual owner or a simulated outcome. A failed pass burns
    // this read. The next decision revalidates the field with the SAME dice.
    const p=result.receiver,arrival=result.receiveSpot||event.target;
    if(!isGoalkeeper(p)&&!result.aerial&&!event.decision?.wholeFlowTerminal&&p!==actor&&p.side===side){
      const read=v419Select(p,event,{x:arrival.x,y:arrival.y});
      const aim=read.selected?.target;
      if(aim&&Number.isFinite(aim.x+aim.y)){
        event.v419Read={...read,readBy:p.side*100+p.num};
        event.trace.firstLook={id:p.num+p.side*100,action:read.selected.type,target:{x:aim.x,y:aim.y},
         pressure:teams[1-side].some(op=>Math.hypot((op.x-arrival.x)*105/FIELD_L,(op.y-arrival.y)*68/FIELD_W)<4.2)};
      }
    }
  }
  if(type==='pass'||type==='shoot')prepareActualBallRoute(event);
  actor.reaction = `主动·${type}`;
  // duel：在球员开始移动前先记录"真实起始间距"。
  // 结算时双方坐标已被吸附到网格中心，格距会退化成一格或两格（7/14 米），
  // 无法反映真实接触程度，所以这里抢在移动前把真实距离存下来。
  if (type === 'duel' && result.carrier && result.challenger) {
    const trueStart = dist(playerPoint(result.carrier), playerPoint(result.challenger));
    result.startGap = Number(trueStart.toFixed(2));
  }
  if (type === 'pass') state.stats[side].passes++;
  if (type === 'shoot') state.stats[side].shots++;
  if (type === 'tackle' || type === 'duel') state.stats[side].tackles++;
  if (type === 'scramble') actor.reaction = '主动·争球';
  if (type === 'duel') actor.reaction = '主动·上抢';

  event.trace.positionsBefore=snapshotAllPositions();event.trace.ballBefore=snapshotBallState();
  event.trace.motionSamples=[];
  event.initialPositions = new Map(teams.flat().map(p => [p, {x:p.x,y:p.y}]));
  event.pressPolicy = Object.freeze(v43PlanPressPolicy(event));
  event.trace.pressPolicy = {mode:event.pressPolicy.mode,carrier:event.pressPolicy.carrier?nameOf(event.pressPolicy.carrier):null,maxActiveOpponents:event.pressPolicy.maxActiveOpponents,decidedBeforeContest:true};
  const responses = planEventResponses(event);
  event.responses = responses;
  v430ConfirmIntents(event);
  event.v590Flight=classifyBallReaction(event);
  planSimultaneousMovement(event, responses);
  const reactionDeps={teams,point:playerPoint,cell:cellOf,cellPoint,reachableGridPaths,performance:v45Performance,pathLength,nameOf,isGoalkeeper,release:v45Release};
  planFirstBall(event,reactionDeps);
  v540PlanConcurrentDefence(event);
  if(continuousPitch&&event.type==='carry'&&event.result.moveIntent!=='protect'){
   // A distant press that cannot meet this carry is still a recovery duty.
   // Remove the empty assignment, not the runner.
   const failed=event.responses.filter(r=>['PRESS','DOUBLE_PRESS'].includes(r.kind)&&event.tackleTrigger?.defender!==r.player&&!v45Movement(event,r.player)?.pathSteps);
   event.responses=event.responses.filter(r=>!failed.includes(r));
   const before=event.trace.movements.length;
   event.trace.movements=event.trace.movements.filter(m=>m.pathSteps||
     !teams[1-side].some(d=>!isGoalkeeper(d)&&nameOf(d)===m.player&&!event.responses.some(r=>r.player===d)));
   (event.pitchProbes??={}).recovering=Math.max(failed.length,before-event.trace.movements.length);
  }
  planSecondBall(event,reactionDeps);
  netPlanner.plan(event,{memory:state.netMemory??={},teams,point:playerPoint,cell:cellOf,cellPoint,reachableGridPaths,performance:v45Performance,pathLength,routeCells:crossedRouteCells});
  planFormationReaction(event,reactionDeps);
  prepositionRoutine(event,{state,teams,performance:v45Performance,key:q=>v45CellKey(cellOf(q)),cell:cellOf,point:cellPoint,path:shortestGridPath,name:nameOf});
  const protectedCarrier=event.pressPolicy.carrier;
  event.trace.pressPolicy.carrierStationaryBeforeContact=event.pressPolicy.mode==='protect'&&dist(event.initialPositions.get(protectedCarrier),playerPoint(protectedCarrier))<.001;
  prepareEventMotion(event);
  sanitizeNetPresentation(event,{cell:cellOf,pathLength});
  if(!continuousPitch)planSharedExits(event);
  planRunningHandoff(event);
  if(type==='carry' && event.contact)state.stats[event.contact.challenger.side].tackles++;
  event.trace.positionsPlanned=snapshotAllPositions();
  diagnostics.record('event-begin',{type,actor:nameOf(actor),outcome:event.result.outcome,retentionMode:event.result.retentionMode||null});
  // Initialize all 22 poses before this same frame is rendered.
  updateEventMotion(event);
  if(type==='scramble'){const players=new Set([event.actor,...event.responses.map(r=>r.player)]),a=[...players].filter(p=>p.side===0).length,b=players.size-a;addLog(`无人控球，我方${a}人、对手${b}人同时追球，抵达后共同争抢。`);}else addLog(event.ballRoute?`${description}（${BALL_ROUTE_LABELS[event.routeKind]}）`:description);
  const specialLine=formatSpecialMoveLog(event);if(specialLine)addLog(specialLine);
}
const MATCH_ANIMATIONS = {
  1:'带球推进',2:'无球跑动',3:'传球',4:'接球停球',5:'射门',6:'逼抢靠近',7:'抢断夺球',8:'变向过人',9:'转身护球',10:'扑空与失衡',
  11:'传球拦截',12:'射门封堵',13:'松球争抢',14:'门将扑救与抱球',15:'进球反应',21:'直塞与前插',22:'接应与拉边',25:'远距离回追',
  26:'对抗后球权松动',27:'射门未中与第二落点响应',28:'门将出击与攻方抢先接球',51:'迎球顺势带走',29:'待机观察',31:'疲劳姿态',36:'终场结果反应',49:'斜向直塞',
};
const MOTION_POSES = {
  stand:{lean:0,shift:0,lift:0,lag:0}, observe:{lean:2,shift:0,lift:0,lag:-0.03},
  run_a:{lean:12,shift:0.16,lift:0.10,lag:-0.08},run_b:{lean:18,shift:0.22,lift:-0.03,lag:-0.12},
  carry_a:{lean:7,shift:0.10,lift:0.03,lag:-0.04},carry_b:{lean:13,shift:0.20,lift:0.10,lag:-0.08},
  setup:{lean:-10,shift:-0.16,lift:-0.02,lag:0.05},strike:{lean:24,shift:0.32,lift:0.02,lag:-0.15},
  follow:{lean:30,shift:0.42,lift:0.04,lag:-0.12},press:{lean:23,shift:0.3,lift:-0.08,lag:-0.14},
  control:{lean:9,shift:0.10,lift:-0.10,lag:-0.07,squash:[1.04,0.96]},
  beat_a:{lean:-15,shift:-0.12,lift:0.02,lag:0.1},beat_b:{lean:21,shift:0.28,lift:0.05,lag:-0.12},
  shield:{lean:-12,shift:-0.08,lift:-0.08,lag:0.08,squash:[0.82,1]},
  beaten:{lean:-23,shift:-0.24,lift:-0.10,lag:0.13},block:{lean:13,shift:0.20,lift:-0.08,lag:-0.09,squash:[1.13,0.91]},
  save:{lean:65,shift:0.48,lift:0.28,lag:-0.17},save_down:{lean:46,shift:0.28,lift:-0.18,lag:-0.09},
  hold:{lean:3,shift:0,lift:-0.06,lag:0},celebrate:{lean:-8,shift:0,lift:0.24,lag:0.04},
  fatigue:{lean:16,shift:0.03,lift:-0.09,lag:-0.02},lose:{lean:19,shift:0.04,lift:-0.14,lag:0.03},draw:{lean:4,shift:0,lift:-0.04,lag:0},
};
const motionEase = t => {t=clamp(t,0,1);return t*t*(3-2*t);};
const motionLerp = (a,b,t) => ({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t});
function registerMotion(event,id,player,start,end,reason) {
  if (!player || end<=start) return;
  if (event.trace.animations.some(a=>a.id===id && a.player===nameOf(player) && a.start===start)) return;
  event.trace.animations.push({id,kind:MATCH_ANIMATIONS[id],player:nameOf(player),side:player.side,number:player.num,
    start:Number(start.toFixed(4)),duration:Number((end-start).toFixed(4)),reason});
}
function prepareEventMotionStage0(event) {
  // Bake the verdict once, using planned positions. Rendering never rolls or changes possession.
  v45PrepareTiming(event);
  if(continuousPitch)planReception(event,{movement:v45Movement,willing:v434Willing,performance:v45Performance,nameOf,release:v45Release,lastSlot:isLastNormalSlot(state.actionsInRound)});
  if(continuousPitch&&event.type!=='scramble')planShape(event,teams,v45Movement,v45Performance,cellOf);
  resolveEvent(event);
  finalizeSpecialMoveOutcome(event);
  event.verdictPrepared=true;
  event.trace.animations=[];
  const {type,result,timeline:t}=event;
  if(type==='scramble'){
    const distance=Math.max(0,...(event.looseArrivals||[]).map(a=>dist(a.from,a.anchor)));
    event.quickLoose=quickLooseTiming(distance);event.quickLoose.approach=Math.max(.12,event.result.looseControlTime||.25);t.responseEnd=event.quickLoose.approach;t.windEnd=Math.min(.06,t.responseEnd*.2);t.config.wind=t.windEnd;t.config.response=t.responseEnd-t.windEnd;
  }
  if(type==='carry'){t.responseEnd=Math.max(.12,event.contact?.time||v45Movement(event,event.actor)?.arrivalTime||.12);t.config.response=t.responseEnd-t.windEnd;}
  if(result.contactOccurred&&['duel','tackle','carry'].includes(type)){
    const c=event.contact,participants=[c.carrier,c.challenger,c.helper].filter(Boolean);
    event.quickContact={cushion:.045,recover:.32};
    if(type!=='carry'){
      const distance=Math.max(0,...participants.map(p=>dist(event.initialPositions.get(p),p===c.carrier?c.a:p===c.challenger?c.b:c.helperAnchor)));
      t.responseEnd=Math.max(.12,event.contact?.time||.22);t.windEnd=Math.min(.05,t.responseEnd*.2);t.config.wind=t.windEnd;t.config.response=t.responseEnd-t.windEnd;
    }
  }
  t.config.recover=event.chainShot&&type==='carry'&&!result.contactOccurred?.045:event.quickContact?event.quickContact.recover:type==='scramble'?event.quickLoose.recover:Math.max(t.config.recover,event.trace.movements.some(m=>m.recoverySteps)?1.10:.65);
  t.flightEnd=t.responseEnd;t.total=t.flightEnd+t.config.recover;event.duration=t.total;event.responseDuration=t.responseEnd;
  if (type==='pass' || type==='shoot') {
    const nominal=event.ballRoute.duration;
    const impactT=result.impactT??1;
    event.trace.ballRoute.flown={end:result.impactPoint,t:impactT,timeFraction:result.impactFraction??1,
      cells:event.trace.ballRoute.actual.cells.filter(c=>c.enter<=impactT).map(c=>({...c,exit:Math.min(c.exit,impactT)}))};
    event.releaseTime=t.responseEnd;
    event.impactTime=event.releaseTime+nominal*clamp(result.impactFraction ?? 1,0.001,1);
    t.nominalFlight=nominal;t.config.flight=event.impactTime-event.releaseTime;
    t.flightEnd=event.impactTime;t.total=t.flightEnd+t.config.recover;
    event.flightDuration=t.config.flight;event.duration=t.total;
    event.ballFlight={start:{...event.ballRoute.from},end:{...routePoint(event.ballRoute,result.impactT??1)},route:event.ballRoute,
      reticle:{from:24,to:5},progress:0};
  } else event.impactTime=t.responseEnd;
  event.motion={tracks:new Map(),owner:motionResultOwner(event)};
  if(event.ballFlight)bakeBallRecovery(event);
  for (const player of teams.flat()) {
    const movement=event.trace.movements.find(m=>m.player===nameOf(player));
    const from=event.initialPositions.get(player), to={...playerPoint(player)};
    const approach=movement?.contactSteps?from:movement?.via || to;
    event.motion.tracks.set(player,{from,to,approach:{...approach},anchor:{...approach},moving:!!movement && dist(from,approach)>0.1});
  }
  if (event.contact) {
    const c=event.contact;
    event.motion.tracks.get(c.carrier).anchor=c.a;
    event.motion.tracks.get(c.challenger).anchor=c.b;
    if(c.helper)event.motion.tracks.get(c.helper).anchor=c.helperAnchor;
  }
  if(type==='scramble')for(const arrival of event.looseArrivals||[]){const track=event.motion.tracks.get(arrival.player);track.anchor={...arrival.anchor};track.approach={...arrival.anchor};track.moving=dist(track.from,track.anchor)>.1;}
  const owner=event.motion.owner;
  if ((type==='pass' || type==='shoot' || type==='scramble') && owner && result.impactPoint && canReachBall(owner,result.impactPoint)) {
    event.motion.tracks.get(owner).anchor=ballContactAnchor(owner,result.impactPoint);
  }
  if (type==='shoot' && result.outcome==='saved') {
    const keeper=teams[1-event.side].find(isGoalkeeper);
    event.motion.tracks.get(keeper).anchor=ballContactAnchor(keeper,result.impactPoint);
  }
  if(type==='shoot' && result.outcome==='blocked') {
    event.motion.tracks.get(result.blocker).anchor=ballContactAnchor(result.blocker,result.impactPoint);
  }
  for (const [p,track] of event.motion.tracks) {
    if (track.moving && p!==state.carrier && !isGoalkeeper(p)) registerMotion(event,2,p,0,t.responseEnd,'已分配任务且记录了实际移动');
    const response=event.responses.find(r=>r.player===p);
    if (response && ['SUPPORT','SUPPORT_WIDE','RECEIVE'].includes(response.kind)) registerMotion(event,22,p,0,t.responseEnd,response.kind);
    if (!track.moving && p!==event.actor) registerMotion(event,29,p,0,event.duration,'没有移动任务，观察球的方向');
    if (p.currentStamina<=45) registerMotion(event,31,p,0,event.duration,'体力≤45，仅改变躯干姿态');
  }
  const carrier=event.contact?.carrier || result.carrier || result.opponent || event.actor;
  const challenger=event.contact?.challenger || event.actor;
  bakeControlMotions(event);
  if(event.motion.initialDribble)registerMotion(event,1,event.motion.initialCarrier||event.actor,0,t.responseEnd,'沿真实格子路径推球、滚动、追球和再次触球');
  if(event.motion.recoveryDribble && owner && !isGoalkeeper(owner))registerMotion(event,1,owner,event.motion.bufferEnd,event.duration,'控制后沿合法路径推球带离');
  if (type==='pass') {
    registerMotion(event,3,event.actor,0,event.releaseTime+0.14,'传球选择完成，在 releaseTime 立即出球');
    if (result.mode==='space') {
      registerMotion(event,21,event.actor,0,event.releaseTime+0.14,'选择向身前空当传球');
      registerMotion(event,21,result.receiver,0,t.responseEnd,'对应接球人执行已规划的前插');
      if (Math.abs(event.flightTarget.y-event.start.y)>=CELL_Y*0.5 && attackDir(event.side)*(event.flightTarget.x-event.start.x)>0)
        registerMotion(event,49,event.actor,0,event.releaseTime+0.14,'实际传球线路向前且斜跨球场宽度');
    }
    if(result.outcome==='complete'){registerMotion(event,4,owner,event.impactTime,event.motion.bufferEnd,'球到达真实接触点，身体缓冲停球');if(event.motion.flowReceive)registerMotion(event,51,owner,event.impactTime,event.duration,'接球缓冲后沿预定移动路径顺势带走');}
    const comingKeeper=event.responses.find(r=>r.kind==='COME_OUT' && canReachBall(r.player,result.impactPoint))?.player;
    if(comingKeeper && result.impactT===1 && event.responses.some(r=>r.player.side===event.side&&canReachBall(r.player,result.impactPoint))){
      result.keeperRace=true;for(const p of [comingKeeper,...event.responses.filter(r=>r.player.side===event.side&&canReachBall(r.player,result.impactPoint)).map(r=>r.player)])registerMotion(event,28,p,0,event.duration,'实际传球终点的门将与进攻方争抢，按一次接球检定结果回放');
    }
    if (result.outcome==='intercept') registerMotion(event,11,owner,event.impactTime-0.10,event.duration,'球到达实际拦截点，结果为 intercept');
    for (const attempt of result.interceptAttempts || []) if (attempt.result==='failed') {
      const p=teams.flat().find(p=>nameOf(p)===attempt.player);
      const when=event.releaseTime+t.nominalFlight*(attempt.timeFraction??attempt.t);
      if(when>event.impactTime+.001)continue;
      registerMotion(event,11,p,when-0.08,Math.min(when+0.16,event.duration),'实际参与线路拦截但未成功');
    }
  }
  if (type==='shoot') {
    registerMotion(event,5,event.actor,0,event.releaseTime+0.2,'射门动作，触球下一帧开始线性飞行');
    if (result.outcome==='blocked') registerMotion(event,12,result.blocker,event.impactTime-0.08,event.impactTime+0.24,'球在 blocker 的可接触位置被封堵');
    if (result.outcome==='saved') registerMotion(event,14,teams[1-event.side].find(isGoalkeeper),event.impactTime-0.14,event.duration,result.caught?'扑救后抱住':'扑救后脱手');
    if(['wide','high'].includes(result.outcome))registerMotion(event,27,event.actor,event.impactTime,event.duration,result.outcome==='high'?'打高越过横梁后落定；二点另行结算':'打偏落在真实边界格；后续二点另行结算');
    if (result.outcome==='goal') {
      for (const p of [event.actor,teams[1-event.side].find(isGoalkeeper)]) registerMotion(event,15,p,event.impactTime,event.duration,p.side===event.side?'进球后的起身反应':'失球后的回望');
    }
  }
  for (const response of event.responses) if (response.kind==='PRESS' || response.kind==='CHALLENGE') registerMotion(event,6,response.player,0,t.responseEnd,response.kind);
  if (type==='duel' || type==='tackle') {
    registerMotion(event,6,event.actor,0,t.responseEnd,'上抢或回追的实际移动');
    if (!result.contactOccurred) registerMotion(event,25,event.actor,0,event.duration,'本事件不能形成接触，不播放断球或扑空');
  }
  if (result.contactOccurred) {
    if (['won','tackled'].includes(result.outcome)) registerMotion(event,7,owner,event.impactTime-0.10,event.duration,'发生接触且防守者实际取得球权');
    else if (['beaten','kept','failed'].includes(result.outcome)) {
      registerMotion(event,8,carrier,t.windEnd,event.duration,'发生接触且持球人实际保住球权');
      registerMotion(event,9,carrier,event.impactTime,event.motion.bufferEnd,'固定根位置转身，将球拉到防守者远侧');
      registerMotion(event,10,challenger,event.impactTime,event.duration,'参与接触的上抢者被晃过');
    } else if (result.outcome==='loose') {
      for (const p of [carrier,challenger]) registerMotion(event,26,p,event.impactTime,event.duration,'对抗结果是 loose，双方都没有球权');
    }
  }
  if(type==='scramble' && event.responses.some(r=>isGoalkeeper(r.player)) && new Set([event.actor,...event.responses.map(r=>r.player)]).size>1){
    event.result.keeperRace=true;for(const p of new Set([event.actor,...event.responses.map(r=>r.player)]))registerMotion(event,28,p,0,event.duration,'真实无主球争抢，先触球方控制，另一方制动');
  }
  if (type==='scramble') {
    if(state.actionHistory.at(-1)?.action==='shoot' && state.actionHistory.at(-1)?.result.outcome==='wide')for(const p of new Set([event.actor,...event.responses.map(r=>r.player)]))registerMotion(event,27,p,0,event.duration,'上一事件射偏；本事件独立结算真实第二落点争抢');
    for (const p of new Set([event.actor,...event.responses.map(r=>r.player)])) {
      if (isGoalkeeper(p)) registerMotion(event,14,p,0,event.duration,'门将被分配 CLAIM 且仅在自身禁区出击');
      else registerMotion(event,13,p,0,event.duration,'无主球争抢任务');
    }
  }
}
function motionResultOwner(event) {
  const r=event.result;
  if (event.type==='pass') return r.outcome==='complete'?r.winner:r.outcome==='intercept'?r.intercepter:null;
  if (event.type==='duel') return r.outcome==='won'?(r.turnoverPlayer||r.challenger):r.outcome==='beaten'||r.outcome==='unreached'?r.carrier:null;
  if (event.type==='carry') return r.outcome==='tackled'?r.turnoverPlayer:r.outcome==='kept'?event.actor:null;
  if (event.type==='tackle') return r.outcome==='won'?(r.turnoverPlayer||event.actor):r.outcome==='failed'?r.opponent:null;
  if (event.type==='shoot') return r.outcome==='saved'&&r.caught?teams[1-event.side].find(isGoalkeeper):r.outcome==='blocked'&&r.controlled?r.blocker:null;
  return r.winner || null;
}
function motionWaypointsStage0(from,to){
 const e=state.event,m=e?.trace.movements.find(v=>dist(v.from,from)<.1&&dist(v.to,to)<.1);
 if(m?.path?.length>1)return m.path.map(v=>({...v}));
 return [{...from},{...to}];
}
function controlledOffset(root,to,side) {
  const gap=dist(root,to),vx=gap>.1?(to.x-root.x)/gap:attackDir(side),vy=gap>.1?(to.y-root.y)/gap:0;
  return {x:root.x+vx*.9-vy*(Math.abs(vx)<.45?.75:0),y:root.y+vy*.9+vx*(Math.abs(vx)<.45?.75:0),z:0};
}
function bakeControlMotionsStage0(event) {
  const m=event.motion,owner=m.owner;
  m.controlTouches=[];
  if(!event.ballFlight && state.carrier){
    const track=m.tracks.get(state.carrier);m.initialCarrier=state.carrier;
    if(dist(track.from,track.anchor)>.1){
      m.initialDribble=buildDribbleMotion(motionWaypoints(track.from,track.anchor),0,event.impactTime,
        {startBall:event.physicalStart,endBall:event.contact?.point});
      m.controlTouches.push(...m.initialDribble.touches.map(time=>({time,player:nameOf(m.initialCarrier),phase:'advance'})));
    }
  }
  m.bufferEnd=Math.min(event.duration,event.impactTime+(event.quickContact?event.quickContact.cushion:event.type==='scramble'?event.quickLoose.cushion:event.result.receiveQuality?.controlled?.025+(1-event.result.receiveQuality.quality)*.10:.08));
  // Contact protection needs room for a turn; receiving keeps a short, visible cushion.
  if(event.contact && owner===event.contact.carrier&&!event.quickContact)m.bufferEnd=event.impactTime+.24;
  if(!owner)return;
  const track=m.tracks.get(owner),gap=dist(track.anchor,track.to);
  m.flowReceive=event.type==='pass' && event.result.outcome==='complete' && event.result.mode==='space' && !!event.trace.movements.find(v=>v.player===nameOf(owner)&&v.recoverySteps);
  m.bufferRoot=m.flowReceive?motionLerp(track.anchor,track.to,.07):{...track.anchor};
  m.impactBall=event.ballFlight?{...event.ballFlight.end}:event.contact?{...event.contact.point}:m.initialDribble?{...m.initialDribble.endBall}:{...event.physicalStart};
  if(event.contact?.carrier===owner && event.result.retentionMode==='stay'){
    const v={x:event.contact.point.x-track.anchor.x,y:event.contact.point.y-track.anchor.y};
    m.shieldAngle=Math.atan2(v.y,v.x);m.bufferRoot={...track.anchor};
    m.bufferBall={x:track.anchor.x-Math.cos(m.shieldAngle)*.9,y:track.anchor.y-Math.sin(m.shieldAngle)*.9,z:0};
  }else m.bufferBall=event.quickContact&&event.result.retentionMode==='stay'?{...m.impactBall,z:0}:v4ControlBall(event,m.bufferRoot,track.to,owner);
  const recovery=event.trace.movements.find(v=>v.player===nameOf(owner)&&v.recoverySteps);
  if(gap>.15 && !isGoalkeeper(owner) && event.result.retentionMode!=='stay'){
    m.recoveryDribble=buildDribbleMotion(motionWaypoints(m.bufferRoot,track.to),m.bufferEnd,event.duration,
      {initialSlope:m.flowReceive ? .45 : 0,startBall:m.bufferBall});
    m.controlTouches.push(...m.recoveryDribble.touches.map(time=>({time,player:nameOf(owner),phase:'control-recovery'})));
  }
}
function sampleControlledBall(event,e) {
  const m=event.motion,owner=m.owner,track=m.tracks.get(owner);
  if(m.shieldAngle!==undefined){
    const q=motionEase((e-event.impactTime)/(m.bufferEnd-event.impactTime)),angle=m.shieldAngle+Math.PI*q;
    return {x:track.anchor.x+Math.cos(angle)*.9,y:track.anchor.y+Math.sin(angle)*.9,z:0};
  }
  if(e<m.bufferEnd){
    const q=motionEase((e-event.impactTime)/(m.bufferEnd-event.impactTime));
    return {...motionLerp(m.impactBall,m.bufferBall,q),z:(m.impactBall.z||0)*(1-q)+(m.bufferBall.z||0)*q};
  }
  if(m.recoveryDribble){
    const settleZ=(m.bufferBall?.z||0)*(1-motionEase((e-m.bufferEnd)/.16));
    return {...m.recoveryDribble.sample(e).ball,z:settleZ};
  }
  const q=motionEase((e-m.bufferEnd)/(event.duration-m.bufferEnd||1));
  return {x:m.bufferBall.x+(track.to.x-m.bufferRoot.x)*q,y:m.bufferBall.y+(track.to.y-m.bufferRoot.y)*q,z:v4ControlHeight(event,owner)};
}
function samplePlayerMotionStage0(event,player,elapsed) {
  const track=event.motion.tracks.get(player), t=event.timeline;
  let point;
  // A solved contact anchor can differ from the response's final grid cell.
  // If the short flight window cannot cover that gap at a visible running
  // speed, approach the contact anchor during the response instead. The
  // post-contact recovery still ends at the already solved grid position.
  const contactGap=dist(track.approach,track.anchor);
  const contactWindow=Math.max(0,event.impactTime-t.responseEnd);
  const responseTarget=contactGap>1.5&&contactGap>35*contactWindow?track.anchor:track.approach;
  if (elapsed<t.responseEnd) point=motionLerp(track.from,responseTarget,motionEase(elapsed/t.responseEnd));
  else if (elapsed<event.impactTime) point=motionLerp(responseTarget,track.anchor,motionEase((elapsed-t.responseEnd)/(event.impactTime-t.responseEnd || 1)));
  else point=motionLerp(track.anchor,track.to,motionEase((elapsed-event.impactTime)/(event.duration-event.impactTime||1)));
  if (event.contact && elapsed<t.responseEnd) {
    if (player===event.contact.carrier || player===event.contact.challenger || player===event.contact.helper) point=motionLerp(track.from,track.anchor,motionEase(elapsed/t.responseEnd));
  }
  // Sway belongs to the body/head pose, never to the player's ground root.
  const d=event.motion.initialDribble;
  if(d && player===(event.motion.initialCarrier||event.actor) && elapsed<=event.impactTime)point=d.sample(elapsed).root;
  if(event.motion.owner===player && elapsed>=event.impactTime){
    if(elapsed<event.motion.bufferEnd)point=motionLerp(track.anchor,event.motion.bufferRoot||track.anchor,motionEase((elapsed-event.impactTime)/(event.motion.bufferEnd-event.impactTime)));
    else if(event.motion.recoveryDribble)point=event.motion.recoveryDribble.sample(elapsed).root;
    else point=motionLerp(event.motion.bufferRoot||track.anchor,track.to,motionEase((elapsed-event.motion.bufferEnd)/(event.duration-event.motion.bufferEnd||1)));
  }
  const active=event.trace.animations.filter(a=>a.player===nameOf(player) && elapsed>=a.start && elapsed<a.start+a.duration);
  let pose=track.moving && elapsed<t.responseEnd? (Math.floor(elapsed*11)%2?'run_a':'run_b'):'observe';
  let facing=Math.abs(event.start.x-point.x)>0.5 ? Math.sign(event.start.x-point.x) : attackDir(player.side);
  if (track.moving && Math.abs(track.approach.x-track.from.x)>0.1) facing=Math.sign(track.approach.x-track.from.x);
  for (const a of active) {
    const q=(elapsed-a.start)/a.duration;
    if (a.id===1) pose=Math.floor(elapsed*9)%2?'carry_a':'carry_b';
    if (a.id===3 || a.id===5) {pose=a.id===5?sampleActionPose('shoot',elapsed-a.start,{contactAt:event.releaseTime-a.start,duration:a.duration}):elapsed<event.releaseTime?'setup':elapsed<event.releaseTime+0.05?'strike':'follow';facing=Math.sign((event.flightTarget||event.target).x-event.start.x)||attackDir(player.side);}
    if (a.id===4) pose=q<0.45?'control':'hold';
    if (a.id===6) pose=elapsed>t.responseEnd-0.12 && event.result.contactOccurred?'press':pose;
    if (a.id===7) pose=q<0.28?'press':q<0.58?'control':'carry_b';
    if (a.id===8) pose=Math.sin(q*Math.PI*4)>0?'beat_a':'beat_b';
    if (a.id===9 && q<0.40) pose='shield';
    if (a.id===10) pose=q<0.62?'beaten':'stand';
    if (a.id===11) pose=q<0.40?'press':event.motion.owner===player?'control':'beaten';
    if (a.id===12) pose=q<0.60?'block':'stand';
    if (a.id===13) pose=elapsed<event.impactTime?'run_b':event.motion.owner===player?'control':'beaten';
    if (a.id===14) pose=event.type==='shoot'?(q<0.4?'save':q<0.68?'save_down':event.result.caught?'hold':'stand'):elapsed<event.impactTime?'run_b':event.motion.owner===player?'hold':'beaten';
    if (a.id===15) pose=player.side===event.side?'celebrate':'lose';
    if (a.id===26) pose=q<0.5?'block':'press';
    if(a.id===27)pose=event.type==='shoot'?(q<.38?'follow':'lose'):elapsed<event.impactTime?'run_b':event.motion.owner===player?'control':'beaten';
    if(a.id===28)pose=elapsed<event.impactTime?'run_b':event.motion.owner===player?(isGoalkeeper(player)?'hold':'control'):'beaten';
    if(a.id===51)pose=elapsed<event.motion.bufferEnd?'control':'carry_b';
    if (a.id===31 && ['stand','observe'].includes(pose)) pose='fatigue';
  }
  if(event.contact?.carrier===player && ['beaten','kept','failed'].includes(event.result.outcome))pose=sampleActionPose('feint',Math.max(0,elapsed-t.windEnd),{duration:Math.max(.12,event.motion.bufferEnd-t.windEnd),outcome:event.result.outcome==='beaten'?'lost':'kept'});
  const stroke=event.motion.owner===player && elapsed>=event.motion.bufferEnd?event.motion.recoveryDribble:player===(event.motion.initialCarrier||event.actor)&&elapsed<event.impactTime?event.motion.initialDribble:null;
  if(stroke){const sp=stroke.sample(elapsed),start=stroke.touches[0];pose=sampleActionPose('carry',elapsed-start,{duration:stroke.touches.at(-1)-start,touches:stroke.touches.map(t=>t-start)});facing=sp.facing;}
  return {point,pose,facing,activeAnimation:stroke?1:active.filter(a=>[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,26,27,28,31,51].includes(a.id)&&(a.id!==31||pose==='fatigue')).at(-1)?.id||null};
}
function updateEventMotionStage0(event) {
  const e=Math.min(event.elapsed,event.duration);
  for (const p of teams.flat()) {
    const sample=samplePlayerMotion(event,p,e);p.x=sample.point.x;p.y=sample.point.y;p.motionPose=sample.pose;p.motionFacing=sample.facing;p.motionDirection=sample.screenDirection;p.motionSample=sample;
  }
  event.responsesComplete=e>=event.timeline.responseEnd;
  event.resolved=e>=event.impactTime;
  if (event.ballFlight) {
    let ball;
    if(e<event.releaseTime)ball={...event.ballRoute.from};
    else if(e<event.impactTime){
      ball=sampleBallRoute(event.ballRoute,(e-event.releaseTime)/event.timeline.nominalFlight);
      event.ballFlight.progress=ball.t;
    }else{
      event.ballFlight.progress=event.result.impactT??1;
      const q=motionEase((e-event.impactTime)/(event.duration-event.impactTime||1)),owner=event.motion.owner;
      if(owner){ball=sampleControlledBall(event,e);
      }else ball=sampleBallRecovery(event,e);
    }
    state.ball.x=ball.x;state.ball.y=ball.y;state.ballZ=ball.z||0;state.ballHeight=state.ballZ*22*project(ball.x,ball.y).s;
    if(e>=event.releaseTime&&!event.kickPlayed){event.kickPlayed=true;playSfx(kickSfx);}
  } else {
    state.ballHeight=0;state.ballZ=0;
    let ball;
    if(e<event.impactTime){
      if(event.motion.initialDribble)ball=event.motion.initialDribble.sample(e).ball;
      else if(event.contact)ball=motionLerp(event.physicalStart,event.contact.point,motionEase(e/event.impactTime));
      else ball={...event.physicalStart};
    }else if(event.motion.owner)ball=sampleControlledBall(event,e);
    else ball=event.quickContact?quickLoosePoint(event.contact.point,event.result.landing,event.impactTime,event.impactTime+.08,e):motionLerp(event.contact?.point||event.start,event.result.landing||event.end,motionEase((e-event.impactTime)/(event.duration-event.impactTime||1)));
    state.ball.x=ball.x;state.ball.y=ball.y;state.ballZ=ball.z||0;
    state.ballHeight=state.ballZ*22*project(state.ball.x,state.ball.y).s;
  }
  if(!event.v4PlaybackOverride)captureMotionSample(event);
}

function playerExportSnapshotStage0(player) {
  return {
    name: nameOf(player), side: player.side, number: player.num, role: player.role,
    attributes: Object.fromEntries(SKILL_KEYS.map((key) => [key, Number((key==='awareness'?player.mental:player[key]).toFixed(2))])),
    currentStamina: Number(player.currentStamina.toFixed(2)),
    tendencies: { habit: player.habit, leading: player.leading, coachability: player.coachability },
  };
}

function snapshotTactics(side) {
  return {
    order: state.coachOrders[side], orderLabel: COACH_LABELS[state.coachOrders[side]],
    focusLane: state.focusLane[side], focusLaneLabel: LANE_LABELS[state.focusLane[side]],
  };
}

function motionFrame(event){
  const visible=v437VisibleOwner(event);
  return {elapsed:event?Number(Math.min(event.elapsed,event.duration).toFixed(4)):null,phase:event?phaseAt(event,event.elapsed):state.phase,
    visibleOwner:visible?nameOf(visible):null,committedOwner:state.carrier?nameOf(state.carrier):null,
    ball:{x:state.ball.x,y:state.ball.y,z:state.ballZ||0,logicalX:state.ball.tx,logicalY:state.ball.ty},
    players:teams.flat().map(p=>({side:p.side,num:p.num,role:p.role,x:p.x,y:p.y,plannedX:p.tx,plannedY:p.ty,pose:p.motionPose??null,facing:p.motionFacing??attackDir(p.side),reaction:p.reaction||''}))};
}
function captureMotionSampleStage0(event){
  if(!teams.flat().every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)) || !Number.isFinite(state.ball.x)||!Number.isFinite(state.ball.y))throw new Error('画面坐标异常，已暂停并保存现场');
  const samples=event.trace.motionSamples;if(!samples)return;
  const last=samples.at(-1),elapsed=Math.min(event.elapsed,event.duration),phase=phaseAt(event,elapsed);
  if(last && elapsed-last.elapsed<.2 && last.phase===phase && elapsed<event.duration)return;
  const frame=motionFrame(event);
  if(samples.length<80)samples.push(frame);else event.trace.motionSamplesTruncated=true;
  diagnostics.frame({round:state.round,actionSlot:event.actionSlot,type:event.type,...frame});
}
function checkCompletedEventStage0(event){
  const players=teams.flat(),cells=players.map(p=>{const c=cellOf(playerPoint(p));return `${c.col},${c.row}`;});
  const checks={movementBudget:event.trace.movements.every(m=>m.pathSteps<=(m.maxSteps??MAX_PLAYER_STEPS)),responseBudget:event.responses.length<=(event.type==='scramble'?8:MAX_RESPONDERS_PER_EVENT),
    uniqueFinalCells:new Set(cells).size===players.length,finitePositions:players.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)),
    ballOwnerCell:!state.carrier||cellDistance(cellOf(playerPoint(state.carrier)),cellOf({x:state.ball.tx,y:state.ball.ty}))===0,
    motionSampleCount:event.trace.motionSamples.length,samplesTruncated:!!event.trace.motionSamplesTruncated};
  event.trace.checks=checks;
  const failures=Object.entries(checks).filter(([key,value])=>key!=='samplesTruncated'&&value===false);
  if(failures.length)diagnostics.record('invariant-failure',{type:event.type,failures});
  return checks;
}
function syncControlledBallStage0(){
  const p=state.carrier;if(!p)return;
  const offset=state.controlOffset||{x:isGoalkeeper(p)?0:attackDir(p.side)*.9,y:0};
  state.ball.tx=p.tx;state.ball.ty=p.ty;state.ball.x=p.x+offset.x;state.ball.y=p.y+offset.y;
  state.ballZ=isGoalkeeper(p)?.9:0;state.ballHeight=state.ballZ*22*project(state.ball.x,state.ball.y).s;
}
function showRuntimeFailure(error){
  if(document.getElementById('game-runtime-error'))return;
  const overlay=document.createElement('div');overlay.id='game-runtime-error';overlay.setAttribute('role','alert');
  const panel=document.createElement('section'),title=document.createElement('h2'),text=document.createElement('p');
  title.textContent='比赛已暂停';text.textContent='异常：'+String(error?.message||'未知错误').slice(0,240)+'。云端保存是否完成，请以顶部状态为准；随后可以重新开赛。';
  const restart=document.createElement('button');restart.textContent='重新开赛';restart.id='failure-restart';
  restart.addEventListener('click',()=>restartSavedMatch());
  panel.append(title,text,restart);overlay.append(panel);document.body.append(overlay);
}

function resetAfterGoalStage0(kickoffSide) {
  for (const team of teams) {
    for (const p of team) {
      p.tx = p.hx;
      p.ty = p.hy;
      p.reaction = '';
    }
  }
  const kicker = v415RolePlayer(kickoffSide,9);
  const kickoffSpot = findFreeCell(kicker, { x: FIELD_L / 2 + attackDir(kickoffSide) * CELL_X, y: FIELD_W / 2 }, Infinity);
  if (kickoffSpot) {
    kicker.tx = kickoffSpot.x;
    kicker.ty = kickoffSpot.y;
  }
  setPossession(kicker);
}

// 全场 22 人的逐回合位置快照。用户要求"记录每个回合每个人的位置"，
// 这里把坐标、所在格子、体力、场上职责一次性固化，方便事后回放任一时刻的站位。
function snapshotAllPositions() {
  return teams.map((team, side) => team.map((player) => ({
    team: side === 0 ? '我方' : '对手',
    num: player.num,
    role: player.role,
    x: Number(player.tx.toFixed(2)),
    y: Number(player.ty.toFixed(2)),
    cell: (() => { const c = cellOf(playerPoint(player)); return `${c.col},${c.row}`; })(),
    stamina: Number((player.currentStamina ?? player.stamina ?? 100).toFixed(1)),
    // 相对本方球门的位置，用来判断是压上还是回收
    ownGoalDistance: Number(dist(playerPoint(player), { x: goalX(1 - player.side), y: FIELD_W / 2 }).toFixed(2)),
    reaction: player.reaction || '',
  })));
}
// 球权与球的位置
function snapshotBallState() {
  return {
    possession: state.possession === -1 ? 'loose' : state.possession === 0 ? '我方' : '对手',
    carrier: state.carrier ? nameOf(state.carrier) : null,
    ball: { x: Number(state.ball.tx.toFixed(2)), y: Number(state.ball.ty.toFixed(2)) },
    renderedBall:{x:state.ball.x,y:state.ball.y,z:state.ballZ||0},
  };
}

function finishRoundStage0() {
  const roundEvents = state.actionHistory.filter((item) => item.round === state.round);
  state.roundHistory.push({
    round: state.round,
    score: [...state.score],
    coachOrders: [...state.coachOrders],
    focusLane: [...state.focusLane],
    // 逐回合的完整站位快照：22 人 + 球
    positions: snapshotAllPositions(),
    ballState: snapshotBallState(),
    events: roundEvents.map((item) => {
      const duel = item.action === 'duel' ? {
        carrier: item.result.carrier, challenger: item.result.challenger,
        approachDistance: item.result.approachDistance, margin: item.result.margin,
        approachDetail: item.result.participants,
      } : null;
      return {
        eventId: item.eventId, side: item.side, action: item.action,
        actor: item.actor, outcome: item.result.outcome,
        from: item.start, to: item.result.landing,
        duel,
      };
    }),
  });
  if (state.round >= TOTAL_ROUNDS) {
    state.phase = 'end';state.matchCompletedAt??=new Date().toISOString();
    state.finalReaction = {id:36,kind:MATCH_ANIMATIONS[36],score:[...state.score],players:teams.flat().map(p=>({player:nameOf(p),reaction:state.score[p.side]>state.score[1-p.side]?'win':state.score[p.side]<state.score[1-p.side]?'lose':'draw'}))};
    const [a, b] = state.score;
    addLog(`终场哨响：${a > b ? '我方获胜！' : a < b ? '对手获胜。' : '比赛战平。'}`);
    window.ProgressLogger?.logProgress?.('match_end', { score: state.score });
    projectRecords.archive();
    return;
  }
  state.round++;
  if (state.round === HALFTIME_ROUND) {
    beginHalftime();
    return;
  }
  beginTacticsPhase();
}

function startMatchStage0() {
 state.matchStartedAt=new Date().toISOString();
  if (state.phase !== 'setup') return;
  state.draggingPlayer = null;
  diagnostics.record('match-start',{formation:state.formationIndex,tactics:[snapshotTactics(0),snapshotTactics(1)]});
  state.phase = 'autoWait';
  state.nextSide = state.possession;
  state.timer = 0.72;
  projectRecords.update();
  addLog(`主裁判吹响开场哨！我方${COACH_LABELS[state.coachOrders[0]]}，主攻${LANE_LABELS[state.focusLane[0]]}。`);
}
// Keep AI choices at the same command boundary as manual orders.
const staff=createStaff({state,teams,benches,presets:FORMATION_PRESETS,
 labels:COACH_LABELS,lanes:LANE_LABELS,
 log:(side,p,line)=>addLog((side?'对手':'主队')+'教练 · '+line),
 prepareSwap:(side,b,i)=>swapWithBench(side,b,i,{preMatch:true,quiet:true}),
 swap:(side,b,i)=>swapWithBench(side,b,i),
 apply(side,index,ids){
  const preset=FORMATION_PRESETS[index];
  ids.forEach((i,slot)=>{
   const p=teams[side][i],[fc,fr]=preset.cells[slot];
   const col=slot===0?0:Math.floor((fc+.5)*GRID_COLS/15),row=Math.floor((fr+.5)*GRID_ROWS/9);
   const home=cellPoint(side?GRID_COLS-1-col:col,side?GRID_ROWS-1-row:row);
   p.formationSlot=slot;p.role=preset.roles[slot];p.hx=home.x;p.hy=home.y;
   p.positionInstruction=positionInstructionFor(preset,slot);
   if(state.phase==='setup'){p.x=p.tx=home.x;p.y=p.ty=home.y}
  });
  if(side===0){state.formationIndex=index;state.customFormationCells=preset.cells.map(c=>c.slice())}
 }
});
function beginTacticsPhase() {
  staff.round();
  state.phase = 'tactics';
  state.timer = state.autoPlay ? 0.58 : 0;
}
function advanceRoundStage0() {
  if (state.phase !== 'tactics') return;
  state.phase = 'autoWait';
  state.timer = state.autoPlay ? 0 : 0.35;
}
function canSwap(benchPlayer, fieldIndex) {
  const isKeeperSub = isGoalkeeper(benchPlayer);
  const outgoing=teams[0][fieldIndex];return !!outgoing&&isKeeperSub===isGoalkeeper(outgoing);
}
function swapWithBench(side, benchIndex, fieldIndex, {preMatch=false,quiet=false}={}) {
  const incoming = benches[side][benchIndex];
  const outgoing = teams[side][fieldIndex];
  if (!incoming || !outgoing || outgoing.sentOff || incoming.sentOff) return false;
  if (isGoalkeeper(incoming)!==isGoalkeeper(outgoing)) {
    if (side === 0) addLog('替补门将只能替换门将。');
    return false;
  }
  if (!preMatch && state.subsUsed[side] >= MAX_SUBS) {
    if (side === 0) addLog('换人名额已用完（最多 5 人）。');
    return false;
  }
  incoming.role = outgoing.role;incoming.formationSlot=outgoing.formationSlot;incoming.positionInstruction=outgoing.positionInstruction;
  incoming.onBench = false;
  outgoing.onBench = true;
  incoming.hx = outgoing.hx; incoming.hy = outgoing.hy;
  incoming.x = outgoing.x; incoming.y = outgoing.y;
  incoming.tx = outgoing.tx; incoming.ty = outgoing.ty;
  incoming.reaction = '';
  outgoing.x = 0; outgoing.y = 0; outgoing.tx = 0; outgoing.ty = 0; outgoing.reaction = '';
  teams[side][fieldIndex] = incoming;
  benches[side][benchIndex] = outgoing;
  if (state.selectedPlayer === outgoing) state.selectedPlayer = incoming;
  if (state.carrier === outgoing) state.carrier = incoming;
  if (state.draggingPlayer === outgoing) state.draggingPlayer = null;
  if(!preMatch){if(state.managerTraits)(state.careerChanges??=[]).push([side,outgoing.num]);state.subsUsed[side]++;diagnostics.record('substitution',{side,outgoing:playerExportSnapshot(outgoing),incoming:playerExportSnapshot(incoming),ball:snapshotBallState()});}
  if(quiet)return true;
  if(preMatch)addLog('赛前首发调整：'+incoming.num+'号'+incoming.displayName+'登场，'+outgoing.num+'号'+outgoing.displayName+'进入替补席。');
  else addLog(`${side === 0 ? '我方' : '对手'}换人：${outgoing.num}号${outgoing.role}下场，${incoming.num}号${incoming.role}登场。`);
  return true;
}
function applyFormationStage0(index) {
  const preset = FORMATION_PRESETS[index];
  if (!preset) return;
  if(index!==state.formationIndex||!state.customFormationCells)state.customFormationCells=preset.cells.map(c=>[...c]);
  for (let i = 0; i < teams[0].length; i++) {
    const slot=teams[0][i].formationSlot??i;
    const [fc, fr] = state.customFormationCells[slot];
    const { x, y } = cellPoint(slot===0?0:Math.floor((fc+.5)*GRID_COLS/15), Math.floor((fr+.5)*GRID_ROWS/9));
    const p = teams[0][i];
    p.role = p.emergencyKeeper?'临时门将':preset.roles[slot];
    p.positionInstruction=positionInstructionFor(preset,p.emergencyKeeper?0:slot);
    p.hx = x; p.hy = y; p.x = x; p.y = y; p.tx = x; p.ty = y;
  }
  state.formationIndex = index;
  syncControlledBall();diagnostics.record('formation-change',{index});
  state.selectedPlayer = teams[0][Math.min(index, teams[0].length - 1)] || v415RolePlayer(0,9);
  addLog(`我方阵型切换为 ${preset.name}。`);
}
function beginHalftimeStage0() {
  state.phase = 'halftime';
  state.benchSelection = null;
  state.draggingPlayer = null;
  for (const team of teams) {
    for (const p of team) {
      restAtHalf(p);
      p.tx = p.x; p.ty = p.y;
      p.reaction = '';
    }
  }
  applyHalftimeComposure(teams);
  staff.half();
  syncControlledBall();diagnostics.record('halftime',{positions:snapshotAllPositions(),ball:snapshotBallState()});
  state.timer = state.autoPlay ? 2.6 : 0;
  addLog('中场休息：双方回到阵型，恢复上半场消耗体能的 25%，高精神球员平复心态；可查看状态箭头完成换人。');
}
function resumeSecondHalf() {
  if (state.phase !== 'halftime') return;
  state.benchSelection = null;
  diagnostics.record('second-half-start');
  addLog('下半场开始！');
  beginTacticsPhase();
}
function nearestEnemyDistance(side, point) {
  const enemies = teams[1 - side].filter((p) => !isGoalkeeper(p));
  return enemies.length ? Math.min(...enemies.map((p) => dist(playerPoint(p), point))) : 24;
}

function chooseShotTargetStage0(side) {
  const attackPoint=state.carrier?playerPoint(state.carrier):state.pendingAerial?.contactPoint||state.specialAerialPoint;
  const candidates = [37.1818181818182, 39.1818181818182, 41.1818181818182, 43.1818181818182].map((y) => ({ x: goalX(side), y }));
  return candidates.map((point) => {
    const keeper = v415RolePlayer(1 - side,0);
    const keeperGap = dist(playerPoint(keeper), { x: goalX(side) - attackDir(side) * 2.5, y: point.y });
    const blockCount = laneDefenders(side, attackPoint||point, point, 3.5).length;
    return { point, score: keeperGap * 0.55 - blockCount * 4 - Math.abs(point.y - FIELD_W / 2) * 0.12 };
  }).sort((a, b) => b.score - a.score)[0].point;
}


// ---------- Field and player rendering ----------

// 把玩家选定的进攻方向画成球场上的一条半透明色带

// 传球/射门时画出球的飞行线路与落点

// 落点光圈：飞行期间在目标点画一个逐渐收缩的圆环，让观众提前知道球会去哪

// 跑位意图连线：每个响应者从当前位置到目标点画一条淡色虚线

// 动作动画：扑空 / 护球转身 / 扑救 / 拦截 / 封堵 / 进球

// 最下方的我方阵容带：11 人分两行，一眼看完全队的体力与关键属性。

function passRate(side) {
  return state.stats[side].passes ? Math.round(state.passSuccess[side] / state.stats[side].passes * 100) : 0;
}

function renderStage0() {
  const endControls=document.getElementById('end-controls');if(endControls&&endControls.hidden!==(state.phase!=='end'))endControls.hidden=state.phase!=='end';
  const loaded=platform.imageReady?.(bg)??!!(bg.complete&&bg.naturalWidth);
  if(!fieldLayer||fieldHasBackdrop!==loaded){
    fieldLayer=document.createElement('canvas');fieldLayer.width=W;fieldLayer.height=H;
    fieldContext=fieldLayer.getContext('2d');
    try{
      fieldContext.fillStyle='#081020';fieldContext.fillRect(0,0,W,H);
      if(loaded){fieldContext.drawImage(bg,0,0,W,H);fieldContext.fillStyle='rgba(5,10,25,0.55)';fieldContext.fillRect(0,0,W,H);}
      drawPitchSurface();fieldHasBackdrop=loaded;
    }finally{fieldContext=ctx;}
  }
  ctx.drawImage(fieldLayer,0,0);
  drawPitch();
  drawPlayers();
  drawActionAnimations();
  drawTensionFocus();
  drawHUD();
  v445DrawHighlight();
  // Dead-ball restarts legitimately rebuild the formation. Conceal only the
  // cut between two settled scenes; live-ball actions never use this mask.
  const event=state.event;
  if(event){
    const exiting=event.result?.outcome==='out'||event.result?.outcome==='goal'||!!event.rules?.verdict;
    const entering=(event.v434Preparation?.index===1&&event.v434Preparation.kind!=='keeper_hold')||!!event.result?.restart;
    const fadeOut=exiting?motionEase((event.elapsed-(event.duration-.14))/.14):0;
    const fadeIn=entering?1-motionEase(event.elapsed/.18):0;
    const curtain=Math.max(fadeOut,fadeIn);
    if(curtain>.001){ctx.fillStyle=`rgba(6,17,26,${curtain})`;ctx.fillRect(0,0,W,H);}
  }
  if (state.phase === 'halftime') drawHalftime();
}

// ---------- Input: formation only before kickoff ----------
function fieldTargetAt(screenX, screenY) {
  if (screenY < P_TOP || screenY > P_BOT) return null;
  const point = unproject(screenX, screenY);
  const left = project(0, point.y).x;
  const right = project(FIELD_L, point.y).x;
  return screenX >= left && screenX <= right ? point : null;
}
function hitPlayer(screenX, screenY) {
  let best = null;
  let bestD = 46;
  for (const team of teams) {
    for (const p of team) {
      const s = project(p.x, p.y);
      const d = Math.min(Math.hypot(screenX - s.x, screenY - (s.y - 28 * s.s)), Math.hypot(screenX - s.x, screenY - s.y));
      if (d < bestD) { bestD = d; best = p; }
    }
  }
  return best;
}
function canvasPoint(e) {
  const rect = canvas.getBoundingClientRect();
  return { x: (e.clientX - rect.left) * W / rect.width, y: (e.clientY - rect.top) * H / rect.height };
}
function unlockAudio() {
  if (audioStarted) return;
  audioStarted = true;
  if (!muted) music.play().catch(() => {});
}
canvas.addEventListener('pointerdown', (e) => {
  const point = canvasPoint(e);
  const { x, y } = point;
  unlockAudio();
  if (state.phase === 'end') {
    // Restart is an explicit button; clicking the score or field does nothing.
    return;
  }
  if (inRect(point, muteButton)) {
    muted = !muted;
    if (muted) music.pause(); else music.play().catch(() => {});
    return;
  }
  if (state.phase === 'halftime') {
    if (inRect(point, halftimeContinueButton)) { resumeSecondHalf(); return; }
    const formation = anyRect(point, halftimeFormationButtons);
    if (formation) { teamCommands.chooseFormation(formation.index); return; }
    const benchRow = anyRect(point, halftimeBenchRows);
    if (benchRow) {
      state.benchSelection = state.benchSelection === benchRow.index ? null : benchRow.index;
      return;
    }
    const fieldRow = anyRect(point, halftimeFieldRows);
    if (fieldRow) {
      if (state.benchSelection === null) state.selectedPlayer = teams[0][fieldRow.index];
      else if (teamCommands.exchange({kind:"bench",index:state.benchSelection},{kind:"field",index:teams[0][fieldRow.index].formationSlot??fieldRow.index})) state.benchSelection = null;
      return;
    }
    state.benchSelection = null;
    return;
  }
  const lane = anyRect(point, laneButtons);
  if (lane) {
    setLane(lane.lane);return;
  }
  const style = anyRect(point, styleButtons);
  if (style) {
    setOrder(style.style);return;
  }
  if (state.phase === 'tactics' && inRect(point, advanceButton)) { advanceRound(); return; }
  if (state.phase !== 'setup') {
    const inspected = hitPlayer(x, y);
    if (inspected) state.selectedPlayer = inspected;
    return;
  }
  if (inRect(point, startButton)) { startMatch(); return; }
  const formation = anyRect(point, formationButtons);
  if (formation) { teamCommands.chooseFormation(formation.index); return; }
  const clickedPlayer = hitPlayer(x, y);
  if (!clickedPlayer || clickedPlayer.side !== 0) return;
  state.selectedPlayer = clickedPlayer;
  const fieldPoint = unproject(x, y);
  state.draggingPlayer = clickedPlayer;
  state.dragOffset = { x: clickedPlayer.x - fieldPoint.x, y: clickedPlayer.y - fieldPoint.y };
  canvas.setPointerCapture?.(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (state.phase !== 'setup' || !state.draggingPlayer) return;
  const { x, y } = canvasPoint(e);
  const point = fieldTargetAt(x, y);
  if (!point) return;
  const player = state.draggingPlayer;
  const destination = findFreeCell(player, { x: point.x + state.dragOffset.x, y: point.y + state.dragOffset.y });
  if (!destination) return;
  player.x = destination.x;
  player.y = destination.y;
  player.tx = destination.x;
  player.ty = destination.y;
  player.hx = destination.x;
  player.hy = destination.y;
  const slot = player.formationSlot ?? teams[0].indexOf(player);
  if (slot > 0 && state.customFormationCells?.[slot]) {
    const c = cellOf(destination);
    state.customFormationCells[slot] = [clamp(Math.floor((c.col + 0.5) * 15 / GRID_COLS), 1, 14), clamp(Math.floor((c.row + 0.5) * 9 / GRID_ROWS), 0, 8)];
  }
  if (state.carrier === player) syncControlledBall();
});
function stopDragging() { state.draggingPlayer = null; }
canvas.addEventListener('pointerup', stopDragging);
canvas.addEventListener('pointercancel', stopDragging);
addEventListener('keydown', (e) => {
  if (e.code !== 'Space' || e.repeat) return;
  e.preventDefault();
  unlockAudio();
  if (state.phase === 'setup') startMatch();
  else if (state.phase === 'halftime') resumeSecondHalf();
  else if (state.phase === 'tactics') advanceRound();
  else if (state.phase === 'end') restartSavedMatch();
});

// ---------- Animation loop ----------
// 推进某个动作动画的进度，并在结束时清除

function updateStage0(dt) {
  state.motionClock=(state.motionClock || 0)+dt;
  const event=state.phase==='resolving'?state.event:null;
  if (event) {
    continuousFlow?.schedule(event);
    const previousBall={x:state.ball.x,y:state.ball.y,z:state.ballZ};
    const previousPlayers=teams.flat().map(p=>({p,x:p.x,y:p.y}));
    const delta=dt*playbackTempoRate(event);
    // If both chasers still share a cell, preserve their separating paths.
    // Only their post-control tail gets the quicker pace.
    const ready=event.looseControlReadyAt;
    const afterControl=!event.flowHandoff&&Number.isFinite(ready)
      ?Math.min(delta,Math.max(0,event.elapsed+delta-ready)):0;
    let advance=delta+afterControl*.65;
    const focus=event.settledFocus;
    if(focus&&event.elapsed>=focus.at){
      const stillAt=(a,b)=>a&&b&&Math.hypot(a.x-b.x,a.y-b.y)<.12;
      const controlled=focus.kind==='carry',owner=event.motion.owner;
      const settled=controlled
        ?owner&&stillAt(owner,{x:owner.tx,y:owner.ty})&&stillAt(state.ball,sampleControlledBall(event,event.flowHandoff?.original??event.duration))
        :stillAt(state.ball,focus.point);
      if(settled&&state.ballZ<.05)advance=delta*2.5;
    }
    event.elapsed+=advance;event.stage=phaseAt(event,event.elapsed);
    updateEventMotion(event);
    const moved=Math.hypot(state.ball.x-previousBall.x,state.ball.y-previousBall.y,state.ballZ-previousBall.z)>.018
      ||previousPlayers.some(({p,x,y})=>Math.hypot(p.x-x,p.y-y)>.025);
    if(moved||event.v470LastMotionAt==null)event.v470LastMotionAt=event.elapsed;
    if(!event.flowHandoff&&mayCloseQuietTail(event,event.v470LastMotionAt,event.elapsed)){
      event.elapsed=event.duration;event.stage=phaseAt(event,event.elapsed);updateEventMotion(event);
    }
    if (event.elapsed>=event.duration) {
      finishEvent();
      // Continuous playback starts the next *already legal* action before the
      // next paint. The old autoWait/tactics timers inserted a visible pause
      // after every normal slot, including the boundary between rounds.
      // Stoppages keep their own beat; coach controls remain usable during play.
      if (state.autoPlay && !state.event) {
        const pause=playbackPause(event,v415Rules().pending);
        if (pause===0) {
          if(continuousFlow){
            if(!continuousFlow.finish(event)){
              if(state.phase==='tactics')advanceRound();
              if(state.phase==='autoWait')state.timer=0;
            }
          }else{
            if(state.phase==='tactics')advanceRound();
            if(state.phase==='autoWait'){
              if(platform.headless&&!state.event)chooseAutoAction(state.nextSide);
              else state.timer=0;
            }
          }
        } else if(state.phase==='autoWait'||state.phase==='tactics') {
          state.timer=pause;
        }
      }
    }
  } else {
    const cue=state.whistleCue&&(state.motionClock-state.whistleCue.startedAt)<state.whistleCue.duration?state.whistleCue:null;
    if(state.whistleCue&&!cue)state.whistleCue=null;
    const cueElapsed=cue?Math.max(0,(state.motionClock||0)-cue.startedAt):0;
    const cueProgress=cue?clamp(cueElapsed/cue.duration,0,1):1;
    const cueFade=cue?(1-cueProgress)*(1-cueProgress):0;
    const focusSpot=cue?.spot||state.ball;
    for (const p of teams.flat()) {
      p.x+=(p.tx-p.x)*Math.min(1,dt*5.2);
      p.y+=(p.ty-p.y)*Math.min(1,dt*5.2);
      if(state.phase==='setup'||state.phase==='end'){
        p.motionPose=null;
      }else{
        const pid=`${p.side}-${p.num}`;
        const dx=(focusSpot?.x??state.ball.x)-p.x,dy=(focusSpot?.y??state.ball.y)-p.y;
        const turnDelay=cue?Math.min(.32,.04+Math.hypot(dx,dy)*.004):0;
        const targetFace=Math.abs(dx)>.6?Math.sign(dx):attackDir(p.side);
        const faceX=(cue&&cueElapsed<turnDelay&&Number.isFinite(p.motionFacing)&&Math.abs(p.motionFacing)>.08)?Math.sign(p.motionFacing):targetFace;
        p.motionFacing=faceX;
        p.motionDirection={x:faceX,y:0};
        const base=sampleIdleReadyPose(p,0,faceX);
        if(cue&&pid===cue.offenderId){
          p.motionPose={...base,lean:-7.5*cueFade,head:-3.5*cueFade};
        }else if(cue&&pid===cue.victimId){
          p.motionPose={...base,lean:11.5*cueFade,shift:.05*cueFade};
        }else{
          p.motionPose=base;
        }
      }
    }
    const goalHold=state.flash>0&&v415Rules().pending?.kind==='kickoff'&&!v415Rules().pending?.v529Staged;
    const airHold=!!state.pendingAerial;
    if (state.carrier) {const offset=state.controlOffset||{x:attackDir(state.carrier.side)*.9,y:0};state.ball.x=state.carrier.x+offset.x;state.ball.y=state.carrier.y+offset.y;state.ball.tx=state.carrier.tx;state.ball.ty=state.carrier.ty;}
    else if (!goalHold&&!airHold) {state.ball.x+=(state.ball.tx-state.ball.x)*Math.min(1,dt*5.5);state.ball.y+=(state.ball.ty-state.ball.y)*Math.min(1,dt*5.5);}
    const targetBallZ=state.carrier&&isGoalkeeper(state.carrier)?.9:(v415Rules().pending?.kind==='throw_in'&&v415Rules().pending?.v529Staged?2.05:0);
    if(!airHold)state.ballZ=goalHold?state.ballZ*Math.max(0,1-dt*4):state.ballZ+(targetBallZ-state.ballZ)*Math.min(1,dt*10);
    state.ballHeight=state.ballZ*22*project(state.ball.x,state.ball.y).s;
    if (state.phase==='autoWait') {state.timer-=dt;if (state.timer<=0) chooseAutoAction(state.nextSide);}
    else if (state.phase==='tactics' && state.autoPlay) {state.timer-=dt;if (state.timer<=0) advanceRound();}
  }
  if (state.phase==='halftime' && state.autoPlay && state.timer>0) {state.timer-=dt;if (state.timer<=0) resumeSecondHalf();}
  if (state.flash > 0) state.flash -= dt;
  if (state.exportFeedbackTimer > 0) {
    state.exportFeedbackTimer -= dt;
    if (state.exportFeedbackTimer <= 0) state.exportFeedback = '';
  }
}
let last = performance.now();
function loop(now) {
  const dt = resuming?0:Math.min(0.05, (now - last) / 1000);
  resuming=false;
  if(suspended){last=now;requestAnimationFrame(loop);return;}
  last = now;
  if(state.runtimeFailure)return;
  try{update(dt);render();}
  catch(error){state.runtimeFailure=true;diagnostics.error(error,'frame-error');try{diagnostics.saveFailure();}catch(saveError){diagnostics.error(saveError,'record-build-error');}showRuntimeFailure(error);return;}



if(!platform.headless)requestAnimationFrame(loop);
}
const {recordCompletedEvent,buildMatchRecord}=createRuntimeRecorder({chainAfter:()=>{},get v430ActualTaskResults(){return v430ActualTaskResults;},get v415Rules(){return v415Rules;},get v416BakeFacts(){return v416BakeFacts;},get state(){return state;},get TOTAL_ROUNDS(){return TOTAL_ROUNDS;},get nameOf(){return nameOf;},get playerExportSnapshot(){return playerExportSnapshot;},get routeSummary(){return routeSummary;},get checkCompletedEvent(){return checkCompletedEvent;},get snapshotAllPositions(){return snapshotAllPositions;},get snapshotBallState(){return snapshotBallState;},get RULES_VERSION(){return RULES_VERSION;},get teams(){return teams;},get BALANCE_VERSION(){return BALANCE_VERSION;},get PLAYER_DATA(){return PLAYER_DATA;},get v418Settings(){return v418Settings;},get v424Chemistry(){return v424Chemistry;},get v446Coaching(){return v446Coaching;},get v429Tuning(){return v429Tuning;},get v46CellEqual(){return v46CellEqual;},get countMatchStatistics(){return countMatchStatistics;},get RECORD_CONTRACT(){return RECORD_CONTRACT;},get GAME_VERSION(){return GAME_VERSION;},get snapshotTactics(){return snapshotTactics;},get benches(){return benches;},get balanceFingerprint(){return balanceFingerprint;},get BALANCE(){return BALANCE;},get DECISION_CONFIG(){return DECISION_CONFIG;},get diagnostics(){return diagnostics;}});
const {drawMotionFigureStage0,drawActionAnimations,drawPitchSurface,drawPitch,drawFocusLane,drawBallTrail,drawLandingReticle,drawIntentLines,drawGrid,drawCellOutline,drawGoal,poly,drawPlayers,drawTensionFocus,drawHUDStage0,toggleButton,primaryButton,drawCoachPanel,drawEventPanel,drawSquadCard,drawSquadStrip,drawBottomPanel,drawPlayerRow,drawHalftime,panel,roundRect,drawMotionFigureStage1,drawMotionFigureStage2,drawHUDStage1,drawHUDStage2}=createRenderer({get MOTION_POSES(){return MOTION_POSES;},get attackDir(){return attackDir;},get state(){return state;},get clamp(){return clamp;},get project(){return project;},get ctx(){return fieldContext;},get isGoalkeeper(){return isGoalkeeper;},get FIELD_L(){return FIELD_L;},get FIELD_W(){return FIELD_W;},get gridPenaltyBox(){return gridPenaltyBox;},get gridGoalArea(){return gridGoalArea;},get penaltySpot(){return penaltySpot;},get laneRange(){return laneRange;},get CELL_X(){return CELL_X;},get CELL_Y(){return CELL_Y;},get routePoint(){return routePoint;},get GRID_COLS(){return GRID_COLS;},get GRID_ROWS(){return GRID_ROWS;},get cellOf(){return cellOf;},get teams(){return teams;},get v437VisibleOwner(){return v437VisibleOwner;},get drawMotionFigure(){return drawMotionFigure;},get W(){return W;},get TOTAL_ROUNDS(){return TOTAL_ROUNDS;},get muteButton(){return muteButton;},get muted(){return muted;},get H(){return H;},get passRate(){return passRate;},get FORMATION_PRESETS(){return FORMATION_PRESETS;},get nameOf(){return nameOf;},get laneButtons(){return laneButtons;},get LANE_LABELS(){return LANE_LABELS;},get styleButtons(){return styleButtons;},get COACH_LABELS(){return COACH_LABELS;},get COACH_HINTS(){return COACH_HINTS;},get v415RolePlayer(){return v415RolePlayer;},get SKILL_KEYS(){return SKILL_KEYS;},get SKILL_LABELS(){return SKILL_LABELS;},get HABIT_LABELS(){return HABIT_LABELS;},get BALL_ROUTE_LABELS(){return BALL_ROUTE_LABELS;},get SQUAD_STRIP(){return SQUAD_STRIP;},get formationButtons(){return formationButtons;},get startButton(){return startButton;},get advanceButton(){return advanceButton;},get MAX_SUBS(){return MAX_SUBS;},get halftimeFieldRows(){return halftimeFieldRows;},get canSwap(){return canSwap;},get benches(){return benches;},get halftimeBenchRows(){return halftimeBenchRows;},get halftimeFormationButtons(){return halftimeFormationButtons;},get halftimeContinueButton(){return halftimeContinueButton;},get v413Draw(){return v413Draw;},get v415Draw(){return v415Draw;},get throwHandAnchors(){return throwHandAnchors;},get v415Hud(){return v415Hud;},get v415Rules(){return v415Rules;},get RESTART_NAMES(){return RESTART_NAMES;},get v434HUD(){return v434HUD;},get v434PrepareState(){return v434PrepareState;}});
const drawMotionFigure=drawMotionFigureStage2;const drawHUD=drawHUDStage2;
const {v419Prefs,v419Players,v419Select,v419Decision,v419StartIntent}=createDecisionController({continuousPitch,chainSelect:(scene,ordinary)=>ordinary,get defaultPreferences(){return defaultPreferences;},get teams(){return teams;},get v416PlayerId(){return v416PlayerId;},get nameOf(){return nameOf;},get isGoalkeeper(){return isGoalkeeper;},get playerPoint(){return playerPoint;},get v437CanTackle(){return v437CanTackle;},get v419Scene(){return v419Scene;},get randomFor(){return randomFor;},get chooseIntent(){return chooseIntent;},get DECISION_CONFIG(){return DECISION_CONFIG;},get state(){return state;},get geometryLocation(){return geometryLocation;},get beginEvent(){return beginEvent;}});

const {commitLiveOutcome,settleLiveEvent,settleRulesOrLiveEvent,finishEvent:settleAction}=createEventSettlement({get state(){return state;},get setPossession(){return setPossession;},get addLog(){return addLog;},get nameOf(){return nameOf;},get setLooseBall(){return setLooseBall;},get playSfx(){return playSfx;},get goalSfx(){return goalSfx;},get resetAfterGoal(){return resetAfterGoal;},get v415RolePlayer(){return v415RolePlayer;},get teams(){return teams;},get syncControlledBall(){return syncControlledBall;},get applyEventFatigue(){return applyEventFatigue;},get recordCompletedEvent(){return recordCompletedEvent;},get projectRecords(){return projectRecords;},get diagnostics(){return diagnostics;},get finishRound(){return finishRound;},get Math(){return Math;},get snapshotBallState(){return snapshotBallState;},get isGoalkeeper(){return isGoalkeeper;},get v4KeeperHeight(){return v4KeeperHeight;},get chooseAutoAction(){return ()=>{state.timer=0;};},get v419Select(){return v419Select;},get v419StartIntent(){return v419StartIntent;},get advanceRound(){return advanceRound;},get cellOf(){return cellOf;},get playerPoint(){return playerPoint;},get v415Rules(){return v415Rules;},get penaltySpot(){return penaltySpot;},get v415Award(){return v415Award;},get v415ApplyCard(){return v415ApplyCard;},get RESTART_NAMES(){return RESTART_NAMES;},get v415ChargeEvent(){return v415ChargeEvent;},get v415Touch(){return v415Touch;},get v434FinishPreparation(){return v434FinishPreparation;},get v513FinishFormationReset(){return v513FinishFormationReset;},get v530AfterAttackAction(){return v530AfterAttackAction;},get v422ClearOldIntent(){return v422ClearOldIntent;},get v45Movement(){return v45Movement;},get dist(){return dist;}});

const {chooseAutoAction}=createSlotPlanner({continuousPitch,pitchDistance,beforeRestart:()=>staff.restart(),validRestart,recoverDeadBall,tryQuickKeeperRelease,distributeHeldBall,tryRoutine:()=>!platform.disableRoutines&&v453Routines.tryStart(),get state(){return state;},get v434PrepareState(){return v434PrepareState;},get v415Rules(){return v415Rules;},get PHASE_CONFIG(){return PHASE_CONFIG;},get v434OpenPreparation(){return v434OpenPreparation;},get v434Taker(){return v434Taker;},get isGoalkeeper(){return isGoalkeeper;},get v434BeginPreparation(){return v434BeginPreparation;},get teams(){return teams;},get v46CellEqual(){return v46CellEqual;},get playerPoint(){return playerPoint;},get setPossession(){return setPossession;},get inGridPenaltyArea(){return inGridPenaltyArea;},get cellDistance(){return cellDistance;},get cellOf(){return cellOf;},get dist(){return dist;},get Math(){return Math;},get DECISION_CONFIG(){return DECISION_CONFIG;},get v419Prefs(){return v419Prefs;},get randomFor(){return randomFor;},get beginEvent(){return beginEvent;},get nameOf(){return nameOf;},get v429CommitTuning(){return v429CommitTuning;},get v424CommitChemistry(){return v424CommitChemistry;},get v422PossessionBoundary(){return v422PossessionBoundary;},get v415RestartAction(){return v415RestartAction;},get chooseShotTarget(){return chooseShotTarget;},get v445AerialChoice(){return v445AerialChoice;},get v419Select(){return v419Select;},get v419StartIntent(){return v419StartIntent;}});

const {resolveContestStage0,resolveDuelStage0,resolveCarryStage0,resolveTackleStage0,resolveShotStage0,resolveEventStage0,resolveDuelStage1,resolveCarryStage1,resolveTackleStage1,resolveShotStage1,resolvePassStage2,resolveEventStage1,resolveContestStage1,planControlRecoveryStage2,resolveCarryStage2,resolveEventStage2,resolveEventStage3,resolveContestStage2,planControlRecoveryStage3,resolveContestStage3,v434ApplyPassWinner,v434ResolvePass,resolveLooseContestStage2,resolveContestStage4,planControlRecoveryStage4,resolveEventStage4}=createEventResolution({continuousPitch,get state(){return state;},get tackleApproachChoice(){return v434RearChoice;},get v4DoubleSupport(){return v4DoubleSupport;},get adjacentContact(){return adjacentContact;},get Math(){return Math;},get nameOf(){return nameOf;},get playerPoint(){return playerPoint;},get v45Performance(){return v45Performance;},get contestScore(){return contestScore;},get dist(){return dist;},get recordContactExcursion(){return recordContactExcursion;},get resolveContest(){return resolveContest;},get planControlRecovery(){return planControlRecovery;},get snapped(){return snapped;},get v46TackleAllowed(){return v46TackleAllowed;},get teams(){return teams;},get isGoalkeeper(){return isGoalkeeper;},get goalX(){return goalX;},get eventRouteContact(){return eventRouteContact;},get isInPenaltyArea(){return isInPenaltyArea;},get contestProxy(){return contestProxy;},get deflectionSpot(){return deflectionSpot;},get canReachBall(){return canReachBall;},get sampleBallRoute(){return sampleBallRoute;},get clamp(){return clamp;},get BALANCE(){return BALANCE;},get skill(){return skill;},get randomFor(){return randomFor;},get routePoint(){return routePoint;},get inBounds(){return inBounds;},get resolvePass(){return resolvePass;},get resolveDuel(){return resolveDuel;},get resolveCarry(){return resolveCarry;},get resolveTackle(){return resolveTackle;},get resolveShot(){return resolveShot;},get resolveLooseContest(){return resolveLooseContest;},get v4OldResolveDuel(){return v4OldResolveDuel;},get v4ContactTags(){return v4ContactTags;},get v4OldResolveCarry(){return v4OldResolveCarry;},get v4OldResolveTackle(){return v4OldResolveTackle;},get v4CanAerial(){return v4CanAerial;},get v4OldResolveShot(){return v4OldResolveShot;},get v45Quality(){return v45Quality;},get v46CellEqual(){return v46CellEqual;},get v45PointAt(){return v45PointAt;},get v45BallTime(){return v45BallTime;},get v47Resolve(){return v47Resolve;},get v47ClearCarryChoice(){return v47ClearCarryChoice;},get v45Movement(){return v45Movement;},get pathLength(){return pathLength;},get v45ShotDecision(){return v45ShotDecision;},get TOTAL_ROUNDS(){return TOTAL_ROUNDS;},get HALFTIME_ROUND(){return HALFTIME_ROUND;},get v411Contest(){return v411Contest;},get cellOf(){return cellOf;},get v45CellKey(){return v45CellKey;},get cellDistance(){return cellDistance;},get findGridPath(){return findGridPath;},get cellPoint(){return cellPoint;},get nearestEnemyDistance(){return nearestEnemyDistance;},get attackDir(){return attackDir;},get maxPassRange(){return maxPassRange;},get laneDefenders(){return laneDefenders;},get shotLocation(){return shotLocation;},get v413OwnedContact(){return v413OwnedContact;},get v415Rules(){return v415Rules;},get v415Snapshot(){return v415Snapshot;},get v415Resolve(){return v415Resolve;},get v415LastTouch(){return v415LastTouch;},get v45Release(){return v45Release;},get closestOnSegment(){return closestOnSegment;},get v415ContactFoul(){return v415ContactFoul;},get v415Touch(){return v415Touch;},get boundaryRestart(){return boundaryRestart;},get v415AerialResolve(){return v415AerialResolve;},get v417Contest(){return v417Contest;},get v437CanTackle(){return v437CanTackle;},get v417Model(){return v417Model;},get v422Recovery(){return v422Recovery;},get v434Contest(){return v434Contest;},get v434Eligible(){return v434Eligible;},get neighbouringBall(){return neighbouringBall;},get v434ReactionRoot(){return v434ReactionRoot;},get v434Willing(){return v434Willing;},get v435PassRole(){return v435PassRole;},get inGridPenaltyArea(){return inGridPenaltyArea;},get v437ContestBefore(){return v437ContestBefore;},get v437RecoveryBefore(){return v437RecoveryBefore;},get v437ResolveBefore(){return v437ResolveBefore;},get GRID_COLS(){return GRID_COLS;},get GRID_ROWS(){return GRID_ROWS;}});
const planControlRecovery=planControlRecoveryStage4;
const resolveContest=resolveContestStage4;
const resolveLooseContest=resolveLooseContestStage2;
const resolvePass=resolvePassStage2;
const resolveDuel=resolveDuelStage1;
const resolveCarry=resolveCarryStage2;
const resolveTackle=resolveTackleStage1;
const resolveShot=resolveShotStage1;
const resolveEvent=resolveEventStage4;
const {v430ConfirmIntents,v430FitPresentation:fitGridTiming,v430ActualTaskResults}=createTeamExecution({chainTasks:(e,plan)=>routineTasks(e,v453Chains.tasks(e,plan),state),get state(){return state;},get teams(){return teams;},get v416DutyPlan(){return v416DutyPlan;},get nameOf(){return nameOf;},get Math(){return Math;},get pathLength(){return pathLength;},get playerPoint(){return playerPoint;},get v416PlayerId(){return v416PlayerId;},get executionIntentSatisfied(){return executionIntentSatisfied;},get geometryLine(){return geometryLine;},get dist(){return dist;},get TEAM_PLAN(){return TEAM_PLAN;},get DECISION_CONFIG(){return DECISION_CONFIG;}});

// V4 mechanisms: results are baked once; all playback consumes these resolved facts.
const V4_IDS = {header_attack:81,header_defend:82,header_miss:83,volley:84,volley_miss:85,slide_win:86,slide_loose:87,slide_miss:88,feint_stay:89,feint_escape:90,feint_lost:91,double_press:92,double_support:93,dispossessed:94,block_miss:95,block_control:96,save_miss:97,mark_run:98,cover_run:99,cut_lane_run:100,support_run:101,wide_support_run:102,receive_run:103,forward_run:104,second_ball_run:105,receive_miss:106,keeper_release:107,keeper_second_claim:108,followup_shot:109,wall_pass:110,wall_return:111};
for(const [key,id] of Object.entries(V4_IDS))MATCH_ANIMATIONS[id]=FOOTBALL_ACTIONS[key];
function v4Trace(event){return event.trace.v4 ||= {clips:[],actualResponses:[],cancelled:[]};}
function v4Clip(event,key,p,contact,end=null,priority=50){
 // Former match clip registry is dormant; basic-tab sampler owns presentation.
 return;
 if(!p)return;const minimum=key.startsWith('slide')?.55:.32;
 const start=Math.max(0,contact-minimum),duration=Math.max(.12,(contact-start)/FOOTBALL_CONTACT_PHASE);
 const stop=end??Math.min(event.duration,start+duration);
 const clip={key,player:nameOf(p),start,end:Math.max(start+.001,stop),duration,contact,priority};
 v4Trace(event).clips.push(clip);registerMotion(event,V4_IDS[key],p,clip.start,clip.end,'V4实际任务/结果分支');
}
function v4RunClip(event,key,p,start=0,end=event.timeline.responseEnd){
 // Former task-specific animation names are presentation-only and disabled.
 return;
 if(!p||end<=start)return;const clip={key,player:nameOf(p),start,end,loop:true,priority:10};
 v4Trace(event).clips.push(clip);registerMotion(event,V4_IDS[key],p,start,end,'记录的合法任务路径');
}
function v4KeeperHeight(p){return isGoalkeeper(p)&&state.keeperBallMode==='hands'?.9:0;}
function v4CanAerialStage0(p,point,mode){
 return !isGoalkeeper(p)&&canReachBall(p,point)&&point.z>=(mode==='header'?1.35:.4)&&point.z<=(mode==='header'?2.7:1.3);
}
function v4AerialPoint(event){
 const mode=event.result.aerialMode||'header',points=[];
 for(let i=65;i<=99;i++){
  const t=i/100,p=routePoint(event.ballRoute,t);if(p.z<(mode==='header'?1.35:.4)||p.z>(mode==='header'?2.7:1.3))continue;
  const cx=p.x/CELL_X,cy=p.y/CELL_Y;
  const boundary=Math.min(Math.abs(cx-Math.round(cx))*CELL_X,Math.abs(cy-Math.round(cy))*CELL_Y);
  // Qualified aerial contacts need not lie within 35cm of a grid line.
  const intendedDistance=dist(p,event.result.receiveSpot || event.flightTarget || event.target);
  points.push({t,point:p,score:-intendedDistance*.45-boundary*(mode==='header'?1.4:.15)+t*3});
 }
 return points.sort((a,b)=>b.score-a.score)[0]||null;
}
const v4OldPrepareRoute=prepareActualBallRouteStage0;
function prepareActualBallRouteStage1(event){
 // A foot release must begin at feet even when the preceding result was a hand catch.
 if(event.type==='pass'&&isGoalkeeper(event.actor)&&state.keeperBallMode==='hands'){
  event.v4KeeperRelease={from:{...event.physicalStart,z:.9},to:{x:event.actor.x+attackDir(event.side)*.9,y:event.actor.y,z:0}};
  event.physicalStart={...event.v4KeeperRelease.to};event.startHeight=0;
 }
 if((event.type==='shoot'||event.result.headerLayoff)&&event.result.aerial){
  const a=event.result.aerial;event.physicalStart={...a.contactPoint};event.start={x:a.contactPoint.x,y:a.contactPoint.y};event.startHeight=a.contactPoint.z;
 }
 v4OldPrepareRoute(event);
 if(event.type==='pass'&&event.result.loft){
  event.routeKind='loft';
  const make=()=>buildBallRoute({...event.physicalStart,z:event.startHeight||0},{...event.flightTarget,z:.85},{kind:'loft',bend:event.routeBend,apex:event.result.aerialMode==='header'?3.2:1.45,speed:21,ratio:.78});
  event.ballRoute=make();for(let i=0;i<3&&event.ballRoute.length>maxPassRange(event.actor)+.001;i++){event.flightTarget=limitDistance(event.start,event.flightTarget,dist(event.start,event.flightTarget)*maxPassRange(event.actor)/event.ballRoute.length);event.ballRoute=make();}
  event.trace.ballRoute.kind='loft';event.trace.ballRoute.selected='高球攻门准备';event.trace.ballRoute.reason='保留传球偏差，实际高球线路决定地面拦截与空中接触';
  const hit=v4AerialPoint(event);if(hit){
   const fraction=routeTimeAtT(event.ballRoute,hit.t),handoff=Math.max(0,fraction-.25/event.ballRoute.duration);
   event.v4Aerial={mode:event.result.aerialMode,contactPoint:hit.point,contactT:hit.t,contactFraction:fraction,handoffFraction:handoff,handoffT:sampleBallRoute(event.ballRoute,handoff).t,incomingRoute:event.ballRoute,receiver:event.result.receiver,attackSide:event.side,sourceEventId:state.actionHistory.length+1};
  }
 }
 event.trace.ballRoute.actual=routeSummary(event.ballRoute);event.result.actualPathRange=Number(event.ballRoute.length.toFixed(2));
}
// Classify the ball-holder's intent before movement, verdicts and retention choices.
// A duel freezes the carrier for a protecting contact, then may release an escape.
function v43PlanPressPolicy(event){
 const carrier=event.type==='carry'?event.actor:event.result.carrier||event.result.opponent;
 if(event.type==='scramble')return {mode:'loose-ball',carrier:null,maxActiveOpponents:null};
 if(event.type==='carry')return {mode:event.result.moveIntent==='protect'?'protect':event.result.moveIntent==='dribble'?'advance':'other',carrier,maxActiveOpponents:event.result.moveIntent==='protect'?2:event.result.moveIntent==='dribble'?1:0};
 if(['duel','tackle'].includes(event.type)&&carrier===state.carrier&&!event.result.outOfRange)
  return {mode:'protect',carrier,maxActiveOpponents:2};
 return {mode:'other',carrier:null,maxActiveOpponents:0};
}
function v43CanDoublePress(event){
 const policy=event.pressPolicy;
 if(policy?.mode!=='protect'||!['duel','tackle','carry'].includes(event.type)||event.result.outOfRange)return false;
 const carrier=policy.carrier,from=event.initialPositions?.get(carrier);
 // Planning calls this before assignment; scoring and animation also verify
 // the pre-verdict planned root stayed still; recovery may subsequently escape.
 // Never infer protection from outcome or inspect the post-verdict endpoint.
 const fixed=event.trace.pressPolicy.carrierStationaryBeforeContact;
 return typeof fixed==='boolean'?fixed:!!from&&dist(from,playerPoint(carrier))<.001;
}
const v4OldPlanResponses=planEventResponsesStage0;
function planEventResponsesStage1(event){
 let responses=v4OldPlanResponses(event);const used=new Set([event.actor,...responses.map(r=>r.player)]);
 const insert=(player,kind,target,priority)=>{
  if(!player)return;responses=responses.filter(r=>r.player!==player);responses.push({player,kind,target,priority});
  responses.sort((a,b)=>b.priority-a.priority);responses=v410LimitResponses(responses);
 };
 if(event.type==='pass'&&event.v4Aerial){const receive=responses.find(r=>r.player===event.result.receiver);if(receive)receive.target=event.v4Aerial.contactPoint;}
 if(event.type==='shoot'&&event.result.aerial||event.type==='pass'&&event.v4Aerial){
  const point=(event.result.aerial||event.v4Aerial).contactPoint;
  const opponents=teams[1-event.side].filter(p=>!isGoalkeeper(p)&&dist(playerPoint(p),point)<=CELL_X*2.7&&!(event.type==='pass'&&responses.some(r=>r.player===p&&r.kind==='INTERCEPT')))
   .sort((a,b)=>dist(playerPoint(a),point)-dist(playerPoint(b),point));
  insert(opponents[0],'AERIAL_DEFEND',point,220);
 }
 if(['duel','carry'].includes(event.type)){
  const carrier=event.type==='carry'?event.actor:event.result.carrier||event.result.opponent;
  const main=event.type==='carry'?responses.find(r=>r.kind==='PRESS')?.player:event.actor;
  if(carrier&&main&&v43CanDoublePress(event)){
   const candidates=teams[main.side].filter(p=>p!==main&&!isGoalkeeper(p)&&cellDistance(cellOf(playerPoint(p)),cellOf(playerPoint(carrier)))===1)
    .sort((a,b)=>dist(playerPoint(a),playerPoint(carrier))-dist(playerPoint(b),playerPoint(carrier)));
   insert(candidates[0],'DOUBLE_PRESS',playerPoint(carrier),115);
  }
  // Real potential passing corridor; no zero-length start-to-start CUT_LANE.
  const laneResponses=responses.filter(r=>r.kind==='CUT_LANE');
  const threats=teams[carrier.side].filter(p=>p!==carrier&&!isGoalkeeper(p)&&dist(playerPoint(p),playerPoint(carrier))>CELL_X&&dist(playerPoint(p),playerPoint(carrier))<=maxPassRange(carrier));
  for(const response of laneResponses){
   const lanes=threats.map(p=>({target:p,hit:closestOnSegment(playerPoint(response.player),playerPoint(carrier),playerPoint(p))})).filter(l=>l.hit.distance<CELL_X);
   lanes.sort((a,b)=>a.hit.distance-b.hit.distance);
   if(lanes[0]){response.target=lanes[0].hit.point;response.v4Threat={from:playerPoint(carrier),to:playerPoint(lanes[0].target),targetPlayer:nameOf(lanes[0].target)};}
   else {response.kind='COVER';response.target=goalSideTarget(response.player.side,playerPoint(carrier),.28);}
  }
 }
 v4Trace(event).actualResponses=responses.map(r=>({player:nameOf(r.player),kind:r.kind,target:r.target,threat:r.v4Threat||null}));
 return responses;
}
const v42OldResponses=planEventResponsesStage1;
function planEventResponsesStage2(event){
 if(event.type!=='scramble')return v42OldResponses(event);
 const point=event.physicalStart,available=teams.flat().filter(p=>p!==event.actor&&(!isGoalkeeper(p)||isInPenaltyArea(p.side,point)))
 .map(player=>({player,gap:cellDistance(cellOf(playerPoint(player)),cellOf(event.start)),distance:dist(playerPoint(player),point)}))
 .filter(x=>x.gap<=MAX_PLAYER_STEPS).sort((a,b)=>a.gap-b.gap||a.distance-b.distance||skill(b.player,'movement')-skill(a.player,'movement')||a.player.side-b.player.side||a.player.num-b.player.num);
 const chosen=[];for(const side of [0,1]){if(side===event.actor.side)continue;const item=available.find(x=>x.player.side===side);if(item)chosen.push(item);}
 for(const item of available)if(!chosen.includes(item)&&chosen.length<MAX_RESPONDERS_PER_EVENT)chosen.push(item);
 const responses=chosen.map(x=>({player:x.player,kind:isGoalkeeper(x.player)?'CLAIM':'SECOND_BALL',target:{...event.start},priority:180-x.gap}));
 event.trace.looseBallRace={source:'uncontrolled-in-play-ball',selection:available.map(x=>({player:nameOf(x.player),side:x.player.side,initialCellDistance:x.gap,distance:Number(x.distance.toFixed(3)),selected:chosen.includes(x)})),participants:[],excluded:[],ranking:[],winner:null,verdict:'single-shared-contest-baked-before-playback-revealed-at-contact'};
 event.trace.tasks.push(...responses.map(r=>({side:r.player.side,duty:r.kind,target:r.target,selected:nameOf(r.player),reason:'both-teams-nearby-race'})));
 v4Trace(event).actualResponses=responses.map(r=>({player:nameOf(r.player),kind:r.kind,target:r.target}));
 return responses;
}
const v4OldScorePosition=scoreResponsePositionStage0;
function scoreResponsePositionStage1(p,point,intent,event){
 let score=v4OldScorePosition(p,point,intent,event);
 if(['AERIAL_ATTACK','AERIAL_DEFEND'].includes(intent.kind))score-=dist(point,intent.target)*3;
 if(intent.kind==='DOUBLE_PRESS'){
  const gap=cellDistance(cellOf(point),cellOf(intent.target));score-=dist(point,intent.target)*2;if(gap===1)score+=15;
 }
 if(intent.kind==='WALL_RUN')score+=attackDir(p.side)*(point.x-playerPoint(p).x)*1.5-dist(point,intent.target)*3;
 return score;
}
const v4OldPlanMovement=planSimultaneousMovementStage0;
function planSimultaneousMovementStage1(event,responses){
 const extended=[...responses];
 if(event.type==='shoot'&&event.result.aerial)extended.push({player:event.actor,kind:'AERIAL_ATTACK',target:event.result.aerial.contactPoint,priority:230});
 if(event.type==='pass'&&event.result.wallPhase==='first')extended.push({player:event.actor,kind:'WALL_RUN',target:event.result.wallRunTarget,priority:200});
 return v4OldPlanMovement(event,extended);
}
function v4DoubleSupportStage0(event,carrier,main){
 if(!v43CanDoublePress(event)||event.pressPolicy.carrier!==carrier)return null;
 const c=cellOf(playerPoint(carrier)),m=cellOf(playerPoint(main));
 const eligible=event.responses.filter(r=>r.kind==='DOUBLE_PRESS'&&r.player!==main&&r.player.side===main.side)
  .filter(r=>{if(continuousPitch)return true;const h=cellOf(playerPoint(r.player));return cellDistance(c,h)===1&&(h.col!==m.col||h.row!==m.row);});
 const helper=eligible.find(r=>{const touch=adjacentContact(carrier,r.player,event);return (v45Movement(event,r.player)?.pathSteps||0)===0&&touch&&(event.result.moveIntent==='protect'||touch.time<=(event.contact?.time??Infinity)+.035);})?.player;if(!helper)return null;
 const bonus=clamp((skill(helper,'pressing')-40)/12+2,2,6);
 return {helper,bonus};
}
const v4OldContestScore=contestScoreStage0;
function contestScoreStage1(p,point,type,attackingSide,distanceOverride){
 let score=v4OldContestScore(p,point,type,attackingSide,distanceOverride);
 const event=state.event;
 if(type==='TACKLE'&&event?.contact&&v43CanDoublePress(event)&&p===event.contact.challenger){
  const combo=event.contact.helper?{helper:event.contact.helper,bonus:event.result.doubleTeam?.bonus||2}:null;
  if(combo){score+=combo.bonus;event.result.doubleTeam={helper:combo.helper,bonus:combo.bonus,maximumBonus:6,singleContest:true,participants:3};}
 }
 return score;
}
function v4ContactTags(event){
 if(!event.result.contactOccurred)return;
 const {carrier,challenger}=event.contact;
 event.result.feint=!isGoalkeeper(carrier)&&skill(carrier,'dribbling')>=BALANCE.main.contactAnimation.feint;
 event.result.slide=!!event.result.slide;
 if(event.result.slide){event.timeline.config.recover=Math.max(event.timeline.config.recover,motionResultOwner(event)===challenger?1.95:1.05);}
}
const v4OldResolveDuel=resolveDuelStage0,v4OldResolveCarry=resolveCarryStage0,v4OldResolveTackle=resolveTackleStage0;

const v4OldResolveShot=resolveShotStage0;

function v4IncomingTail(a){
 const r=a.incomingRoute,t=a.contactT,remaining=r.duration*(1-a.contactFraction);
 const begin=sampleBallRoute(r,a.contactFraction),speed=begin.speed,tail=buildBallRoute(a.contactPoint,r.to,{kind:'unchanged_incoming',apex:r.apex*(1-t)**2,ratio:r.speed*r.ratio/(speed||1),speed,duration:remaining});
 if(r.control)tail.control={x:(1-t)*r.control.x+t*r.to.x,y:(1-t)*r.control.y+t*r.to.y};
 tail.table=[];let length=0,previous=routePoint(tail,0);for(let i=0;i<=256;i++){const q=i/256,point=routePoint(tail,q);if(i)length+=Math.hypot(point.x-previous.x,point.y-previous.y,point.z-previous.z);tail.table.push({...point,t:q,d:length});previous=point;}tail.length=length;
 return tail;
}
const v4OldRecovery=sampleBallRecoveryStage0;
function sampleBallRecoveryStage1(event,elapsed){
 if(event.v4UncontactedIncoming){const a=event.result.aerial,time=Math.max(0,elapsed-event.releaseTime),remaining=event.v4UncontactedIncoming.duration;if(time<remaining)return sampleBallRoute(a.incomingRoute,a.contactFraction+time/a.incomingRoute.duration);const end=a.incomingRoute.to;return {...end,z:(end.z||0)*(1-motionEase((time-remaining)/.3))};}
 return v4OldRecovery(event,elapsed);
}
const v4OldPrepareMotion=prepareEventMotionStage0;
function prepareEventMotionStage1(event){
 v4OldPrepareMotion(event);const r=event.result;
 if(r.outcome==='aerial_pending'){
  event.timeline.config.recover=0;event.duration=event.impactTime;event.timeline.total=event.duration;event.timeline.flightEnd=event.impactTime;event.ballAfter=[];
 }
 if(event.type==='shoot'&&r.aerial){
  const a=r.aerial,oldRelease=event.releaseTime;
  const tail=a.incomingRoute.duration*(a.contactFraction-a.handoffFraction);
  const shift=tail-oldRelease;event.releaseTime=tail;
  event.timeline.responseEnd=tail;event.timeline.windEnd=Math.min(.12,tail*.4);event.timeline.config.response=tail-event.timeline.windEnd;
  event.impactTime+=shift;event.duration+=shift;event.timeline.flightEnd=event.impactTime;event.timeline.total=event.duration;
  for(const clip of event.trace.animations){clip.start=Math.max(0,clip.start+shift);}
  event.incomingAerial=a;
  for(const p of [event.actor,...event.responses.filter(q=>q.kind==='AERIAL_DEFEND').map(q=>q.player)]){
   const track=event.motion.tracks.get(p);if(canReachBall(p,a.contactPoint)){track.approach=ballContactAnchor(p,a.contactPoint);track.anchor={...track.approach};}
  }
  if(!r.aerialAttempt.actualShot){
   event.impactTime=event.releaseTime;event.timeline.flightEnd=event.releaseTime;event.duration=event.releaseTime+1.05;event.timeline.total=event.duration;event.timeline.config.recover=1.05;
   if(r.outcome==='aerial_missed'){const tail=v4IncomingTail(a);event.v4UncontactedIncoming=tail;event.ballAfter=[tail,buildBallRoute(a.incomingRoute.to,{...a.incomingRoute.to,z:0},{kind:'landing_after_miss',ratio:0,apex:0,duration:.3})];v4Trace(event).uncontactedIncoming={sourceEventId:a.sourceEventId,sourceContactT:a.contactT,sourceContactFraction:a.contactFraction,tail:routeSummary(tail)};}
   else event.ballAfter=[buildBallRoute(a.contactPoint,{...r.landing,z:0},{kind:'clearance',apex:.7,speed:13,duration:.8})];
  }
  event.motion.recoveryDribble=null;event.motion.initialDribble=null;bakeControlMotions(event);
  if(r.aerialAttempt.actualShot)v4Clip(event,a.mode==='header'?'header_attack':'volley',event.actor,event.releaseTime,null,80);
  else v4Clip(event,a.mode==='header'?'header_miss':'volley_miss',event.actor,event.releaseTime,null,80);
  if(r.outcome==='aerial_redirected'){const winner=teams[event.side].find(p=>nameOf(p)===r.aerialAttempt.winner);if(winner)v4Clip(event,a.mode==='header'?'header_attack':'volley',winner,event.releaseTime,null,80);}
  for(const q of event.responses.filter(q=>q.kind==='AERIAL_DEFEND')){
   const winner=r.aerialAttempt.winner===nameOf(q.player);
   if(a.mode==='header')v4Clip(event,winner?'header_defend':'header_miss',q.player,event.releaseTime,null,80);
   else if(winner)registerMotion(event,12,q.player,Math.max(0,event.releaseTime-.08),event.releaseTime+.24,'低位来球抢先破坏，不播放头球');
   else v4Clip(event,'block_miss',q.player,event.releaseTime,null,80);
  }
 }
 const taskClips={MARK:'mark_run',COVER:'cover_run',CUT_LANE:'cut_lane_run',SUPPORT:'support_run',SUPPORT_WIDE:'wide_support_run',RECEIVE:'receive_run',FORWARD_RUN:'forward_run',SECOND_BALL:'second_ball_run',REBOUND_READY:'forward_run'};
 for(const response of event.responses){
  if(event.motion.tracks.get(response.player).moving&&taskClips[response.kind])v4RunClip(event,taskClips[response.kind],response.player);
 }
 if(event.result.contactOccurred){
  const c=event.contact,owner=event.motion.owner,retained=owner===c.carrier;
  if(event.result.slide)v4Clip(event,owner===c.challenger?'slide_win':r.outcome==='loose'?'slide_loose':'slide_miss',c.challenger,event.impactTime,null,70);
  if(event.result.feint)v4Clip(event,retained?(r.retentionMode==='escape'?'feint_escape':'feint_stay'):'feint_lost',c.carrier,event.impactTime,retained?event.motion.bufferEnd:null,60);
  // Standalone dispossession reaction stays outside this stage; retain existing loss pose.
  if(r.doubleTeam&&v43CanDoublePress(event)){
   const helper=r.doubleTeam.helper;v4Clip(event,'double_support',helper,event.impactTime,null,45);
   if(!r.slide)v4Clip(event,'double_press',c.challenger,event.impactTime,null,45);
  }
 }
 if(event.type==='pass'){
  if(r.receiver!==event.motion.owner&&r.outcome!=='aerial_pending')v4Clip(event,'receive_miss',r.receiver,event.impactTime,null,45);
  if(event.v4KeeperRelease)v4Clip(event,'keeper_release',event.actor,event.releaseTime,event.releaseTime+.08,60);
  if(r.wallPhase)v4Clip(event,r.wallPhase==='first'?'wall_pass':'wall_return',event.actor,event.releaseTime,event.releaseTime+.14,55);
  if(r.wallPhase==='first')v4RunClip(event,'forward_run',event.actor,event.releaseTime,event.duration);
 }
 if(event.type==='shoot'){
  for(const attempt of r.blockAttempts||[])if(attempt.result==='failed'&&attempt.timeFraction<=(r.impactFraction??1)){
   const p=teams.flat().find(p=>nameOf(p)===attempt.player);v4Clip(event,'block_miss',p,event.releaseTime+event.timeline.nominalFlight*attempt.timeFraction,null,55);
  }
  if(r.outcome==='blocked'&&r.controlled)v4Clip(event,'block_control',r.blocker,event.impactTime,null,65);
  const keeper=v415RolePlayer(1-event.side,0),save=event.trace.contests.find(c=>c.type==='SAVE');
  if(save&&save.winner!==nameOf(keeper)&&r.outcome==='goal'){
   const at=event.releaseTime+event.timeline.nominalFlight*routeTimeAtT(event.ballRoute,eventRouteHit(event,save.point).t);v4Clip(event,'save_miss',keeper,at,null,65);
  }
  const prior=state.actionHistory.at(-1),origin=state.looseOrigin;
  if(!r.aerial&&origin&&prior?.action==='scramble'&&prior.result.winner===nameOf(event.actor)&&origin.side===event.side){r.followup=true;v4Clip(event,'followup_shot',event.actor,event.releaseTime,event.releaseTime+.2,60);}
 }
 if(event.type==='scramble'){for(const p of new Set([event.actor,...event.responses.map(q=>q.player)])){if(p!==event.motion.owner&&canReachBall(p,event.result.impactPoint||event.result.landing))v4Clip(event,'receive_miss',p,event.impactTime,null,45);}}
 if(event.type==='scramble'&&event.motion.owner&&isGoalkeeper(event.motion.owner)&&state.looseOrigin?.keeper===nameOf(event.motion.owner))v4Clip(event,'keeper_second_claim',event.motion.owner,event.impactTime,null,70);
 v4Trace(event).branch={outcome:r.outcome,contactOccurred:!!r.contactOccurred,retentionMode:r.retentionMode||null,slide:!!r.slide,feint:!!r.feint,doubleTeam:r.doubleTeam?{helper:nameOf(r.doubleTeam.helper),bonus:r.doubleTeam.bonus,maximumBonus:6,singleContest:true}:null,wallPhase:r.wallPhase||null,aerial:r.aerialAttempt||null,followup:!!r.followup};
}
function v4ControlHeight(event,p){return isGoalkeeper(p)&&inGridPenaltyArea(p.side,playerPoint(p))&&(event.type==='scramble'||event.type==='pass'&&event.side!==p.side||event.type==='shoot'&&event.result.outcome==='saved'&&event.result.caught)?.9:0;}
function v4ControlBall(event,root,to,p){return v4ControlHeight(event,p)?{...root,z:.9}:controlledOffset(root,to,p.side);}
const v4OldBakeControl=bakeControlMotionsStage0;
function bakeControlMotionsStage1(event){
 v4OldBakeControl(event);const m=event.motion;
 if(event.result.slide&&!event.quickContact&&m.owner===event.contact?.challenger&&m.recoveryDribble){
  m.bufferEnd=event.impactTime+.78;
  m.recoveryDribble=buildDribbleMotion(motionWaypoints(m.bufferRoot,m.tracks.get(m.owner).to),m.bufferEnd,event.duration,{startBall:m.bufferBall});
  m.controlTouches=m.controlTouches.filter(t=>t.phase!=='control-recovery');m.controlTouches.push(...m.recoveryDribble.touches.map(time=>({time,player:nameOf(m.owner),phase:'control-recovery'})));
 }
}
const v4OldSamplePlayer=samplePlayerMotionStage0;
function samplePlayerMotionStage1(event,p,elapsed){
 const sample=v4OldSamplePlayer(event,p,elapsed),track=event.motion.tracks.get(p);
 if(event.type==='pass'&&event.result.wallPhase==='first'&&p===event.actor){
  sample.point=elapsed<=event.releaseTime?{...track.from}:motionLerp(track.from,track.to,motionEase((elapsed-event.releaseTime)/(event.duration-event.releaseTime||1)));
 }
 const active=(event.trace.v4?.clips||[]).filter(c=>c.player===nameOf(p)&&elapsed>=c.start&&elapsed<c.end).sort((a,b)=>b.priority-a.priority);
 if(active[0]){
  const c=active[0],q=c.loop?(elapsed-c.start)*2%1:clamp((elapsed-c.start)/(c.duration||c.end-c.start),0,1);
  // A continuing dribble retains its validated root/ball gait after the contact pose.
  if(!(((event.motion.owner===p&&event.motion.recoveryDribble&&elapsed>=event.motion.bufferEnd)||(event.motion.initialCarrier===p&&event.motion.initialDribble&&elapsed<event.impactTime))&&c.priority<70)){sample.pose=c.key.startsWith('feint_')?sampleActionPose('feint',elapsed-c.start,{duration:c.duration,outcome:c.key==='feint_lost'?'lost':'kept'}):sampleFootballPose(c.key,q,{side:p.side});sample.activeAnimation=V4_IDS[c.key];sample.clip=c;sample.clipQ=q;}

 }
 const next=v4OldSamplePlayer(event,p,Math.min(event.duration,elapsed+.015)).point;
 const moving=dist(sample.point,next)>.0001;
 let kind=moving?'move':event.type;
 const target=p===event.actor&&(event.type==='pass'||event.type==='shoot')?(event.flightTarget||event.target):event.contact?.point||event.result.impactPoint||event.start;
 if(p===event.actor&&(event.type==='pass'||event.type==='shoot')&&elapsed<=event.releaseTime+.2)kind=event.type;
 if(event.contact&&(p===event.contact.challenger||p===event.contact.helper)&&elapsed<=event.impactTime+.1)kind='tackle';
 sample.direction=chooseMotionDirection({type:kind,player:sample.point,movement:moving?{from:sample.point,to:next}:null,target,contact:event.contact?.point,fallback:{x:sample.facing,y:0}});
 sample.screenDirection=projectWorldDirection(project,sample.point,sample.direction);
 return sample;
}
const v4OldUpdateMotion=updateEventMotionStage0;
function updateEventMotionStage1(event){
 event.v4PlaybackOverride=true;v4OldUpdateMotion(event);const e=Math.min(event.elapsed,event.duration);
 if(event.v4KeeperRelease&&e<event.releaseTime){
  const d=event.v4KeeperRelease,win=Math.min(.32,Math.max(.06,event.releaseTime)),q=motionEase((e-Math.max(0,event.releaseTime-win))/win);state.ball.x=d.from.x+(d.to.x-d.from.x)*q;state.ball.y=d.from.y+(d.to.y-d.from.y)*q;state.ballZ=.9*(1-q);
 }
 if(event.incomingAerial&&e<event.releaseTime){
  const a=event.incomingAerial,q=a.handoffFraction+e/a.incomingRoute.duration,ball=sampleBallRoute(a.incomingRoute,q);
  state.ball.x=ball.x;state.ball.y=ball.y;state.ballZ=ball.z;
 }
 if(event.result.aerialAttempt&&!event.result.aerialAttempt.actualShot&&e>=event.releaseTime){const ball=sampleBallRecovery(event,e);state.ball.x=ball.x;state.ball.y=ball.y;state.ballZ=ball.z||0;}
 state.ballHeight=state.ballZ*22*project(state.ball.x,state.ball.y).s;
 captureMotionSample(event);
}

const v4OldSetPossession=setPossessionStage0;
function setPossessionStage1(p){v4OldSetPossession(p);state.keeperBallMode='feet';state.ballZ=0;}
const v4OldSync=syncControlledBallStage0;
function syncControlledBallStage1(){v4OldSync();if(state.carrier){state.ballZ=v4KeeperHeight(state.carrier);state.ballHeight=state.ballZ*22*project(state.ball.x,state.ball.y).s;}}
const v4OldUpdate=updateStage0;
function updateStage1(dt){v4OldUpdate(dt);if(state.carrier&&state.phase!=='resolving'){state.ballZ=v4KeeperHeight(state.carrier);state.ballHeight=state.ballZ*22*project(state.ball.x,state.ball.y).s;}}
const v4OldHalftime=beginHalftimeStage0,v4OldFormation=applyFormationStage0,v4OldResetGoal=resetAfterGoalStage0;
function beginHalftimeStage1(){state.wallPair=null;state.looseOrigin=null;state.pendingAerial=null;v4OldHalftime();}
function applyFormationStage1(i){state.wallPair=null;state.looseOrigin=null;state.pendingAerial=null;v4OldFormation(i);v4SeparateSetupCells();syncControlledBall();}
function resetAfterGoalStage1(side){state.wallPair=null;state.looseOrigin=null;state.pendingAerial=null;v4OldResetGoal(side);}
function v4SeparateSetupCells(){
 const occupied=new Set();for(const p of teams.flat()){let c=cellOf(playerPoint(p)),key=c.col+','+c.row;if(occupied.has(key)){const target=findFreeCell(p,playerPoint(p));if(target){p.x=p.tx=p.hx=target.x;p.y=p.ty=p.hy=target.y;c=cellOf(target);key=c.col+','+c.row;}}occupied.add(key);}
}


BALL_ROUTE_LABELS.loft='高球攻门准备';

const v42PrepareMotion=prepareEventMotionStage1;
function prepareEventMotionStage2(event){
 v42PrepareMotion(event);if(event.type!=='scramble')return;
 const arrivals=new Set((event.looseArrivals||[]).map(x=>x.player));
 event.trace.animations=event.trace.animations.filter(a=>![13,28,106,108].includes(a.id)||[...arrivals].some(p=>nameOf(p)===a.player));
 event.trace.v4.clips=event.trace.v4.clips.filter(c=>!['receive_miss','second_ball_run'].includes(c.key));
 for(const arrival of event.looseArrivals||[]){
  const p=arrival.player;if(!isGoalkeeper(p)){v4RunClip(event,'second_ball_run',p,0,event.impactTime);if(p!==event.motion.owner){const end=Math.min(event.duration,event.impactTime+.65);v4Trace(event).clips.push({key:'receive_miss',player:nameOf(p),start:event.impactTime,end,duration:end-event.impactTime,contact:null,priority:45});registerMotion(event,106,p,event.impactTime,end,'同次多人争抢未获球，结果时刻才收势');}}
 }
 if(event.trace.looseBallRace)event.trace.looseBallRace.contactTime=event.impactTime;
}
const v42SampleMotion=samplePlayerMotionStage1;
function samplePlayerMotionStage2(event,p,elapsed){const sample=v42SampleMotion(event,p,elapsed);if(event.type==='scramble'&&elapsed<event.impactTime&&!isGoalkeeper(p)&&event.looseArrivals?.some(a=>a.player===p)&&sample.activeAnimation===105)sample.activeAnimation=13;return sample;}
const v42UpdateMotion=updateEventMotionStage1;
function updateEventMotionStage2(event){v42UpdateMotion(event);if(event.type==='scramble'&&event.elapsed>=event.impactTime&&!event.trace.looseBallRace.revealedAt){event.trace.looseBallRace.revealedAt=new Date().toISOString();event.trace.looseBallRace.revealedPhaseSeconds=Math.min(event.elapsed,event.duration);}}
// Only uncontrolled-ball playback is compressed; all planning and results stay intact.
const v44PreviousSample=samplePlayerMotionStage2;
function samplePlayerMotionStage3(event,p,elapsed){
 const sample=v44PreviousSample(event,p,elapsed);
 if(event.type!=='scramble')return sample;
 const track=event.motion.tracks.get(p),m=event.motion,arrived=event.looseArrivals?.some(a=>a.player===p);
 let from,to;
 if(elapsed<event.impactTime){
  from=track.from;to=track.anchor;
  sample.point=quickLoosePoint(from,to,0,event.impactTime,elapsed);
  if(arrived&&!isGoalkeeper(p))sample.activeAnimation=13;
 }else if(p!==m.owner){
  from=track.anchor;to=track.to;
  sample.point=quickLoosePoint(from,to,event.impactTime,event.duration,elapsed);
 }else{
  // Keep the validated shared player/ball control and carry path after taking possession.
  from=elapsed<m.bufferEnd?track.anchor:m.bufferRoot;to=elapsed<m.bufferEnd?m.bufferRoot:track.to;
 }
 const moving=dist(from,to)>.1&&(p!==m.owner||elapsed>=m.bufferEnd||elapsed<event.impactTime);
 sample.pose=quickLoosePose(moving,p===m.owner&&elapsed>=event.impactTime,isGoalkeeper(p));
 const direction=chooseMotionDirection({type:'move',player:sample.point,movement:moving?{from,to}:null,target:event.result.impactPoint||event.start,fallback:{x:sample.facing,y:0}});
 sample.direction=direction;sample.screenDirection=projectWorldDirection(project,sample.point,direction);
 sample.facing=Math.abs(direction.x)>.01?Math.sign(direction.x):sample.facing;
 return sample;
}
const v44ContactPrepare=prepareEventMotionStage2;
function prepareEventMotionStage3(event){
 v44ContactPrepare(event);if(!event.quickContact)return;
 const c=event.contact,start=event.type==='carry'?Math.max(0,event.impactTime-.18):0,end=event.impactTime+.11;
 const participants=[c.challenger,c.helper].filter(Boolean),ids=[86,87,88,92,93];
 for(const clip of event.trace.v4.clips)if(participants.some(p=>nameOf(p)===clip.player)&&['slide_win','slide_loose','slide_miss','double_press','double_support'].includes(clip.key)){
  clip.start=start;clip.end=end;clip.duration=Math.max(.001,(event.impactTime-start)/.45);
 }
 for(const a of event.trace.animations)if(ids.includes(a.id)&&participants.some(p=>nameOf(p)===a.player)){a.start=start;a.duration=end-start;}
 for(const p of [c.carrier,...participants]){
  const track=event.motion.tracks.get(p);
  if(p!==event.motion.owner&&dist(track.anchor,track.to)>.1)registerMotion(event,2,p,end,event.duration,'抢断结束后沿原定路径快速退出');
 }
}
const v44LooseSample=samplePlayerMotionStage3;
function samplePlayerMotionStage4(event,p,elapsed){
 const sample=v44LooseSample(event,p,elapsed);
 if(!event.quickContact)return sample;
 const c=event.contact,m=event.motion,track=m.tracks.get(p);
 if(![c.carrier,c.challenger,c.helper].includes(p))return sample;
 // Preserve the carrier's ordinary advance; only the defender's final lunge is shortened.
 if(event.type==='carry'&&p===c.carrier&&elapsed<event.impactTime)return sample;
 const start=event.type==='carry'?Math.max(0,event.impactTime-.18):0;
 let from,to;
 if(elapsed<event.impactTime){from=track.from;to=track.anchor;sample.point=quickLoosePoint(from,to,start,event.impactTime,elapsed);}
 else if(p!==m.owner){from=track.anchor;to=track.to;sample.point=quickLoosePoint(from,to,event.impactTime,event.duration,elapsed);}
 else {from=elapsed<m.bufferEnd?track.anchor:m.bufferRoot;to=elapsed<m.bufferEnd?m.bufferRoot:track.to;}
 const moving=dist(from,to)>.1&&elapsed>=start;
 sample.pose=quickLoosePose(moving,p===m.owner&&elapsed>=event.impactTime,isGoalkeeper(p));
 if(p===c.carrier&&event.result.feint&&elapsed<event.impactTime){
  const u=clamp((elapsed-start)/(event.impactTime-start||1),0,1),wave=Math.sin(u*Math.PI*2)*Math.sin(u*Math.PI);
  sample.pose={...sample.pose,lean:8+wave*10,sway:wave*.20};
 }
 if(p===c.challenger&&event.result.slide&&elapsed>=start&&elapsed<event.impactTime+.11){
  const u=elapsed<event.impactTime?.45*clamp((elapsed-start)/(event.impactTime-start||1),0,1):.45+.55*clamp((elapsed-event.impactTime)/.11,0,1);
  const key=m.owner===p?'slide_win':event.result.outcome==='loose'?'slide_loose':'slide_miss';
  sample.pose=sampleFootballPose(key,u);sample.clipQ=u;sample.activeAnimation=V4_IDS[key];
 }else if(elapsed>=event.impactTime){
  sample.clip=null;
  if(p!==m.owner&&moving&&elapsed>=event.impactTime+.11)sample.activeAnimation=2;
  if(p===m.owner&&m.recoveryDribble&&elapsed>=m.bufferEnd)sample.activeAnimation=1;
 }
 if(elapsed<start&&p!==c.carrier){sample.clip=null;sample.activeAnimation=null;}
 const sliding=p===c.challenger&&event.result.slide&&elapsed<event.impactTime+.11;
 const direction=chooseMotionDirection({type:sliding?'tackle':'move',player:sample.point,movement:moving?{from,to}:null,target:c.point,contact:sliding?c.point:null,fallback:{x:sample.facing,y:0}});
 sample.direction=direction;sample.screenDirection=projectWorldDirection(project,sample.point,direction);
 return sample;
}
// V4.5: one ability/performance snapshot drives decisions, motion, contacts and records.
function v45CellKey(c){return c.col+','+c.row;}
function v45Movement(e,p){
 const rows=e?.trace.movements.filter(m=>m.player===nameOf(p))||[];
 // A zero-step duty placeholder may be followed by the one legal team run
 // awarded later in this action. Playback must use that actual run, or the
 // player stands still until the last frame and then snaps to p.tx/p.ty.
 return rows.findLast(m=>m.pathSteps>0)||rows[0];
}
function v45Ensure(e){
 e._performances??=new Map();e.trace.performance??=[];e.trace.quality??=[];e.trace.abilityContests??=[];e.trace.reachability??=[];
}
function v45PerformanceStage0(e,p,mode=null){
 v45Ensure(e);if(e._performances.has(p))return e._performances.get(p);
 mode??=p===state.carrier&&!(e.type==='pass'&&e.result.wallPhase==='first')?'carry':'run';
 const pressure=mode==='carry'?clamp((10-nearestEnemyDistance(p.side,e.initialPositions?.get(p)||playerPoint(p)))/10,0,1):0;
 const tier=randomFor('移动档:'+nameOf(p),e),steps=randomFor('移动额度:'+nameOf(p),e),variation=randomFor('移动发挥:'+nameOf(p),e);
 const value=movementPerformance(p,mode,tier,steps,variation,pressure);
 if(e.type==='shoot'&&p.side!==e.side&&isGoalkeeper(p)){
  value.speed*=KEEPER_SAVE_SPEED;value.playbackSpeed*=KEEPER_SAVE_SPEED;
 }
 if(continuousPitch)value.pitchRate=runRate(value);
 e._performances.set(p,value);e.trace.performance.push({player:nameOf(p),...value});return value;
}
function v45Release(e){
 if(e.result.aerial){const a=e.result.aerial;return Math.max(0,a.incomingRoute.duration*(a.contactFraction-a.handoffFraction));}
 return e.plannedRelease??e.timeline.responseEnd;
}
function v45PointAtStage0(e,p,time){
 const m=v45Movement(e,p),from=e.initialPositions.get(p);if(!m||!m.path?.length)return {...from};
 return pathPosition(m.presentationPath||m.path,Math.max(0,time-(m.startTime||0)),m.presentationSpeed||v45Performance(e,p).playbackSpeed);
}
function v45BallTime(e,point){
 if(continuousPitch&&e.type==='pass'){
  if(e.v434ReactionPhase==='rebound')return e.duration;
  if(e.v434ReactionPhase==='landing')return v45Release(e)+e.ballRoute.duration;
 }
 if(e.result.aerial&&dist(point,e.result.aerial.contactPoint)<.1)return v45Release(e);
 return v45Release(e)+e.ballRoute.duration*routeTimeAtT(e.ballRoute,closestOnRoute(point,e.ballRoute).t);
}
function v45Quality(e,p,kind,distance=0){
 v45Ensure(e);const origin=e.initialPositions?.get(p)||playerPoint(p),pressure=kind==='pass'?(e.result?.restart?0:adjacentKickPressure(origin,teams[1-p.side].filter(q=>!isGoalkeeper(q)).map(q=>e.initialPositions?.get(q)||playerPoint(q)),p.side)):clamp((11-nearestEnemyDistance(p.side,origin))/11,0,1);
 const technique=kind==='shot'&&e.result.aerial?.mode==='header'?'header':kind;
 let q;
 if(kind==='pass'&&p===e.actor){
  q=executionQuality(p,technique,{pressure,distance,roll:.5,aerial:!!e.result.aerial});
  q.ability=diceRating(p,'pass')/10;q.quality=q.ability;q.legacyDifficulty=q.difficulty;q.difficulty=0;
  const die=executionDie(e,'pass:'+p.side+'-'+p.num,diceUpper(p,'pass'),randomFor,{kind:'pass',player:nameOf(p),rating:diceRating(p,'pass'),difficulty:0});q.roll=die.u;q.executionDie=die;
 }else if(kind==='shot'&&p===e.actor){
  const sk=e.result.aerial?.mode==='header'?'headerShot':'shot';q=executionQuality(p,technique,{pressure,distance,roll:.5,aerial:!!e.result.aerial});q.legacyDifficulty=q.difficulty;q.difficulty=0;q.ability=diceRating(p,sk)/10;q.quality=q.ability;
  const die=executionDie(e,'shot:'+p.side+'-'+p.num,diceUpper(p,sk),randomFor,{kind:'shot',player:nameOf(p),rating:diceRating(p,sk)});q.executionDie=die;q.roll=die.u;
 }else q=executionQuality(p,technique,{pressure,distance,roll:randomFor('动作质量:'+kind+':'+nameOf(p),e),aerial:!!e.result.aerial});
 const value={player:nameOf(p),...q,kind,technique};e.trace.quality.push(value);return value;
}


function v45PrepareTiming(e){
 v45Ensure(e);
 if(e.type==='pass'||e.type==='shoot'){
  const pressure=clamp((9-nearestEnemyDistance(e.side,e.start))/9,0,1);
  e.plannedRelease=(e.type==='shoot'?.075:.10)+(10-e.actor.control)*.012+pressure*.035;
  const t=e.timeline;t.windEnd=Math.min(.035,e.plannedRelease*.3);t.responseEnd=v45Release(e);t.config.wind=t.windEnd;t.config.response=t.responseEnd-t.windEnd;
 }
 if(e.type==='carry'){
  const d=v45ShotDecision(e);e.trace.continuation=d;
  e.chainShot=d.selected&&state.round<=TOTAL_ROUNDS&&!(isLastNormalSlot(state.actionsInRound)&&[HALFTIME_ROUND-1,TOTAL_ROUNDS].includes(state.round));
 }
}
// Capture pass/shot execution quality before choosing routes and planning responders.
const v45PrepareRoute=prepareActualBallRouteStage1;
function prepareActualBallRouteStage2(e){
 const kind=e.type==='pass'?'pass':'shot';v45Quality(e,e.actor,kind,dist(e.start,e.target));v45PrepareTiming(e);v45PrepareRoute(e);
 if(e.type==='shoot')e.result.shotQuality=e.trace.quality.find(q=>q.kind==='shot').quality;
}
// Reception can fail at the real impact point. Never retarget an inaccurate pass.


// Race participants arrive independently; only those in the first control window contest.

const v45PrepareMotion=prepareEventMotionStage3;
function prepareEventMotionStage4(e){
 v45PrepareMotion(e);
 // Flight participants continue running after release; the shooter never waits for them.
 for(const [p,track] of e.motion.tracks){
  const m=v45Movement(e,p);if(!m?.path?.length)continue;
  track.v45Path=m.path;
  if(e.ballFlight&&p!==e.motion.owner){track.anchor=v45PointAt(e,p,e.impactTime);}
 }
 if(e.type==='scramble')for(const a of e.looseArrivals){const t=e.motion.tracks.get(a.player);t.v45Approach=a.path;if(a.arrivalTime>e.impactTime&&!continuousPitch)t.anchor=pathPosition(a.path,e.impactTime,v45Performance(e,a.player).playbackSpeed);}
 const owner=e.motion.owner;
 if(e.ballFlight&&owner){
  const track=e.motion.tracks.get(owner),root=v45PointAt(e,owner,e.impactTime),ball=e.result.impactPoint;
  const dx=ball.x-root.x,dy=ball.y-root.y,gap=Math.hypot(dx,dy)||1;
  track.anchor=ballContactAnchor(owner,ball);
  // Smooth in-cell reaching is represented in the same trajectory used for replay.
  track.v45ContactRoot={...track.anchor};
  e.motion.recoveryDribble=null;bakeControlMotions(e);
 }
 if(e.chainShot&&e.type==='carry'&&!e.result.contactOccurred){
  e.timeline.config.recover=.045;e.duration=e.impactTime+.045;e.timeline.total=e.duration;
  e.motion.bufferEnd=Math.min(e.duration,e.impactTime+.02);
 }
 // Taking possession changes speed, but never draws another allowance.
 if(owner&&e.motion.recoveryDribble){
  const original=v45Performance(e,owner),rolls=original.rolls,carry=movementPerformance(owner,'carry',rolls.tier,rolls.steps,rolls.variation,0),track=e.motion.tracks.get(owner);
  const distance=dist(e.motion.bufferRoot,track.to),end=e.motion.bufferEnd+distance/carry.playbackSpeed;
  e.trace.postControl={player:nameOf(owner),attribute:'carrying',rating:owner.carrying,speed:carry.speed,start:e.motion.bufferEnd,end,sharedAllowance:original.maxSteps,newRandomDraw:false};
  e.motion.recoveryDribble=buildDribbleMotion(motionWaypoints(e.motion.bufferRoot,track.to),e.motion.bufferEnd,Math.max(e.motion.bufferEnd+.01,end),{startBall:e.motion.bufferBall});e.motion.recoveryDribble.endTime=end;
  e.motion.controlTouches=e.motion.controlTouches.filter(t=>t.phase!=='control-recovery').concat(e.motion.recoveryDribble.touches.map(time=>({time,player:nameOf(owner),phase:'control-recovery'})));
  e.duration=Math.max(e.duration,end+.025);e.timeline.total=e.duration;
  registerMotion(e,1,owner,e.motion.bufferEnd,end,'获得球权后按个人带球速度使用剩余额度');
 }
 if(e.contact)for(const p of [e.contact.carrier,e.contact.challenger,e.contact.helper].filter(Boolean))if(p!==owner){const track=e.motion.tracks.get(p),needed=dist(track.anchor,track.to)/v45Performance(e,p).playbackSpeed;e.duration=Math.max(e.duration,e.impactTime+needed+.025);e.timeline.total=e.duration;}
 // Keep all allotted motion within this action. Shot release is unaffected.
 const last=Math.max(0,...e.trace.movements.filter(m=>!(e.chainShot&&e.type==='carry')).map(m=>m.arrivalTime||0));
 if(last>e.duration&&e.result.outcome!=='aerial_pending'){e.duration=last+.025;e.timeline.total=e.duration;}
 for(const m of e.trace.movements){const p=teams.flat().find(p=>nameOf(p)===m.player);if(!p)continue;
  if(m.pathSteps>0&&p!==e.motion.initialCarrier&&!isGoalkeeper(p))registerMotion(e,2,p,0,Math.min(e.duration,m.arrivalTime||e.impactTime),'个人无球速度与路径决定抵达时间');
 }
 if(e.type==='scramble')for(const x of e.trace.looseBallRace.participants){const arrival=e.looseArrivals.find(a=>nameOf(a.player)===x.player);x.arrivalAt=Number(arrival.arrivalTime.toFixed(4));}
 // Contact animations cannot precede the shot release.
 if(e.type==='shoot'){
  for(const a of e.trace.animations)if([12,14].includes(a.id)){a.start=Math.max(e.releaseTime,a.start);a.duration=Math.max(.01,Math.min(e.duration,a.start+a.duration)-a.start);}
  for(const c of e.trace.v4.clips)if(['save_miss','block_miss','block_control'].includes(c.key))c.start=Math.max(e.releaseTime,c.start);
 }
 e.timeline.config.recover=Math.max(0,e.duration-e.impactTime);
 e.trace.timing={release:e.releaseTime??null,impact:e.impactTime,duration:e.duration,actorArrival:v45Movement(e,e.actor)?.arrivalTime??0,continuation:!!e.chainShot};
}
const v45Sample=samplePlayerMotionStage4;
function samplePlayerMotionStage5(e,p,elapsed){
 const sample=v45Sample(e,p,elapsed),m=v45Movement(e,p),track=e.motion.tracks.get(p);
 let point=sample.point;
 if(e.contact&&[e.contact.carrier,e.contact.challenger,e.contact.helper].includes(p)&&p!==e.motion.owner&&elapsed>=e.impactTime){point=pathPosition([track.anchor,track.to],elapsed-e.impactTime,v45Performance(e,p).playbackSpeed);if(dist(point,track.to)<.01){sample.pose=quickLoosePose(false,false,isGoalkeeper(p));sample.activeAnimation=null;}}
 if(e.type==='scramble'&&e.looseArrivals.some(a=>a.player===p)){
  const a=e.looseArrivals.find(a=>a.player===p);
  // A settled scramble winner is already fixed by the match verdict. Draw
  // its complete approach up to the actual control instant; otherwise the
  // short loose-ball impact window shows only the first metres and the
  // pickup sampler snaps the winner into the ball cell.
  if(elapsed<e.impactTime)point=pathPosition(a.path,elapsed,continuousPitch?pathLength(a.path)/Math.max(.01,Math.min(e.impactTime,a.arrivalTime)):a.player===e.motion.owner?pathLength(a.path)/Math.max(.01,e.impactTime):v45Performance(e,p).playbackSpeed);
 }else if(e.contact&&[e.contact.challenger,e.contact.helper].includes(p)){
  if(elapsed<e.impactTime){const to=p===e.contact.challenger?e.contact.b:e.contact.helperAnchor;
   const path=[...(m?.path||[e.initialPositions.get(p)])];if(to&&dist(path.at(-1),to)>.01)path.push(to);
   const speed=Math.max(v45Performance(e,p).playbackSpeed,pathLength(path)/Math.max(.01,e.impactTime));
   point=pathPosition(path,elapsed,speed);
  }
 }else if(m&&!(e.result.aerial&&p===e.actor)&&!(e.motion.owner===p&&elapsed>=e.impactTime)&&!(e.motion.initialCarrier===p&&e.motion.initialDribble&&elapsed<=e.impactTime)){
  point=v45PointAt(e,p,elapsed);
  if(e.ballFlight&&e.motion.owner===p&&track.v45ContactRoot&&elapsed>=Math.max(0,e.impactTime-.46)){
   // The receiver needs time to reach the solved contact root. A fixed 0.10 s
   // correction made a legal several-metre approach look like a teleport.
   const start=Math.max(0,e.impactTime-.46),from=v45PointAt(e,p,start),q=motionEase((elapsed-start)/Math.max(.01,e.impactTime-start));point=motionLerp(from,track.v45ContactRoot,q);
  }
 }
 sample.point=point;
 const next=m?pathPosition(m.path||[point],Math.max(0,elapsed+.012-(m.startTime||0)),v45Performance(e,p).playbackSpeed):point;
 const moving=dist(point,next)>.01&&elapsed<(m?.arrivalTime||0);
 if(moving&&p!==e.motion.initialCarrier&&!sample.clip&&!(p===e.actor&&['pass','shoot'].includes(e.type))){sample.pose=quickLoosePose(true,false,isGoalkeeper(p));sample.activeAnimation=2;}
 if(moving&&!(e.contact&&[e.contact.challenger,e.contact.helper].includes(p))){sample.direction=chooseMotionDirection({type:'move',player:point,movement:{from:point,to:next},target:e.target,fallback:{x:sample.facing,y:0}});sample.screenDirection=projectWorldDirection(project,point,sample.direction);}
 if(e.contact&&[e.contact.challenger,e.contact.helper].includes(p)&&elapsed<e.impactTime){const target=p===e.contact.challenger?e.contact.b:e.contact.helperAnchor;sample.direction=chooseMotionDirection({type:'tackle',player:point,movement:{from:point,to:target},contact:e.contact.point,target,fallback:{x:sample.facing,y:0}});sample.screenDirection=projectWorldDirection(project,point,sample.direction);}
 return sample;
}

// Read-only roster overlay. Ratings are visible for both teams and substitutes.
function v45ShowAttributes(){
 const dialog=document.getElementById('ability-dialog'),content=document.getElementById('ability-content');if(!dialog||!content)return;
 content.replaceChildren();for(let side=0;side<2;side++){
  const heading=document.createElement('h3');heading.textContent=side?'对手阵容':'我方阵容';content.append(heading);
  const table=document.createElement('table'),head=document.createElement('tr');for(const label of ['球员',...SKILL_KEYS.map(k=>SKILL_LABELS[k]),'当前体力']){const th=document.createElement('th');th.textContent=label;head.append(th);}table.append(head);
  for(const p of [...teams[side],...benches[side]]){const tr=document.createElement('tr');for(const value of [(p.onBench?'替补 · ':'')+p.num+'号 '+p.role,...SKILL_KEYS.map(k=>k==='awareness'?p.mental:p[k]),Math.round(p.currentStamina)+'%']){const td=document.createElement('td');td.textContent=String(value);tr.append(td);}table.append(tr);}content.append(table);
 }dialog.showModal();
}
document.getElementById('show-abilities')?.addEventListener('click',v45ShowAttributes);
document.getElementById('close-abilities')?.addEventListener('click',()=>document.getElementById('ability-dialog').close());

// V4.6: carrier intent gates tackles; occupied ground cells settle possession.
function v46CellEqual(a,b){const x=cellOf(a),y=cellOf(b);return x.col===y.col&&x.row===y.row;}
function v46Adjacent(p,point,positions=null){
 if(continuousPitch)return !isGoalkeeper(p)&&pitchDistance(positions?.get(p)||playerPoint(p),point)<=4.2&&(p.recoverFor||0)<=.43;
 return cellDistance(cellOf(positions?.get(p)||playerPoint(p)),cellOf(point))===1;}
function v46Route(actor,target,budget=3,dribble=false){
 const start=cellOf(playerPoint(actor)),end=cellOf(target),blocked=new Set(teams.flat().filter(p=>p!==actor&&(!dribble||p.side===actor.side)).map(p=>v45CellKey(cellOf(playerPoint(p)))));
 return findGridPath(start,end,blocked,budget);
}
function v46RouteThreats(actor,path,positions=null){
 if(!path)return [];
 return path.flatMap((c,index)=>teams[1-actor.side].filter(p=>cellDistance(c,cellOf(positions?.get(p)||playerPoint(p)))<=1).map(player=>({player,index,cell:c})));
}

const v46Begin=beginEventStage0;
function beginEventStage1(spec){
 spec.result??={};
 if(['duel','tackle'].includes(spec.type)){
  // Legacy defensive entry points cannot manufacture a new carrier decision.
  return chooseAutoAction(state.carrier?.side??spec.side);
 }
 if(spec.type==='carry'){
  const path=v46Route(spec.actor,spec.target,3,true);
  spec.result.moveIntent??=v46CellEqual(playerPoint(spec.actor),spec.target)?'protect':v46RouteThreats(spec.actor,path).length?'dribble':'advance';
  spec.result.requestedTarget={...spec.target};
 }
 return v46Begin(spec);
}
const v46Responses=planEventResponsesStage2;
function planEventResponsesStage3(e){
 let responses=v46Responses(e);if(e.type!=='carry')return responses;
 const intent=e.result.moveIntent,from=e.initialPositions.get(e.actor);
 responses=responses.filter(r=>!['PRESS','DOUBLE_PRESS'].includes(r.kind));
 let defenders=[];
 if(intent==='protect')defenders=teams[1-e.side].filter(p=>v46Adjacent(p,from,e.initialPositions));
 if(intent==='dribble')defenders=v46RouteThreats(e.actor,v46Route(e.actor,e.target,3,true),e.initialPositions).sort((a,b)=>a.index-b.index).map(x=>x.player);
 defenders=[...new Set(defenders)].sort((a,b)=>intent==='protect'?skill(b,'pressing')-skill(a,'pressing'):0).slice(0,intent==='protect'?2:1);
 for(let i=0;i<defenders.length;i++){const p=defenders[i];responses=responses.filter(r=>r.player!==p);responses.push({player:p,kind:i?'DOUBLE_PRESS':'PRESS',target:from,priority:150-i*5});}
 responses.sort((a,b)=>b.priority-a.priority);responses=v410LimitResponses(responses);
 v4Trace(e).actualResponses=responses.map(r=>({player:nameOf(r.player),kind:r.kind,target:r.target}));return responses;
}

function v46TackleAllowed(e,defender){
 if(e.type!=='carry'||!defender||!v437CanTackle(defender))return false;
 if(e.result.moveIntent==='protect')return v46Adjacent(defender,e.initialPositions.get(e.actor),e.initialPositions)&&dist(e.initialPositions.get(e.actor),playerPoint(e.actor))<.001;
 if(e.result.moveIntent==='dribble')return e.tackleTrigger?.defender===defender;
 return false;
}


const v46Loose=setLooseBallStage0;
function setLooseBallStage1(point){
 // No owner survived the contact checks. Do not award the ball again to
 // the first name in the landing square. Both sides can now race to it.
 if(continuousPitch)return v46Loose(point);
 if(state.event?.result.outcome!=='aerial_pending'&&!state.pendingAerial){
  const occupant=teams.flat().find(p=>v46CellEqual(playerPoint(p),point));
  if(occupant){setPossession(occupant);return;}
 }
 return v46Loose(point);
}
function v46ControlBall(root,side){const c=cellOf(root),mid=cellPoint(c.col,c.row),ball=controlledOffset(root,root,side);return {x:clamp(ball.x,mid.x-CELL_X/2+.05,mid.x+CELL_X/2-.05),y:clamp(ball.y,mid.y-CELL_Y/2+.05,mid.y+CELL_Y/2-.05),z:0};}
function v46UncontrolledBall(e,time){
 if(e.ballFlight){
  if(time<e.releaseTime)return null;
  if(time<e.impactTime)return sampleBallRoute(e.ballRoute,(time-e.releaseTime)/e.timeline.nominalFlight);
  return sampleBallRecovery(e,time);
 }
 if(time<e.impactTime)return null;
 return e.quickContact?{...quickLoosePoint(e.contact.point,e.result.landing,e.impactTime,e.impactTime+.08,time),z:0}:{...motionLerp(e.contact?.point||e.start,e.result.landing||e.end,motionEase((time-e.impactTime)/(e.duration-e.impactTime||1))),z:0};
}
// A deterministic matching chooses distinct final cells at an interrupted flight.
// Each option is the reached cell or an earlier point on that player's own path.
function v46FreezeAtPickupStage0(e,pickup){
 const livePickup=continuousPitch;
 const players=teams.flat(),points=new Map(players.map(p=>[p,livePickup?e.type==='scramble'?samplePlayerMotion(e,p,pickup.time).point:v47GroundRoot(e,p,pickup.time):v45Movement(e,p)?.turnExecution?{...v45Movement(e,p).to}:samplePlayerMotion(e,p,pickup.time).point]));
 const visibleAtPickup=new Map(players.map(p=>[p,{...samplePlayerMotion(e,p,Math.max(0,pickup.time-.0001)).point}]));
 const chosen=new Map();
 if(livePickup){
  // Overlapping grid addresses at the stop cannot invalidate a real touch.
  for(const p of players)chosen.set(p,{...points.get(p)});
  // The pickup is later than the original impact. Playback uses its own
  // frozen roots, not the contact anchor from that earlier flight.
  if(!e.v444LongPassBlocker)e.pitchContact=undefined;
 }else{
 const options=new Map(players.map(p=>{
  const root=points.get(p),m=v45Movement(e,p),from=e.initialPositions.get(p),path=m?.path||[from];
  const reached=cellOf(root),limit=m?.maxSteps??v45Performance(e,p).maxSteps;
  let travelled=0;const allowance=Math.max(0,pickup.time-(m?.startTime||0))*v45Performance(e,p).playbackSpeed;
  const earlier=path.filter((x,i)=>{if(i)travelled+=dist(path[i-1],x);return travelled<=allowance+.001&&cellDistance(cellOf(from),cellOf(x))<=limit;});
  const list=m?.turnExecution?[root,...path.slice().reverse(),from]:[root,...earlier.slice().reverse(),from],seen=new Set();return [p,list.filter(x=>{const key=v45CellKey(cellOf(x));if(seen.has(key))return false;seen.add(key);return true;})];
 }));
 // The recipient keeps the cell which acquired the ball.
 const ownerMove=v45Movement(e,pickup.owner);
 if(false /* V4.23: owner stays at the control root */){const exits=[points.get(pickup.owner),playerPoint(pickup.owner),e.initialPositions.get(pickup.owner)];options.set(pickup.owner,exits);}else options.set(pickup.owner,[points.get(pickup.owner)]);
 const assignment=new Map();
 function place(p,visited){for(const point of options.get(p)){const key=v45CellKey(cellOf(point));if(visited.has(key))continue;visited.add(key);const other=assignment.get(key);if(!other||place(other,visited)){assignment.set(key,p);chosen.set(p,point);return true;}}return false;}
 for(const p of [pickup.owner,...players.filter(p=>p!==pickup.owner)])if(!place(p,new Set()))return false;
 }
 e.gridPickup=pickup;pickup.frozenRoots=new Map();
 for(const p of players){const from=visibleAtPickup.get(p),to={...chosen.get(p)};pickup.frozenRoots.set(p,{from:{...from},to});p.tx=to.x;p.ty=to.y;const m=v45Movement(e,p);if(m){m.interruptedAt=pickup.time;m.plannedTo=m.to;m.to={...to};}}
 e.duration=pickup.time+.08;e.timeline.total=e.duration;e.timeline.interruptedAt=pickup.time;e.timeline.config.recover=Math.max(0,e.duration-e.impactTime);
 pickup.finalBall=v46ControlBall(chosen.get(pickup.owner),pickup.owner.side);
 e.trace.gridControl={player:nameOf(pickup.owner),side:pickup.owner.side,time:pickup.time,cell:cellOf(pickup.point),point:pickup.point,cause:pickup.cause,originalOutcome:e.result.outcome,immediateNextChargedAction:true};
 if(e.ballFlight){const t=pickup.time<e.impactTime?sampleBallRoute(e.ballRoute,(pickup.time-e.releaseTime)/e.timeline.nominalFlight).t:e.result.impactT??1;e.trace.ballRoute.flown={end:{...pickup.point},t,timeFraction:Math.max(0,(pickup.time-e.releaseTime)/e.timeline.nominalFlight),cells:e.trace.ballRoute.actual.cells.filter(c=>c.enter<=t).map(c=>({...c,exit:Math.min(c.exit,t)}))};}
 e.result.autoControl=nameOf(pickup.owner);e.result.autoControlAt=pickup.time;
 for(const a of e.trace.animations)a.duration=Math.max(0,Math.min(a.duration,e.duration-a.start));
 for(const c of e.trace.v4.clips)c.end=Math.min(c.end??e.duration,e.duration);
 registerMotion(e,isGoalkeeper(pickup.owner)?14:4,pickup.owner,pickup.time,e.duration,'球进入有人地面格，直接获得球权');
 e.trace.timing.duration=e.duration;e.trace.timing.gridControlAt=pickup.time;
 return true;
}
const v46Prepare=prepareEventMotionStage4;

const v46Sample=samplePlayerMotionStage5;

const v46Capture=captureMotionSampleStage0;
function captureMotionSampleStage1(e){if(!e.v46DeferCapture)return v46Capture(e);}
const v46Update=updateEventMotionStage2;

// V4.7 shares physical contact assumptions between decisions and execution.
function v47ContactReach(p,type){return isGoalkeeper(p)?2.1+effectiveRating(p,'goalkeeping')*.12+effectiveRating(p,'running')*.04:type==='shoot'?1.35:2.0;}
function v47TouchReady(p,root,ball,time,type,from){
 if((ball.z||0)>(isGoalkeeper(p)?2.2:1.35))return false;
 const forward=attackDir(p.side)*(ball.x-root.x),turn=forward<-.5?.035:0;
 const reaction=type==='shoot'?.04:.025;
 return time>=reaction+turn && (!from||dist(from,root)<=Math.max(0,time)*movementPerformance(p,'run',.5,.5,.5,0).playbackSpeed+CELL_X);
}
function v47RouteThreats(actor,route,type){
 const blockers=new Set(teams.flat().map(p=>v45CellKey(cellOf(playerPoint(p))))),threats=[];
 for(const p of teams[1-actor.side]){
  if(type==='shoot'&&isGoalkeeper(p))continue;
  const root=playerPoint(p),hit=closestOnRoute(root,route);if(hit.t<.06||hit.t>.96)continue;
  const reach=v47ContactReach(p,type),time=.12+route.duration*routeTimeAtT(route,hit.t),perf=movementPerformance(p,'run',.5,.5,.5,0);
  let possible=hit.distance<=reach,arrival=0;
  if(!possible){const occupied=new Set(blockers);occupied.delete(v45CellKey(cellOf(root)));const path=findGridPath(cellOf(root),cellOf(hit.point),occupied,perf.maxSteps);
   if(path){const points=path.map(c=>cellPoint(c.col,c.row));points[0]=root;const end=ballContactAnchor(p,hit.point);points[points.length-1]=end;arrival=pathLength(points)/perf.playbackSpeed+.055;possible=arrival<=time;}
  }
  if(!possible||!v47TouchReady(p,root,hit.point,time,type))continue;
  const risk=clamp(.30+effectiveRating(p,'pressing')*.045+effectiveRating(p,'awareness')*.025-(arrival>0?.12:0),.2,.95);
  threats.push({player:p,point:hit.point,t:hit.t,distance:hit.distance,risk,reach,arrival,time});
 }
 return threats;
}
function laneDefendersStage1(side,from,to,radius=5){
 const actor=state.carrier?.side===side?state.carrier:v415RolePlayer(side,6),type=radius<=4.5?'shoot':'pass';
 const route=buildBallRoute({...from,z:0},{...to,z:type==='shoot'?.45:0},{kind:type==='shoot'?'driven':'ground',apex:type==='shoot'?.06:0,speed:type==='shoot'?30:18,ratio:type==='shoot'?.9:.78});
 return v47RouteThreats(actor,route,type).filter(x=>!isGoalkeeper(x.player)).map(x=>({player:x.player,route:{point:x.point,t:x.t,distance:x.distance},risk:x.risk}));
}

// Preserve the requested route; truncate only if a real challenger can enter and exit.


function v47ClearCarryChoice(e,c){
 if(continuousPitch&&c.advanceTime)return c;
 const from=e.initialPositions.get(e.actor),blocked=new Set(teams.flat().filter(p=>p!==e.actor).map(p=>v45CellKey(cellOf(playerPoint(p))))),budget=v45Performance(e,e.actor).maxSteps;
 let path=findGridPath(cellOf(from),cellOf(c.point),blocked,budget);
 if(!path){const cells=[];for(let row=0;row<GRID_ROWS;row++)for(let col=0;col<GRID_COLS;col++){const next=findGridPath(cellOf(from),{col,row},blocked,budget);if(next&&next.length>1)cells.push({path:next,score:dist(cellPoint(col,row),c.point)});}cells.sort((a,b)=>a.score-b.score);path=cells[0]?.path;}
 if(!path)return {...c,...cellOf(from),point:{...from},path:[{...from}],steps:0};
 const points=path.map(p=>cellPoint(p.col,p.row));points[0]={...from};return {...c,...path.at(-1),point:points.at(-1),path:points,steps:path.length-1};
}


const v47Waypoints=motionWaypointsStage0;
function motionWaypointsStage1(from,to){const m=state.event?.trace.movements.find(m=>m.recoveryPath&&dist(m.recoveryPath[0],from)<.1&&dist(m.to,to)<.1);return m?m.recoveryPath.map(p=>({...p})):v47Waypoints(from,to);}
const v47Resolve=resolveEventStage0;

// Disable the V4.6 in-flight whole-cell takeover, retain normal ability-based contacts.
function prepareEventMotionStage6(e){
 v46Prepare(e);e.v46OriginalOwner=e.motion.owner;
 if(e.type==='carry'&&(e.result.outcome!=='kept'||(v45Movement(e,e.actor)?.pathSteps||0)===0)){e.chainShot=false;e.trace.continuation.selected=false;e.trace.continuation.reason=e.result.outcome!=='kept'?'没有保住球权，取消连续射门':'没有实际推进，取消带球后连续射门';}
 e.trace.tackleTrigger=e.tackleTrigger?{...e.tackleTrigger,defender:nameOf(e.tackleTrigger.defender)}:null;
 // Neutral duties were selected before the two-player race. Sample only the
 // supporting players here so their movement rolls cannot affect the contest.
 if(continuousPitch&&e.type==='scramble')planShape(e,teams,v45Movement,v45Performance,cellOf);
 v410PlanTeamMovement(e);
 if(e.motion.owner||e.result.outcome==='goal'||e.result.outcome==='aerial_pending'||e.rules?.verdict)return;
 // A poked ball has its own flight and collection below. A provisional
 // pickup here would settle every runner to a grid square, truncating
 // their routes even after that provisional owner is discarded.
 if(continuousPitch&&e.v437TackleResult?.branch==='rebound')return;
 if(continuousPitch)followLanding(e,{movement:v45Movement,pointAt:v45PointAt});
 // Whole-cell ownership starts only when the actual moved ball has settled.
 const tail=e.v4UncontactedIncoming?.duration??(e.ballAfter||[]).reduce((n,leg)=>n+leg.duration,0);
 const at=e.ballFlight?(e.v4UncontactedIncoming?e.releaseTime+tail:e.impactTime+tail):e.quickContact?e.impactTime+.08:e.duration;
 let time=Math.min(e.duration,at),ball=null,candidates=[];
 for(let current=time;current<=e.duration+.0001;current=Math.min(e.duration,current+.012)){
  const point=v46UncontrolledBall(e,current);
  if(point&&(point.z||0)<=.08){const occupants=teams.flat().filter(p=>{
   if(continuousPitch&&e.type==='pass'&&e.result.receiveFailure&&nameOf(p)===e.result.receiveQuality?.player)return false;
   const q=v47GroundRoot(e,p,current);
   if(continuousPitch)return pitchDistance(point,q)<=(isGoalkeeper(p)?1.58:1.03);
   return v46CellEqual(q,point);
  });if(occupants.length){time=current;ball=point;candidates=occupants;break;}}
  if(current>=e.duration)break;
 }
 if(!ball)return;
 candidates.sort((a,b)=>dist(samplePlayerMotion(e,a,time).point,ball)-dist(samplePlayerMotion(e,b,time).point,ball));
 const owner=candidates[0];if(!owner)return;
 const root=samplePlayerMotion(e,owner,time).point,pickup={owner,point:{...ball},time,cause:'settled-ground-cell',root:{...root}};
 // Settle every runner within this action; old routes cannot restart next slot.
 if(!v46FreezeAtPickup(e,pickup))return;
 pickup.carryovers=[];
 pickup.cushion=Math.max(.08,dist(pickup.point,pickup.finalBall)/18);
 pickup.settleTimes=new Map();for(const p of teams.flat()){const roots=pickup.frozenRoots.get(p),perf=v45Performance(e,p);const seconds=Math.max(.08,dist(roots.from,roots.to)/perf.playbackSpeed+.025);pickup.settleTimes.set(p,seconds);e.duration=Math.max(e.duration,pickup.time+seconds);}
 const ownerRoots=pickup.frozenRoots.get(owner);if(!isGoalkeeper(owner)&&dist(ownerRoots.from,ownerRoots.to)>.1){const perf=v45Performance(e,owner),rolls=perf.rolls,carry=movementPerformance(owner,'carry',rolls.tier,rolls.steps,rolls.variation,0);const seconds=Math.max(.08,dist(ownerRoots.from,ownerRoots.to)/carry.playbackSpeed+.025);pickup.settleTimes.set(owner,seconds);pickup.ownerDribble=buildDribbleMotion([ownerRoots.from,ownerRoots.to],pickup.time,pickup.time+seconds,{startBall:pickup.point});pickup.finalBall={...pickup.ownerDribble.endBall,z:0};e.duration=Math.max(e.duration,pickup.time+seconds);registerMotion(e,1,owner,pickup.time,pickup.time+seconds,'落定获球后沿本次已计费的合法退出格带走');}
 e.duration=Math.max(e.duration,pickup.time+pickup.cushion);e.timeline.total=e.duration;e.trace.timing.duration=e.duration;
 const r=e.result;r.landing={...pickup.finalBall};
 if(e.type==='pass'){r.outcome=owner.side===e.side?'complete':'intercept';r.winner=owner.side===e.side?owner:null;r.intercepter=owner.side!==e.side?owner:null;}
 if(e.type==='carry'){r.outcome=owner===e.actor?'kept':'tackled';r.turnoverPlayer=owner===e.actor?null:owner;}
 e.trace.v4.branch.outcome=r.outcome;e.trace.v4.branch.secondaryControl=nameOf(owner);
 e.trace.gridControl.contactModel='settled-ground-only';e.trace.gridControl.continueResponders=pickup.carryovers.map(x=>nameOf(x.player));
}
function samplePlayerMotionStage7(e,p,time){
 const sample=v46Sample(e,p,time);
 if(e.gridPickup&&time>=e.gridPickup.time){const roots=e.gridPickup.frozenRoots.get(p),moving=dist(roots.from,roots.to)>.05;sample.point=motionLerp(roots.from,roots.to,clamp((time-e.gridPickup.time)/(e.gridPickup.settleTimes?.get(p)||.08),0,1));sample.pose=quickLoosePose(moving,p===e.gridPickup.owner,isGoalkeeper(p));sample.activeAnimation=p===e.gridPickup.owner?(isGoalkeeper(p)?14:4):moving?2:null;sample.clip=null;if(p===e.gridPickup.owner&&e.gridPickup.ownerDribble){const stroke=e.gridPickup.ownerDribble.sample(time);sample.point=stroke.root;sample.pose={lean:stroke.pose.lean,lift:stroke.pose.bob,squash:[stroke.pose.width,1],lag:stroke.pose.head};sample.activeAnimation=1;}const direction=chooseMotionDirection({type:moving?'move':'control',player:sample.point,movement:moving?{from:roots.from,to:roots.to}:null,target:e.gridPickup.point,fallback:{x:attackDir(p.side),y:0}});sample.direction=direction;sample.screenDirection=projectWorldDirection(project,sample.point,direction);sample.facing=Math.abs(direction.x)>.01?Math.sign(direction.x):sample.facing;}
 return sample;
}
function updateEventMotionStage4(e){
 e.motion.owner=e.v46OriginalOwner===undefined?e.motion.owner:e.v46OriginalOwner;e.v46DeferCapture=!!e.gridPickup&&e.elapsed>=e.gridPickup.time;
 v46Update(e);
 if(e.gridPickup&&e.elapsed>=e.gridPickup.time){const p=e.gridPickup.owner,ball=v46ControlBall({x:p.x,y:p.y},p.side),q=motionEase((e.elapsed-e.gridPickup.time)/e.gridPickup.cushion),point=e.gridPickup.ownerDribble?e.gridPickup.ownerDribble.sample(e.elapsed).ball:motionLerp(e.gridPickup.point,ball,q);state.ball.x=point.x;state.ball.y=point.y;state.ballZ=0;state.ballHeight=0;e.motion.owner=p;e.v46DeferCapture=false;captureMotionSample(e);}
}
const v47Responses=planEventResponsesStage3;
function planEventResponsesStage4(e){
 const responses=v47Responses(e),pending=state.v47Carryovers||[];state.v47Carryovers=[];
 for(const x of pending){if(x.player!==e.actor&&!responses.some(r=>r.player===x.player)){responses.push({player:x.player,kind:'CONTINUE_RUN',target:x.to,priority:60});e.trace.tasks.push({side:x.player.side,duty:'CONTINUE_RUN',target:x.to,selected:nameOf(x.player),reason:'前一动作获球后继续已分配的无球任务，本次新预算约束'});}}
 return responses;
}


const v47Begin=beginEventStage1;
function beginEventStage2(spec){const value=v47Begin(spec);if(state.event)state.event.trace.v47EventId=state.actionHistory.length+1;return value;}
const v47Start=startMatchStage0;
function startMatchStage1(){state.v47Carryovers=[];return v47Start();}

// Process assertions are stored alongside the structural checks.
const v47Check=checkCompletedEventStage0;
function checkCompletedEventStage1(e){const checks=v47Check(e),r=e.result;
 checks.noWholeCellFlightTakeover=!e.gridPickup||!e.ballFlight||e.gridPickup.time>=e.impactTime-.001;
 checks.tackleIntent=e.trace.contests.every(c=>c.type!=='TACKLE'||e.type==='carry'&&['protect','dribble'].includes(r.moveIntent)&&r.contactOccurred);
 if(e.v47Committed){
  const expected=e.type==='pass'&&r.outcome==='complete'?r.winner:e.type==='pass'&&r.outcome==='intercept'?r.intercepter:e.type==='carry'&&r.outcome==='kept'?e.actor:e.type==='carry'&&r.outcome==='tackled'?r.turnoverPlayer:e.type==='shoot'&&r.outcome==='saved'&&r.caught?teams[1-e.side].find(isGoalkeeper):null;
  checks.resultOwnerConsistent=!expected||state.carrier===expected;
  // A poke can produce a loose-ball outcome and still land directly in an
  // occupied cell. That player controls it immediately under the grid rule.
  checks.looseHasNoOwner=r.outcome!=='loose'||state.carrier===null||!!r.landing&&cellDistance(cellOf(playerPoint(state.carrier)),cellOf(r.landing))===0;
 }
 e.trace.checks=checks;return checks;
}
function v47GroundRoot(e,p,time){
 if(continuousPitch&&e.type==='pass'&&isGoalkeeper(p)&&e.motion)return samplePlayerMotion(e,p,time).point;
 if(v45Movement(e,p)?.turnExecution)return v45PointAt(e,p,time);return e.type==='scramble'||e.contact&&[e.contact.carrier,e.contact.challenger,e.contact.helper].includes(p)||e.result.aerial?samplePlayerMotion(e,p,time).point:v45PointAt(e,p,time);}
// V4.8: a local second-ball race, one nearby shot follower, event-scoped labels.
function v48RaceCandidatesStage0(point){return teams.flat().filter(p=>!isGoalkeeper(p)||isInPenaltyArea(p.side,point)).map(player=>{
 const from=playerPoint(player),gap=cellDistance(cellOf(from),cellOf(point)),perf=movementPerformance(player,'run',.5,.5,.5,0);
 return {player,gap,distance:dist(from,point),eta:Math.max(0,dist(from,point)-.9)/perf.playbackSpeed,near:gap<=2};
}).sort((a,b)=>a.eta-b.eta||a.distance-b.distance||b.player.awareness-a.player.awareness||a.player.side-b.player.side||a.player.num-b.player.num);}
function v590ShotFollowZone(e){return snapped({x:goalX(e.side)-attackDir(e.side)*CELL_X,y:e.target.y});}
function v48NearbyFollowUp(e){const pool=v48RaceCandidates(v590ShotFollowZone(e)).filter(x=>x.player.side===e.side&&x.player!==e.actor&&!isGoalkeeper(x.player)&&x.near&&x.eta<=1.0);return pool[0]?.player||null;}
const v48Begin=beginEventStage2;
function beginEventStage3(spec){for(const p of teams.flat())p.reaction='';return v48Begin(spec);}


const v48Plan=planEventResponsesStage4;
function planEventResponsesStage5(e){
 if(e.type!=='scramble')return v48Plan(e);
 state.v47Carryovers=[];
 const point=e.physicalStart,candidates=v48RaceCandidates(point),primary=candidates.find(x=>x.player===e.actor),earliest=candidates[0]?.eta??0,counts=[0,0];counts[e.actor.side]=1;
 const chosen=[];
 for(const item of candidates){if(item.player===e.actor||!item.near||item.eta>earliest+.45||counts[item.player.side]>=2||chosen.length>=3)continue;chosen.push(item);counts[item.player.side]++;}
 const responses=chosen.map(x=>({player:x.player,kind:isGoalkeeper(x.player)?'CLAIM':'SECOND_BALL',target:{...e.start},priority:180-x.gap}));
 e.trace.looseBallRace={source:'nearby-empty-cell-ball',selection:candidates.map(x=>({player:nameOf(x.player),side:x.player.side,initialCellDistance:x.gap,distance:x.distance,eta:x.eta,selected:x.player===e.actor||chosen.includes(x),reason:x.player===e.actor?'primary':!x.near?'outside-two-cells':x.eta>earliest+.45?'cannot-arrive-in-local-window':chosen.includes(x)?'local-candidate':'team-or-total-limit'})),participants:[],excluded:[],ranking:[],winner:null,verdict:'single-shared-contest-baked-before-playback-revealed-at-contact',maximumTotal:4,maximumPerSide:2,selectionWindow:.45};
 e.trace.tasks.push(...responses.map(r=>({side:r.player.side,duty:r.kind,target:r.target,selected:nameOf(r.player),reason:'附近两格且可及时到达；含主抢者最多双方各两人'})));
 v4Trace(e).actualResponses=responses.map(r=>({player:nameOf(r.player),kind:r.kind,target:r.target}));
 return responses;
}
const v48Score=scoreResponsePositionStage1;
function scoreResponsePositionStage2(p,point,intent,e){return v48Score(p,point,intent.kind==='REBOUND_READY'?{...intent,kind:'FORWARD_RUN'}:intent,e);}
const v48Prepare=prepareEventMotionStage6;
function prepareEventMotionStage7(e){
 v48Prepare(e);
 if(e.type==='scramble'){
  const allowed=new Set((e.looseArrivals||[]).filter(a=>a.arrivalTime<=e.looseEarliest+.10).map(a=>nameOf(a.player)));e.v48ActiveSecondBall=allowed;e.result.keeperRace=allowed.size>1&&teams.flat().some(p=>isGoalkeeper(p)&&allowed.has(nameOf(p)));
  e.trace.animations=e.trace.animations.filter(a=>![13,28,105,106,108].includes(a.id)||allowed.has(a.player));
  e.trace.v4.clips=e.trace.v4.clips.filter(c=>!['second_ball_run','receive_miss'].includes(c.key)||allowed.has(c.player));
  for(const r of e.responses)if(!allowed.has(nameOf(r.player)))r.player.reaction='COVER';
  for(const p of teams.flat())if(p.reaction==='SECOND_BALL'&&!allowed.has(nameOf(p)))p.reaction='COVER';
  e.trace.secondBall={maximumTotal:4,maximumPerSide:2,selected:[nameOf(e.actor),...e.responses.map(r=>nameOf(r.player))],actual:[...allowed],actualPerSide:teams.map((team)=>team.filter(p=>allowed.has(nameOf(p))).length)};
 }else e.trace.secondBall={selected:[],actual:[],shotFollowers:e.responses.filter(r=>r.kind==='REBOUND_READY').map(r=>nameOf(r.player))};
}
const v48Sample=samplePlayerMotionStage7;
function samplePlayerMotionStage8(e,p,time){const sample=v48Sample(e,p,time);
 if(e.type==='scramble'&&[13,28,105].includes(sample.activeAnimation)&&!e.v48ActiveSecondBall?.has(nameOf(p))&&p!==e.motion.owner){const moving=(v45Movement(e,p)?.pathSteps||0)>0;sample.activeAnimation=moving?2:null;sample.pose=quickLoosePose(moving,false,isGoalkeeper(p));sample.clip=null;}
 return sample;
}


const v48Check=checkCompletedEventStage1;
function checkCompletedEventStage2(e){const checks=v48Check(e);checks.localSecondBallLimit=e.type!=='scramble'||e.responses.length<=1&&e.v546Race?.chases?.length<=2&&e.v546Race.chases.every(c=>c.path.length-1<=2);checks.noSpeculativeSecondBall=e.type==='scramble'||e.responses.every(r=>r.kind!=='SECOND_BALL')&&e.trace.animations.every(a=>![13,105].includes(a.id));e.trace.checks=checks;return checks;}

// V4.9: return duties do not occupy a response slot. Active saves/claims take priority.
const v49ScorePosition=scoreResponsePositionStage2;
function scoreResponsePositionStage3(p,point,intent,e){if(intent.kind==='KEEPER_RETURN')return -dist(point,intent.target)*8;return v49ScorePosition(p,point,intent,e);}
const v49Prepare=prepareEventMotionStage7;
function prepareEventMotionStage8(e){
 v49Prepare(e);
 for(const p of e.v49ReturningKeepers||[]){const m=v45Movement(e,p);if(m&&m.arrivalTime>(m.startTime||0)+.01)registerMotion(e,2,p,m.startTime||0,Math.min(e.duration,m.arrivalTime),'门将出击后独立回位，不占响应名额；再次扑救优先');}
 e.trace.keeperReturns=e.trace.movements.filter(m=>m.duty==='KEEPER_RETURN').map(m=>({...m,consumesResponseSlot:false,home:{x:teams.flat().find(p=>nameOf(p)===m.player).hx,y:teams.flat().find(p=>nameOf(p)===m.player).hy}}));
}
const v49Sample=samplePlayerMotionStage8;
function samplePlayerMotionStage9(e,p,time){const sample=v49Sample(e,p,time),m=v45Movement(e,p);
 if(m?.duty==='KEEPER_RETURN'&&!e.gridPickup&&time>=(m.startTime||0)&&time<m.arrivalTime&&e.motion.owner!==p){sample.pose=quickLoosePose(true,false,true);sample.activeAnimation=2;sample.clip=null;}
 return sample;
}

// V4.10: ordinary off-ball work has no player-count cap and never lengthens the ball action.
const V410_ORDINARY=new Set(['SUPPORT','SUPPORT_WIDE','FORWARD_RUN','MARK','COVER','CUT_LANE','REBOUND_READY','CONTINUE_RUN']);
function v410CanAssign(responses,kind){return V410_ORDINARY.has(kind)||responses.filter(r=>!V410_ORDINARY.has(r.kind)).length<MAX_RESPONDERS_PER_EVENT;}
function v410LimitResponses(responses){let active=0;return responses.sort((a,b)=>b.priority-a.priority).filter(r=>V410_ORDINARY.has(r.kind)||++active<=MAX_RESPONDERS_PER_EVENT);}
const v410Responses=planEventResponsesStage5;
function planEventResponsesStage6(e){
 const planned=v410Responses(e);e.v410OffBallSeeds=e.type==='scramble'?[]:planned.filter(r=>V410_ORDINARY.has(r.kind));
 const active=e.type==='scramble'?planned:planned.filter(r=>!V410_ORDINARY.has(r.kind));
 v4Trace(e).actualResponses=active.map(r=>({player:nameOf(r.player),kind:r.kind,target:r.target}));
 return active;
}


const v410Prepare=prepareEventMotionStage8;
function prepareEventMotionStage9(e){v410Prepare(e);if(e.trace.secondBall)e.trace.secondBall.shotFollowers=(e.v410OffBallSeeds||[]).filter(r=>r.kind==='REBOUND_READY').map(r=>nameOf(r.player));}


const v410Check=checkCompletedEventStage2;
function checkCompletedEventStage3(e){const checks=v410Check(e),team=e.trace.teamMovement;
 checks.fullOffBallEvaluation=!!team&&team.outfieldEvaluated===(team.outfieldExpected??[...e.initialPositions.keys()].filter(p=>!isGoalkeeper(p)).length);
 checks.ordinaryDoesNotDelayAction=!!team&&team.durationBefore===team.durationAfter;
 checks.ordinaryMovementWithinTime=e.trace.movements.filter(m=>m.ordinaryOffBall).every(m=>m.interruptedAt!=null||m.arrivalTime<=e.duration+.001);
 checks.ordinaryNotBallResponders=e.responses.every(r=>!V410_ORDINARY.has(r.kind)||e.type==='scramble');
 e.trace.checks=checks;return checks;}

// V4.11: shot preference changes choice only; location and technique drive execution.
function v411Opponents(side){return teams[1-side].filter(p=>!isGoalkeeper(p)).map(p=>({...playerPoint(p),name:nameOf(p),num:p.num}));}
function v411Profile(p,point=playerPoint(p),target=chooseShotTarget(p.side)){return shotChoiceProfile(p,point,target,v411Opponents(p.side));}


const v411RoleDuty=roleDutyBonusStage0;
function roleDutyBonusStage1(p,kind){return kind==='SHOT'?shotRole(p.role).bonus:v411RoleDuty(p,kind);}
const v411Target=chooseShotTargetStage0;
function chooseShotTargetStage1(side){const p=state.carrier?.side===side?state.carrier:null;if(!p||!shotLocation(playerPoint(p),side).smallBox)return v411Target(side);
 const point=playerPoint(p),opponents=v411Opponents(side),keeper=teams[1-side].find(isGoalkeeper);
 return [37.1818181818182,39.1818181818182,41.1818181818182,43.1818181818182].map(y=>{const target={x:goalX(side),y},blocks=clearShotLine(point,target,opponents).length;return {target,score:-blocks*100+(keeper?dist(playerPoint(keeper),{x:goalX(side)-attackDir(side)*2.5,y})*.55:0)-Math.abs(y-40.1818181818182)*.12};}).sort((a,b)=>b.score-a.score)[0].target;
}

function v411ShotCalibrationStage0(e){
 const point=e.result.aerial?.contactPoint||playerPoint(e.actor),keeper=teams[1-e.side].find(isGoalkeeper),opponents=v411Opponents(e.side);
 const nearest=opponents.length?Math.min(...opponents.map(p=>dist(p,point))):100;
 const pressure=clamp((2.5-nearest)/2.5,0,1);
 return calibratedShot(point,e.side,{shooting:effectiveRating(e.actor,'shooting'),heading:effectiveRating(e.actor,'heading'),control:effectiveRating(e.actor,'control'),awareness:effectiveRating(e.actor,'awareness'),keeper:keeper?effectiveRating(keeper,'goalkeeping'):5,pressure,mode:e.result.aerial?.mode||'foot'});
}
const v411Contest=resolveContestStage0;

// V4.14: situational duties, failure recovery and deliberate tackling.

const v413Performance=v45PerformanceStage0;
function v45PerformanceStage1(e,p,mode){e.v413StartStuns??=new Set(teams.flat().filter(x=>false));const perf=v413Performance(e,p,mode);if(e.v413StartStuns.has(p)){perf.maxSteps=0;perf.stunned=true;perf.stunUntilRound=p.stunUntilRound;}return perf;}
const v413Responses=planEventResponsesStage6;
function planEventResponsesStage7(e){
 let responses=v413Responses(e).filter(r=>!false);
 if(e.type==='carry'){
  responses=responses.filter(r=>!['PRESS','DOUBLE_PRESS'].includes(r.kind));
  const intent=e.result.moveIntent,from=e.initialPositions.get(e.actor);
  let pool=intent==='protect'?teams[1-e.side].filter(p=>v46Adjacent(p,from,e.initialPositions)):intent==='dribble'?v46RouteThreats(e.actor,v46Route(e.actor,e.target,3,true),e.initialPositions).map(x=>x.player):[];
  pool=[...new Set(pool)].filter(p=>!isGoalkeeper(p));
  const choices=pool.map(player=>({player,decision:v413TackleChoice(e,player)})).sort((a,b)=>b.decision.utility-a.decision.utility);
  const selected=choices.filter(x=>x.decision.selected).slice(0,intent==='protect'?2:1);
  for(let i=0;i<selected.length;i++){const p=selected[i].player;responses=responses.filter(r=>r.player!==p);responses.push({player:p,kind:i?'DOUBLE_PRESS':'PRESS',target:from,priority:150-i*5});}
  e.trace.tackleDecisions=choices.map(x=>({...x.decision,selected:selected.includes(x)}));
 }
 responses=v410LimitResponses(responses);v4Trace(e).actualResponses=responses.map(r=>({player:nameOf(r.player),kind:r.kind,target:r.target}));return responses;
}


const v413Aerial=v4CanAerialStage0;
function v4CanAerialStage1(p,point,mode){return !false&&v413Aerial(p,point,mode);}
const v413Race=v48RaceCandidatesStage0;
function v48RaceCandidatesStage1(point){return v413Race(point).filter(x=>!false);}


// Reserve the winner's exit with forward progress, pass options and pressure in view.

// Contact losers must settle in a distinct grid cell; use a short bodily exit,
// not a full retreat to the former grid centre. This is recovery, not a new run.
function v413SettleContact(e){
 if(!e.contact)return;
 const owner=e.motion.owner,oldCell=cellOf(e.contact.a),losers=[e.contact.carrier,e.contact.challenger,e.contact.helper].filter(p=>p&&p!==owner);
 const used=new Set(teams.flat().filter(p=>!losers.includes(p)).map(p=>v45CellKey(cellOf(playerPoint(p)))));
 for(let i=0;i<losers.length;i++){
  const p=losers[i],track=e.motion.tracks.get(p),anchor=track.anchor;
  if(continuousPitch){
   track.to={...anchor};p.tx=anchor.x;p.ty=anchor.y;
   const m=v45Movement(e,p);
   if(m){m.to={...anchor};m.returnSteps=0;m.settleOnly=true}
   continue;
  }
  let point=i===0?{x:clamp(anchor.x,oldCell.col*CELL_X+.12,(oldCell.col+1)*CELL_X-.12),y:clamp(anchor.y,oldCell.row*CELL_Y+.12,(oldCell.row+1)*CELL_Y-.12)}:{...anchor};
  if(i>0||used.has(v45CellKey(cellOf(point)))){const options=[];
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(dx||dy){const c={col:oldCell.col+dx,row:oldCell.row+dy};if(c.col<0||c.col>=GRID_COLS||c.row<0||c.row>=GRID_ROWS||used.has(v45CellKey(c)))continue;
    const next={x:clamp(anchor.x,c.col*CELL_X+.12,(c.col+1)*CELL_X-.12),y:clamp(anchor.y,c.row*CELL_Y+.12,(c.row+1)*CELL_Y-.12)};options.push({point:next,score:dist(anchor,next)});
   }
   options.sort((a,b)=>a.score-b.score);if(options[0])point=options[0].point;
  }
  track.to=point;p.tx=point.x;p.ty=point.y;p.stunCell=cellOf(point);used.add(v45CellKey(cellOf(point)));
  const m=v45Movement(e,p);if(m){const exited=v45CellKey(cellOf(point))!==v45CellKey(oldCell);if(m.contactSteps){const approach=m.path.slice(0,(m.approachSteps||0)+1);m.path=[...approach,{...e.contact.a},...(exited?[{...point}]:[])];m.pathSteps=m.path.length-1;}m.returnSteps=exited?1:0;m.to=point;m.settleOnly=true;m.settleReason=exited?'接触后退出到合法邻格，避免与控球者占同一格':'接触后合法落位，不附加硬直';}
 }
}

const v413Point=v45PointAtStage0;
function v45PointAtStage1(e,p,time){const m=v45Movement(e,p);
 const run=m?.landingRun;
 if(run&&time>=run.start)return motionLerp(run.from,run.to,clamp((time-run.start)/(run.arrival-run.start),0,1));
 if(!m?.segments)return v413Point(e,p,time);let point=m.from;for(const segment of m.segments){if(time<segment.startTime)return point;const seconds=Math.max(0,segment.seconds||0),elapsed=Math.min(seconds,Math.max(0,time-segment.startTime)),curve=segment.path===m.path?m.presentationCurve:null;point=seconds<=.0001?segment.path.at(-1):curve?sampleSmoothPath(curve,curve.length*elapsed/seconds):pathPosition(segment.path,elapsed,pathLength(segment.path)/seconds);if(time<segment.startTime+seconds)return point;}return point;}
const v413Sample=samplePlayerMotionStage9;
function samplePlayerMotionStage10(e,p,time){const sample=v413Sample(e,p,time),m=v45Movement(e,p),responseEnd=e.v437Collection?.owner===p?e.v437Collection.at:e.impactTime,responseBeforeContact=!!m?.path?.length&&!m.ordinaryOffBall&&p!==e.actor&&e.ballFlight&&time<responseEnd;if((m?.segments||responseBeforeContact||m?.landingRun&&time>=m.landingRun.start)&&!(e.gridPickup&&time>=e.gridPickup.time)){const point=v45PointAt(e,p,time),next=v45PointAt(e,p,time+.012),moving=dist(point,next)>.01;sample.point=point;if(!moving||!sample.clip){sample.pose=quickLoosePose(moving,false,false);sample.activeAnimation=moving?2:null;sample.clip=null;}sample.direction=chooseMotionDirection({type:moving?'move':'observe',player:point,movement:moving?{from:point,to:next}:null,target:e.end,fallback:{x:attackDir(p.side),y:0}});sample.screenDirection=projectWorldDirection(project,point,sample.direction);}return sample;}
const v413Export=playerExportSnapshotStage0;
function playerExportSnapshotStage1(p){return {...v413Export(p),stun:{active:false,untilRound:p.stunUntilRound||0,reason:p.stunReason||null,cell:p.stunCell||null}};}


function v413AllowedEndGroups(e){return new Set(teams.flat().map(p=>v45CellKey(cellOf(playerPoint(p))))).size===teams.flat().length;}
const v413Checks=checkCompletedEventStage3;
function checkCompletedEventStage4(e){const checks=v413Checks(e);checks.onePlayerPerFinalCell=v413AllowedEndGroups(e);return checks;}
const v413Draw=drawMotionFigureStage0;

// V4.14 clarification: the defeated contact player stays in the old ball cell.
// Winner carries out, then receives the next normal charged action immediately.
const v413OwnedContact=resolveCarryStage1;

// V4.14: keep intended accuracy distinct from blocks, saves and settled pickup.

// V4.15: all judgements are baked once; playback only reveals them.
function v415RolePlayer(side,index){const team=teams[side];return index===0?team.find(isGoalkeeper)||team[0]:team.find(p=>(p.formationSlot??team.indexOf(p))===index)||team.find(p=>!isGoalkeeper(p))||team[0];}
BALL_ROUTE_LABELS.throw_in='双手掷球';
function v415Rules(){return state.rules??=( {version:RULES_VERSION,ballState:'live',pending:null,lastTouch:null,indirect:null,aerialOffside:null,decisions:[],cards:[{yellow:0,red:0},{yellow:0,red:0}],sentOff:[],restartCounts:{}} );}
function v415Touch(p,kind,eventId=state.actionHistory.length+1){return p?{side:p.side,num:p.num,player:nameOf(p),kind,eventId}:null;}
function v415ClearContinuation(){state.pendingShot=null;state.pendingAerial=null;state.wallPair=null;state.looseOrigin=null;state.v47Carryovers=[];}
function v415Award(restart,reason){const rules=v415Rules();restart={...restart,kind:restart.kind==='indirect_free'?'direct_free':restart.kind};rules.ballState='dead';rules.pending={...restart,eventVersion:(state.eventVersions||pinnedEventVersions)[restart.kind],eventEngineVersion:EVENT_ENGINE_VERSION,reason,awardedAt:state.actionHistory.length+1};state.carrier=null;state.possession=-1;state.controlOffset=null;state.keeperBallMode='feet';v415ClearContinuation();}
function recoverDeadBall(existing,reason){
 const rules=v415Rules();
 return recoverRestart({state,rules,award:v415Award,random:randomFor,log:addLog,width:FIELD_L,height:FIELD_W,existing,reason});
}
function v415Snapshot(e){const release=v45Release(e),point=p=>({...v45PointAt(e,p,release),player:nameOf(p),num:p.num});return {...offsideSnapshot(e.side,e.ballRoute?.from||e.physicalStart,teams[e.side].filter(p=>p!==e.actor).map(point),teams[1-e.side].map(point),{exempt:restartExemptsOffside(e.result.restart?.kind)}),at:release,sourceEventId:state.actionHistory.length+1};}
function v415LastTouch(e){const r=e.result;let p=e.actor,kind=e.type;
 if(e.v444LongPassBlocker&&r.outcome==='loose')p=e.v444LongPassBlocker;
 else if(r.outcome==='intercept')p=r.intercepter;
 else if(r.outcome==='complete')p=r.winner;
 else if(r.outcome==='saved')p=teams[1-e.side].find(isGoalkeeper);
 else if(r.outcome==='blocked')p=r.blocker;
 else if(['aerial_defended','aerial_redirected'].includes(r.outcome))p=teams.flat().find(p=>nameOf(p)===r.aerialAttempt?.winner);
 else if(e.contact)p=e.motion?.owner||r.turnoverPlayer||e.contact.carrier;
 else if(e.type==='scramble')p=r.winner||null;
 if(r.outcome==='aerial_missed')return v415Rules().lastTouch;
 return v415Touch(p,kind);
}
const v415Route=prepareActualBallRouteStage2;
function prepareActualBallRouteStage3(e){
 v415Route(e);const r=e.result,restart=r.restart;
 let target={...e.flightTarget},from={...e.ballRoute.from},bend=e.ballRoute.bend,apex=e.ballRoute.apex;
 if(e.type==='pass'&&r.passError){const error=r.passError;target=limitDistance(e.start,{x:e.target.x+Math.cos(error.angle)*error.radius,y:e.target.y+Math.sin(error.angle)*error.radius},maxPassRange(e.actor));r.passError.unclippedTarget={...target};}
 if(r.secureOutlet){target={...e.target};apex=0;bend=0;e.routeKind='ground';r.passError=null;}
 if(e.type==='shoot')target.x=goalX(e.side)+attackDir(e.side)*.45;
 if(restart?.kind==='throw_in'){e.routeKind='throw_in';e.trace.ballRoute.kind='throw_in';e.trace.ballRoute.selected='双手掷球';e.trace.ballRoute.reason='边线出界后双手从头后向前释放，使用实际高低轨迹';from=throwBallPoint(restart.point,e.target,.45);e.physicalStart={...from};e.startHeight=from.z;apex=.8;r.loft=false;e.v4KeeperRelease=null;}
 if(restart&&restart.kind!=='throw_in'){from={...restart.point,z:0};e.physicalStart={...from};e.startHeight=0;e.v4KeeperRelease=null;}
 e.flightTarget=target;e.ballRoute=buildBallRoute(from,{...target,z:e.type==='shoot'?(e.flightTarget.z??.45):r.loft?.85:0},{kind:e.routeKind,bend,apex,speed:e.ballRoute.speed,ratio:e.ballRoute.ratio});
 if(r.loft){const hit=v4AerialPoint(e);e.v4Aerial=null;if(hit){const fraction=routeTimeAtT(e.ballRoute,hit.t),handoff=Math.max(0,fraction-.25/e.ballRoute.duration);e.v4Aerial={mode:r.aerialMode,contactPoint:hit.point,contactT:hit.t,contactFraction:fraction,handoffFraction:handoff,handoffT:sampleBallRoute(e.ballRoute,handoff).t,incomingRoute:e.ballRoute,receiver:r.receiver,attackSide:e.side,sourceEventId:state.actionHistory.length+1};}}
 e.trace.ballRoute.actual=routeSummary(e.ballRoute);r.actualPathRange=Number(e.ballRoute.length.toFixed(2));
 e.rules={restart:restart||null,firstCross:firstWholeCrossing(e.ballRoute.table),lastTouch:v415Touch(e.actor,e.type)};
}

const v415Contact=eventRouteContactStage0;
function eventRouteContactStage1(e,p,options={}){const cross=e.rules?.firstCross;return v415Contact(e,p,{...options,maxT:Math.min(options.maxT??.999,cross?cross.t-1e-6:1)});}


function v415ContactFoul(e){
 const c=e.contact;if(!c||!e.result.contactOccurred)return null;
 const candidates=[c.challenger,c.helper].filter(Boolean),checks=[];
 for(const p of candidates){
  const from=e.initialPositions.get(p),holderFrom=e.initialPositions.get(c.carrier),wonBall=motionResultOwner(e)===p;
  const behind=attackDir(c.carrier.side)*(from.x-holderFrom.x)<-1.5;
  const slide=p===c.challenger?e.result.slide:c.helperSlide;
  const sector=p===c.challenger?e.trace.tackleStyle?.sector:c.helperSector;
  const risk=tackleRates(slide,sector).foul;
  const ball=c.point,depth=Math.abs(goalX(c.carrier.side)-ball.x),goalSide=teams[p.side].filter(q=>q!==p&&!isGoalkeeper(q)&&attackDir(c.carrier.side)*(playerPoint(q).x-ball.x)>1);
  const dogso=depth<23&&Math.abs(ball.y-40.1818181818182)<12&&goalSide.length===0,promising=!dogso&&depth<38&&goalSide.length<=1;
  const roll=randomFor('身体接触犯规检定:'+nameOf(p),e,{threshold:risk,compare:'lt'}),verdict=classifyCombinedFoul({roll,chance:risk,inOwnPenaltyArea:isInPenaltyArea(p.side,ball),dogso,promising,attemptBall:true});
  checks.push({player:nameOf(p),risk,roll,behind,wonBall,...verdict});
  if(verdict.foul){e.rules.foulChecks=checks;return {...verdict,kind:'foul',side:c.carrier.side,offender:p,victim:c.carrier,point:{...ball},restart:verdict.restart};}
 }
 e.rules.foulChecks=checks;return null;
}
const v415Resolve=resolveEventStage1;

function v415Freeze(e,at,ball){
 const startRoots=new Map(teams.flat().map(p=>[p,{...(!continuousPitch&&v45Movement(e,p)?.turnExecution?v45Movement(e,p).to:samplePlayerMotion(e,p,at).point)}])),roots=new Map(),used=new Set();
 // First retain everyone's actual in-cell location; only contact collisions
 // require an adjacent recovery cell after the whistle.
 const priority=p=>p===e.contact?.carrier?0:false||!v45Movement(e,p)?1:2;const ordered=[...teams.flat()].sort((a,b)=>priority(a)-priority(b));
 for(const p of ordered){const from=startRoots.get(p),c=cellOf(from);let point={...from},key=v45CellKey(c);
  if(!continuousPitch&&used.has(key)){const options=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const col=c.col+dx,row=c.row+dy;if(col<0||col>=GRID_COLS||row<0||row>=GRID_ROWS||used.has(col+','+row)||[...startRoots].some(([q,pt])=>q!==p&&v45CellKey(cellOf(pt))===col+','+row))continue;const root={x:clamp(from.x,col*CELL_X+.15,(col+1)*CELL_X-.15),y:clamp(from.y,row*CELL_Y+.15,(row+1)*CELL_Y-.15)};if(cellDistance(cellOf(e.initialPositions.get(p)),{col,row})<=v45Performance(e,p).maxSteps)options.push({point:root,d:dist(from,root)});}options.sort((a,b)=>a.d-b.d);if(options[0])point=options[0].point;else point={...e.initialPositions.get(p)};key=v45CellKey(cellOf(point));}
  used.add(key);roots.set(p,{from,to:point});p.tx=point.x;p.ty=point.y;
 }
 e.rules.stop={at,ball:{...ball},roots,before:{movements:e.trace.movements.map(m=>({...m,path:m.path?.map(q=>({...q})),segments:m.segments?.map(a=>({...a,path:a.path.map(q=>({...q}))}))})),owner:e.motion.owner,originalOwner:e.v46OriginalOwner,pickup:e.gridPickup}};e.duration=at+.16;e.timeline.total=e.duration;e.timeline.flightEnd=Math.min(e.timeline.flightEnd,at);e.timeline.config.recover=.16;if(e.trace.timing)e.trace.timing={...e.trace.timing,whistle:at,duration:e.duration};
 e.chainShot=false;e.gridPickup=null;e.motion.owner=null;e.v46OriginalOwner=null;e.motion.recoveryDribble=null;e.motion.bufferEnd=at;e.ballAfter=[];e.v4UncontactedIncoming=null;
 e.trace.movements.forEach(m=>{const p=teams.flat().find(p=>nameOf(p)===m.player),root=roots.get(p);if(!root)return;m.plannedTo=m.to;m.to={...root.to};m.interruptedAt=at;m.recoveryPath=null;m.recoverySteps=0;m.returnSteps=0;m.contactSteps=0;if(m.turnExecution){const i=m.path.findIndex(q=>v46CellEqual(q,root.to));if(i>=0)m.path=[...m.path.slice(0,i),{...root.to}];else{const route=findGridPath(cellOf(m.from),cellOf(root.to),new Set(),m.maxSteps);m.path=route?route.map((c,i)=>i===0?{...m.from}:i===route.length-1?{...root.to}:cellPoint(c.col,c.row)):[{...m.from}];}m.pathSteps=m.path.length-1;}else{m.path=[{...m.from},{...root.to}];m.pathSteps=cellDistance(cellOf(m.from),cellOf(root.to));}m.arrivalTime=Math.min(m.arrivalTime||at,at+.16);m.segments=null;});
 e.trace.animations=e.trace.animations.filter(a=>a.start<at&&![7,8,9,15,26,51].includes(a.id)).map(a=>({...a,duration:Math.max(.001,Math.min(a.duration,at-a.start))}));
 e.trace.v4.clips=e.trace.v4.clips.filter(a=>a.start<at).map(a=>({...a,end:Math.min(a.end,at),duration:Math.max(.001,Math.min(a.end,at)-a.start)}));
 const old=e.result.outcome;e.rules.previousOutcome=old;
 e.result.outcome=e.rules.verdict.kind;e.result.landing={...ball};e.end={...ball};
 if(e.rules.verdict.kind==='foul'){registerMotion(e,117,e.rules.verdict.victim,at,e.duration,'实际身体接触判犯规，吹停后收势');}
}
const v415Prepare=prepareEventMotionStage9;
function prepareEventMotionStage10(e){
 v415Prepare(e);
 // A settled rebound may leave the field after the original block/save.
 if(!e.rules.verdict&&!e.motion.owner){let begin=e.impactTime;for(const leg of e.ballAfter||[]){const cross=firstWholeCrossing(leg.table);if(cross){const restart=boundaryRestart(cross,e.rules.lastTouch);e.rules.verdict={kind:restart.kind==='goal'?'goal':'out',restart:restart.kind,side:restart.side,point:{...cross},restartPoint:restart.point,reason:'最后一次触球后的反弹整体出界',at:begin+leg.duration*routeTimeAtT(leg,cross.t)};e.outBoundaryRoute={route:leg,begin};break;}begin+=leg.duration;}}
 if(!e.rules.verdict&&e.gridPickup?.owner?.side===e.side){const flag=e.rules.offside?.players.find(p=>p.num===e.gridPickup.owner.num&&p.offside);if(flag){e.rules.verdict={kind:'offside',side:1-e.side,player:flag.player,point:{...e.gridPickup.point},at:e.gridPickup.time,reason:'出球时越位，落地球实际取得控制',restart:'direct_free'};}}
 const verdict=e.rules.verdict;
 if(verdict&&verdict.kind!=='goal'){
  const at=verdict.at??(verdict.kind==='foul'?e.impactTime:verdict.kind==='offside'&&e.result.aerial?e.releaseTime:verdict.routeT!=null?e.releaseTime+e.ballRoute.duration*routeTimeAtT(e.ballRoute,verdict.routeT):e.impactTime);
  v415Freeze(e,Math.max(.01,at),verdict.point);
 }
 if(e.result.restart){const id={throw_in:112,goal_kick:113,corner:114,direct_free:115,indirect_free:115,penalty:116,kickoff:3}[e.result.restart.kind];registerMotion(e,id,e.actor,0,Math.min(e.duration,e.releaseTime+.2),'按已判定的定位球类型执行；触球即出球');}
}
const v415Sample=samplePlayerMotionStage10;
function samplePlayerMotionStage11(e,p,time){
 const stop=e.rules?.stop,at=stop?Math.min(time,Math.max(0,stop.at-1e-5)):time;let sample;
 if(stop){const movements=e.trace.movements,owner=e.motion.owner,originalOwner=e.v46OriginalOwner,pickup=e.gridPickup;e.trace.movements=stop.before.movements;e.motion.owner=stop.before.owner;e.v46OriginalOwner=stop.before.originalOwner;e.gridPickup=stop.before.pickup;try{sample=v415Sample(e,p,at);}finally{e.trace.movements=movements;e.motion.owner=owner;e.v46OriginalOwner=originalOwner;e.gridPickup=pickup;}}else sample=v415Sample(e,p,at);
 if(stop&&time>=stop.at){const root=stop.roots.get(p);sample.point=motionLerp(root.from,root.to,motionEase((time-stop.at)/.16));sample.pose=restartPose(e.rules.verdict.kind==='foul'&&p===e.rules.verdict.victim?'foul':'stand',(time-stop.at)/.16);sample.activeAnimation=e.rules.verdict.kind==='foul'&&p===e.rules.verdict.victim?117:null;sample.clip=null;}
 const restart=e.result.restart;if(restart&&p===e.actor&&time<e.releaseTime+.18){sample.activeAnimation={throw_in:112,goal_kick:113,corner:114,direct_free:115,indirect_free:115,penalty:116,kickoff:3}[restart.kind];sample.clip=null;if(restart.kind==='throw_in'){sample.pose=restartPose('throw_in',time<e.releaseTime?time/e.releaseTime*.45:.45+.55*(time-e.releaseTime)/.18);sample.point={...e.initialPositions.get(p)};}else sample.pose=restartPose('kick',time<e.releaseTime?time/e.releaseTime*.45:.45+.55*(time-e.releaseTime)/.18);}
 return sample;
}
const v415UpdateMotion=updateEventMotionStage4;
function updateEventMotionStage5(e){
 const time=e.elapsed,stop=e.rules?.stop;e.v46DeferCapture=true;if(stop)e.elapsed=Math.min(time,Math.max(0,stop.at-1e-5));v415UpdateMotion(e);e.elapsed=time;
 if(stop&&time>=stop.at){for(const p of teams.flat()){const sample=samplePlayerMotion(e,p,time);p.x=sample.point.x;p.y=sample.point.y;p.motionPose=sample.pose;p.motionSample=sample;p.motionDirection=sample.screenDirection||sample.direction;}Object.assign(state.ball,{x:stop.ball.x,y:stop.ball.y});state.ballZ=stop.ball.z||0;}
 if(e.result.restart?.kind==='throw_in'&&time<e.releaseTime){const ball=throwBallPoint(e.result.restart.point,e.target,time/e.releaseTime*.45);state.ball.x=ball.x;state.ball.y=ball.y;state.ballZ=ball.z;}
 state.ballHeight=(state.ballZ||0)*22*project(state.ball.x,state.ball.y).s;e.v46DeferCapture=false;captureMotionSample(e);
}
const v415Capture=captureMotionSampleStage1;
function captureMotionSampleStage2(e){if(e.v46DeferCapture)return;return v415Capture(e);}


function v415ApplyCard(p,card){if(!card)return null;const rules=v415Rules(),change=cardResult(p.yellowCards||0,card);p.yellowCards=change.yellows;rules.cards[p.side][card==='yellow'?'yellow':'red']++;if(change.sentOff){p.sentOff=true;const index=teams[p.side].indexOf(p);teams[p.side].splice(index,1);rules.sentOff.push({...playerExportSnapshot(p),reason:change.reason,round:state.round});if(card==='yellow')rules.cards[p.side].red++;
  if(isGoalkeeper(p)){const replacement=teams[p.side].slice().sort((a,b)=>effectiveRating(b,'goalkeeping')-effectiveRating(a,'goalkeeping'))[0];replacement.emergencyKeeper=true;replacement.role='临时门将';replacement.positionInstruction=positionInstructionFor(FORMATION_PRESETS[0],0);}
  if(state.selectedPlayer===p)state.selectedPlayer=teams[p.side][0];if(state.carrier===p){state.carrier=null;state.possession=-1;}addLog(nameOf(p)+'被罚下，'+(p.side===0?'我方':'对手')+'剩'+teams[p.side].length+'人。');
 }else addLog(nameOf(p)+'被出示黄牌。');return {player:nameOf(p),card,...change};}


function v415ChargeEventStage0(e){state.event=null;state.actionsInRound+=1+(e.v510PaidRunCount||0);state.nextSide=v415Rules().pending?.side??(1-e.side);if(state.actionsInRound>=NORMAL_ACTIONS_PER_ROUND){state.actionsInRound=0;finishRound();}else{state.phase='autoWait';state.timer=.25;}queueMicrotask(()=>projectRecords.update());}


// Positioning is an automatic dead-ball setup, not charged running distance.
function v415SetupRestart(restart,taker){
 const point={...restart.point},kind=restart.kind,defending=1-restart.side,used=new Set(),changes=[];
 const nearBoundary={x:clamp(point.x,.15,115.902631578947),y:clamp(point.y,.15,80.2136363636364)};
 function legal(p,q){if(p===taker)return true;
  if(kind==='kickoff'){if(attackDir(p.side)*(q.x-58.0263157894737)>-.1)return false;if(p.side!==restart.side&&dist(q,point)<9.15)return false;}
  if(kind==='penalty'){
   if(p.side===defending&&isGoalkeeper(p))return Math.abs(q.x-goalX(restart.side))<.3&&Math.abs(q.y-40.1818181818182)<3.55;
   if(isInPenaltyArea(defending,q)||dist(q,point)<9.15||attackDir(restart.side)*(q.x-point.x)>0)return false;
  }
  if(p.side!==restart.side){if(kind==='goal_kick'&&isInPenaltyArea(restart.side,q))return false;const minimum=kind==='throw_in'?2:kind==='kickoff'?9.15:9.15;if(dist(q,point)<minimum)return false;}
  return true;
 }
 const ordered=[taker,...teams.flat().filter(p=>p!==taker).sort((a,b)=>(isGoalkeeper(b)?1:0)-(isGoalkeeper(a)?1:0))];
 for(const p of ordered){const from={...playerPoint(p)};let target=p===taker?nearBoundary:kind==='penalty'&&p.side===defending&&isGoalkeeper(p)?{x:goalX(restart.side)-attackDir(restart.side)*.12,y:40.1818181818182}:kind==='kickoff'?{x:clamp(p.hx,p.side===0?.15:58.1763157894737,p.side===0?57.8763157894737:115.902631578947),y:p.hy}:from;
  if(used.has(v45CellKey(cellOf(target)))||!legal(p,target)){
   const options=[];for(let row=0;row<GRID_ROWS;row++)for(let col=0;col<GRID_COLS;col++){const q=cellPoint(col,row);if(!used.has(col+','+row)&&legal(p,q))options.push({point:q,score:dist(q,target)});}options.sort((a,b)=>a.score-b.score);if(options[0])target=options[0].point;
  }
  used.add(v45CellKey(cellOf(target)));p.x=p.tx=target.x;p.y=p.ty=target.y;p.motionPose=null;p.anim=null;p.reaction='';if(dist(from,target)>.01)changes.push({player:nameOf(p),from,to:target,reason:'死球自动合法站位，不算主动跑动'});
 }
 setPossession(taker);state.controlOffset=null;state.ball={x:point.x,y:point.y,tx:point.x,ty:point.y};state.ballZ=kind==='throw_in'?2.05:0;state.keeperBallMode='feet';state.selectedPlayer=teams[0].includes(state.selectedPlayer)?state.selectedPlayer:teams[0][0];return changes;
}

const v415Begin=beginEventStage3;
function beginEventStage4(spec){if(v415Rules().ballState==='dead'&&!spec.result?.restart)return chooseAutoAction(v415Rules().pending?.side??state.nextSide);return v415Begin(spec);}
const v415Start=startMatchStage1;
function startMatchStage2(){if(state.phase!=='setup')return;staff.start();for(const team of teams)team.forEach((p,i)=>{p.formationSlot??=i;p.yellowCards=0;p.sentOff=false;});v415Award({kind:'kickoff',side:0,point:{x:58.0263157894737,y:40.1818181818182}},'比赛开始');return v415Start();}
const v415Goal=resetAfterGoalStage1;
function resetAfterGoalStage2(side){v415Award({kind:'kickoff',side,point:{x:58.0263157894737,y:40.1818181818182}},'失球方中圈开球');}
const v415Half=beginHalftimeStage1;
function beginHalftimeStage2(){v415Half();v415Award({kind:'kickoff',side:1,point:{x:58.0263157894737,y:40.1818181818182}},'下半场开球');}
const v415Draw=drawMotionFigureStage1;

const v415Hud=drawHUDStage0;

const v415Export=playerExportSnapshotStage1;
function playerExportSnapshotStage2(p){return {...v415Export(p),discipline:{yellowCards:p.yellowCards||0,sentOff:!!p.sentOff,emergencyKeeper:!!p.emergencyKeeper},formationSlot:p.formationSlot??null};}


// Penalty takers face the keeper first; other players can contest a rebound
// in the following normal action. Keeper movement starts at the kick.
const v415Responses=planEventResponsesStage7;
function planEventResponsesStage8(e){if(e.result.restart?.kind==='penalty'){const keeper=teams[1-e.side].find(isGoalkeeper);v4Trace(e).actualResponses=keeper?[{player:nameOf(keeper),kind:'SAVE',target:saveRoutePoint(e)}]:[];e.trace.tasks.push({side:1-e.side,duty:'SAVE',target:saveRoutePoint(e),selected:keeper?nameOf(keeper):null,reason:'点球起脚前门将留在门线上，起脚后扑救'});return keeper?[{player:keeper,kind:'SAVE',target:saveRoutePoint(e),priority:200}]:[];}return v415Responses(e);}
const v415PlanMovement=planSimultaneousMovementStage1;
function planSimultaneousMovementStage2(e,responses){v415PlanMovement(e,responses);if(e.result.restart?.kind==='penalty'){const keeper=teams[1-e.side].find(isGoalkeeper),m=keeper&&v45Movement(e,keeper);if(m){m.startTime=v45Release(e);m.arrivalTime=(m.arrivalTime||0)+m.startTime;}}}
const v415LegalContact=eventRouteContactStage1;
function eventRouteContactStage2(e,p,options){if(e.result.restart?.kind==='penalty'&&!isGoalkeeper(p)&&p.side!==e.side)return null;return v415LegalContact(e,p,options);}


// Distinguish being offside on the original incoming pass from a new shot phase.
const v415AerialResolve=resolveEventStage2;

// All restart restrictions share one second-touch marker.


const v415SecondTouchPrepare=prepareEventMotionStage10;
function prepareEventMotionStage11(e){v415SecondTouchPrepare(e);v415Rules().secondTouch=null;}

// Penalty calibration is independent from the ordinary per-cell shot model.
const v415ShotCalibration=v411ShotCalibrationStage0;
function v411ShotCalibrationStage1(e){const model=v415ShotCalibration(e);if(e.result.restart?.kind!=='penalty')return model;const technique=effectiveRating(e.actor,'shooting'),control=effectiveRating(e.actor,'control'),awareness=effectiveRating(e.actor,'awareness'),keeper=teams[1-e.side].find(isGoalkeeper),keeperRating=keeper?effectiveRating(keeper,'goalkeeping'):5;
 const onTarget=clamp(.90+.014*(technique-5)+.006*(control-5),.78,.98),goalWithReferenceKeeper=clamp(.76+.025*(technique-5)+.012*(control-5)+.008*(awareness-5),.50,.94),goalWithKeeper=clamp(goalWithReferenceKeeper-.025*(keeperRating-5),.42,onTarget-.025),goalGivenOnTarget=goalWithKeeper/onTarget;
 return {...model,mode:'penalty',ratings:{technique,control,awareness,keeper:keeperRating},pressure:0,onTarget,goalWithReferenceKeeper,goalWithKeeper,goalGivenOnTarget,saveChance:1-goalGivenOnTarget,penaltyCalibration:{referenceGoalRate:.76,abilitiesSeparateFromPreference:true}};
}


// At the end of either half, an already awarded penalty must be completed.
// This adds at most one penalty action per half, without an extra round.
const v415RoundFinish=finishRoundStage0;
function finishRoundStage1(){const rules=v415Rules();if(rules.pending?.kind==='penalty'&&[HALFTIME_ROUND-1,TOTAL_ROUNDS].includes(state.round)&&!rules.penaltyExtensionActive){rules.penaltyExtensionActive={round:state.round,awardedAfterEvent:state.actionHistory.length};rules.penaltyExtensions??=[];rules.penaltyExtensions.push(rules.penaltyExtensionActive);state.actionsInRound=NORMAL_ACTIONS_PER_ROUND-1;state.phase='autoWait';state.nextSide=rules.pending.side;state.timer=.25;addLog('本半场时间已到，完成已判点球后再结束。');return;}rules.penaltyExtensionActive=null;v415RoundFinish();}
const v415Charge=v415ChargeEventStage0;
function v415ChargeEventStage1(e){v415Charge(e);if(teams.some(t=>t.length<7)){state.phase='end';state.matchCompletedAt??=new Date().toISOString();state.finalReaction={id:36,kind:'人数不足，比赛终止',score:[...state.score],players:[]};addLog('一方不足7人，比赛终止。');projectRecords.archive();}}

// V4.16: match length, individual off-ball duties and completed-event statistics.

function v416SelectRounds(value){if(state.phase!=='setup')return false;const rounds=Number(value);if(rounds!==80)return false;TOTAL_ROUNDS=rounds;HALFTIME_ROUND=rounds/2+1;state.matchRounds=rounds;v416RefreshLengthControl();diagnostics.record('match-length-selected',{rounds,normalActions:rounds*NORMAL_ACTIONS_PER_ROUND});return true;}
function v416RefreshLengthControl(){const control=document.getElementById('match-length-control');if(!control)return;const hidden=state.phase!=='setup';if(control.hidden!==hidden)control.hidden=hidden;if(hidden)return;for(const button of control.querySelectorAll?.('[data-rounds]')||[]){const pressed=String(Number(button.dataset.rounds)===TOTAL_ROUNDS);if(button.getAttribute('aria-pressed')!==pressed)button.setAttribute('aria-pressed',pressed);}}
for(const button of document.querySelectorAll?.('#match-length-control [data-rounds]')||[])button.addEventListener('click',()=>v416SelectRounds(button.dataset.rounds));
function v416PlayerId(p){return p.side+'-'+p.num;}
function v416DutyPlan(e,side,ball,points,fixed,approach,time,shooting=false,drawsOverride=null){
 const players=teams.flat().map(p=>({id:v416PlayerId(p),name:nameOf(p),side:p.side,role:p.role,positionInstruction:p.positionInstruction,hasPersona:!!p.hasPersona,hx:p.hx,hy:p.hy,...(points?.get(p)||e.initialPositions.get(p)),habit:p.habit,leading:p.leading,preferences:v419Prefs(p),stunned:false}));
 if(time===0&&!(e.motion?.initialCarrier||state.carrier)&&e.type==='scramble'){
  return v434LooseDuties(players,ball,fixed);
 }
 const activePress=e.responses.some(r=>r.player.side!==side&&['PRESS','DOUBLE_PRESS'].includes(r.kind));
 const plan=assignTeamDuties({players,side,ball,fixed:[...new Set([...fixed,...teams.flat().filter(p=>false)])].map(v416PlayerId),approach:approach?{id:v416PlayerId(approach.p),target:approach.point}:null,activePress,actionType:e.type,actionPlan:time===0?{type:e.type,target:{...(e.decision?.selected?.target||e.target)},receiverId:e.result.receiver?v416PlayerId(e.result.receiver):null}:null,transition:!!e.decision?.scene?.justWonPossession,ballHolderId:v416PlayerId(time>0?(e.motion?.owner||e.actor):(e.motion?.initialCarrier||state.carrier||e.actor)),shooting,wingAttack:['wing-run','cross'].includes(e.result.tacticalIntent),delivery:time===0&&(e.result.deliveryKind||e.result.clearanceKind==='long')?{kind:e.result.deliveryKind||'clearance',origin:e.start,target:e.flightTarget||e.target,side:e.side}:null,chemistry:v424Chemistry(),orders:state.coachOrders,previous:state.dutyMemory||[],round:state.round,totalRounds:TOTAL_ROUNDS,score:state.score,draws:drawsOverride??Object.fromEntries(players.flatMap((p,i)=>[[p.id,randomFor('无球个人倾向:'+p.id,e)],['task-'+i,randomFor('无球任务抽选:'+i,e)],['patch:'+p.id,randomFor('无球行为补丁:'+p.id,e)]]))});
 return {...plan,byPlayer:new Map(plan.tasks.map(t=>[teams.flat().find(p=>v416PlayerId(p)===t.id),t]))};
}

// V4.30: decisions are confirmed before movement; execution is resolved in grid units.


function v430FitPresentation(e,final=false){
 fitGridTiming(e,final);
 if(e.continuousShape)fitShapeTiming(e);
}
function v410PlanTeamMovementStage3(e){
 if(e.v410TeamPlanned)return;e.v410TeamPlanned=true;v413SettleContact(e);v430ConfirmIntents(e);
 const all=teams.flat(),byId=new Map(all.map(p=>[v416PlayerId(p),p])),fixed=new Set([e.actor,...e.responses.map(r=>r.player),e.motion.initialCarrier,e.motion.owner,e.contact?.carrier,e.contact?.challenger,e.contact?.helper].filter(Boolean)),plan=e.v430Confirmed,confirmed=new Map(plan.tasks.map(t=>[t.id,t])),initialSide=e.v430InitialSide,changed=!!(e.motion.owner&&initialSide!=null&&e.motion.owner.side!==initialSide),rows=[],actors=[],stationary=[];
 const owner=e.gridPickup?.owner||e.motion?.owner||e.result?.winner||e.result?.intercepter||e.result?.turnoverPlayer;
 const comboPotential=e.type==='pass'&&combinationSkills(e.result?.receiver).some(skill=>skill.startsWith('receive_'))||e.type==='carry'&&combinationSkills(e.actor).some(skill=>skill==='escape_follow'||skill==='dribble_follow')||e.responses.some(r=>combinationSkills(r.player).includes('defence_follow'));
 const comboPlanned=!!eligibleCombinationSkill(e,owner,state.round)||!!state.v500ComboStarting||comboPotential;
 const buyRun=!e.continuousShape&&paidRunAvailable({completedSlots:state.actionsInRound,slotsPerRound:NORMAL_ACTIONS_PER_ROUND,comboPlanned,aerialPlanned:!!(e.v4Aerial||e.chainShot||e.result?.aerial||e.result?.outcome==='aerial_pending'),deadBall:!!e.result?.restart});
 const defendingSide=initialSide==null||e.type==='scramble'?null:1-initialSide;
 const defensiveBudget=defendingSide==null?null:state.v530AttackSeries?.id===e.v530SeriesId?state.v530AttackSeries:null;
 const runCandidates=all.filter(p=>!fixed.has(p)&&!isGoalkeeper(p)).map(p=>{const id=v416PlayerId(p),task=confirmed.get(id),from=e.initialPositions.get(p);return {id,side:p.side,kind:task?.kind,widthFlank:task?.widthFlank,targetGap:task?.target&&from?dist(from,task.target):0,mayMove:!changed&&!!task?.target&&!!from&&dist(from,task.target)>.5,hasSkill:hasOffballRunSkill(p),skillUsed:p.v510RunRound===state.round};});
 const paidRunnerId=buyRun?choosePaidRunner(runCandidates.filter(c=>!['SUPPORT','SUPPORT_WIDE','MARK','COVER','REST_DEFENCE','SHAPE'].includes(c.kind)),initialSide):null,skilledRunnerIds=new Set(chooseSkilledRunners(runCandidates).filter(id=>byId.get(id)?.side===initialSide));
 const occupiedFlanks=[0,1].map(flank=>all.some(p=>p.side===initialSide&&!isGoalkeeper(p)&&widthFlank(e.initialPositions.get(p))===flank&&isOuterWidth(e.initialPositions.get(p))));
 const widthRunnerIds=new Set(e.v530SeriesAction>=1&&!e.decision?.scene?.justWonPossession&&!e.result?.restart?chooseWidthRunners(runCandidates,initialSide,occupiedFlanks,[paidRunnerId,...skilledRunnerIds]):[]);
 const liveShift=!changed&&!e.result?.restart&&!e.v445Static&&['pass','carry','shoot'].includes(e.type)&&initialSide!=null;
 // Positional movement uses the confirmed duty. Ball responses and skill runs
 // retain their own budgets; a routine support or cover step has no team quota.
 const defShiftIds=new Set(),attShiftIds=new Set();
 if(e.continuousShape){
  for(const p of all){
   const id=v416PlayerId(p);
   if(e.continuousShape.has(id))(p.side===1-e.side?defShiftIds:attShiftIds).add(id);
  }
 }else if(liveShift){
  const pressing=e.responses.some(r=>r.player.side===defendingSide&&['PRESS','DOUBLE_PRESS'].includes(r.kind));
  for(const p of all){
   if(isGoalkeeper(p)||fixed.has(p)||v45Movement(e,p))continue;
   const id=v416PlayerId(p),task=confirmed.get(id),from=e.initialPositions.get(p);
   if(!from||!task?.target||cellDistance(cellOf(from),cellOf(task.target))<1)continue;
   if(p.side===defendingSide){
    if(task.kind!=='APPROACH'||!pressing)defShiftIds.add(id);
   }else if(['SUPPORT','SUPPORT_WIDE','REST_DEFENCE','MARK','COVER','SHAPE','FORWARD_RUN','COUNTER'].includes(task.kind)){
    attShiftIds.add(id);
   }
  }
 }
 e.v510PaidRunCount=0;
 e.trace.offballRunPolicy={version:'v5.54-free-positioning',paidRunnerId,paidRunner:null,skillRunners:[],widthRunners:[],defendingSide,defensiveTeamLimit:null,defensiveTeamUsedBefore:defensiveBudget?.defensiveRuns??0,defensiveTeamRunners:[],defensiveBurstRunner:null,passiveResponseIds:e.responses.map(r=>v416PlayerId(r.player)),chargedSlots:0,ordinaryFreeRuns:0,comboPlanned,attackSeriesAction:e.v530SeriesAction,attackSeriesId:e.v530SeriesId};
 // No assignment is repeated after an outcome. A changed phase invalidates execution only.
 for(const p of all){const id=v416PlayerId(p),from={...e.initialPositions.get(p)},task=confirmed.get(id),primary=fixed.has(p)||!!v45Movement(e,p);
  if(isGoalkeeper(p)||primary){stationary.push({id,...playerPoint(p)});if(!isGoalkeeper(p))rows.push({id,player:nameOf(p),side:p.side,primary:true,kind:e.responses.find(r=>r.player===p)?.kind||'ACTIVE_ACTION',intent:task||null,reason:'执行本槽已确认的球相关动作或现场响应'});continue;}
  const perf=v45Performance(e,p,'run'),stunned=false,intent=task||{id,kind:'SHAPE',purpose:'shape',target:from,shape:from,phaseSide:initialSide,reason:'无人控球时不预设争抢结果'};
  const activePress=e.responses.some(r=>r.player.side===p.side&&['PRESS','DOUBLE_PRESS'].includes(r.kind)),disabled=stunned||(!e.continuousShape&&(changed||intent.kind==='APPROACH'&&activePress));
  const runOpportunity=e.continuousShape?(defShiftIds.has(id)?'defensive-shift':attShiftIds.has(id)?'support-shift':null):id===paidRunnerId?'paid':skilledRunnerIds.has(id)?'skill':widthRunnerIds.has(id)?'width':defShiftIds.has(id)?'defensive-shift':attShiftIds.has(id)?'support-shift':null;
  if(!runOpportunity||disabled||(e.continuousShape&&!e.continuousShape.has(id))){stationary.push({id,...playerPoint(p)});rows.push({id,player:nameOf(p),side:p.side,primary:false,...intent,from,to:from,pathSteps:0,decision:'hold',runOpportunity:null,executionStatus:'held',taskCompleted:false,interrupted:true,interruptionReason:disabled?'本槽响应或球权变化':'没有本槽跑位资格或站位无需横移',reason:'本槽留在原位；'+(disabled?'响应或球权变化':'独立跑位受行动槽、技能或随球微调阈值约束')});continue;}
  const isShift=runOpportunity==='defensive-shift'||runOpportunity==='support-shift';
  const budget=disabled?0:runOpportunity==='width'||isShift?Math.min(1,perf.maxSteps):runOpportunity==='burst'?Math.min(2,perf.maxSteps):perf.maxSteps;
  actors.push({id,side:p.side,from,maxSteps:budget,...(e.continuousShape?{speed:runRate(perf)}:{}),intent:{...intent,shapeWeight:DECISION_CONFIG.duties.shapeWeight*((DECISION_CONFIG.shapeAdherence?.[p.side]??50)/50)*v446Response(p,e).strength}});
  rows.push({id,player:nameOf(p),side:p.side,primary:false,...intent,from,phaseSide:initialSide,kind:stunned?'STUN':intent.kind,confirmedKind:intent.kind,maxSteps:perf.maxSteps,executionBudget:budget,speed:perf.speed,runOpportunity,abilityUsedOnlyForExecution:true,decisionConfirmationCount:1,interrupted:false,interruptionReason:null});
 }
 const forbidden=[];if(!e.motion.owner&&e.type==='scramble')forbidden.push(e.start);
 const settlement=e.continuousShape?runShape(e,actors,stationary,cellOf):resolveTurnExecution({actors,stationary,forbidden,orderOffset:state.round*NORMAL_ACTIONS_PER_ROUND+e.actionSlot,maxIterations:4});
 for(const solved of settlement.movements){const p=byId.get(solved.id),row=rows.find(r=>r.id===solved.id),task=confirmed.get(solved.id)||solved.intent,steps=solved.pathSteps;
  if(solved.continuousRun)Object.assign(row,{continuousRun:solved.continuousRun,executionBudget:solved.maxSteps});
  Object.assign(row,{target:task.target,intentTarget:task.target,intentPath:solved.path,to:solved.to,pathSteps:steps,decision:steps?'move':'hold',executionStatus:row.interrupted?'interrupted':solved.status,taskCompleted:!row.interrupted&&solved.reached,executionOrder:solved.order,solverPass:solved.pass,reason:(task.reason||'本槽已确认意图')+'；'+(row.interrupted?row.interruptionReason:solved.reason),timeBudget:null,consumesResponseSlot:false});
  if(!steps)continue;
  const isShift=row.runOpportunity==='defensive-shift'||row.runOpportunity==='support-shift';
  if(row.runOpportunity==='paid'){e.v510PaidRunCount=1;e.trace.offballRunPolicy.paidRunner=solved.id;e.trace.offballRunPolicy.chargedSlots=1;}
  else if(row.runOpportunity==='skill'){p.v510RunRound=state.round;e.trace.offballRunPolicy.skillRunners.push(solved.id);}
  else if(row.runOpportunity==='width'||row.runOpportunity==='support-shift'){if(row.runOpportunity==='width')e.trace.offballRunPolicy.widthRunners.push(solved.id);e.trace.offballRunPolicy.ordinaryFreeRuns++;}
  else if(row.runOpportunity==='defensive-shift'){e.trace.offballRunPolicy.defensiveTeamRunners.push(solved.id);}
  const perf=v45Performance(e,p,'run'),m={player:nameOf(p),playerId:solved.id,duty:task.kind,from:solved.from,to:solved.to,path:solved.path,pathSteps:steps,maxSteps:row.executionBudget,speed:perf.speed,performance:perf,ordinaryOffBall:true,turnExecution:true,continuousShift:isShift||!!solved.continuousRun,...(solved.continuousRun?{continuousRun:solved.continuousRun}:{}),defensiveTeamRun:row.runOpportunity==='defensive-shift',defensiveBurst:row.runOpportunity==='burst',executionOrder:solved.order};e.trace.movements.push(m);p.tx=solved.to.x;p.ty=solved.to.y;p.reaction=DUTY_LABELS[task.kind]||task.kind;e.motion.tracks.set(p,{from:solved.from,to:solved.to,approach:solved.to,anchor:solved.to,moving:true,v45Path:solved.path});
 }
 e.trace.offballRunPolicy.defensiveTeamUsedAfter=e.trace.offballRunPolicy.defensiveTeamRunners.length;
 const afterSide=e.motion.owner?.side??initialSide,ball=e.motion.owner?playerPoint(e.motion.owner):e.end||e.start;
 e.trace.turnExecution={...settlement,confirmedUnit:'normal-action-slot',primaryResolvedFirst:true,decisionsConfirmedOnce:true,completionReassigned:false,renderTimeUsedForMovement:false};
 e.trace.teamMovement={policy:plan.policy,context:plan.context,defensiveContext:plan.defensiveContext,attackProtection:plan.attackProtection,responsibilities:plan.responsibilities||[],playersEvaluated:all.length,outfieldExpected:all.filter(p=>!isGoalkeeper(p)).length,outfieldEvaluated:rows.length,decisions:rows,ordinaryMovers:rows.filter(r=>!r.primary&&r.pathSteps>0).length,ordinaryHolders:rows.filter(r=>!r.primary&&!r.pathSteps).length,ballResponders:e.responses.length,durationBefore:e.duration,durationAfter:e.duration,postContactSide:afterSide,postContactBall:ball,preContactBall:e.start,postContactStart:0,assignmentAfterControl:false,gridPickupTasksDeferred:false,abilitiesOnlyExecute:true,oneDecisionPerActionSlot:true};
 e.trace.dutyMemory=plan.tasks.map(t=>({...t,lastExecution:rows.find(r=>r.id===t.id)?.executionStatus||'primary-response'}));
 e.trace.tasks.push(...plan.tasks.map(t=>({side:byId.get(t.id)?.side,duty:t.kind,target:t.target,selected:byId.has(t.id)?nameOf(byId.get(t.id)):t.id,reason:t.reason,source:'V4.33 confirmed before execution',assigned:true,arrived:false})));
 v430FitPresentation(e);
 for(const m of e.trace.movements.filter(m=>m.ordinaryOffBall&&m.pathSteps)){const p=byId.get(m.playerId);registerMotion(e,2,p,m.startTime,m.arrivalTime,m.continuousRun?'按时间与距离执行跑位':'按格结算后展示跑动');const clip={MARK:'mark_run',COVER:'cover_run',REST_DEFENCE:'cover_run',COUNTER:'support_run',CUT_LANE:'cut_lane_run',SUPPORT:'support_run',SUPPORT_WIDE:'wide_support_run',FORWARD_RUN:'forward_run'}[m.duty];if(clip)v4RunClip(e,clip,p,m.startTime,m.arrivalTime);}
}

function v416BakeFacts(e){
 const facts=[],add=(side,key,count=1)=>{if((side===0||side===1)&&count>0)facts.push({side,key,count});},r=e.result,rule=e.rules?.verdict,base=e.rules?.previousOutcome||r.outcome,side=e.side,other=1-side,owner=e.gridPickup?.owner||e.motion.owner;
 const previous=state.actionHistory.at(-1)?.scoreAfter||[0,0];for(let s=0;s<2;s++)add(s,'goals',Math.max(0,state.score[s]-previous[s]));
 const cancelled=!!rule&&['offside','second_touch','foul'].includes(rule.kind),noContact=r.aerialAttempt?.actualShot===false||r.preShotPoke===true;
 if(e.type==='shoot'){
  if(cancelled)add(side,'shotsCancelled');else if(!noContact){add(side,'shots');if(base==='blocked'||base==='aerial_defended')add(side,'shotsBlocked');else if(['goal','saved'].includes(base)||rule?.kind==='goal')add(side,'shotsOnTarget');else if(r.shotAim?.kind==='wide')add(side,'shotsWide');else if(r.shotAim?.kind==='high')add(side,'shotsHigh');else add(side,'shotsOther');}
  if(base==='saved'&&!cancelled){add(other,'saves');if(r.caught)add(other,'keeperCatches');}
  if(r.doubleSave&&!cancelled){const sequence=e.trace.highlight?.stagedSequence,second=sequence?.steps?.find((step,index)=>step.kind==='shot'&&index>0);if(second){const shooter=teams.flat().find(p=>v416PlayerId(p)===second.playerId);facts.push({side,key:'shots',count:1,origin:second.from,actor:shooter?nameOf(shooter):second.playerId});add(side,'shotsOnTarget');add(other,'saves');}}
 }
 if(e.type==='pass'&&!cancelled){if(r.clearanceKind)add(side,r.clearanceKind==='long'?'longClearances':'touchlineClearances');if(r.outletIntent==='long-pass')add(side,'targetedLongPasses');if(r.outletIntent==='long-kick')add(side,'areaLongKicks');if(r.outletIntent==='clearance'||r.clearanceKind==='touchline')add(side,'dangerClearances');if(r.tacticalIntent==='cross')add(side,'crosses');}
 if(e.type==='pass'&&r.restart?.kind!=='throw_in'&&!cancelled){add(side,'passAttempts');if(base==='complete'&&!r.passInterceptDeflected)add(side,'passesCompleted');if(r.passInterceptDeflected||base==='intercept'||owner?.side===other)add(other,'passInterceptions');}
 if(e.trace.highlight?.joint){const extra=Math.max(0,e.trace.highlight.joint.passes.length-(e.type==='pass'?1:0));add(side,'passAttempts',extra);add(side,'passesCompleted',extra);if(e.trace.highlight.joint.wallComplete){add(side,'wallPasses');add(side,'wallReturns');}}
 if(e.type==='carry'){add(side,'carryActions');if(r.moveIntent==='protect')add(side,'protectActions');if(r.moveIntent==='dribble'&&r.contactOccurred){add(side,'dribbleDuels');if(!cancelled&&base==='kept')add(side,'dribblesWon');if(rule?.kind==='foul'&&rule.offender?.side===other&&rule.victim===e.actor)add(side,'dribblesFouled');}}
 if(e.contact&&r.contactOccurred){const c=e.contact,defending=c.challenger.side;add(defending,'tackleDuels');add(defending,'tackleParticipants',[c.challenger,c.helper].filter(Boolean).length);if(!cancelled&&(e.v437TackleResult?.winner?.side===defending||e.trace.tackleOutcome?.success&&e.trace.tackleOutcome.winner===nameOf(c.challenger)||owner?.side===defending))add(defending,'tacklesWon');if(r.slide)add(defending,'slides');if(r.feint)add(c.carrier.side,'feints');if(c.helper)add(defending,'doublePresses');}
 const approachSides=new Set(e.responses.filter(q=>['PRESS','DOUBLE_PRESS'].includes(q.kind)).map(q=>q.player.side));for(const d of e.trace.teamMovement?.decisions||[])if(d.kind==='APPROACH'&&d.decision==='move')approachSides.add(d.side);for(const s of approachSides)add(s,'pressureActions');
 if(e.type==='scramble'){const participants=e.looseArrivals||[];for(const s of new Set(participants.map(a=>a.player.side)))add(s,'looseContests');if(r.winner)add(r.winner.side,'looseWins');}
 if(r.aerial?.mode==='header'){for(const s of new Set((r.aerialAttempt?.participants||[]).map(name=>teams.flat().find(p=>nameOf(p)===name)?.side).filter(s=>s===0||s===1)))add(s,'headerDuels');if(!cancelled&&(r.aerialAttempt?.actualShot||['aerial_defended','aerial_redirected'].includes(base))){const p=teams.flat().find(p=>nameOf(p)===r.aerialAttempt?.winner);if(p)add(p.side,'headerTouches');}}
 if(r.aerial?.mode==='volley'&&!cancelled)add(side,'volleys');if(e.type==='pass'&&r.headerLayoff&&!cancelled)add(side,'headerTouches');
 if(r.wallPhase==='first'&&e.type==='pass'&&!cancelled)add(side,'wallPasses');if(r.wallPhase==='return'&&base==='complete'&&r.winner===r.receiver&&!cancelled)add(side,'wallReturns');
 if(e.ballRoute?.bend&&!cancelled&&!noContact)add(side,'curvedBalls');
 const taken={throw_in:'throwInsTaken',goal_kick:'goalKicksTaken',corner:'cornersTaken',direct_free:'directFreeTaken',indirect_free:'indirectFreeTaken',penalty:'penaltiesTaken'}[r.restart?.kind];if(taken)add(side,taken);
 if(r.restart?.kind==='penalty'&&state.score[side]>previous[side])add(side,'penaltyGoals');
 if(rule){if(rule.kind==='out')add(e.rules.lastTouch?.side??other,'outs');if(rule.kind==='foul')add(rule.offender?.side??1-rule.side,'fouls');if(rule.kind==='offside')add(1-rule.side,'offsides');if(rule.kind==='second_touch')add(1-rule.side,'secondTouches');
  const awarded={throw_in:'throwInsAwarded',goal_kick:'goalKicksAwarded',corner:'cornersAwarded',direct_free:'directFreeAwarded',indirect_free:'indirectFreeAwarded',penalty:'penaltiesAwarded'}[rule.restart];if(awarded)add(rule.side,awarded);
 }
 const card=e.rules?.card;if(card){const s=rule?.offender?.side??1-rule.side;if(card.card==='yellow')add(s,'yellowCards');if(card.sentOff)add(s,'redCards');}
 return facts;
}

function v416ShowStatistics(){const dialog=document.getElementById('statistics-dialog');if(!dialog?.showModal)return;const data=countMatchStatistics(state.actionHistory,{rounds:TOTAL_ROUNDS,phase:state.phase});document.getElementById('statistics-summary').textContent=`${TOTAL_ROUNDS}回合 · 已用 ${data.normalEvents}/${TOTAL_ROUNDS*NORMAL_ACTIONS_PER_ROUND} 个主动行动槽（进攻付费跑位 ${data.paidOffballRuns} 次）· 进攻技能跑位 ${data.skillOffballRuns} 次 · 防守跑位 ${data.defensiveTeamRuns} 人次（瞬步 ${data.defensiveBursts} 次）· 三次行动后的双方阵型整理 ${data.formationRuns} 人次 · 连贯第二段 ${data.comboFollowEvents} 次 · 准备回合 ${state.preparationHistory?.length||0} 个 · 比分 ${state.score.join(' : ')} · 动画累计 ${Math.round(data.animationSeconds)} 秒`;
 function table(keys){const t=document.createElement('table'),head=document.createElement('thead'),tr=document.createElement('tr');for(const label of ['事件','我方','对手','合计']){const th=document.createElement('th');th.textContent=label;tr.append(th);}head.append(tr);t.append(head);const body=document.createElement('tbody');for(const key of keys){const row=document.createElement('tr');for(const value of [STAT_LABELS[key],data.teams[0][key],data.teams[1][key],data.totals[key]]){const td=document.createElement('td');td.textContent=value;row.append(td);}body.append(row);}t.append(body);return t;}
 const content=document.getElementById('statistics-content');content.replaceChildren(table(CORE_STATS));const more=document.createElement('details'),summary=document.createElement('summary');summary.textContent='更多事件与定位球执行统计';more.append(summary,table(Object.keys(STAT_LABELS).filter(k=>!CORE_STATS.includes(k))));content.append(more);const note=document.createElement('p');note.textContent='出界记在最后触球方；射偏可以同时计一次出界。抢断对抗按一次共同接触结算统计，参与人次另列。定位球获判与执行分开。';content.append(note);const movement=document.createElement('p');movement.textContent=`普通无球任务：移动 ${data.movement.moves} 次，保持位置 ${data.movement.holds} 次；所有任务均可查看云端完整比赛记录。`;content.append(movement);const heading=document.createElement('h3');heading.textContent='射门位置 · 双方统一向右进攻';const pitch=document.createElement('pre');pitch.style.cssText='font:14px/1.7 monospace;white-space:pre;overflow:auto;padding:16px;background:#08191d';const grid=data.shotLocations.totals;pitch.textContent='本方球门                中线                 对方球门 →\n'+'┌'+'────┬'.repeat(14)+'────┐\n'+grid.map((row,i)=>'│'+row.map(n=>String(n||'·').padStart(3)+' ').join('│')+'│'+(i===4?' 球门':'')+(i<8?'\n├'+'────┼'.repeat(14)+'────┤':'')).join('\n')+'\n└'+'────┴'.repeat(14)+'────┘';content.append(heading,pitch);const legend=document.createElement('p');legend.textContent='数字为本局实际有效射门次数，·为零；包含封堵与点球，取消射门和空中未触球不计。';content.append(legend);dialog.showModal();}
document.getElementById('show-statistics')?.addEventListener?.('click',v416ShowStatistics);document.getElementById('end-statistics')?.addEventListener?.('click',v416ShowStatistics);document.getElementById('close-statistics')?.addEventListener?.('click',()=>document.getElementById('statistics-dialog').close());
const v416Start=startMatchStage2;
function startMatchStage3(){if(state.phase!=='setup')return;state.matchRounds=TOTAL_ROUNDS;state.dutyMemory=[];v416Start();v416RefreshLengthControl();}


const v416Render=renderStage0;
function renderStage1(){v416Render();v416RefreshLengthControl();}
state.matchRounds=TOTAL_ROUNDS;v416RefreshLengthControl();

// V4.17: shared outcome model, actual movement costs and physical ricochets.
function v417ModelStage0(carrier,defenders){const ratings=p=>Object.fromEntries(['dribbling','control','strength','awareness','pressing'].map(k=>[k,effectiveRating(p,k)]));return tackleModel(ratings(carrier),defenders.map(ratings));}

const v417Contest=resolveContestStage1;

function nextFormRand(){state.formRandomState=((Math.imul((state.formRandomState??0x51f3a9d1)>>>0,1664525)+1013904223)>>>0);return state.formRandomState/4294967296;}
const v417TeamMovement=v410PlanTeamMovementStage3;
function v410PlanTeamMovementStage4(e){v417TeamMovement(e);if(e.result.restart?.kind!=='penalty')return;for(const m of e.trace.movements.filter(m=>m.ordinaryOffBall)){if(m.turnExecution)continue;const p=teams.flat().find(p=>nameOf(p)===m.player),perf=v45Performance(e,p,'run');m.startTime=e.releaseTime;if(m.segments)for(const segment of m.segments)segment.startTime+=e.releaseTime;m.arrivalTime+=e.releaseTime;if(m.arrivalTime>e.duration){m.interruptedAt=e.duration;const at=v45PointAt(e,p,e.duration);m.plannedTo=m.to;m.to=at;p.tx=at.x;p.ty=at.y;e.motion.tracks.get(p).to=at;}const decision=e.trace.teamMovement.decisions.find(d=>d.player===m.player);if(decision){decision.startTime=m.startTime;decision.arrivalTime=m.arrivalTime;decision.segments=m.segments;decision.to=m.to;}}
}
const v417Sample=samplePlayerMotionStage11;
function samplePlayerMotionStage12(e,p,time){if(e.result.restart?.kind==='penalty'&&v45Movement(e,p)?.ordinaryOffBall&&time<e.releaseTime){const sample=v417Sample(e,p,0);sample.point={...e.initialPositions.get(p)};sample.pose='stand';sample.activeAnimation=null;sample.clip=null;return sample;}return v417Sample(e,p,time);}
function deflectionSpotStage2(e,point,kind){
 const route=e.result.aerial?.incomingRoute||e.ballRoute,t=e.result.impactT??closestOnRoute(point,route).t,a=routePoint(route,Math.max(0,t-.01)),b=routePoint(route,Math.min(1,t+.01)),incoming={x:b.x-a.x,y:b.y-a.y};const speed=sampleBallRoute(route,e.result.impactFraction??routeTimeAtT(route,t)).speed;
 const roll=randomFor('反弹方向:'+kind,e),rangeRoll=randomFor('反弹距离:'+kind,e),model=deflectionVector({point,incoming,speed,kind,roll,rangeRoll});e.trace.deflections??=[];e.trace.deflections.push(model);return {...model.target};
}
const v417Pickup=v46FreezeAtPickupStage0;
function v46FreezeAtPickupStage1(e,pickup){const q=pickup.point;if(q.x<0||q.x>116.052631578947||q.y<0||q.y>80.3636363636364)return false;return v417Pickup(e,pickup);}

const v417Checks=checkCompletedEventStage4;
function checkCompletedEventStage5(e){const checks=v417Checks(e);checks.penaltyOrdinaryMovementAfterRelease=e.result.restart?.kind!=='penalty'||e.trace.movements.filter(m=>m.ordinaryOffBall).every(m=>m.startTime>=e.releaseTime);if(e.trace.sharedTackle){const x=e.trace.sharedTackle;checks.sharedTackleRollConsistent=(x.roll<x.carrierWin)===(x.winner===x.carrier);checks.sharedTackleOneDraw=e.trace.randomDraws.filter(d=>String(d.label||d.reason||'').startsWith('统一控球对抗')).length<=1;}e.trace.checks=checks;return checks;}


// V4.18 configuration boundary. Compatibility accessors retain the V4.17 engine.
let v418Settings;
function v418BindSettings(){
 v418Settings=bindPlayerSettings(state,change=>{if(change.key==='rounds'){TOTAL_ROUNDS=change.value;HALFTIME_ROUND=TOTAL_ROUNDS/2+1;}});
 state.configurationInitial=v418Settings.snapshot();state.configurationChanges=[];
 v418Settings.onChange(change=>state.configurationChanges.push({...change,round:state.round,actionSlot:state.actionsInRound+1,phase:state.phase}));
}
v418BindSettings();
const v418Start=startMatchStage3;
function startMatchStage4(){if(state.phase==='setup')state.configurationInitial=v418Settings.snapshot();return v418Start();}


const v418Begin=beginEventStage4;
function beginEventStage5(...args){const result=v418Begin(...args);if(state.event)state.event.configurationSettings=v418Settings.snapshot();return result;}

// V4.20: preference-only intentions, followed by the unchanged physical event engine.


function v419SceneStage0(actor,point=null){const players=v419Players();if(point){const p=players.find(p=>p.id===v416PlayerId(actor));Object.assign(p,point);}return {players,actorId:v416PlayerId(actor),round:state.round,totalRounds:TOTAL_ROUNDS,score:[...state.score],actionSlot:state.actionsInRound+1,orders:[...state.coachOrders],focus:[...state.focusLane],teamCoaching:validateCoaching(v446Coaching()),coachResponses:v446Responses(),pair:state.wallPair&&state.actionHistory.length<=state.wallPair.expires?{aId:v416PlayerId(state.wallPair.a),bId:v416PlayerId(state.wallPair.b),sourceEventId:state.wallPair.sourceEventId,sourcePoint:state.wallPair.sourcePoint,defenderFrom:state.wallPair.defenderFrom,defenderId:state.wallPair.defenderId}:null,previousDuties:state.dutyMemory||[],transitionContext:counterOpportunity(state.actionHistory,players,players.find(p=>p.id===v416PlayerId(actor))),justWonPossession:counterOpportunity(state.actionHistory,players,players.find(p=>p.id===v416PlayerId(actor))).active,history:state.actionHistory.slice(-10).map(h=>({actorId:(h.side??0)+'-'+(h.actorProfile?.number??teams[h.side]?.find(p=>nameOf(p)===h.actor)?.num),type:h.action,start:h.start,target:h.intendedTarget,moveIntent:h.moveIntent,retained:h.ballStateAfter?.carrier===h.actor}))};}

// A completed carry can decide the next charged intent immediately, using the same policy.
function v45ShotDecisionStage2(e){if(e.v419Continuation)return {selected:e.v419Continuation.selected.type==='shoot',reason:'到位后已按统一决策计算下一动作'};if(e.type!=='carry'||e.contact||e.result.outcome!=='kept'||!v45Movement(e,e.actor)?.pathSteps)return {selected:false,reason:'没有连续推进到位机会'};e.v419Continuation=v419Select(e.actor,e,playerPoint(e.actor));return {selected:e.v419Continuation.selected.type==='shoot',reason:'推进到位立即按偏好与局势选择下一动作',policyVersion:DECISION_CONFIG.version};}
// Relief kicks reuse the existing kick, actual flight/interception and whole-ball-out rules.
const v420ActualRoute=prepareActualBallRouteStage3;
function prepareActualBallRouteStage4(e){v420ActualRoute(e);if(e.type!=='pass'||!e.result.clearanceKind)return;const r=e.result,apex=r.clearanceKind==='long'?3.6:1.1;const make=()=>buildBallRoute(e.ballRoute.from,{...e.flightTarget,z:0},{kind:'clearance',apex,bend:0,speed:24,ratio:.83});e.ballRoute=make();for(let i=0;i<4&&e.ballRoute.length>maxPassRange(e.actor)+.001;i++){e.flightTarget=limitDistance(e.start,e.flightTarget,dist(e.start,e.flightTarget)*maxPassRange(e.actor)/e.ballRoute.length);e.ballRoute=make();}e.routeKind='clearance';e.v4Aerial=null;r.actualPathRange=Number(e.ballRoute.length.toFixed(2));r.actualRange=Number(dist(e.start,e.flightTarget).toFixed(2));e.rules.firstCross=firstWholeCrossing(e.ballRoute.table);e.trace.ballRoute.actual=routeSummary(e.ballRoute);e.trace.ballRoute.kind='clearance';e.trace.ballRoute.reason='先选择解围方向，按实际脚力与偏差执行；经过格子、拦截和出界按新球路判断';}

const v419Export=playerExportSnapshotStage2;
function playerExportSnapshotStage3(p){return {...v419Export(p),preferences:{...(p.preferences||defaultPreferences(p))}};}


for(const p of [...teams.flat(),...benches.flat()])v419Prefs(p);
const v419Formation=applyFormationStage1;function applyFormationStage2(i){state.v419NextIntent=null;v419Formation(i);for(const p of [...teams.flat(),...benches.flat()])v419Prefs(p);}
const teamCommands=createTeamCommands({state,presets:FORMATION_PRESETS,players:()=>teams[0],bench:()=>benches[0],apply:applyFormation,substitute:(b,i)=>swapWithBench(0,b,i,{preMatch:state.phase==='setup'}),record:()=>projectRecords.update()});
function setLane(value){if(!LANE_KEYS.includes(value))return false;
    state.focusLane[0] = value;if(!state.event)state.coachSlot=null;diagnostics.record('tactics-change',{lane:value});
    addLog(value==='balanced'?'我方进攻方向改为平衡，不对左右中路额外加权。':`我方主攻方向改为${LANE_LABELS[value]}，该路传球与前插会加分。`);
    return true;}
function setOrder(value){if(!COACH_STYLES.includes(value))return false;
    state.coachOrders[0] = value;if(!state.event)state.coachSlot=null;diagnostics.record('tactics-change',{order:value});
    addLog(`我方教练布置：${COACH_LABELS[value]}，球员按全队纪律响应，熟悉程度控制战术影响。`);
    return true;}
function setMorale(side,value){if(state.phase!=='setup'||![0,1].includes(side)||!['normal','losing_streak','winning_streak'].includes(value))return false;
 state.preMatchMoraleContext??=['normal','normal'];state.preMatchMoraleContext[side]=value;applyPreMatchContext([...teams[side],...benches[side]],value,nextFormRand);return true;}
function setObjective(value){if(state.phase!=='setup'||![null,0,1].includes(value))return false;state.mustNotLoseSide=value;return true;}
function setPreference(p,key,value){
 if(!teamCommands.editable()||![...teams.flat(),...benches.flat()].includes(p)||!PREFERENCE_KEYS.includes(key)||![-2,-1,0,1,2].includes(value))return false;
 p.preferences=validatePreferences({...p.preferences,[key]:value});state.v419NextIntent=null;state.coachSlot=null;projectRecords.update();return true;
}
if(!platform.headless&&!platform.canvasOnly)createFormationPanel({document,presets:FORMATION_PRESETS,state,players:()=>teams[0],benchPlayers:()=>benches[0],commands:teamCommands,abilityKeys:SKILL_KEYS,abilityLabels:SKILL_LABELS,preferenceKeys:PREFERENCE_KEYS,preferenceLabels:PREFERENCE_LABELS,getPreferences:p=>p.preferences||defaultPreferences(p)});

function v419PreferencesUI(){document.getElementById('v419-preferences')?.remove();const dialog=document.createElement('dialog');dialog.id='v419-preferences';dialog.style.cssText='width:min(840px,95vw);max-height:88vh;overflow:auto;background:#10251c;color:white;border:1px solid #426b54;border-radius:12px;padding:22px;font:15px/1.6 system-ui';const title=document.createElement('h2');title.textContent='球员八项五档偏好（−2～+2）与精神状态抗压';const note=document.createElement('p');note.textContent='全部倾向与纪律统一分五档（−2～+2）：「自主 / 服从」即个人五档纪律（决定听从全队战术概率），「谨慎 / 凶狠」决定站抢与放铲倾向。12项素质里的「精神（1–10）」决定逆风落后或连败时的状态掉档概率；状态五档（−2～+2）只修正执行成功率（每档±6%），绝不改变球员决策意图。';const moraleBar=document.createElement('div');moraleBar.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;background:#16382b;border:1px solid #3c6e57;border-radius:8px;padding:10px 12px;margin:10px 0';state.preMatchMoraleContext??=['normal','normal'];[0,1].forEach(side=>{const wrap=document.createElement('label');wrap.textContent=(side===0?'我方赛前境遇：':'对手赛前境遇：');const sel=document.createElement('select');sel.style.cssText='font:inherit;padding:6px;margin-left:6px';for(const [k,txt] of [['normal','平稳正常（默认全员 0 档开局）'],['losing_streak','遭遇连败阴影（按个人精神检定低迷/崩盘）'],['winning_streak','连胜士气高涨（按个人精神检定良好）']]){const o=document.createElement('option');o.value=k;o.textContent=txt;sel.append(o);}sel.value=state.preMatchMoraleContext[side];sel.disabled=state.phase!=='setup';sel.onchange=()=>{setMorale(side,sel.value);render();};wrap.append(sel);moraleBar.append(wrap);});const playerSelect=document.createElement('select');playerSelect.style.cssText='font:inherit;padding:10px;width:100%';const all=[...teams.flat(),...benches.flat()];function refreshOptions(){const cur=playerSelect.value||'0';playerSelect.replaceChildren();all.forEach((p,i)=>{const o=document.createElement('option');o.value=i;const fm=getFormMeta(p.formTier||0);o.textContent=`${p.side===0?'我方':'对手'} ${p.num}号 ${p.displayName||''}（${p.archetypeLabel||p.role} · 纪律${(p.preferences?.xObey??0)>0?'+'+p.preferences.xObey:p.preferences?.xObey??0} · 精神${p.mental} · 状态${fm.short}）`;playerSelect.append(o);});playerSelect.value=cur;}const summaryBox=document.createElement('p');summaryBox.style.cssText='background:#16382b;border:1px solid #3c6e57;border-radius:8px;padding:10px 12px;margin:12px 0;color:#d8ed91;font-size:14px';const fields=document.createElement('div');fields.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:14px 0';function render(){refreshOptions();fields.replaceChildren();const p=all[Number(playerSelect.value)||0],fm=getFormMeta(p.formTier||0);summaryBox.textContent=`${p.num}号 ${p.displayName||''} [${p.archetypeLabel||p.role} · €${p.marketValueM??30}M]｜精神 ${p.mental}/10 · 当前状态：${fm.label}（原因：${p.formReason||'正常'}）｜${p.personaSummary||''}`;for(const key of PREFERENCE_KEYS){const label=document.createElement('label');label.textContent=PREFERENCE_LABELS[key]+' ';const input=document.createElement('select');input.style.cssText='font:inherit;min-height:40px';const [lWord,rWord]=PREFERENCE_LABELS[key].split(' / ');for(const v of [-2,-1,0,1,2]){const o=document.createElement('option');o.value=v;o.textContent=(v>0?'+'+v:v)+' '+({[-2]:'很偏'+lWord,[-1]:'偏'+lWord,[0]:'平衡',[1]:'偏'+rWord,[2]:'很偏'+rWord}[v]);input.append(o);}input.value=v419Prefs(p)[key];input.disabled=!['setup','halftime'].includes(state.phase);input.onchange=()=>{setPreference(p,key,Number(input.value));render();};label.append(input);fields.append(label);}}playerSelect.onchange=render;const close=document.createElement('button');close.textContent='返回游戏';close.style.cssText='padding:12px 22px;font:inherit';close.onclick=()=>dialog.close();dialog.append(title,note,moraleBar,playerSelect,summaryBox,fields,close);document.body.append(dialog);render();dialog.showModal();}
document.getElementById('show-preferences')?.addEventListener('click',v419PreferencesUI);

// Remove legacy ability leakage in voluntary tackles, response assignment and restart choices.
function v413TackleChoiceStage3(e,p){const from=e.initialPositions.get(p),ball=e.initialPositions.get(e.actor),prefs=v419Prefs(p),coach=v446Response(p,e),press=clamp(prefs.press+(coach.order==='attack'?coach.strength:0),-2,2),danger=clamp(1-dist(ball,{x:goalX(1-p.side),y:40.1818181818182})/45,0,1),behind=teams[p.side].filter(q=>q!==p&&!isGoalkeeper(q)&&attackDir(e.side)*(playerPoint(q).x-from.x)>0).length,exposure=behind?0:7,weight=(.7+danger)*preferenceMultiplier(press,DECISION_CONFIG)*roleDecisionFactor(p,'defence'),probability=weight/(weight+1+exposure*.12),roll=randomFor('抢断意愿:'+nameOf(p),e),eligible=!false;return {player:nameOf(p),eligible,selected:eligible&&roll<probability,utility:probability-roll,probability,roll,preference:press,exposure,abilityUsed:false,reason:eligible?'按局势、施压偏好与教练选择是否上抢；触球条件和胜负交执行层':'硬直中禁止主动上抢'};}
function taskResponseScoreStage2(p,kind,target,e,need=0){if(false)return -100000;const prefs=v419Prefs(p),key=['PRESS','DOUBLE_PRESS','SECOND_BALL'].includes(kind)?'press':['SUPPORT','RECEIVE'].includes(kind)?'support':kind==='FORWARD_RUN'?'forwardRun':'cover',distance=dist(playerPoint(p),target),coach=v446Response(p,e).order==='attack'&&['PRESS','BLOCK','COVER'].includes(kind)?v446Response(p,e).strength:0;return -distance+Math.log(preferenceMultiplier(clamp(prefs[key]+coach,-2,2),DECISION_CONFIG))*8+need+randomFor('响应几何抽选:'+nameOf(p)+':'+kind,e)*2;}
function v415RestartActionStage2(restart){const rules=v415Rules(),side=restart.side,available=teams[side].filter(p=>!false),pool=available.length?available:teams[side];const outfield=pool.filter(p=>!isGoalkeeper(p)),restartPool=restart.kind==='goal_kick'?pool:(outfield.length?outfield:teams[side].filter(p=>!isGoalkeeper(p)));const key=restart.kind==='penalty'?'shoot':'pass',taker=restartPool.slice().sort((a,b)=>{if(restart.v434Taker){if(v416PlayerId(a)===restart.v434Taker)return -1;if(v416PlayerId(b)===restart.v434Taker)return 1;}if(restart.kind==='goal_kick'&&isGoalkeeper(a)!==isGoalkeeper(b))return isGoalkeeper(a)?-1:1;return (v419Prefs(b)[key]-v419Prefs(a)[key])*10+dist(playerPoint(a),restart.point)-dist(playerPoint(b),restart.point);})[0],before=snapshotAllPositions(),setup=restart.v529Staged?[]:v415SetupRestart(restart,taker);if(restart.v529Staged){setPossession(taker);state.ball.x=state.ball.tx=restart.point.x;state.ball.y=state.ball.ty=restart.point.y;state.ballZ=restart.kind==='throw_in'?2.05:0;}rules.pending=null;rules.ballState='live';rules.restartCounts[restart.kind]=(rules.restartCounts[restart.kind]||0)+1;rules.secondTouch=null;rules.indirect=null;
 const point=restart.point,goal={x:goalX(side),y:40.1818181818182},direct=restart.kind==='penalty'||restart.kind==='direct_free'&&dist(point,goal)<29&&Math.abs(point.y-40.1818181818182)<20&&randomFor('任意球直接射门倾向')<.25*DECISION_CONFIG.preferenceMultipliers[v419Prefs(taker).shoot];let type=direct?'shoot':'pass',target=direct?goal:null,result={restart:{...restart,setup,positionsBeforeSetup:before}};
 if(type==='pass'){
  const mates=teams[side].filter(p=>p!==taker),enemies=teams[1-side].filter(p=>!isGoalkeeper(p)).map(playerPoint);
  if(restart.kind==='goal_kick'){
   const direction=attackDir(side),range=maxPassRange(taker),coach=v446Response(taker),style=coach.order||'attack',prefs=v419Prefs(taker);
   const countNear=(at,points,radius)=>points.filter(p=>cellDistance(cellOf(p),cellOf(at))<=radius).length;
   const candidates=mates.map(p=>{
    const at=playerPoint(p),length=dist(point,at),progress=direction*(at.x-point.x),isLong=restart.rearOutletIds?.includes(v416PlayerId(p))?false:length>=26;
    const transit=geometryTransitRisk(point,at,enemies,{loft:isLong,config:DECISION_CONFIG}).risk;
    const blocked=isLong?0:geometryLine(point,at,enemies,2.6).length,nearEnemies=countNear(at,enemies,1),tightEnemies=enemies.filter(e=>dist(e,at)<=8.5).length;
    const openLong=isLong&&nearEnemies<=1,safeShort=!isLong&&rearThirdClear(side)&&restart.rearOutletIds?.includes(v416PlayerId(p))&&restartOutletSafe(side,point,at)&&!blocked&&nearEnemies===0&&tightEnemies===0&&transit<.18;
    const styleBonus=style==='possession'?(!isLong&&safeShort?8*coach.strength:-2*coach.strength):style==='counter'?(isLong&&progress>=26?4.5*coach.strength:-3*coach.strength):style==='wing'&&(isLong&&Math.abs(at.y-40.1818181818182)>=16)?4*coach.strength:0;
    const utility=18+Math.min(44,progress)*(isLong?.26:.25)-length*(isLong?.13:.14)-blocked*15-transit*(isLong?4:14)-nearEnemies*(isLong?7:13)-tightEnemies*(isLong?3:6)+(openLong?2.5:0)+(safeShort?6.5:0)+styleBonus+(!isLong?prefs.pass*1.5-prefs.risk:prefs.risk*1.5+prefs.pass*.5);
    return {kind:'long-pass',p,at,length,nearEnemies,isLong,safeShort,utility};
   }).filter(row=>(row.isLong||row.safeShort)&&row.length>2&&row.length<=range+.01&&direction*(row.at.x-point.x)>=-2);
   for(const columns of [7,8,9,10,11,12])for(const row of [2,4,6,8,10]){
    const column=clamp(cellOf(point).col+direction*columns,0,PITCH_COLS-1),at=cellPoint(column,row),length=dist(point,at);
    if(length<34||length>range+.01)continue;
    const friends=countNear(at,mates.map(playerPoint),2),foes=countNear(at,enemies,2);
    candidates.push({kind:'long-kick',at,length,utility:11+Math.min(48,direction*(at.x-point.x))*.18+Math.min(2,friends)*4.5-Math.min(3,foes)*4.5+(style==='counter'?7*coach.strength:style==='possession'?-7*coach.strength:0)+prefs.risk*1.5-prefs.pass*.5});
   }
   const groups=[['short',candidates.filter(c=>c.kind==='long-pass'&&!c.isLong)],['long-pass',candidates.filter(c=>c.kind==='long-pass'&&c.isLong)],['long-kick',candidates.filter(c=>c.kind==='long-kick')]].filter(([,items])=>items.length).map(([kind,items])=>({kind,items,utility:Math.max(...items.map(x=>x.utility))}));
   const group=v531Weighted(groups,'球门球出球方式',9),chosen=group?v531Weighted(group.items,'球门球目标',7):null;
   if(!chosen||chosen.kind==='long-kick'){
    target=chosen?.at||highRestartTarget(side,point,range);result={...result,mode:'feet',clearanceKind:'long',outletIntent:'long-kick',deliveryKind:'clearance',restartChoice:{kind:'long-kick',utility:chosen?.utility??null,plannedDistance:dist(point,target),alternatives:groups.map(g=>({kind:g.kind,utility:g.utility}))}};
   }else{
    const receiver=chosen?.p||mates[0],isLong=chosen?.isLong??(dist(point,playerPoint(receiver))>=26);target=playerPoint(receiver);
    result={...result,receiver,receiveSpot:target,mode:'feet',secureOutlet:!isLong,...(isLong?{loft:true,deliveryKind:'long-pass',aerialMode:'receive'}:{}),outletIntent:isLong?'long-pass':'short-pass',restartChoice:{kind:isLong?'long-pass':'short-pass',utility:chosen?.utility??null,plannedDistance:chosen?.length??dist(point,target),nearEnemies:chosen?.nearEnemies??null,alternatives:groups.map(g=>({kind:g.kind,utility:g.utility}))}};
   }
  }else{
   const coach=v446Response(taker),prefs=v419Prefs(taker),options=mates.map(p=>{const at=playerPoint(p),distance=dist(at,point),box=geometryLocation(at,side).depth<=DECISION_CONFIG.loft.maxGoalDepth&&Math.abs(at.y-40.1818181818182)<=DECISION_CONFIG.loft.maxOffset&&distance>=13,category=restart.kind==='corner'?(box?'cross':distance<24?'short':'other'):(distance<24?'short':'long');let utility=attackDir(side)*(p.tx-point.x)*.35-geometryLine(point,at,enemies).length*(category==='cross'?4:12)-Math.abs(distance-(restart.kind==='corner'?20:15))*.5;utility+=(category==='cross'?10+prefs.risk*2:category==='short'?prefs.pass*2:0);if(coach.order==='wing'&&category==='cross')utility+=5*coach.strength;if(coach.order==='possession'&&category==='short')utility+=5*coach.strength;return {p,at,utility,category};}).filter(x=>dist(x.at,point)>2&&dist(x.at,point)<=maxPassRange(taker)+.01);
   const corner=restart.kind==='corner',deepFree=restart.kind==='direct_free'&&attackDir(side)*(point.x-FIELD_L/2)<0;
   if(corner||deepFree){
    const legal=options.filter(o=>o.category==='short'?restartOutletSafe(side,point,o.at):corner?o.category==='cross':attackDir(side)*(o.at.x-point.x)>8);
    options.splice(0,options.length,...legal);
   }
   const tactic=restart.cornerPlan?.tactic;
   const preferred=options.filter(o=>o.category===(tactic==='短角球'?'short':'cross'));
   if(tactic&&preferred.length)options.splice(0,options.length,...preferred);
   const groups=[...new Set(options.map(o=>o.category))].map(category=>({category,items:options.filter(o=>o.category===category),utility:Math.max(...options.filter(o=>o.category===category).map(o=>o.utility))})),group=v531Weighted(groups,'定位球出球方式',9),selected=group?v531Weighted(group.items,'定位球传球目标',7):null;
   if(!selected&&(deepFree||corner)){
    target=corner?limitDistance(point,{x:goalX(side)-attackDir(side)*10,y:FIELD_W/2},maxPassRange(taker)*.93):highRestartTarget(side,point,maxPassRange(taker));
    result={...result,clearanceKind:'long',deliveryKind:'clearance',mode:'feet',restartChoice:{kind:corner?'cross':'long',alternatives:[]}};
   }else{
   const receiver=selected?.p||mates[0];target=playerPoint(receiver);result={...result,receiver,receiveSpot:target,mode:'feet',restartChoice:{kind:selected?.category||'short',utility:selected?.utility??null,alternatives:groups.map(g=>({kind:g.category,utility:g.utility}))}};
   if((corner||deepFree)&&selected?.category==='short')result.secureOutlet=true;
   if(deepFree&&selected?.category==='long'){result.loft=true;result.deliveryKind='long-pass';result.aerialMode='receive';}
   if(corner&&selected?.category==='cross'){result.loft=true;result.aerialMode='header';}
   }
   if(corner&&result.restartChoice.kind==='cross'&&result.restart.cornerPlan)result.restart.cornerPlan={...result.restart.cornerPlan,tactic:'直接开入禁区'};
  }
 }
 beginEvent({side,actor:taker,type,target,result,description:nameOf(taker)+'执行'+RESTART_NAMES[restart.kind],decision:{type:'restart',kind:restart.kind,policyVersion:DECISION_CONFIG.version,reason:restart.reason,automaticLegalSetup:true,usesNormalActionSlot:true,abilitiesAffectChoice:false}});if(state.event){state.event.trace.restartSetup=setup;state.event.rules.restart=result.restart;}
}

// V4.21 pass contract shared by normal, wall-return and restart entry points.
// Capture before flight, offside, route responses or random execution error are calculated.
const v421Begin=beginEventStage5;
function beginEventStage6(spec){
 if(spec.type!=='pass'||v415Rules().ballState==='dead'&&!spec.result?.restart)return v421Begin(spec);
 const r={...spec.result,receiveSpot:spec.result?.receiveSpot?{...spec.result.receiveSpot}:undefined},receiver=r.receiver,kind=r.clearanceKind?'clearance':r.mode==='space'?'space':'feet';
 let target={...spec.target},requested={...spec.target};
 if(kind==='feet'){
  if(!receiver||!teams[spec.side].includes(receiver)||receiver===spec.actor){
   state.v419NextIntent=null;
   const selection=spec.decision?.draws?{...chooseIntent(v419Scene(spec.actor),DECISION_CONFIG,spec.decision.draws),sceneKey:JSON.stringify(v419Scene(spec.actor))}:v419Select(spec.actor);
   return v419StartIntent(spec.actor,selection);
  }
  target={...playerPoint(receiver)};r.receiveSpot={...target};
 }
 const passIntent={policy:'v421-current-receiver',kind,receiverId:receiver?v416PlayerId(receiver):null,
  receiverAtCommit:receiver?{...playerPoint(receiver)}:null,requestedTarget:requested,target:{...target},
  correctedBeforeFlight:dist(requested,target)>.001,committedEvent:state.actionHistory.length+1,
  frozenBeforeExecution:true};
 return v421Begin({...spec,target,result:r,decision:{...spec.decision,passIntent}});
}
const v421Check=checkCompletedEventStage5;
function checkCompletedEventStage6(e){
 const checks=v421Check(e),p=e.decision?.passIntent;
 if(p){checks.feetTargetMatchesCurrentReceiver=p.kind!=='feet'||!p.receiverId||dist(p.target,p.receiverAtCommit)<.001;
  checks.passTargetFrozenBeforeFlight=p.frozenBeforeExecution;
 }
 e.trace.checks=checks;return checks;
}

// V4.22 hard ownership boundary. All changes below concern keeper possession or a new controller.
const v422Begin=beginEventStage6;
function beginEventStage7(spec){
 // A stale actor cannot issue a possession action after another player has taken control.
 if(['pass','carry','shoot'].includes(spec.type)&&!spec.result?.restart&&!spec.result?.aerial&&state.carrier&&spec.actor!==state.carrier)return chooseAutoAction(state.carrier.side);
 if(isGoalkeeper(spec.actor)&&spec.type==='carry'&&state.carrier!==spec.actor)return chooseAutoAction(state.carrier?.side??state.nextSide);
 const held=isGoalkeeper(spec.actor)&&state.carrier===spec.actor;
 if(held&&spec.type!=='pass'){
  state.v419NextIntent=null;state.pendingShot=null;
  const scene=v419Scene(spec.actor),draws=spec.decision?.draws;
  return v419StartIntent(spec.actor,draws?{...chooseIntent(scene,DECISION_CONFIG,draws),sceneKey:JSON.stringify(scene)}:v419Select(spec.actor));
 }
 return v422Begin(spec);
}
const v422Recovery=planControlRecoveryStage2;

const v422Sample=samplePlayerMotionStage12;
function v422StopLateLooseChases(e){
 if(continuousPitch||e.type!=='scramble'||e.v422StoppedChases||!e.motion?.owner||e.rules?.verdict)return;
 e.v422StoppedChases=new Map();
 const at=e.impactTime,owner=e.motion.owner,ownerRoot=e.v422KeeperHold?.root||playerPoint(owner);
 const reserved=new Set([v45CellKey(cellOf(ownerRoot)),...e.trace.movements.filter(m=>!m.ordinaryOffBall&&(m.arrivalTime??0)<=at).map(m=>v45CellKey(cellOf(m.to)))]);
 for(const movement of e.trace.movements.filter(m=>!m.ordinaryOffBall)){
  const p=teams.flat().find(p=>nameOf(p)===movement.player),a=e.looseArrivals?.find(a=>a.player===p),path=a?.path||movement.path;
  if(!p||p===owner||!path?.length||(a?.arrivalTime??movement.arrivalTime??0)<=at)continue;
  let stopAt=at,root=pathPosition(path,Math.max(0,at-(movement.startTime||0)),v45Performance(e,p).playbackSpeed),key=v45CellKey(cellOf(root)),blocked=false;
  if(reserved.has(key)){
   // A shared contest cell is transient. A later arrival waits on its existing
   // approach path instead of entering an occupied final cell or teleporting out.
   const prior=path.map((q,i)=>({q,i,length:pathLength(path.slice(0,i+1))})).filter(x=>x.length<=v45Performance(e,p).playbackSpeed*at&&!reserved.has(v45CellKey(cellOf(x.q)))).at(-1);
   if(!prior)continue;root={...prior.q};key=v45CellKey(cellOf(root));stopAt=prior.length/v45Performance(e,p).playbackSpeed;blocked=true;
  }
  reserved.add(key);
  const m=v45Movement(e,p),track=e.motion.tracks.get(p);
  e.v422StoppedChases.set(p,{time:stopAt,root:{...root}});p.tx=root.x;p.ty=root.y;
  // Truncate the existing path at its actual control-time point: no snap, reroll,
  // extra step, keeper escape or movement toward the now-controlled loose ball.
  let remain=v45Performance(e,p).playbackSpeed*stopAt;const prefix=[{...path[0]}];
  for(let i=1;i<path.length;i++){const length=dist(path[i-1],path[i]);if(remain<length)break;prefix.push({...path[i]});remain-=length;}
  if(dist(prefix.at(-1),root)>.001)prefix.push({...root});
  if(m){m.to={...root};m.path=prefix;m.arrivalTime=stopAt;m.contactSteps=0;m.returnSteps=0;m.recoverySteps=0;m.interruptedAt=stopAt;m.looseChaseCancelledAt=at;}
  if(track){track.to={...root};track.anchor={...root};}
  if(a){a.path=prefix;a.final={...root};a.anchor={...root};a.arrivalTime=stopAt;}
  (e.trace.cancelledLooseChases??=[]).push({player:nameOf(p),controlAt:at,stoppedAt:stopAt,blockedByOccupiedCell:blocked,root:{...root},reason:blocked?'争球格已占用，在原接近路径等待；实际控球后取消旧追球':'实际已有人控球，终止尚未到达的旧松球追逐；下一正常行动重新判断'});
 }
}
function v422HoldKeeper(e){
 const p=e.gridPickup?.owner||e.motion?.owner;
 if(!p||!isGoalkeeper(p)||p===e.motion.initialCarrier||e.rules?.verdict||e.v422KeeperHold)return;
 const time=e.gridPickup?.time??e.impactTime,root=e.gridPickup?.frozenRoots.get(p)?.from||v422Sample(e,p,time).point;
 const hands=!(e.type==='pass'&&e.side===p.side)&&inGridPenaltyArea(p.side,root);
 e.v422KeeperHold={player:p,time,root:{...root},hands};p.tx=root.x;p.ty=root.y;
 const m=v45Movement(e,p),track=e.motion.tracks.get(p);
 if(m){m.to={...root};m.recoverySteps=0;m.keeperHoldAt=time;if(m.path?.length>1)m.path[m.path.length-1]={...root};}
 if(track){track.to={...root};track.anchor={...root};}
 if(e.gridPickup){e.gridPickup.ownerDribble=null;const roots=e.gridPickup.frozenRoots.get(p);roots.from={...root};roots.to={...root};e.gridPickup.finalBall=v46ControlBall(root,p.side);}
 e.motion.recoveryDribble=null;e.motion.flowReceive=false;e.motion.bufferRoot={...root};
 e.trace.keeperHold={player:nameOf(p),side:p.side,time,root:{...root},hands,heldUntilActionEnds:true};
 // Remove only post-control dribble clips for this keeper; catching and pre-control approach remain.
 for(const a of e.trace.animations)if(a.player===nameOf(p)&&[1,8,21,49,51].includes(a.id))a.duration=Math.max(0,Math.min(a.duration,time-a.start));
}
function samplePlayerMotionStage13(e,p,time){
 const sample=v422Sample(e,p,time),hold=e.v422KeeperHold,stop=e.v422StoppedChases?.get(p);
 if(stop&&time>=stop.time){sample.point={...stop.root};sample.activeAnimation=null;sample.pose=quickLoosePose(false,false,isGoalkeeper(p));sample.clip=null;}
 if(hold?.player===p&&time>=hold.time){const inHands=hold.hands!==false;sample.point={...hold.root};sample.activeAnimation=inHands?14:4;sample.pose=quickLoosePose(false,true,inHands);sample.clip=null;}
 if(e.motion?.initialCarrier===p&&isGoalkeeper(p)&&e.type==='pass'&&time<(e.releaseTime??0))sample.point={...e.initialPositions.get(p)};
 return sample;
}
const v422Team=v410PlanTeamMovementStage4;
function v410PlanTeamMovementStage5(e){v423HoldLoose(e);v422HoldKeeper(e);v422StopLateLooseChases(e);return v422Team(e);}
function v422ClearOldIntent(){state.v419NextIntent=null;state.pendingShot=null;state.wallPair=null;state.dutyMemory=[];state.v47Carryovers=[];}
function v422PossessionBoundary(){
 const side=state.carrier?.side??null;
 if(state.v422DecisionSide!==side){
  // A combination can complete the first pass of the NEW possession
  // before the slot planner has observed the transition. Preserve only
  // the new receiver's confirmed read, never the old side's plans.
  const next=state.v419NextIntent;
  v422ClearOldIntent();
  if(continuousPitch&&next?.selection?.readBy&&next.actor===state.carrier&&next.selection.readBy===side*100+next.actor.num)state.v419NextIntent=next;
  state.v422Epoch=(state.v422Epoch||0)+1;state.v422DecisionSide=side;}
 return side;
}


const v422Scene=v419SceneStage0;
function v419SceneStage1(...args){
 const scene=v422Scene(...args),actor=args[0],prior=state.actionHistory.at(-1),vacatedGaps=[];
 if(prior?.action==='carry'&&!prior.postSeriesFormation?.completed&&prior.side===actor.side&&state.carrier?.side===actor.side&&prior.positionsBefore?.[1-actor.side]&&prior.positionsAfter?.[1-actor.side]){
  const before=prior.positionsBefore[1-actor.side],after=prior.positionsAfter[1-actor.side],occupied=new Set(teams[1-actor.side].map(p=>v45CellKey(cellOf(playerPoint(p))))),carrierEnd=prior.intendedTarget||prior.start;
  for(const row of before){const next=after.find(q=>q.num===row.num);if(!next)continue;const oldCell=cellOf(row),newCell=cellOf(next),key=v45CellKey(oldCell);
   if(key===v45CellKey(newCell)||occupied.has(key)||dist(next,carrierEnd)>=dist(row,carrierEnd)-.1||dist(row,carrierEnd)>25)continue;
   vacatedGaps.push({defenderId:(1-actor.side)+'-'+row.num,point:cellPoint(oldCell.col,oldCell.row),before:{x:row.x,y:row.y},after:{x:next.x,y:next.y}});
  }
 }
 return {...scene,possessionEpoch:state.v422Epoch||0,vacatedGaps};
}
// A settled-ground pickup is discovered after ordinary movement was baked. Stop its old
// carryovers at the existing contact boundary and decide fresh tasks, without granting
// more metres, more time or an extra action slot.
const v422Prepare=prepareEventMotionStage11;
function prepareEventMotionStage12(e){
 v422Prepare(e);v423HoldLoose(e);v422HoldKeeper(e);
 if(e.type==='scramble'&&e.motion.owner&&!e.gridPickup&&!e.rules?.verdict)v46FreezeAtPickup(e,{owner:e.motion.owner,point:{...e.result.impactPoint},time:e.impactTime,cushion:.06,settleTimes:new Map(),cause:'loose-controlled-in-place'});
 const owner=e.gridPickup?.owner||e.motion.owner,initial=e.motion.initialCarrier;
 if(!owner||e.rules?.verdict||e.result.outcome==='goal'||e.result.outcome==='aerial_pending')return;
 const controlAt=e.gridPickup?.time??e.impactTime,changed=!initial||owner.side!==initial.side;
 e.trace.possessionEpoch={fromSide:initial?.side??null,toSide:owner.side,owner:nameOf(owner),controlAt,changed,decisionAfterControl:true};
 if(!changed)return;
 if(e.gridPickup){
  e.gridPickup.carryovers=[];e.trace.gridControl.continueResponders=[];
  e.trace.ownershipTaskHistory={cancelledAt:controlAt,oldPhase:initial?.side??null,newPhase:owner.side,decisionDeferredUntilNextActionSlot:true,noSecondAssignment:true};
  e.trace.teamMovement.postContactSide=owner.side;e.trace.teamMovement.postContactBall={...playerPoint(owner)};
 }

}

const v422Checks=checkCompletedEventStage6;
function checkCompletedEventStage7(e){const c=v422Checks(e),epoch=e.trace.possessionEpoch;
 c.keeperPassOnly=!(isGoalkeeper(e.actor)&&e.motion.initialCarrier===e.actor)||e.type==='pass';
 c.keeperNoPostControlCarry=!e.gridPickup?.ownerDribble||!isGoalkeeper(e.gridPickup.owner);
 if(e.v422KeeperHold){const h=e.v422KeeperHold;c.keeperHeldRootStable=Array.from({length:9},(_,i)=>h.time+(e.duration-h.time)*i/8).every(t=>dist(samplePlayerMotion(e,h.player,t).point,h.root)<.001)&&dist(playerPoint(h.player),h.root)<.001;}
 c.ownershipTasksUseActualSide=!epoch?.changed||!!e.rules?.verdict||e.trace.teamMovement.postContactSide===epoch.toSide;
 c.ownershipNoOldCarryovers=!epoch?.changed||!e.gridPickup||!e.gridPickup.carryovers?.length;
 e.trace.checks=c;return c;
}

// V4.23: loose control is an endpoint; high delivery is a normal pass, not a forced aerial shot.
function v423HighMiddle(e,p){return e.type==='pass'&&(e.result.loft||e.result.clearanceKind==='long')&&p.t>DECISION_CONFIG.delivery.middleStart&&p.t<DECISION_CONFIG.delivery.middleEnd&&p.z>1.35;}
function v423HoldLoose(e){
 if(e.type!=='scramble'||!e.motion?.owner||e.rules?.verdict||e.v423LooseHold)return;
 const owner=e.motion.owner,a=e.looseArrivals?.find(a=>a.player===owner),root={...(a?.anchor||e.motion.tracks.get(owner).anchor)},at=e.impactTime,m=v45Movement(e,owner),track=e.motion.tracks.get(owner);
 // A contact offset can straddle a cell boundary into the stationary goalkeeper's cell.
 // Keep the control root inside the ball's acquired cell before holding it, never auto-exit afterwards.
 const contactCell=cellOf(e.result.impactPoint||e.start),mid=cellPoint(contactCell.col,contactCell.row);
 if(!continuousPitch&&teams.flat().some(p=>p!==owner&&v46CellEqual(playerPoint(p),root))&&!v46CellEqual(root,mid)){
  root.x=clamp(root.x,mid.x-CELL_X/2+.05,mid.x+CELL_X/2-.05);root.y=clamp(root.y,mid.y-CELL_Y/2+.05,mid.y+CELL_Y/2-.05);
  e.trace.looseRootCellCorrection={ballCell:contactCell,root:{...root},reason:'contact offset crossed into an occupied neighbour cell'};
 }

 e.v423LooseHold={owner,root,time:at};owner.tx=root.x;owner.ty=root.y;
 if(m){m.to={...root};m.recoverySteps=0;m.returnSteps=0;m.looseHoldAt=at;}
 if(track){track.to={...root};track.anchor={...root};}
 e.motion.recoveryDribble=null;e.motion.flowReceive=false;e.motion.bufferRoot={...root};e.motion.bufferEnd=Math.min(e.duration,at+.06);e.trace.postControl=null;
 e.trace.looseControl={player:nameOf(owner),time:at,root:{...root},automaticExit:false,nextAction:'normal charged choice at control root'};
}
const v423Sample=samplePlayerMotionStage13;
function samplePlayerMotionStage14(e,p,t){const sample=v423Sample(e,p,t),h=e.v423LooseHold;if(h?.owner===p&&t>=h.time&&!e.gridPickup){sample.point={...h.root};sample.pose=quickLoosePose(false,true,isGoalkeeper(p));sample.activeAnimation=isGoalkeeper(p)?14:4;sample.clip=null;}return sample;}
const v423Route=prepareActualBallRouteStage4;
function prepareActualBallRouteStage5(e){
 v423Route(e);if(e.type!=='pass'||!e.result.deliveryKind||e.result.clearanceKind)return;
 const make=()=>buildBallRoute(e.ballRoute.from,{...e.flightTarget,z:0},{kind:'loft',apex:DECISION_CONFIG.delivery.apex,bend:0,speed:23,ratio:.82});
 e.ballRoute=make();for(let i=0;i<5&&e.ballRoute.length>maxPassRange(e.actor)+.001;i++){e.flightTarget=limitDistance(e.start,e.flightTarget,dist(e.start,e.flightTarget)*maxPassRange(e.actor)/e.ballRoute.length);e.ballRoute=make();}
 e.routeKind='loft';e.v4Aerial=null;e.result.actualPathRange=Number(e.ballRoute.length.toFixed(2));e.result.actualRange=Number(dist(e.start,e.flightTarget).toFixed(2));
 e.rules.firstCross=firstWholeCrossing(e.ballRoute.table);e.trace.ballRoute.actual=routeSummary(e.ballRoute);e.trace.ballRoute.kind='loft';e.trace.ballRoute.reason='正常高球越过中段，按真实落点与到达窗口处理接应，保留脚力和偏差';
 e.trace.highDelivery={kind:e.result.deliveryKind,intendedTarget:{...e.target},actualTarget:{...e.flightTarget},middleStart:DECISION_CONFIG.delivery.middleStart,middleEnd:DECISION_CONFIG.delivery.middleEnd,midflightGroundInterception:false,landingContest:true};
}


const v423Checks=checkCompletedEventStage7;
function checkCompletedEventStage8(e){const c=v423Checks(e),h=e.v423LooseHold;
 c.looseNoAutomaticCarry=!h||(!e.motion.recoveryDribble&&!e.gridPickup?.ownerDribble&&dist(playerPoint(h.owner),h.root)<.001);
 c.highMiddleNotIntercepted=!(e.result.interceptAttempts||[]).some(a=>a.result==='won'&&v423HighMiddle(e,{...a.point,t:a.t}));
 if(h&&!e.rules?.verdict)c.loosePromptNextAction=e.v500HoldsSlot===true&&!e.motion.recoveryDribble;
 e.trace.checks=c;return c;}

// V4.46: single team familiarity setting replaces chemistry; discipline owns obedience.
function v446Coaching(){state.teamCoaching??=validateCoaching(COACHING_DEFAULTS);state.pendingTeamCoaching??=[null,null];state.teamCoachingChanges??=[];return state.teamCoaching;}
function v424Chemistry(){return coordinationLevels(v446Coaching());}
function v446Slot(e=null){
 if(e?.coachContext)return e.coachContext;
 const prep=state.v434Preparation,key=state.round+':'+state.actionsInRound+':'+(prep?prep.session+':'+prep.completed:'normal');
 if(state.coachSlot?.key!==key)state.coachSlot={key,settings:validateCoaching(v446Coaching()),orders:[...state.coachOrders],focus:[...state.focusLane],responses:{}};
 return state.coachSlot;
}
function v446Response(p,e=null){const slot=v446Slot(e),id=p.id||v416PlayerId(p);const real=p.hasPersona!=null?p:teams.flat().find(q=>v416PlayerId(q)===id)||p;if(!slot.responses[id])slot.responses[id]=coachResponse({settings:slot.settings,side:p.side,order:slot.orders[p.side],focus:slot.focus[p.side],personal:real.preferences?.xObey||0,prestige:state.managerTraits?.[p.side]?.prestige,hasPersona:!!real.hasPersona,roll:randomFor('教练响应:'+id,e)});return slot.responses[id];}
function v446Responses(e=null){for(const p of teams.flat())v446Response(p,e);return JSON.parse(JSON.stringify(v446Slot(e).responses));}
function v424RefreshChemistry(){
 const active=v446Coaching();
 for(const side of [0,1]){
  const pending=state.pendingTeamCoaching[side];
  for(const key of ['familiarity','discipline']){const select=document.getElementById(key+'-'+side);if(select)select.value=String(pending?.values[key]??active[key][side]);}
  const status=document.getElementById('coaching-status-'+side);if(status)status.textContent='当前：熟悉程度 '+active.familiarity[side]+(state.managerTraits?.[side]?'，威望 '+(state.managerTraits[side].prestige/10).toFixed(1):'，纪律 '+active.discipline[side])+(pending?'；修改在第'+pending.effectiveRound+'回合生效':'；没有待生效修改');
 }
 const button=document.getElementById('show-coaching');if(button)button.textContent='阵容熟悉程度 · 纪律'+(state.pendingTeamCoaching.some(Boolean)?'（待生效）':'');
}
function v446QueueCoaching(side,patch){
 const current=v446Coaching();if(![0,1].includes(side)||!patch||Object.keys(patch).some(k=>!['familiarity','discipline'].includes(k)))throw new TypeError('双方熟悉程度和纪律配置无效');
 const values={familiarity:current.familiarity[side],discipline:current.discipline[side],...(state.pendingTeamCoaching[side]?.values||{}),...patch};
 if(Object.values(values).some(v=>!COACHING_LEVELS.includes(v)))throw new TypeError('须为−2、−1、0、1、2');
 const effectiveRound=state.phase==='setup'?1:state.round+(state.phase==='tactics'&&state.actionsInRound===0?0:1);
 state.pendingTeamCoaching[side]={values,effectiveRound};state.teamCoachingChanges.push({kind:'queued',side,values:{...values},requestedRound:state.round,effectiveRound,actionSlot:state.actionsInRound+1});
 if(state.phase==='setup')v424CommitChemistry();v424RefreshChemistry();projectRecords.update();return {values,effectiveRound};
}
function v424QueueChemistry(side,level){if(!Number.isInteger(level)||level<1||level>5)throw new TypeError('旧五档无效');return v446QueueCoaching(side,{familiarity:level-3});}
function v424CommitChemistry(){
 v446Coaching();if(state.event||state.actionsInRound!==0||state.phase==='end')return;
 for(const side of [0,1]){const pending=state.pendingTeamCoaching[side];if(pending&&pending.effectiveRound<=state.round){const before={familiarity:state.teamCoaching.familiarity[side],discipline:state.teamCoaching.discipline[side]};for(const key of ['familiarity','discipline'])state.teamCoaching[key][side]=pending.values[key];state.pendingTeamCoaching[side]=null;state.teamCoachingChanges.push({kind:'applied',side,before,values:{...pending.values},round:state.round});state.coachSlot=null;}}
 v424RefreshChemistry();
}
const v424Start=startMatchStage4;function startMatchStage5(){if(state.phase==='setup'){v424CommitChemistry();state.teamCoachingInitial=validateCoaching(v446Coaching());state.coachSlot=null;}return v424Start();}
const v424Round=finishRoundStage1;function finishRoundStage2(){const round=state.round,coaching=validateCoaching(v446Coaching());v424Round();const row=state.roundHistory.at(-1);if(row?.round===round){row.teamCoaching=coaching;row.chemistry=coordinationLevels(coaching);}v424CommitChemistry();}
const v424Advance=advanceRoundStage0;function advanceRoundStage1(){v424CommitChemistry();return v424Advance();}
const v424Begin=beginEventStage7;function beginEventStage8(...args){
 v424CommitChemistry();
 const entryPositions=new Map(teams.flat().map(p=>[p,{x:p.x,y:p.y}]));
 const entryDirections=new Map(teams.flat().map(p=>[p,{...(p.motionDirection||{x:attackDir(p.side),y:0})}]));
 const entryBall={x:state.ball.x,y:state.ball.y,z:state.ballZ,height:state.ballHeight};
 const result=v424Begin(...args);
 if(state.event){
  const e=state.event;
  if(state.v500ComboStarting)e.v500ComboPart=2;
  else{
   const owner=e.gridPickup?.owner||e.motion?.owner||e.result?.winner||e.result?.intercepter||e.result?.turnoverPlayer;
   const skill=eligibleCombinationSkill(e,owner,state.round);
   if(skill){e.v500PlannedSkill=skill;e.v500PlannedOwner=owner;e.v500PlannedSelection={...(e.v419Read&&e.result.receiver===owner?e.v419Read:v419Select(owner,e,playerPoint(owner))),v500Skill:skill};}
  }
  e.playbackTempo=validPlaybackTempo(state.playbackTempo);
  e.playbackEntryDirections=entryDirections;
  e.teamChemistry??=v424Chemistry();e.teamCoaching??=validateCoaching(v446Coaching());e.coachContext??=v446Slot();e.routinePreferenceSnapshot??=state.routinePreferences.map(side=>[...side]);
  if(!e.playbackBasePositions){
   e.playbackBasePositions=new Map(teams.flat().map(p=>[p,{x:p.x,y:p.y}]));
   e.playbackBaseBall={x:state.ball.x,y:state.ball.y,z:state.ballZ,height:state.ballHeight};
   installPlaybackSeam(entryPositions,entryBall);applyPlaybackSeam(e);
  }
  continuousFlow?.schedule(e);
 }
 return result;
}
document.getElementById('show-coaching')?.addEventListener?.('click',()=>{v424RefreshChemistry();document.getElementById('coaching-dialog').showModal();});
document.getElementById('close-coaching')?.addEventListener?.('click',()=>document.getElementById('coaching-dialog').close());
for(const side of [0,1])for(const key of ['familiarity','discipline']){const select=document.getElementById(key+'-'+side);if(select){select.innerHTML=COACHING_LEVELS.map(v=>'<option value="'+v+'">'+v+' · '+({'-2':'很低','-1':'较低','0':'一般','1':'较高','2':'很高'}[v])+'</option>').join('');select.addEventListener?.('change',()=>v446QueueCoaching(side,{[key]:Number(select.value)}));}}
v424RefreshChemistry();

const v424Checks=checkCompletedEventStage8;
function checkCompletedEventStage9(e){const c=v424Checks(e),moves=e.trace.teamMovement?.decisions||[];
 c.chemistryActionSnapshot=moves.filter(m=>!m.primary&&m.chemistryLevel!=null).every(m=>m.chemistryLevel===(e.teamChemistry||v424Chemistry())[m.side]);
 c.rearProtectionTargetBehindBall=moves.filter(m=>m.kind==='REST_DEFENCE'&&m.protectionAnchor).every(m=>attackDir(m.side)*(cellOf(m.target).col-cellOf(m.protectionAnchor).col)<=0);
 c.forwardTaskTargetDirection=moves.filter(m=>m.kind==='FORWARD_RUN'&&m.runReference).every(m=>m.runReference.fieldProgress>0);
 e.trace.checks=c;return c;}


// V4.26: a legal dribble encounter always requests a tackle; one contact resolves at a time.
const v426OldTackleChoice=v413TackleChoiceStage3;
function v413TackleChoiceStage4(e,p){
 if(e.type!=='carry'||e.result.moveIntent!=='dribble')return v426OldTackleChoice(e,p);
 const route=v46Route(e.actor,e.target,3,true),index=route?.findIndex(c=>cellDistance(c,cellOf(e.initialPositions.get(p)))<=1)??-1,eligible=!false&&index>=0;
 return {player:nameOf(p),eligible,selected:eligible,attemptRequested:eligible,mandatoryDribbleAttempt:true,probability:eligible?1:0,roll:null,utility:eligible?1000-index:-1000,routeIndex:index,abilityUsed:false,reason:eligible?'带球过人经过合法邻格，必定试图抢断；先结算路径上第一个对抗':'硬直或不在实际过人路径的接触范围'};
}

const v426Checks=checkCompletedEventStage9;
function checkCompletedEventStage10(e){const c=v426Checks(e),decisions=e.trace.tackleDecisions||[],mandatory=e.type==='carry'&&e.result.moveIntent==='dribble';
 c.mandatoryDribbleIntent=!mandatory||decisions.filter(d=>d.eligible&&!d.rear).every(d=>d.attemptRequested&&d.probability===1)&&(!decisions.some(d=>d.eligible&&d.attemptRequested)||decisions.some(d=>d.selected));
 c.pressuredKeeperPolicy=!e.decision?.keeperDecision?.forcedClearance||e.result.clearanceKind==='long';
 c.deferredTaskNotArrived=(e.trace.teamMovement?.decisions||[]).filter(m=>m.taskDeferred).every(m=>m.supportArrived===false);
 e.trace.checks=c;return c;
}

// V4.28: execute the first legal intersection, and record why an intended challenge cannot occur.
// Query simultaneous arrivals along the intended route. An adjacent cell
// by itself is neither a successful tackle nor grounds for stopping play.
function oncomingChallenge(e,c){
 const from=e.initialPositions.get(e.actor),pace=v45Performance(e,e.actor).playbackSpeed;
 const length=pathLength(c.path),candidates=[],times=new Map();
 // A blocked first stride can be a physical duel. A stationary path
 // still has a plant/contact phase but confers no extra run to a marker.
 const planted=length<.4;
 if(planted&&c.path.length===1)c={...c,path:[from,c.point]};
 const budget=planted?.16:length/pace;
 for(const p of teams[1-e.side]){
  if(isGoalkeeper(p)||!v437CanTackle(p))continue;
  const root=e.initialPositions.get(p);
  if(planted?pitchDistance(root,c.point)>1.28:dist(root,from)>length+budget*16+2)continue;
  const perf=v45Performance(e,p,'run');
  let covered=0;
  for(let i=1;i<c.path.length&&!times.has(p);i++){
   const a=c.path[i-1],b=c.path[i],ds=dist(a,b),n=Math.max(1,Math.ceil(ds/.82));
   for(let j=1;j<=n;j++){
    const q={x:a.x+(b.x-a.x)*j/n,y:a.y+(b.y-a.y)*j/n};
    const at=planted?budget:(covered+ds*j/n)/pace;
    const meet=meetAt(p,root,q,at,perf);
    if(!meet)continue;
    if(teams.flat().some(d=>d!==e.actor&&d!==p&&pitchDistance(e.initialPositions.get(d),meet.b)<.66))continue;
    if(teams.flat().some(d=>d!==e.actor&&d!==p&&dist(e.initialPositions.get(d),q)<1.05))continue;
    const dir=planted?(e.result.requestedTarget||e.target||b):b;
    const facing={x:dir.x-a.x,y:dir.y-a.y};
    times.set(p,at);
    const choice=v434RearChoice(e,p,{a:q,b:root,facing});
    if(choice.attemptRequested)candidates.push({p,at,i,q,choice,meet:{...meet,facing},path:c.path.slice(0,i).concat([q])});
    break
   }
   covered+=ds
  }
 }
 candidates.sort((a,b)=>a.at-b.at||a.p.num-b.p.num);
 const hit=candidates[0];if(!hit)return c;
 const {p,q,path,at}=hit,cell=cellOf(q);
 const old=e.responses.find(r=>r.kind==='PRESS');
 if(old){old.player=p;old.target=q}else e.responses.push({kind:'PRESS',player:p,target:q,priority:150});
 e.responses=e.responses.filter(r=>r.kind==='PRESS'||r.player!==p);
 e.result.moveIntent='dribble';
 e.tackleTrigger={intent:'dribble',defender:p,pathIndex:hit.i,cell,path:c.path,meet:hit.meet,initialDefenderCell:cellOf(e.initialPositions.get(p)),stopBeforeContact:true,timed:true};
 e.trace.dribbleEncounter={policy:'timed',resolution:'contact',selected:nameOf(p),candidates:candidates.map(h=>({player:nameOf(h.p),point:h.q,at:h.at,legal:true,attemptRequested:true}))};
 const probes=e.pitchProbes??={};probes.timed=1;if(planted)probes.plantDuel=1;
 const delta=cellDistance(cellOf(e.initialPositions.get(p)),cell);
 if(delta!==1)probes[delta?'across':'within']=1;
 e.v47RequestedMove=c;
 return {...c,...cell,point:q,path,steps:path.length-1,advanceTime:at};
}
function v46StopAtEncounterStage3(e,c){
 e.v47RequestedMove={...c,path:c.path.map(p=>({...p})),point:{...c.point}};
 const carrierBudget=v45Performance(e,e.actor).maxSteps,opponents=teams[1-e.side].filter(p=>!isGoalkeeper(p)&&v437CanTackle(p)),candidates=[];
 for(let i=0;i<c.path.length;i++)for(const p of opponents){const root=e.initialPositions.get(p),gap=cellDistance(cellOf(root),cellOf(c.path[i]));if(gap>1)continue;
  const stop=gap===0?Math.max(0,i-1):i,point=c.path[stop],blocked=new Set(teams.flat().filter(q=>q!==e.actor&&q!==p).map(q=>v45CellKey(cellOf(e.initialPositions.get(q))))),legal=cellDistance(cellOf(root),cellOf(point))===1&&!!findGridPath(cellOf(root),cellOf(point),blocked,1),defenderBudget=v45Performance(e,p).maxSteps;
  const previous=c.path[stop-1]||e.initialPositions.get(e.actor);
  const facing=dist(previous,point)>.1?{x:point.x-previous.x,y:point.y-previous.y}:null;
  if(continuousPitch&&gap>0&&Math.max(0,dist(root,point)-1.7)/v45Performance(e,p).playbackSpeed>
   (stop?pathLength(c.path.slice(0,stop+1)):0)/v45Performance(e,e.actor).playbackSpeed+.12)continue;
  const approach=v434RearChoice(e,p,{a:point,b:root,facing});
  if(!approach.attemptRequested)continue;
  candidates.push({p,index:i,stop,point,approach,legal,defenderBudget,carrierBudget,reason:!legal?'相邻交汇路径被占格阻挡':defenderBudget<2?'无球额度不足以接触并合法带离':stop>=carrierBudget?'控球方无接触后合法退出额度':'可形成实际交汇'});
 }
 candidates.sort((a,b)=>a.index-b.index||a.stop-b.stop||a.p.num-b.p.num);
 const firstIndex=candidates[0]?.index,first=candidates.filter(x=>x.index===firstIndex),hit=first.find(x=>x.legal&&x.defenderBudget>=2&&x.stop<carrierBudget);
 const requested=first[0];e.trace.dribbleEncounter={policy:'v428-actual-executed-route',candidates:candidates.map(x=>({player:nameOf(x.p),pathIndex:x.index,stopIndex:x.stop,point:x.point,legal:x.legal,defenderBudget:x.defenderBudget,carrierBudget:x.carrierBudget,attemptRequested:x.approach.attemptRequested,rear:x.approach.rear,probability:x.approach.probability,reason:x.reason})),selected:hit?nameOf(hit.p):null};
 if(!requested){e.tackleTrigger=null;return c;}
 const oldPress=e.responses.find(r=>r.kind==='PRESS'),chosen=hit?.p||requested.p;
 if(oldPress){oldPress.player=chosen;oldPress.target={...(hit||requested).point};}else e.responses.push({player:chosen,kind:'PRESS',target:{...(hit||requested).point},priority:150});
 e.responses=e.responses.filter((r,i,arr)=>r.kind==='PRESS'||r.player!==chosen);if(!(e.trace.tackleDecisions||[]).some(d=>d.player===nameOf(chosen)))(e.trace.tackleDecisions??=[]).push({player:nameOf(chosen),eligible:true,attemptRequested:true,mandatoryDribbleAttempt:true,probability:1,abilityUsed:false,reason:'实际执行路径补充的几何交汇候选'});e.trace.tackleDecisions=(e.trace.tackleDecisions||[]).map(d=>({...d,selected:d.player===nameOf(chosen),executionSelected:d.player===nameOf(chosen)}));
 let stop=hit?hit.stop:Math.max(0,requested.stop-1);while(!hit&&stop>0&&teams.flat().some(p=>p!==e.actor&&v46CellEqual(e.initialPositions.get(p),c.path[stop])))stop--;const path=c.path.slice(0,stop+1),point={...path.at(-1)},cell=cellOf(point);
 if(hit){e.tackleTrigger={intent:'dribble',defender:hit.p,pathIndex:hit.index,cell:{...cell},path:c.path.map(p=>({...p})),initialDefenderCell:cellOf(e.initialPositions.get(hit.p)),stopBeforeContact:true};e.trace.dribbleEncounter.resolution='contact';}
 else{e.tackleTrigger=null;e.v428BlockedEncounter=true;e.trace.skippedContact={player:nameOf(chosen),reason:requested.reason};e.trace.dribbleEncounter.resolution='stop-before-unsettleable-contact';e.trace.dribbleEncounter.stoppedAt={...point};}
 return {...c,...cell,point,path,steps:path.length-1};
}
const v428PlanMovement=planSimultaneousMovementStage2;
function planSimultaneousMovementStage3(e,responses){v428PlanMovement(e,responses);if(e.type==='carry'&&e.result.moveIntent==='dribble')v4Trace(e).actualResponses=e.responses.map(r=>({player:nameOf(r.player),kind:r.kind,target:r.target}));if(!e.v428BlockedEncounter)return;const p=e.responses.find(r=>r.kind==='PRESS')?.player;if(!p||false)return;const m=v45Movement(e,p),from=e.initialPositions.get(p),target=e.trace.dribbleEncounter.candidates[0]?.point;if(!m||!target)return;const c=cellOf(from),to={x:clamp(target.x,c.col*CELL_X+.15,(c.col+1)*CELL_X-.15),y:clamp(target.y,c.row*CELL_Y+.15,(c.row+1)*CELL_Y-.15)};m.path=[{...from},to];m.to=to;m.arrivalTime=dist(from,to)/v45Performance(e,p).playbackSpeed;m.pathSteps=0;m.attemptOnly=true;p.tx=to.x;p.ty=to.y;e.trace.dribbleEncounter.attemptMovement={player:nameOf(p),from,to,withinStartCell:true,reason:'额度不足时仍主动向交汇方向靠近，不虚构触球或额外格数'};}


const v428Checks=checkCompletedEventStage10;
function checkCompletedEventStage11(e){const c=v428Checks(e);c.blockedEncounterNotBypassed=!e.v428BlockedEncounter||!e.trace.dribbleContinuation;c.actualEncounterHasContact=e.trace.dribbleEncounter?.resolution!=='contact'||!!e.contact;c.defenceSlotUsesActualBall=(e.trace.teamMovement?.decisions||[]).filter(t=>t.defenceSlot&&!t.taskDeferred).every(t=>t.defenceSlot.ball&&Number.isFinite(t.defenceSlot.lineOwnDepth));e.trace.checks=c;return c;}

// V4.29: match-scoped coach tuning. No localStorage, no mutation during a baked action.
function v429Tuning(){state.roleTuning??=JSON.parse(JSON.stringify(TUNING_DEFAULTS));state.roleTuningChanges??=[];return state.roleTuning;}
function v429QueueTuning(input){const values=validateTuning(input),between=['setup','tactics','halftime'].includes(state.phase)&&!state.event&&state.actionsInRound===0,effectiveRound=state.phase==='setup'?1:between?state.round:state.round+1;state.pendingRoleTuning={values,effectiveRound};state.roleTuningChanges??=[];state.roleTuningChanges.push({kind:'queued',requestedRound:state.round,effectiveRound,values});if(state.phase==='setup')v429CommitTuning();projectRecords.update();return effectiveRound;}
function v429CommitTuning(){v429Tuning();const pending=state.pendingRoleTuning;if(!pending||state.event||state.actionsInRound!==0||state.phase==='end'||pending.effectiveRound>state.round&&state.phase!=='setup')return;state.roleTuning=applyDecisionTuning(pending.values);state.pendingRoleTuning=null;state.roleTuningChanges.push({kind:'applied',round:state.phase==='setup'?1:state.round,values:JSON.parse(JSON.stringify(state.roleTuning))});v422ClearOldIntent();}
const v429Advance=advanceRoundStage1;function advanceRoundStage2(...args){v429CommitTuning();return v429Advance(...args);}

const v429Start=startMatchStage5;function startMatchStage6(...args){if(state.phase==='setup'){v429Tuning();v429CommitTuning();state.roleTuningInitial=JSON.parse(JSON.stringify(state.roleTuning));}return v429Start(...args);}



function v429ShowTuning(){window.openCoachTuning({active:JSON.parse(JSON.stringify(v429Tuning())),pending:state.pendingRoleTuning?JSON.parse(JSON.stringify(state.pendingRoleTuning)):null,defaults:TUNING_DEFAULTS,queue:v429QueueTuning,round:state.round,phase:state.phase,validate:validateTuning});}
document.getElementById('show-coach-tuning')?.addEventListener?.('click',v429ShowTuning);

if(typeof window.addEventListener==='function')window.addEventListener('load',()=>{if(new URLSearchParams(location.search).get('panel')==='tuning')v429ShowTuning();},{once:true});
// Final presentation adapter: logical destinations are already fixed. Seconds only draw them.
const v430SampleBefore=samplePlayerMotionStage14;
function samplePlayerMotionStage15(e,p,time){
 const sample=v430SampleBefore(e,p,time),m=v45Movement(e,p);
 const collection=e.v437Collection;
 if(collection?.owner===p&&time<collection.at&&collection.precontactPath?.length){
  const elapsed=Math.max(0,time-collection.precontactStart),seconds=Math.max(.01,collection.precontactTime-collection.precontactStart),path=collection.precontactPath;
  sample.point=pathPosition(path,elapsed,pathLength(path)/seconds);
  const next=pathPosition(path,elapsed+.012,pathLength(path)/seconds),moving=dist(sample.point,next)>.01;
  sample.pose=quickLoosePose(moving,false,isGoalkeeper(p));sample.activeAnimation=moving?2:null;sample.clip=null;
  sample.direction=chooseMotionDirection({type:moving?'move':'observe',player:sample.point,movement:moving?{from:sample.point,to:next}:null,target:e.end,fallback:{x:attackDir(p.side),y:0}});
  sample.screenDirection=projectWorldDirection(project,sample.point,sample.direction);return sample;
 }
 // A ball pickup or loose-ball hold replaces the original run. Replaying the
 // pre-contact path here would drag that player away from the control point.
 if(e.gridPickup&&time>=e.gridPickup.time||e.v423LooseHold?.owner===p&&time>=e.v423LooseHold.time)return sample;
 // Stage 10 already sampled the precise time of every stop and turn.
 if(!m?.turnExecution||continuousPitch&&m.continuousRun?.local&&m.segments?.length)return sample;
 const start=m.startTime||0,arrival=m.arrivalTime||start,seconds=Math.max(0,time-start);
 const pointAt=t=>m.presentationCurve?sampleSmoothPath(m.presentationCurve,t*(m.presentationSpeed||1)):pathPosition(m.path,t,m.presentationSpeed||1);
 sample.point=pointAt(seconds);
 if(!m.pathSteps||arrival<=start)return sample;
 const active=time>=start&&time<arrival;
 if(active){sample.pose='run';sample.activeAnimation=2;}
 // Hold the last path tangent after arrival. Otherwise the older sampler
 // turns a stationary runner back toward the ball at the next frame.
 const along=Math.max(0,Math.min(arrival-start-.025,seconds));
 const a=pointAt(along),b=pointAt(along+.025);
 sample.direction=chooseMotionDirection({type:'move',player:a,movement:{from:a,to:b},target:m.to,fallback:{x:attackDir(p.side),y:0}});
 const heading=projectWorldDirection(project,sample.point,sample.direction);
 const entry=e.playbackEntryDirections?.get(p)||heading;
 const preStart=Math.max(0,start-.11),blend=time>=start?1:time<=preStart?0:motionEase((time-preStart)/Math.max(.001,start-preStart));
 const x=entry.x*(1-blend)+heading.x*blend,y=entry.y*(1-blend)+heading.y*blend,n=Math.hypot(x,y)||1;
 sample.screenDirection={x:x/n,y:y/n};
 return sample;
}
const v430PrepareBefore=prepareEventMotionStage12;
function prepareEventMotionStage13(e){
 v430PrepareBefore(e);
 // A legal pickup can shorten presentation. Refit playback, never truncate logical steps.
 for(const m of e.trace.movements.filter(m=>m.turnExecution)){
  // The owner of a flight collection reaches the touch root first. Its
  // settled `to` belongs to the post-contact segment drawn by Stage17.
  if(m.player!==(e.v437Collection?.owner?nameOf(e.v437Collection.owner):null)&&dist(m.path.at(-1),m.to)>.01){const index=m.path.findIndex(p=>dist(p,m.to)<.01);if(index>=0)m.path=m.path.slice(0,index+1);else m.path=[...m.path.slice(0,-1),{...m.to}];m.pathSteps=m.path.length-1;}
  const row=e.trace.teamMovement.decisions.find(d=>d.id===m.playerId);if(row){row.to={...m.to};row.pathSteps=m.pathSteps;row.decision=m.pathSteps?'move':'hold';}
 }
 v430FitPresentation(e);
}

const v430ChecksBefore=checkCompletedEventStage11;
function checkCompletedEventStage12(e){const c=v430ChecksBefore(e),settlement=e.trace.turnExecution,rows=e.trace.teamMovement?.decisions||[],confirmed=new Map((e.trace.confirmedDecisions?.tasks||[]).map(t=>[t.id,t]));
 c.oneDecisionPerActionSlot=e.trace.confirmedDecisions?.confirmationCount===1;
 c.confirmedDutyIntentPreserved=rows.filter(r=>!r.primary&&confirmed.has(r.id)).every(r=>{const t=confirmed.get(r.id);return (r.confirmedKind||r.kind)===t.kind&&r.purpose===t.purpose&&dist(r.target,t.target)<.001;});
 c.gridExecutionWithinBudget=e.trace.movements.filter(m=>m.turnExecution).every(m=>m.pathSteps<=m.maxSteps&&m.path.slice(1).every((p,i)=>cellDistance(cellOf(p),cellOf(m.path[i]))<=1));
 c.noSecondDutyAssignment=!e.trace.ownershipTaskHistory||e.trace.ownershipTaskHistory.noSecondAssignment===true;
 c.executionDidNotReroll=settlement?.checks.noRandomReroll===true;c.animationDoesNotLimitGridMovement=settlement?.checks.noAnimationTimeInput===true;
 c.gridSolverFinalCellsUnique=settlement?.checks.finalCellsUnique===true||!!e.trace.keeperLandingCorrection&&new Set(teams.flat().map(p=>v45CellKey(cellOf(playerPoint(p))))).size===teams.flat().length;
 c.keeperLandingRepairLegal=!e.trace.keeperLandingCorrection||!!e.trace.movements.find(m=>m.player===e.trace.keeperLandingCorrection.player&&m.pathSteps<=m.maxSteps)&&new Set(teams.flat().map(p=>v45CellKey(cellOf(playerPoint(p))))).size===teams.flat().length;
 const defence=e.v430Confirmed?.defensiveContext,boxPass=e.type==='pass'&&!e.result.restart&&inGridPenaltyArea(1-e.side,e.start);
 c.boxBackpassExcluded=!boxPass||e.result.tacticalIntent==='cutback'||(e.side===0?1:-1)*(cellOf(e.target).col-cellOf(e.start).col)>=0;
 c.normalDefenceOutletAssigned=!defence?.normalDefence||!defence.eligibleOutletCount||defence.reservedOutlets.length>0;
 c.normalDefenceOutletIntentPreserved=!defence?.normalDefence||defence.reservedOutlets.every(o=>confirmed.get(o.id)?.normalDefenceOutlet&&confirmed.get(o.id)?.kind==='COUNTER');
 e.trace.checks=c;return c;
}

// V4.36: independent preparation rounds, neutral loose positioning, eight-neighbour reactions.
function v434LooseDuties(players,ball,fixed){
 const fixedIds=new Set([...fixed].map(v416PlayerId)),all=teams.flat(),tasks=players.filter(p=>!fixedIds.has(p.id)&&!p.stunned&&!p.role.includes('门将')).map(p=>{
  const shape=personalShape(p,p.side,ball),category=positionCategory(p.role),dir=p.side===0?1:-1;
  // Neither side is assumed to win. Restore width, protection and a next-pass outlet.
  const depth=p.side===0?ball.x:116.052631578947-ball.x,home=p.side===0?shape.x:116.052631578947-shape.x;
  const u=category==='defender'?Math.min(home,Math.max(10.5,depth-14)):category==='forward'?Math.max(home,Math.min(73.5,depth+14)):Math.max(24.5,Math.min(73.5,(home+depth)/2));
  const target=snapped({x:p.side===0?u:116.052631578947-u,y:shape.y});return {id:p.id,kind:'SHAPE',purpose:'loose-position',target,shape,reason:'松球未参与者恢复本方保护、宽度与下一步接应，不预判争球赢家',phaseSide:null,side:p.side,ball:{...ball},age:0};
 });return {tasks,byPlayer:new Map(tasks.map(t=>[all.find(p=>v416PlayerId(p)===t.id),t])),danger:0,context:'loose-positioning',policy:'v434-neutral-position-until-control'};
}
function v434RearChoiceStage0(e,p,contact=null){
 const carrier=e.type==='carry'?e.actor:(e.contact?.carrier||e.result.carrier||e.result.opponent||e.actor);
 const start=e.initialPositions.get(carrier),planned=e.type==='carry'?(e.result.requestedTarget||e.target):start;
 const delta={x:planned.x-start.x,y:planned.y-start.y};
 const facing=Math.hypot(delta.x,delta.y)>.1?delta:carrier.lastLogicalFacing||{x:attackDir(carrier.side),y:0};
 const path=e.type==='carry'&&contact?v45Movement(e,carrier)?.path:null;
 const last=path?.at(-1),previous=path?.at(-2);
 const heading=last&&previous&&dist(last,previous)>.1?{x:last.x-previous.x,y:last.y-previous.y}:facing;
 const sector=tackleApproach(contact?.b||e.initialPositions.get(p),contact?.a||start,contact?.facing||heading);
 const pref=v419Prefs(p),coach=v446Response(p,e);
 const press=clamp(pref.press+(coach.order==='attack'?coach.strength:0),-2,2);
 const probability=approachAttemptChance(sector,preferenceMultiplier(press,DECISION_CONFIG)*roleDecisionFactor(p,'defence'));
 const rear=sector!=='front';
 e.rearAttemptRolls??=new Map();
 if(rear&&!e.rearAttemptRolls.has(p))e.rearAttemptRolls.set(p,randomFor('身后上抢意愿:'+nameOf(p),e));
 const roll=rear?e.rearAttemptRolls.get(p):null;
 return {player:nameOf(p),coach:{...coach},sector,rear,probability,roll,attemptRequested:!rear||roll<probability,facing,abilityUsed:false};
}
const v434Tackle=v413TackleChoiceStage4;
function v413TackleChoiceStage5(e,p){const choice=v434Tackle(e,p),rear=v434RearChoice(e,p);if(!rear.rear)return {...choice,rear:false};return {...choice,...rear,eligible:choice.eligible,selected:choice.eligible&&choice.selected&&rear.attemptRequested,attemptRequested:choice.eligible&&rear.attemptRequested,mandatoryDribbleAttempt:false,utility:choice.utility+(rear.attemptRequested?0:-10000)};}
function v434PrepareState(){return state.v434Preparation||null;}
function v531Weighted(rows,label,temperature=8){if(!rows.length)return null;const best=Math.max(...rows.map(r=>r.utility)),pool=rows.filter(r=>r.utility>=best-24),weights=pool.map(r=>Math.exp((r.utility-best)/temperature)),total=weights.reduce((a,b)=>a+b,0);let roll=randomFor(label)*total;for(let i=0;i<pool.length;i++){roll-=weights[i];if(roll<=0)return pool[i];}return pool.at(-1);}
function v434Taker(restart){const pool=teams[restart.side],out=pool.filter(p=>!isGoalkeeper(p));if(restart.kind==='goal_kick')return pool.find(isGoalkeeper)||pool[0];const key=restart.kind==='penalty'?'shoot':'pass',rows=(out.length?out:pool).map(p=>({p,utility:v419Prefs(p)[key]*4-dist(playerPoint(p),restart.point)*.20}));return v531Weighted(rows,'定位球主罚球员',7)?.p;}

function v529StartRestartMovement(prep){
 const all=teams.flat(),points=new Map(all.map(p=>[p,{...playerPoint(p)}]));
 const players=all.map(p=>({id:v416PlayerId(p),num:p.num,side:p.side,role:p.role,keeper:isGoalkeeper(p),...points.get(p),hx:p.hx,hy:p.hy,running:p.running,preferences:v419Prefs(p),coachResponse:v446Response(p)}));
 const seed=Math.floor(randomFor('定位球站位种子')*4294967296)>>>0,scene={kind:prep.kind,side:prep.side,point:{...prep.restart.point},takerId:v416PlayerId(prep.holder),round:state.round,late:90*(state.round-1)/TOTAL_ROUNDS>=85,mustChase:state.mustNotLoseSide===prep.side&&state.score[1-prep.side]-state.score[prep.side]===1,players,seed,orders:[...state.coachOrders]};
 const module=eventVersion(scene.kind,state.eventVersions||pinnedEventVersions);
 let plan,scheduled;
 try{
  plan=module.plan(scene);
  if(plan.assignments.length!==all.length||new Set(plan.assignments.map(a=>v45CellKey(cellOf(a.target)))).size!==all.length||plan.assignments.some(a=>!plan.legal(players.find(p=>p.id===a.id),a.target)))
   throw Error('非法准备站位');
  scheduled=scheduleRestartPaths(players,plan.assignments);
  if(!scheduled.ok)throw Error('准备路线冲突');
 }catch(error){
  // Use the original automatic legal setup once, without re-entering the failed planner.
  const pending=recoverDeadBall(prep.restart,'定位球准备失败：'+error.message);
  delete pending.v529Staged;
  return v415RestartAction(pending);
 }
 prep.restart.rearOutletIds=plan.assignments.filter(a=>a.task==='后场接应').map(a=>a.id);
 prep.restart.cornerPlan=plan.cornerPlan;
 const duration=scheduled.duration,point={...prep.restart.point},e={type:'preparation',side:prep.side,actor:prep.holder,start:point,physicalStart:{...prep.ball},target:point,end:point,result:{outcome:'preparation',retentionMode:'stay'},responses:[],initialPositions:points,actionSlot:state.actionsInRound+1,elapsed:0,duration,releaseTime:duration,impactTime:duration,timeline:{config:{wind:0,response:duration,flight:0,recover:0},windEnd:0,responseEnd:duration,flightEnd:duration,total:duration},trace:{randomDraws:[],tasks:[],movements:[],contests:[],fatigue:[],animations:[],motionSamples:[],positionsBefore:snapshotAllPositions(),ballBefore:snapshotBallState(),v4:{clips:[],branch:{}},confirmedDecisions:{unit:'restart-positioning',round:state.round,slot:state.actionsInRound+1,confirmationCount:1,tasks:plan.assignments},timing:{duration}},motion:{owner:null,initialCarrier:null,tracks:new Map(),controlTouches:[]},v434Preparation:{session:prep.session,kind:prep.kind,index:1,total:1,countsAsNormalAction:false},v529RestartPositioning:{ballTarget:{...point,z:prep.kind==='throw_in'?2.05:0},eventVersion:module.version,engineVersion:EVENT_ENGINE_VERSION,seed,strategy:plan.strategy,assignments:plan.assignments,retries:scheduled.retries}};
 for(const m of scheduled.movements){const p=all.find(q=>v416PlayerId(q)===m.id),intent={kind:'SHAPE',target:m.to,reason:m.task};p.tx=m.to.x;p.ty=m.to.y;const row={...m,playerId:m.id,player:nameOf(p),duty:m.task,ordinaryOffBall:true,turnExecution:true,pathSteps:m.length>.01?Math.max(1,m.path.length-1):0,maxSteps:99,startTime:m.startTime,arrivalTime:m.endTime,presentationSpeed:m.speed,intent};e.trace.movements.push(row);e.motion.tracks.set(p,{from:m.from,to:m.to,anchor:m.to,approach:m.to,moving:!!row.pathSteps});if(row.pathSteps)registerMotion(e,2,p,m.startTime,m.endTime,'定位球准备跑位');}
 e.trace.preparationConfirmed=plan.assignments;e.trace.teamMovement={context:'restart-'+prep.kind,decisions:plan.assignments,playersEvaluated:all.length,ordinaryMovers:e.trace.movements.filter(m=>m.pathSteps).length};e.trace.positionsPlanned=snapshotAllPositions();state.event=e;state.phase='resolving';updateEventMotion(e);addLog(`${RESTART_NAMES[prep.kind]}准备：双方跑位，不计正常行动。`);
}
function v529FinishRestartMovement(e){
 const prep=v434PrepareState(),clock={round:state.round,slot:state.actionsInRound,events:state.actionHistory.length};for(const p of teams.flat()){p.x=p.tx;p.y=p.ty;p.motionPose=null;p.reaction='';}const point=e.v529RestartPositioning.ballTarget;state.ball.x=state.ball.tx=point.x;state.ball.y=state.ball.ty=point.y;state.ballZ=point.z||0;state.ballHeight=state.ballZ*22*project(point.x,point.y).s;prep.restart.v529Staged=true;prep.completed++;
 const checks={normalClockUnchanged:clock.round===prep.normalRound&&clock.slot+1===prep.normalSlot&&clock.events===prep.normalActionsBefore,uniqueFinalCells:new Set(teams.flat().map(p=>v45CellKey(cellOf(playerPoint(p))))).size===teams.flat().length,noChallenge:!e.responses.length&&!e.trace.contests.length,plannedRoutesClear:true};
 state.preparationHistory.push({...e.v434Preparation,eventVersion:e.v529RestartPositioning.eventVersion,engineVersion:e.v529RestartPositioning.engineVersion,seed:e.v529RestartPositioning.seed,strategy:e.v529RestartPositioning.strategy,round:state.round,side:prep.side,holder:nameOf(prep.holder),ball:{...prep.ball},positionsBefore:e.trace.positionsBefore,positionsAfter:snapshotAllPositions(),assignments:e.v529RestartPositioning.assignments,movements:e.trace.movements.map(m=>({id:m.id,from:m.from,to:m.to,path:m.path,startTime:m.startTime,arrivalTime:m.arrivalTime,task:m.duty})),checks});
 state.event=null;state.phase='autoWait';state.timer=.15;state.nextSide=prep.side;projectRecords.update();
}
// Count open space over the entire approach, including the receiver's first touch.
function rearThirdClear(side){return teams[1-side].every(p=>(side===0?playerPoint(p).x:FIELD_L-playerPoint(p).x)>FIELD_L/3);}
function restartOutletSafe(side,from,to){
 const dx=to.x-from.x,dy=to.y-from.y,len2=dx*dx+dy*dy;
 if(len2<4)return false;
 return teams[1-side].every(p=>{
  const q=playerPoint(p),t=clamp(((q.x-from.x)*dx+(q.y-from.y)*dy)/len2,0,1);
  const along={x:from.x+t*dx,y:from.y+t*dy};
  return dist(q,along)>CELL_X*(1.25+.85*t)&&cellDistance(cellOf(q),cellOf(to))>=3;
 });
}
function highRestartTarget(side,from,range){
 const dx=attackDir(side);
 const options=[0,-.35,.35,-.65,.65].map(slope=>{
  const x=dx*Math.min(range*.9,42)/Math.hypot(1,slope);
  const at={x:clamp(from.x+x,CELL_X,FIELD_L-CELL_X),y:clamp(from.y+Math.abs(x)*slope,CELL_Y,FIELD_W-CELL_Y)};
  return {at,utility:Math.min(...teams[1-side].map(p=>dist(playerPoint(p),{x:from.x+(at.x-from.x)*.22,y:from.y+(at.y-from.y)*.22})))};
 });
 return options.sort((a,b)=>b.utility-a.utility)[0].at;
}
function distributeHeldBall(keeper){
 const from=playerPoint(keeper),range=maxPassRange(keeper),dir=attackDir(keeper.side);
 const pool=teams[keeper.side].filter(p=>p!==keeper&&rearThirdClear(keeper.side)).map(p=>({p,at:playerPoint(p),utility:12+dir*(p.tx-from.x)*.15})).filter(o=>dist(from,o.at)<=Math.min(range,31)&&restartOutletSafe(keeper.side,from,o.at));
 const chosen=v531Weighted(pool,'抱球后安全接应',7);
 const target=chosen?.at||highRestartTarget(keeper.side,from,range);
 const result=chosen?{mode:'feet',receiver:chosen.p,receiveSpot:target,secureOutlet:true,outletIntent:'short-pass'}:{mode:'feet',clearanceKind:'long',deliveryKind:'clearance',outletIntent:'long-kick'};
 return beginEvent({side:keeper.side,actor:keeper,type:'pass',target,result,description:nameOf(keeper)+(chosen?'分给无人逼抢的队友':'向中场开大脚'),decision:{type:'keeper-distribution'}});
}
function tryQuickKeeperRelease(keeper){
 const origin=playerPoint(keeper),direction=attackDir(keeper.side),range=maxPassRange(keeper);
 const opponents=teams[1-keeper.side].map(playerPoint);
 const options=teams[keeper.side].filter(p=>p!==keeper).map(p=>{
  const at=playerPoint(p),length=dist(origin,at),progress=direction*(at.x-origin.x);
  const space=Math.min(...opponents.map(o=>dist(o,at)));
  return {p,at,length,progress,space,utility:progress*.3+Math.min(space,18)*.6};
 }).filter(o=>o.progress>=24&&o.length>=26&&o.length<=range&&o.space>=5);
 if(!options.length||randomFor('门将抱球快发')>clamp(.38+.07*v419Prefs(keeper).risk,.15,.65))return false;
 const chosen=v531Weighted(options,'门将快发对象',7);
 beginEvent({side:keeper.side,actor:keeper,type:'pass',target:chosen.at,result:{receiver:chosen.p,receiveSpot:chosen.at,mode:'feet',loft:true,aerialMode:'receive',deliveryKind:'long-pass',outletIntent:'quick-keeper'},description:nameOf(keeper)+'抱球后立即长传',decision:{type:'keeper-quick-release'}});
 return true;
}
function v434OpenPreparation(kind,holder,restart=null){
 const total=PHASE_CONFIG[kind]||0;if(!total)return null;state.preparationHistory??=[];state.v434PreparationSequence=(state.v434PreparationSequence||0)+1;
 const setup=[];if(restart)restart.v434Taker=v416PlayerId(holder);else{state.keeperBallMode='hands';syncControlledBall();}
 v422ClearOldIntent();return state.v434Preparation={session:state.v434PreparationSequence,kind,total,completed:0,holder,side:holder.side,root:{...playerPoint(holder)},ball:{x:state.ball.x,y:state.ball.y,z:state.ballZ||0},restart,setup,normalRound:state.round,normalSlot:state.actionsInRound+1,normalActionsBefore:state.actionHistory.length};
}
function v434BeginPreparation(prep){
 if(prep.restart)return v529StartRestartMovement(prep);
 const all=teams.flat(),holder=prep.holder,points=new Map(all.map(p=>[p,{...playerPoint(p)}])),id=v416PlayerId(holder),ball=prep.restart?.point||prep.root;
 const players=all.map(p=>({id:v416PlayerId(p),name:nameOf(p),side:p.side,role:p.role,positionInstruction:p.positionInstruction,hx:p.hx,hy:p.hy,...points.get(p),preferences:v419Prefs(p),stunned:false}));
 const plan=assignTeamDuties({players,side:holder.side,ball,fixed:[id],ballHolderId:id,actionType:'preparation',chemistry:v424Chemistry(),orders:state.coachOrders,previous:[],round:state.round,totalRounds:TOTAL_ROUNDS,score:state.score,draws:{}});
 const e={type:'preparation',side:prep.side,actor:holder,start:{...ball},physicalStart:{...prep.ball},target:{...ball},end:{...ball},result:{outcome:'preparation',retentionMode:'stay'},responses:[],initialPositions:points,actionSlot:state.actionsInRound+1,elapsed:0,duration:1.05,releaseTime:1.05,impactTime:1.05,timeline:{config:{wind:0,response:1.05,flight:0,recover:0},windEnd:0,responseEnd:1.05,flightEnd:1.05,total:1.05},trace:{randomDraws:[],tasks:[],movements:[],contests:[],fatigue:[],animations:[],motionSamples:[],positionsBefore:snapshotAllPositions(),ballBefore:snapshotBallState(),v4:{clips:[],branch:{}},confirmedDecisions:{unit:'preparation-round',round:state.round,slot:state.actionsInRound+1,confirmationCount:1,tasks:plan.tasks},timing:{duration:1.05}},motion:{owner:holder,initialCarrier:holder,tracks:new Map(),controlTouches:[]},v434Preparation:{session:prep.session,kind:prep.kind,index:prep.completed+1,total:prep.total,countsAsNormalAction:false}};
 const tasks=new Map(plan.tasks.map(t=>[t.id,t])),actors=[],stationary=[{id,...prep.root}];
 if(prep.kind==='keeper_hold'){
  const dir=attackDir(holder.side),pool=teams[holder.side].filter(p=>p!==holder&&!isGoalkeeper(p));
  for(const sign of [-1,1]){
   const target={x:clamp(prep.root.x+dir*15,CELL_X,FIELD_L-CELL_X),y:clamp(prep.root.y+sign*14,CELL_Y,FIELD_W-CELL_Y)};
   pool.sort((a,b)=>dist(points.get(a),target)-dist(points.get(b),target));
   const p=pool.shift(),pid=v416PlayerId(p);tasks.set(pid,{id:pid,kind:'SUPPORT_WIDE',target,shape:target,reason:'门将等待出球，两侧各有一个后场接应点'});
  }
  prep.retreatedBlock??=rearThirdClear(holder.side)&&state.coachOrders[1-holder.side]!=='press';
  if(prep.retreatedBlock)for(const p of teams[1-holder.side].filter(p=>!isGoalkeeper(p))){
   const pid=v416PlayerId(p),from=points.get(p),depth=holder.side===0?from.x:FIELD_L-from.x;
   const target={x:holder.side===0?Math.max(depth,FIELD_L*.45):FIELD_L-Math.max(depth,FIELD_L*.45),y:from.y};
   tasks.set(pid,{id:pid,kind:'SHAPE',target,shape:target,reason:'已经退守的防线保持纵深'});
  }
 }
 // Each preparation round is one independent joint decision and one ordinary grid allowance.
 for(const p of all){if(p===holder)continue;const pid=v416PlayerId(p),from=points.get(p),intent=tasks.get(pid)||{id:pid,kind:'SHAPE',purpose:'keeper-return',target:{x:p.hx,y:p.hy},shape:{x:p.hx,y:p.hy},reason:'门将返回自己的保护位置'};
  if(prep.restart)intent.restartConstraint={kind:prep.kind,side:prep.side,opponent:p.side!==prep.side,ball:{...ball},minimum:prep.kind==='throw_in'?2:9.15};
  actors.push({id:pid,side:p.side,from,maxSteps:false?0:v45Performance(e,p,'run').maxSteps,intent});}
 e.trace.preparationConfirmed=JSON.parse(JSON.stringify(actors.map(a=>({id:a.id,side:a.side,intent:a.intent,maxSteps:a.maxSteps}))));
 const solved=resolveTurnExecution({actors,stationary,orderOffset:state.round+prep.completed,maxIterations:4});
 for(const m of solved.movements){const p=all.find(p=>v416PlayerId(p)===m.id);p.tx=m.to.x;p.ty=m.to.y;e.trace.movements.push({...m,playerId:m.id,player:nameOf(p),duty:m.intent.kind,ordinaryOffBall:true,turnExecution:true,startTime:0,arrivalTime:e.duration,presentationSpeed:pathLength(m.path)/e.duration});if(m.pathSteps)registerMotion(e,2,p,0,e.duration,'准备回合跑位，不占正常行动槽');}
 for(const p of all){const m=v45Movement(e,p),from=points.get(p),to={...playerPoint(p)};e.motion.tracks.set(p,{from,to,anchor:to,approach:to,moving:!!m?.pathSteps});}
 const rows=solved.movements.map(m=>({id:m.id,player:nameOf(all.find(p=>v416PlayerId(p)===m.id)),side:m.side,...m.intent,confirmedKind:m.intent.kind,from:m.from,target:m.intent.target,to:m.to,pathSteps:m.pathSteps,maxSteps:m.maxSteps,executionBudget:m.maxSteps,decision:m.pathSteps?'move':'hold',executionStatus:m.status}));
 e.trace.teamMovement={context:'preparation-'+prep.kind,decisions:rows,playersEvaluated:all.length,ordinaryMovers:rows.filter(r=>r.pathSteps).length};e.trace.turnExecution=solved;e.trace.positionsPlanned=snapshotAllPositions();e.teamCoaching=validateCoaching(v446Coaching());e.coachContext=v446Slot();state.event=e;state.phase='resolving';updateEventMotion(e);addLog(`${prep.kind==='keeper_hold'?'门将保护持球':RESTART_NAMES[prep.kind]}准备 ${prep.completed+1}/${prep.total}，双方跑位，不计比赛回合。`);
}
const v434Sample=samplePlayerMotionStage15;
function samplePlayerMotionStage16(e,p,time){if(!e.v434Preparation&&!e.v513FormationReset)return v434Sample(e,p,time);const m=v45Movement(e,p),start=m?.startTime||0,point=m?pathPosition(m.path,Math.max(0,time-start),m.presentationSpeed):e.initialPositions.get(p),moving=!!m?.pathSteps&&time>=start&&time<(m.arrivalTime??e.duration),direction=chooseMotionDirection({type:'move',player:point,movement:moving?{from:point,to:m.to}:null,target:e.start,fallback:{x:attackDir(p.side),y:0}});return {point:{...point},pose:p===e.actor&&e.v434Preparation?.kind==='keeper_hold'?'hold':moving?quickLoosePose(true,false,isGoalkeeper(p)):'stand',facing:attackDir(p.side),direction,screenDirection:projectWorldDirection(project,point,direction),activeAnimation:moving?2:p===e.actor&&e.v434Preparation?.kind==='keeper_hold'?14:null,clip:null};}
const v434UpdateMotion=updateEventMotionStage5;
function updateEventMotionStage6(e){if(!e.v434Preparation&&!e.v513FormationReset)return v434UpdateMotion(e);for(const p of teams.flat()){const s=samplePlayerMotion(e,p,Math.min(e.elapsed,e.duration));p.x=s.point.x;p.y=s.point.y;p.motionPose=s.pose;p.motionSample=s;p.motionFacing=s;p.motionDirection=s.screenDirection;}const heldBall=e.v513FormationReset?e.trace.ballBefore?.renderedBall:v434PrepareState()?.ball;if(heldBall){const q=e.v529RestartPositioning?motionEase(Math.min(1,e.elapsed/Math.max(.01,e.duration))):0,target=e.v529RestartPositioning?.ballTarget||heldBall;state.ball.x=heldBall.x+(target.x-heldBall.x)*q;state.ball.y=heldBall.y+(target.y-heldBall.y)*q;state.ballZ=(heldBall.z||0)*(1-q)+(target.z||0)*q;state.ballHeight=state.ballZ*22*project(state.ball.x,state.ball.y).s;}captureMotionSample(e);}
function v434FinishPreparation(e){
 if(e.v529RestartPositioning)return v529FinishRestartMovement(e);
 const prep=v434PrepareState(),clock={round:state.round,slot:state.actionsInRound,events:state.actionHistory.length};for(const p of teams.flat()){p.x=p.tx;p.y=p.ty;p.motionPose=null;p.reaction='';}applyEventFatigue(e);prep.completed++;
 const checks={normalClockUnchanged:clock.round===prep.normalRound&&clock.slot+1===prep.normalSlot&&clock.events===prep.normalActionsBefore,uniqueFinalCells:new Set(teams.flat().map(p=>v45CellKey(cellOf(playerPoint(p))))).size===teams.flat().length,withinBudget:e.trace.movements.every(m=>m.pathSteps<=m.maxSteps),holderFixed:dist(playerPoint(prep.holder),prep.root)<.001,noChallenge:!e.responses.length&&!e.trace.contests.length,legalPreparationPositions:!prep.restart||teams.flat().filter(p=>p.side!==prep.side).every(p=>preparationMoveLegal(playerPoint(p),{kind:prep.kind,side:prep.side,opponent:true,ball:prep.restart.point,minimum:prep.kind==='throw_in'?2:9.15}))};
 state.preparationHistory.push({...e.v434Preparation,confirmedIntents:e.trace.preparationConfirmed,teamCoaching:e.teamCoaching,coachResponses:JSON.parse(JSON.stringify(e.coachContext?.responses||{})),coachTuning:JSON.parse(JSON.stringify(v429Tuning())),chemistry:[...v424Chemistry()],round:state.round,actionSlot:e.actionSlot,holder:nameOf(prep.holder),side:prep.side,ball:{...prep.ball},setup:prep.completed===1?prep.setup:[],positionsBefore:e.trace.positionsBefore.map(t=>t.map(p=>({num:p.num,x:p.x,y:p.y}))),positionsAfter:snapshotAllPositions().map(t=>t.map(p=>({num:p.num,x:p.x,y:p.y}))),movements:e.trace.movements.map(m=>({id:m.id,from:m.from,to:m.to,path:m.path,pathSteps:m.pathSteps,maxSteps:m.maxSteps,kind:m.intent.kind,target:m.intent.target})),checks});
 state.event=null;state.phase='autoWait';state.timer=.15;state.nextSide=prep.side;projectRecords.update();
}

const v434Start=startMatchStage6;function startMatchStage7(...args){if(state.phase==='setup'){state.v434Preparation=null;state.preparationHistory=[];state.v434KeeperReady=null;state.v434PreparationSequence=0;}return v434Start(...args);}

const v434HUD=drawHUDStage1;

function plannedRun(e,p){return e.shapePaths&&!v45Movement(e,p)&&e.shapePaths.get(v416PlayerId(p))}
function v434ReactionRoot(e,p,time){
 const m=plannedRun(e,p);if(m)return shapeAt(m,time);
 return e.type==='scramble'?{...playerPoint(p)}:v45PointAt(e,p,time);
}
function v434Willing(e,p,phase='flight'){
 if(continuousPitch&&phase==='aerial'){
  const intent=e.result.aerial?.approach?.[v416PlayerId(p)]?.intent;
  if(intent)return intent;
 }
 // A goalkeeper's ordinary save/catch duty is independent from outfield pressing preference.
 // Position, height, penalty-area and ball-route qualification remain in v434Eligible.
 if(e.type==='shoot'&&p.side!==e.side&&isGoalkeeper(p)&&['flight','claim'].includes(phase)){
  e.v434Willing??=new Map();const key=v416PlayerId(p)+':'+phase;
  if(!e.v434Willing.has(key))e.v434Willing.set(key,{player:nameOf(p),side:p.side,phase,probability:1,roll:null,selected:true,abilityUsed:false,source:'goalkeeper-save-duty-not-pressing-preference'});
  return e.v434Willing.get(key);
 }

 if(e.decision?.wholeFlowTerminal&&e.result.aerial&&p===e.actor&&phase==='aerial')return {player:nameOf(p),phase,selected:true,probability:1,roll:null,source:'already-confirmed-whole-flow-participant',abilityUsed:false};
 e.v434Willing??=new Map();const key=v416PlayerId(p)+':'+phase;if(e.v434Willing.has(key))return e.v434Willing.get(key);
 const prefs=v419Prefs(p),keyPref=phase==='loose'?'press':p.side===e.side?'support':'press',coach=v446Response(p,e),n=clamp(prefs[keyPref]+(coach.order==='attack'&&p.side!==e.side?coach.strength:0),-2,2),base=p===e.result.receiver||p===e.actor&&e.type==='scramble'?.98:isGoalkeeper(p)?.94:p.side===e.side&&e.type==='pass'?.32:.72,weight=preferenceMultiplier(n,DECISION_CONFIG),probability=clamp(base*weight,.08,.99),roll=randomFor('邻格参与意愿:'+key,e),patch=e.type==='shoot'&&phase==='flight'&&p.side!==e.side&&!isGoalkeeper(p)?patchDecision(DECISION_CONFIG,'emergencyBlock',p.side,roll):null,row={coach:{...coach},player:nameOf(p),side:p.side,phase,probability:patch?.enabled?patch.probability:probability,roll,selected:!false&&(patch?.enabled?patch.selected:roll<probability),abilityUsed:false,...(patch?.enabled?{behaviourPatch:{...patch,applicable:true,applied:patch.selected}}:{})};e.v434Willing.set(key,row);return row;
}
// A directed pass is not a loose-ball invitation. This gate is shared by route
// sampling, canReachBall and the expanded group contest, so no entry can bypass it.
function v435PassRole(e,p,point,phase='flight'){
 if(e.type!=='pass')return {allowed:true,reason:'other-ball-event'};
 if(p.side!==e.side)return {allowed:true,reason:'opponent-interception'};
 if(['loose','rebound','aerial'].includes(phase))return {allowed:true,reason:'uncontrolled-or-aerial-ball'};
 const receiver=e.result.receiver,landing=e.flightTarget||e.target;
 const destinationReached=!!landing&&(continuousPitch&&phase==='flight'&&p===receiver?approachWindow(e,point):v46CellEqual(point,landing));
 const missed=!!(landing&&e.target&&!v46CellEqual(landing,e.target));
 if(p===e.actor)return {allowed:false,reason:'passer-released-ball'};
 if(phase==='flight'){
  if(e.v590Flight==='long-air'&&e.v590FirstBall?.player===p&&point.t>=.82)return {allowed:true,reason:'long-clearance-first-ball-runner'};
  if(!receiver)return {allowed:false,reason:'delivery-awaits-landing'};
  if(p!==receiver)return {allowed:false,reason:'teammate-leaves-directed-pass'};
  return {allowed:destinationReached,reason:destinationReached?'receiver-at-destination':'receiver-awaits-destination'};
 }
 if(p===receiver)return {allowed:true,reason:'intended-receiver'};
 return {allowed:missed||!receiver||!!e.result.receiveFailure,reason:missed?'inaccurate-landing-recovery':!receiver?'open-delivery-landing':e.result.receiveFailure?'failed-control-recovery':'teammate-leaves-directed-pass'};
}
function v434Eligible(e,p,point,time,phase='flight',maxHeight=null){
 if(false||e.v434Preparation||p===e.actor&&phase==='flight')return false;
 if(!continuousPitch&&e.v580RemoteShape?.some(r=>r.player===p)&&phase==='flight')return false;
 if(!continuousPitch&&phase==='flight'&&(e.v590SecondBall?.some(r=>r.player===p)||e.v590ShotFollow?.some(r=>r.player===p)||e.v590Formation?.some(r=>r.player===p)))return false;
 if((point.z||0)>(maxHeight??(isGoalkeeper(p)?2.2:1.35)))return false;
 if(phase==='flight'&&v423HighMiddle(e,point))return false;
 if(isGoalkeeper(p)&&!inGridPenaltyArea(p.side,point))return false;
 const root=v434ReactionRoot(e,p,time);
 if(continuousPitch&&e.type!=='scramble'){
  if(e.type==='pass'&&phase==='rebound'){
   if(e.result.receiveFailure&&nameOf(p)===e.result.receiveQuality?.player)return false;
   if(e.trace.landingRuns&&Math.hypot((point.x-root.x)*105/FIELD_L,(point.y-root.y)*68/FIELD_W)>(isGoalkeeper(p)?1.58:1.03))return false;
  }
  if(plannedRun(e,p)){
   const gap=q=>Math.hypot((point.x-q.x)*105/FIELD_L,(point.y-q.y)*68/FIELD_W);
   const reach=point.z>1.05?.56:point.z>.72?.74:1.03;
   const probe=e.pitchProbes;probe.checks=(probe.checks||0)+1;
   if(gap(root)>reach){
    if(gap(e.initialPositions.get(p))<=reach)probe.vacated=(probe.vacated||0)+1;
    return false
   }
   if(gap(e.initialPositions.get(p))>reach)probe.arrived=(probe.arrived||0)+1;
  }
  if(!canTouch(e,p,point,root,time,phase,isGoalkeeper(p)))return false;
 }else if(!neighbouringBall(root,point))return false;
 if(e.type==='shoot'&&p.side!==e.side&&isGoalkeeper(p)&&['flight','claim'].includes(phase)&&
    !keeperTouchAt(root,point,time-v45Release(e)))return false;
 // Interception of an in-flight or arriving pass requires the actual ball
 // to enter the defender's current grid. Loose-ball/aerial contacts are separate.
 // A designated active defender may challenge a descending high ball from
 // the adjacent cell. Ordinary passes still require the actual route cell;
 // this is an aerial landing contest, not interception from a neighbouring
 // cell anywhere along the flight.
 const aerialLanding=e.type==='pass'&&e.v590Flight==='long-air'&&p.side!==e.side&&phase==='flight'&&e.v540ConcurrentDefense?.aerialLanding&&e.v540ConcurrentDefense.playerId===v416PlayerId(p)&&point.t>=.82&&cellDistance(cellOf(root),cellOf(point))===1;
 if(!continuousPitch&&e.type==='pass'&&p.side!==e.side&&['flight','landing','claim'].includes(phase)&&!v46CellEqual(root,point)&&!aerialLanding)return false;
 if(!v435PassRole(e,p,point,phase).allowed)return false;
 return v434Willing(e,p,phase).selected;
}
const v434RouteContact=eventRouteContactStage2;
function eventRouteContactStage3(e,p,options={}){
 if(!['pass','shoot'].includes(e.type)||!e.ballRoute)return v434RouteContact(e,p,options);
 if(e.result.restart?.kind==='penalty'&&!isGoalkeeper(p)&&p.side!==e.side)return null;
 const cross=e.rules?.firstCross,maxT=Math.min(options.maxT??.999,cross?cross.t-1e-6:1),minT=options.minT??.04;let best=null;
 const isSave=e.type==='shoot'&&p.side!==e.side&&isGoalkeeper(p);
 let firstMiss=null;
 for(const q of e.ballRoute.table){
  if(q.t<minT||q.t>maxT)continue;
  const fraction=routeTimeAtT(e.ballRoute,q.t),time=v45Release(e)+e.ballRoute.duration*fraction;
  if(!v434Eligible(e,p,q,time,'flight',options.maxHeight)){
   if(isSave&&firstMiss===null&&inGridPenaltyArea(p.side,q))firstMiss=q.t;
   continue;
  }
  const root=v434ReactionRoot(e,p,time),distance=dist(root,q);
  if(!best||distance<best.distance)best={point:{x:q.x,y:q.y,z:q.z},t:q.t,timeFraction:fraction,distance,root,time};
  if(isSave)break;
 }
 if(isSave)e.trace.keeperFlightWindow={firstMiss,firstReachable:best?.t??null};
 if(best){const rm=v45Movement(e,p);if(rm&&rm.path?.length&&!rm._reachTiming){const s0=rm.segments?.[0],rs=s0?s0.startTime:(rm.startTime||0),ra=s0?(s0.startTime+(s0.seconds||0)):(rs+pathLength(rm.presentationPath||rm.path)/Math.max(1,rm.presentationSpeed||v45Performance(e,p).playbackSpeed));rm._reachTiming={start:rs,arrival:ra};}}
 const sameCellInterception=e.type==='pass'&&p.side!==e.side,aerialLanding=!!best&&sameCellInterception&&e.v540ConcurrentDefense?.aerialLanding&&e.v540ConcurrentDefense.playerId===v416PlayerId(p)&&!v46CellEqual(best.root,best.point);e.trace.reachability?.push({player:nameOf(p),kind:e.type,eligible:!!best,contactTime:best?.time??null,root:best?.root??null,point:best?.point??null,contactModel:continuousPitch?'reachable-pitch-contact':aerialLanding?'descending-aerial-landing-contest':sameCellInterception?'pass-interception-same-cell':'eight-neighbour-no-extra-step',reason:best?(aerialLanding?'指定防守者提前到达落点邻格，在高球下降时争顶':sameCellInterception?'传球实际经过防守者所在格，且高度和意愿允许拦截':'符合接应或邻格参与资格'):(sameCellInterception?'传球未经过所在格、不可触球高度、硬直或不参与':'不可触球高度、硬直、对象或邻格资格不符')});return best;
}
const v434CanReach=canReachBallStage0;
function canReachBallStage1(p,point){const e=state.event;if(!e||!['pass','shoot','scramble'].includes(e.type))return v434CanReach(p,point);const phase=e.result.aerial?'aerial':e.type==='scramble'?'loose':'flight',time=e.ballRoute?v45BallTime(e,point):0;return v434Eligible(e,p,point,time,phase,e.result.aerial?2.7:null);}
const v434Contest=resolveContestStage2;

// Whole-group contacts must apply the actual winner, not only the originally enumerated blocker.


function v434PlanLoose(e){
 state.v47Carryovers=[];const point=e.physicalStart,other=teams[1-e.actor.side].filter(p=>!isGoalkeeper(p)||inGridPenaltyArea(p.side,point)).sort((a,b)=>continuousPitch?
   compareApproach(pitchDistance(e.initialPositions.get(a),point),pitchDistance(e.initialPositions.get(b),point),a,b):
   cellDistance(cellOf(e.initialPositions.get(a)),cellOf(point))-cellDistance(cellOf(e.initialPositions.get(b)),cellOf(point))||dist(e.initialPositions.get(a),point)-dist(e.initialPositions.get(b),point))[0],responses=other?[{player:other,kind:isGoalkeeper(other)?'CLAIM':'SECOND_BALL',target:{...e.start},priority:180}]:[];
 e.trace.looseBallRace={source:continuousPitch?'two-sided-distance-race':'both-teams-two-cell-race',selection:teams.flat().map(p=>({player:nameOf(p),side:p.side,initialCellDistance:cellDistance(cellOf(e.initialPositions.get(p)),cellOf(point)),selected:p===e.actor||p===other})),participants:[],excluded:[],ranking:[],winner:null,maximumTotal:2,maximumPerSide:1};v4Trace(e).actualResponses=responses.map(r=>({player:nameOf(r.player),kind:r.kind,target:r.target}));return responses;
}
const v434PlanResponses=planEventResponsesStage8;function planEventResponsesStage9(e){if(e.type==='scramble')return v434PlanLoose(e);return v434PlanResponses(e);}
const v434PlanMovement=planSimultaneousMovementStage3;function planSimultaneousMovementStage4(e,responses){if(e.type!=='scramble'){const answer=v434PlanMovement(e,responses);if(e.decision?.wholeFlowTerminal&&e.result.aerial){const p=e.actor,from=e.initialPositions.get(p),m=v45Movement(e,p);p.tx=from.x;p.ty=from.y;if(m)Object.assign(m,{from:{...from},to:{...from},path:[{...from}],pathSteps:0,arrivalTime:0});}return answer;}
 const ballCell=cellOf(e.start),selected=[e.actor,...responses.map(r=>r.player)],chases=[];
 for(const p of selected){const from=e.initialPositions.get(p),perf=v45Performance(e,p,'run'),budget=Math.max(1,Math.min(2,perf.maxSteps)),routes=reachableGridPaths(cellOf(from),new Set(),budget),ordered=[...routes.values()].sort((a,b)=>cellDistance(a.cell,ballCell)-cellDistance(b.cell,ballCell)||dist(cellPoint(a.cell.col,a.cell.row),e.start)-dist(cellPoint(b.cell.col,b.cell.row),e.start)||a.steps-b.steps),route=routes.get(v45CellKey(ballCell))||ordered[0],path=route.path.map((c,i)=>i?cellPoint(c.col,c.row):from),reachesBall=v45CellKey(route.cell)===v45CellKey(ballCell),arrivalTime=reachesBall?Math.max(.12,pathLength([...path.slice(0,-1),e.start])/Math.max(1,perf.playbackSpeed)) :Infinity;
  chases.push({player:p,from,path,reachesBall,arrivalTime,maxSteps:budget,playbackSpeed:perf.playbackSpeed});
 }
 e.v546Race={chases,simultaneousWindow:.25};
 if(continuousPitch){
  // Both assigned runners stay on this loose ball until the first arrival
  // (or the original simultaneous contest). A cell edge cannot make a new race.
  for(const c of chases){
   const dx=(c.from.x-e.start.x)*105/FIELD_L,dy=(c.from.y-e.start.y)*68/FIELD_W;
   const d=Math.hypot(dx,dy),radius=Math.min(d,.49);
   const to={x:clamp(e.start.x+dx/Math.max(.001,d)*radius*FIELD_L/105,.04,FIELD_L-.04),
    y:clamp(e.start.y+dy/Math.max(.001,d)*radius*FIELD_W/68,.04,FIELD_W-.04)};
   const perf=v45Performance(e,c.player,'run');
   const seconds=chaseSeconds(c.from,to,perf);
   c.pitchRate=runRate(perf);
   // Legacy track samplers use world distance. Convert back along this
   // path only, keeping the already drawn per-player rate unchanged.
   c.playbackSpeed=perf.playbackSpeed=dist(c.from,to)/seconds;
   if(c.playbackSpeed<.001)c.playbackSpeed=perf.playbackSpeed=c.pitchRate/Math.min(105/FIELD_L,68/FIELD_W);
   Object.assign(c,{continuous:true,reachesBall:true,arrivalTime:seconds,path:[c.from,to],plannedEnd:to});
   const p=c.player;
   p.tx=to.x;p.ty=to.y;
   e.trace.movements.push({player:nameOf(p),duty:p===e.actor?'SCRAMBLE':'SECOND_BALL',
    from:{...c.from},to:{...to},path:c.path,pathSteps:1,maxSteps:c.maxSteps,arrivalTime:seconds});
  }
  return;
 }
 const reserved=new Set(teams.flat().filter(p=>!selected.includes(p)).map(p=>v45CellKey(cellOf(e.initialPositions.get(p)))));
 for(const chase of chases){const p=chase.player,preferred=chase.path.at(-1),options=[preferred,...chase.path.slice().reverse(),chase.from],to=options.find(q=>!reserved.has(v45CellKey(cellOf(q))))||chase.from;chase.plannedEnd={...to};reserved.add(v45CellKey(cellOf(to)));p.tx=to.x;p.ty=to.y;e.trace.movements.push({player:nameOf(p),duty:p===e.actor?'SCRAMBLE':'SECOND_BALL',from:{...chase.from},to:{...to},path:chase.path.slice(0,chase.path.findIndex(q=>v45CellKey(cellOf(q))===v45CellKey(cellOf(to)))+1),pathSteps:cellDistance(cellOf(chase.from),cellOf(to)),maxSteps:chase.maxSteps,arrivalTime:Number.isFinite(chase.arrivalTime)?chase.arrivalTime:pathLength(chase.path)/chase.playbackSpeed});}
}

// The loose-ball race uses the two planned chasers; no later proximity lottery may add a third player.
const v434PrepareMotion=prepareEventMotionStage13;function prepareEventMotionStage14(e){
 v434PrepareMotion(e);
 if(e.type==='scramble'){e.v48ActiveSecondBall=new Set(e.looseArrivals.map(a=>nameOf(a.player)));e.trace.secondBall={selected:[...e.v48ActiveSecondBall],actual:[...e.v48ActiveSecondBall],maximumTotal:2,maximumPerSide:1,neighbourhood:2};return;}
 const owner=e.gridPickup?.owner||e.motion.owner;if(owner||e.rules?.verdict||['goal','aerial_pending','wide','high'].includes(e.result.outcome)||!['pass','shoot','scramble'].includes(e.type))return;
 // A parry, deflection, inaccurate pass or clearance is another real ball event.
 // Nearby players react from their existing root, without a new running allowance.
 const point={...(e.result.landing||e.end),z:0};if(point.x<0||point.x>116.052631578947||point.y<0||point.y>80.3636363636364)return;
 const candidates=teams.flat().filter(p=>{
  if(continuousPitch){
   const root=v47GroundRoot(e,p,e.duration);
   if(Math.hypot((point.x-root.x)*105/FIELD_L,(point.y-root.y)*68/FIELD_W)>(isGoalkeeper(p)?1.58:1.03))return false;
  }
  return v434Eligible(e,p,point,e.duration,'rebound');
 });
 if(!candidates.length)return;e.v434ReactionPhase='rebound';const contest=resolveContest(candidates,point,'CLAIM',e.side,0);e.v434ReactionPhase=null;if(!contest.winner)return;
 const winner=contest.winner;
 const frozen=v46FreezeAtPickup(e,{owner:winner,point,time:e.duration,cushion:.08,settleTimes:new Map(),cause:'eight-neighbour-rebound',frozenRoots:new Map()});
 if(continuousPitch&&!frozen)return;
 e.motion.owner=winner;e.result.retentionMode='stay';if(e.type==='scramble'){e.result.winner=winner;e.result.outcome='won';}else if(e.type==='pass'){e.result.outcome=winner.side===e.side?'complete':'intercept';e.result.winner=winner.side===e.side?winner:null;e.result.intercepter=winner.side!==e.side?winner:null;}v422HoldKeeper(e);
}

const v434ContactAnchor=ballContactAnchorStage0;function ballContactAnchorStage1(p,point){const e=state.event;if(e?.initialPositions&&['pass','shoot','scramble'].includes(e.type)){const time=e.ballRoute?v45BallTime(e,point):0,root=v434ReactionRoot(e,p,time);if(neighbouringBall(root,point))return {...root};}return v434ContactAnchor(p,point);}

function v437VisibleOwner(e){
 if(!e)return state.carrier;
 if(e.v437Collection){if(e.elapsed>=e.v437Collection.touchAt)return e.v437Collection.owner;const released=e.ballFlight?e.elapsed>=e.releaseTime:e.elapsed>=e.impactTime;return released?null:e.motion.initialCarrier||state.carrier;}
 if(e.v437Rebound&&e.elapsed>=e.impactTime)return null;
 return e.elapsed>=Math.min(e.impactTime,e.gridPickup?.time??Infinity)?e.motion.owner:state.carrier;
}
// V4.37: one actual active tackle per scoring round; no immobilisation.
function v437CanTackle(p){return !!p&&(continuousPitch||p.v437TackleRound!==state.round);}

const v437ChoiceBefore=v413TackleChoiceStage5;
function v413TackleChoiceStage6(e,p){const d=v437ChoiceBefore(e,p);if(v437CanTackle(p))return d;return {...d,eligible:false,selected:false,attemptRequested:false,probability:0,utility:-100000,reason:'本计分回合已实际主动抢断一次；仍可跑位、盯人和被动拦截'};}
const v437RearBefore=v434RearChoiceStage0;
function v434RearChoiceStage1(e,p,contact){const c=v437RearBefore(e,p,contact);return v437CanTackle(p)?c:{...c,attemptRequested:false,selected:false,probability:0,reason:'本回合主动抢断额度已用'};}
const v437DoubleBefore=v4DoubleSupportStage0;
function v4DoubleSupportStage1(...args){const c=v437DoubleBefore(...args);return c&&v437CanTackle(c.helper)?c:null;}
const v437ContestBefore=resolveContestStage3;

const v437RecoveryBefore=planControlRecoveryStage3;

const v437ResolveBefore=resolveEventStage3;

// Participation is not foot control. Only use an in-cell approach, never a free grid step.
function v437CollectRoot(p,root,point){
 const cell=cellOf(root),margin=.12,reach=isGoalkeeper(p)?2.2:1.25;
 const goal={x:clamp(point.x-attackDir(p.side)*.75,cell.col*CELL_X+margin,(cell.col+1)*CELL_X-margin),y:clamp(point.y,cell.row*CELL_Y+margin,(cell.row+1)*CELL_Y-margin)};
 return {root:goal,reachable:dist(goal,point)<=reach,distance:dist(goal,point),cell};
}
function v437DropRemoteOwner(e,owner,point,at){
 const r=e.result;e.gridPickup=null;e.motion.owner=null;e.v46OriginalOwner=null;e.motion.recoveryDribble=null;e.v423LooseHold=null;e.v422KeeperHold=null;e.trace.gridControl=null;e.trace.possessionEpoch=null;e.trace.looseControl=null;e.trace.postControl=null;
 r.landing={x:point.x,y:point.y};e.end={...r.landing};if(!e.trace.longPassBlock)e.ballAfter=[];e.v4UncontactedIncoming=null;
 if(e.type==='pass'){r.outcome='loose';r.winner=null;r.intercepter=null;r.receiveFailure=true;}
 if(e.type==='scramble'){r.outcome='loose';r.winner=null;}
 if(e.type==='shoot'){r.caught=false;r.controlled=false;}
 e.v437Uncontrolled={point:{...point,z:0},at};e.duration=Math.max(e.duration,at+.12);e.timeline.total=e.duration;
 e.trace.controlExecution={player:nameOf(owner),point:{...point},actualTouch:false,controlled:false,reason:'邻格参与获胜，但格内可触及范围不足；不吸球、不赠步、不重抽'};
 if(e.rules)e.rules.lastTouch=v415Touch(e.type==='pass'?e.actor:e.result.blocker||owner,e.type);
}
function v543PathToContact(path,root){
 if(!path?.length)return [{...root}];
 let best={index:0,distance:Infinity};
 for(let i=0;i<path.length-1;i++){
  const a=path[i],b=path[i+1],dx=b.x-a.x,dy=b.y-a.y,denom=dx*dx+dy*dy||1,t=clamp(((root.x-a.x)*dx+(root.y-a.y)*dy)/denom,0,1),distance=dist(root,{x:a.x+dx*t,y:a.y+dy*t});
  if(distance<best.distance)best={index:i,distance};
 }
 const prefix=path.slice(0,best.index+1).map(q=>({...q}));
 if(dist(prefix.at(-1),root)>.001)prefix.push({...root});
 return prefix;
}
function v437BakeCollection(e,owner,point,at){
 // A terminal grid address cannot overrule a contested continuous pass.
 const liveReception=continuousPitch&&e.type==='pass';
 // Once the actual loose-ball race has selected a winner, another runner's
 // planned final cell cannot take the ball away or cancel the collection.
 // Stage17 keeps the ball still until the final approach is complete.
 const arrival=continuousPitch&&e.type==='scramble'&&e.looseArrivals?.find(a=>a.player===owner);
 const occupant=continuousPitch||liveReception||arrival?null:teams.flat().find(p=>v46CellEqual(playerPoint(p),point));
 if(occupant&&occupant!==owner){
  owner=occupant;e.motion.owner=owner;e.v46OriginalOwner=owner;if(e.gridPickup){e.gridPickup.owner=owner;e.gridPickup.cause='settled-occupied-cell';}if(e.trace.passReception){Object.assign(e.trace.passReception,{actualReceiver:nameOf(owner),sameTeam:owner.side===e.side,reason:'settled-occupied-cell'});}
  if(e.type==='pass'){e.result.outcome=owner.side===e.side?'complete':'intercept';e.result.winner=owner.side===e.side?owner:null;e.result.intercepter=owner.side!==e.side?owner:null;}
  if(e.type==='scramble'){e.result.winner=owner;e.result.outcome='won';if(e.v423LooseHold)e.v423LooseHold.owner=owner;}
  e.trace.occupiedControlPriority={player:nameOf(owner),point:{...point},reason:'实际球格有人，优先直接控制，不重抽邻格结果'};
  if(e.v422KeeperHold)e.v422KeeperHold=null;
  e.trace.possessionEpoch={fromSide:e.motion.initialCarrier?.side??null,toSide:owner.side,owner:nameOf(owner),controlAt:at,changed:e.motion.initialCarrier?.side!==owner.side,decisionAfterControl:true};
  if(e.trace.teamMovement){e.trace.teamMovement.postContactSide=owner.side;e.trace.teamMovement.postContactBall={...point};}
 }
 const root=continuousPitch&&e.v437Rebound?.owner===owner?e.v437Rebound.root:
   liveReception&&!e.gridPickup?v434ReactionRoot(e,owner,at):{...playerPoint(owner)};
 let collection=(liveReception&&collectionAtTouch(e,owner,point))||v437CollectRoot(owner,root,point),collectionPath=null;
 if(arrival){
  const a=arrival.anchor||arrival.from||root;
  const dx=(a.x-point.x)*105/FIELD_L,dy=(a.y-point.y)*68/FIELD_W;
  const d=Math.hypot(dx,dy),offset=.49;
  const x=point.x+offset*(d>.01?dx/d:-attackDir(owner.side))*FIELD_L/105;
  const y=point.y+offset*(d>.01?dy/d:0)*FIELD_W/68;
  collection={root:{x:clamp(x,.04,FIELD_L-.04),y:clamp(y,.04,FIELD_W-.04)},reachable:true,distance:offset};
 }
 if(!collection.reachable&&!liveReception){
  const m=v45Movement(e,owner),spent=m?.pathSteps||0;
  const allowance=Math.min(v45Performance(e,owner,'run').maxSteps,m?.maxSteps??Infinity);
  const remaining=Math.max(0,allowance-spent),blocked=new Set(teams.flat().filter(p=>p!==owner).map(p=>v45CellKey(cellOf(playerPoint(p)))));
  const path=findGridPath(cellOf(root),cellOf(point),blocked,remaining);
  if(path){collectionPath=path.map((c,i)=>i?cellPoint(c.col,c.row):root);collection=v437CollectRoot(owner,collectionPath.at(-1),point);}
 }
 if(!collection.reachable){v437DropRemoteOwner(e,owner,point,at);return;}
 const target=collection.root;
 // Preserve a legal existing recovery path after a tackle. Its ball already has
 // a touch/drive sequence; this adapter handles receptions, pickups and rebounds.
 owner.tx=target.x;owner.ty=target.y;let m=v45Movement(e,owner);
 if(collectionPath?.length>1){
  const extra=collectionPath.length-1;
  if(!m){m={player:nameOf(owner),duty:'ACTUAL_COLLECTION',from:{...e.initialPositions.get(owner)},to:target,path:[{...root}],pathSteps:0,maxSteps:v45Performance(e,owner,'run').maxSteps};e.trace.movements.push(m);}
  // The collection route begins at `at`, after the ball's flight. Count its
  // grid steps, but never append it to the pre-contact response path.
  m.collectionPath=collectionPath.map(q=>({...q}));m.pathSteps=(m.pathSteps||0)+extra;m.collectionSteps=extra;m.collectionUsesOriginalAllowance=true;
 }
 // Collection starts after the flight contact. Keep the pre-contact route
 // unchanged; Stage17 draws the short post-contact settle to `target`.
 if(m)m.to={...target};
 // An aerial defender can be assigned a later settled root before this
 // collection is baked. Reachability was resolved at an earlier waypoint;
 // replay must stop there until the ball arrives, then draw the collection.
 const contactRoot=e.ballFlight?(e.trace.reachability||[]).filter(r=>r.eligible&&r.player===nameOf(owner)&&r.root&&r.contactTime<=at+.01).sort((a,b)=>Math.abs(a.contactTime-e.impactTime)-Math.abs(b.contactTime-e.impactTime))[0]:null;
 if(m&&contactRoot&&!m.receivingRun){const index=m.path?.findIndex(q=>dist(q,contactRoot.root)<.1)??-1;
  if(index>=0&&index<m.path.length-1){m.path=m.path.slice(0,index+1);m.presentationPath=null;m.presentationCurve=null;m.segments=null;m.presentationSpeed=pathLength(m.path)/Math.max(.01,contactRoot.contactTime-(m.startTime||0));}
 }
 const track=e.motion.tracks.get(owner);if(track){
  track.to={...target};
  if(e.type==='pass'&&e.ballFlight){
   // The reception root was solved after the original flight track was made.
   // Its old anchor can still point to the receiver's starting cell, causing
   // the last part of the approach to run backwards before pickup.
   track.anchor={...target};track.v45Path=m?.path||track.v45Path;track.v45ContactRoot={...(contactRoot?.root||target)};
  }
 }
 // Read the same trajectory the viewer sees immediately before pickup. The
 // previous owner-null probe could return the old cell even after the player
 // had reached the receiving spot, replaying their run a second time.
 const shown=e.motion.owner,original=e.v46OriginalOwner;e.motion.owner=null;e.v46OriginalOwner=null;
 let from;try{from={...samplePlayerMotionStage16(e,owner,Math.max(0,at-.0001)).point};}
 finally{e.motion.owner=shown;e.v46OriginalOwner=original;}
 const seconds=Math.max(.1,dist(from,target)/12),touchAt=at+seconds,finalBall=v46ControlBall(target,owner.side);
 const c=e.v437Collection={owner,from,to:target,point:{...point,z:0},at,touchAt,finalBall,precontactPath:contactRoot&&!m?.receivingRun?v543PathToContact(track?.v45Path||m?.path,contactRoot.root):null,precontactTime:contactRoot?.contactTime,precontactStart:m?.startTime||0};
 const row=e.trace.teamMovement?.decisions.find(r=>r.player===nameOf(owner));if(row){row.to={...target};row.pathSteps=m?.pathSteps||0;row.collectionSteps=m?.collectionSteps||0;row.actualTouchAt=touchAt;}
 if(e.gridPickup){e.gridPickup.ownerDribble=null;e.gridPickup.finalBall={...finalBall};const roots=e.gridPickup.frozenRoots.get(owner);if(roots){roots.to={...target};}e.gridPickup.cushion=seconds+.12;}
 if(e.v423LooseHold){e.v423LooseHold.root={...target};e.v423LooseHold.time=touchAt;}if(e.v422KeeperHold){e.v422KeeperHold.root={...target};e.v422KeeperHold.time=touchAt;}if(e.trace.keeperHold){e.trace.keeperHold.root={...target};e.trace.keeperHold.time=touchAt;}if(e.trace.looseControl){e.trace.looseControl.root={...target};e.trace.looseControl.time=touchAt;}
 e.motion.recoveryDribble=null;e.motion.bufferRoot={...from};e.motion.bufferBall={...point};e.motion.impactBall={...point};e.duration=Math.max(e.duration,touchAt+.06);e.timeline.total=e.duration;e.motion.bufferEnd=touchAt+.06;
 e.trace.controlExecution={player:nameOf(owner),point:{...point},from,to:{...target},at,touchAt,actualTouch:true,controlled:true,gridStepsGranted:0,rootCellBefore:cellOf(root),rootCellAfter:cellOf(target),collectionSteps:collectionPath?collectionPath.length-1:0,remainingAllowanceRespected:true,ballTravelBeforeTouch:0,maximumCushionDistance:dist(point,finalBall),reason:'球留在实际接触点，球员用原额度靠近后触球；不赠步，触球后短距离缓冲'};
 if(e.trace.gridControl){e.trace.gridControl.controlledAt=touchAt;e.trace.gridControl.controlPoint={...point};}
 if(e.trace.possessionEpoch)e.trace.possessionEpoch.controlAt=touchAt;
}
const v437PrepareBefore=prepareEventMotionStage14;
function prepareEventMotionStage15(e){
 v437PrepareBefore(e);
 // Contact is baked before publication; only executed contacts spend the round cap.
 const at=Math.min(e.impactTime??Infinity,e.contact?.time??Infinity),actual=!!(e.contact&&e.result.contactOccurred)&&!(e.rules?.stop?.at<at-.001);
 if(continuousPitch){
  const attempts=[];
  if(actual)for(const p of new Set(e.v437AttemptPlayers||[e.contact.challenger,e.contact.helper].filter(Boolean))){
   const slide=!!(p===e.contact.challenger?e.result.slide:e.contact.helperSlide);
   attempts.push({side:p.side,num:p.num,player:nameOf(p),at:e.contact.time,ready:p.recoverFor||0,slide});
  }
  e.trace.tackleAllowance={unit:'recovery',attempts};
 }else{
 e.trace.tackleAllowance={round:state.round,limit:1,unit:'scoring-round; both normal slots shared',attempts:[]};
 if(actual)for(const p of e.v437AttemptPlayers||[e.contact.challenger,e.contact.helper].filter(Boolean)){const used=p.v437TackleRound===state.round;if(!used){p.v437TackleRound=state.round;e.trace.tackleAllowance.attempts.push({player:nameOf(p),side:p.side,round:state.round,actionSlot:e.actionSlot,before:0,after:1});}}
 }
 const t=e.v437TackleResult;e.trace.tackleOutcome=t?{winner:nameOf(t.winner),success:true,roll:t.roll,controlChance:.4,reboundChance:.6,branch:t.branch,point:t.point,contactCell:cellOf(t.point),landing:t.landing||null,directionRoll:t.directionRoll??null,validNeighbours:t.validNeighbours||null}:null;
 if(e.rules?.verdict)return;
 if(t?.branch==='rebound'){
  e.gridPickup=null;e.motion.owner=null;e.v46OriginalOwner=null;e.motion.recoveryDribble=null;e.v423LooseHold=null;e.v422KeeperHold=null;e.trace.gridControl=null;
  let owner=continuousPitch?null:teams.flat().find(p=>v46CellEqual(playerPoint(p),t.landing))||null;
  const route=buildBallRoute({...t.point,z:0},{...t.landing,z:0},{kind:'ground',speed:18});
  e.v437Rebound={route,at:e.impactTime,end:e.impactTime+route.duration,owner};e.ballAfter=[route];e.result.landing={...t.landing};e.end={...t.landing};
  e.duration=Math.max(e.duration,e.v437Rebound.end+.12);e.timeline.total=e.duration;
  if(continuousPitch){
   // Sample before contact using the same motion as the collection adapter.
   // A destination the defender will reach later grants no possession.
   const at=Math.max(0,e.v437Rebound.end-.0001);
   let closest=Infinity;
   for(const p of teams.flat()){
    const root=samplePlayerMotionStage16(e,p,at).point;
    const gap=pitchDistance(root,t.landing);
    if(gap>.9||gap>=closest)continue;
    closest=gap;owner=p;e.v437Rebound.root={...root};
   }
   e.v437Rebound.owner=owner;
   (e.pitchProbes??={}).rebound=1;
   if(owner)e.pitchProbes.reboundControlled=1;
  }
  e.trace.tackleOutcome.landingOwner=owner?nameOf(owner):null;e.trace.tackleOutcome.loose=!owner;e.trace.tackleOutcome.flightStart=e.impactTime;e.trace.tackleOutcome.flightEnd=e.v437Rebound.end;
  e.trace.possessionEpoch=owner?{fromSide:e.contact.carrier.side,toSide:owner.side,owner:nameOf(owner),controlAt:e.v437Rebound.end,changed:owner.side!==e.contact.carrier.side,decisionAfterControl:true}:null;
  if(owner){e.result.outcome=e.type==='carry'?'tackled':'won';e.result.turnoverPlayer=owner;e.result.winner=owner;e.motion.owner=owner;e.v46OriginalOwner=owner;e.trace.teamMovement.postContactSide=owner.side;e.trace.teamMovement.postContactBall={...t.landing};e.trace.ownershipTaskHistory={cancelledAt:e.v437Rebound.end,oldPhase:e.contact.carrier.side,newPhase:owner.side,decisionDeferredUntilNextActionSlot:true,noSecondAssignment:true};v437BakeCollection(e,owner,t.landing,e.v437Rebound.end);}else e.v437Uncontrolled={point:{...t.landing,z:0},at:e.v437Rebound.end};
  if(e.contact){
   for(const p of [e.contact.carrier,e.contact.challenger,e.contact.helper].filter(Boolean)){
    if(p===owner)continue;
    const track=e.motion.tracks.get(p);if(!track)continue;
    track.to={x:p.tx,y:p.ty};
    const needed=dist(track.anchor,track.to)/Math.max(1,v45Performance(e,p).playbackSpeed);
    e.duration=Math.max(e.duration,e.impactTime+needed+.025);e.timeline.total=e.duration;
   }
  }
  return;
 }
 const owner=e.gridPickup?.owner||e.motion.owner;
 if(owner&&['pass','shoot','scramble'].includes(e.type)&&e.result.outcome!=='aerial_pending'){
  const point=e.gridPickup?.point||e.result.impactPoint||e.result.landing,at=e.gridPickup?.time??e.impactTime;
  // A goalkeeper catch already freezes the keeper at the actual contact root.
  // Baking a second collection from an older pre-contact sample would make the
  // keeper travel again after the ball is held, then snap back at settlement.
  if(point&&e.v422KeeperHold?.player!==owner)v437BakeCollection(e,owner,point,at);
 }
}
const v437SampleBefore=samplePlayerMotionStage16;
function samplePlayerMotionStage17(e,p,t){const s=v437SampleBefore(e,p,t),c=e.v437Collection;if(c&&p===c.owner&&t>=c.at){const hands=isGoalkeeper(p)&&!(e.type==='pass'&&e.side===p.side)&&inGridPenaltyArea(p.side,c.to);s.point=motionLerp(c.from,c.to,motionEase((t-c.at)/(c.touchAt-c.at)));s.pose=t<c.touchAt?'run':quickLoosePose(false,true,hands);s.activeAnimation=t<c.touchAt?2:hands?14:4;s.clip=null;}return s;}
const v437CaptureBefore=captureMotionSampleStage2;function captureMotionSampleStage3(e){if(!e.v437Updating)return v437CaptureBefore(e);}
const v437UpdateBefore=updateEventMotionStage6;
function updateEventMotionStage7(e){
 e.v437Updating=true;try{v437UpdateBefore(e);}finally{e.v437Updating=false;}const t=e.elapsed,c=e.v437Collection,b=e.v437Rebound;let ball=null;
 if(b&&t>=b.at)ball=sampleBallRoute(b.route,clamp((t-b.at)/(b.end-b.at),0,1));
 if(e.v437Uncontrolled&&t>=e.v437Uncontrolled.at)ball=e.v437Uncontrolled.point;
 if(c){
  const imp=e.impactTime||0;
  if(t>=c.at){
   ball=t<c.touchAt?c.point:motionLerp(c.point,c.finalBall,motionEase((t-c.touchAt)/Math.max(.06,e.duration-c.touchAt)));
  }else if(c.at>imp+.03&&t>=imp){
   const origin=e.result?.impactPoint||e.ballFlight?.end||e.contact?.point;
   if(origin&&dist(origin,c.point)>.25){
    const u=clamp((t-imp)/(c.at-imp),0,1);
    ball={...motionLerp(origin,c.point,motionEase(u)),z:(origin.z||0)*(1-u)+Math.sin(u*Math.PI)*.22};
   }
  }
 }
 if(ball){state.ball.x=ball.x;state.ball.y=ball.y;state.ballZ=ball.z||0;state.ballHeight=state.ballZ*22*project(ball.x,state.ball.y).s;}captureMotionSample(e);
}
const v437ExportBefore=playerExportSnapshotStage3;
function playerExportSnapshotStage4(p){return {...v437ExportBefore(p),spectacleSkills:[...(p.spectacleSkills||[])],combinationSkills:[...combinationSkills(p)],offballRunSkill:hasOffballRunSkill(p),offballRunSkillUsedThisRound:p.v510RunRound===state.round,defensiveBurstSkill:hasDefensiveBurstSkill(p),defensiveTeamRunUsedThisSeries:p.v530DefRunSeries===state.v530AttackSeries?.id,stun:{active:false,untilRound:0,reason:null,cell:null},activeTackle:continuousPitch?{remaining:p.recoverFor||0,unit:'event-seconds'}:{round:state.round,used:p.v437TackleRound===state.round?1:0,limit:1}};}


const v437CheckBefore=checkCompletedEventStage12;
function checkCompletedEventStage13(e){const c=v437CheckBefore(e),x=e.trace.controlExecution;c.noStunApplied=!(e.trace.stunApplied||[]).length;c.controlRequiresReachableTouch=!x?.controlled||x.maximumCushionDistance<=2.3&&x.remainingAllowanceRespected;c.reboundOneNeighbour=!e.v437Rebound||cellDistance(cellOf(e.contact.point),cellOf(e.result.landing))===1;return c;}
const v437StartBefore=startMatchStage7;function startMatchStage8(...args){if(state.phase==='setup'){startForm(state,teams,platform.formRandom||(()=>Math.random()));state.specialRewardPolicy='disabled';state.simpleDensity=0;state.v530AttackSeries=null;state.v530AttackSeriesSequence=0;resetSpecialMoves(state);/* Old spectacle success bonuses are dormant; new specialMoves contest natively. */}for(const p of teams.flat()){if(continuousPitch){delete p.runHeading;delete p.recoverFor;delete p.lastContest}delete p.v437TackleRound;delete p.v510RunRound;delete p.v530DefRunSeries;p.stunUntilRound=0;p.stunReason=null;}return v437StartBefore(...args);}

// V4.38 execution tuning is read only after the intent was confirmed.
function v438Execution(){return v429Tuning().executionAdjustments||TUNING_DEFAULTS.executionAdjustments;}
const v438TackleBefore=v417ModelStage0;
function v417ModelStage1(carrier,defenders){const m=v438TackleBefore(carrier,defenders),points=v438Execution().tackle[defenders[0]?.side??1-carrier.side],p=shiftProbability(m.defenderWin,points);return {...m,baseDefenderWin:m.defenderWin,defenderWin:p,carrierWin:1-p,tuningPoints:points};}
const v438ShotBefore=v411ShotCalibrationStage1;
function v411ShotCalibrationStage2(e){
 const point=e.result.aerial?.contactPoint||playerPoint(e.actor),opponents=v411Opponents(e.side),nearest=opponents.length?Math.min(...opponents.map(p=>dist(p,point))):100,pressure=clamp((2.5-nearest)/2.5,0,1),mode=e.result.aerial?.mode||'foot',keeper=teams[1-e.side].find(isGoalkeeper),x=v438Execution();
 let ref=calibratedShot(point,e.side,{shooting:5,heading:5,control:5,awareness:5,keeper:5,pressure,mode});
 if(e.result.restart?.kind==='penalty')ref={...ref,mode:'penalty',onTarget:.90,goalGivenOnTarget:.76/.90};
 const attack=diceUpper(e.actor,mode==='header'?'headerShot':'shot'),kr=keeper?diceRating(keeper,'keeper'):5,base=shootingProfile({attack,keeper:kr*EXECUTION_BALANCE.keeper,referenceOnTarget:ref.onTarget,referenceGivenTarget:ref.goalGivenOnTarget,onTargetPoints:x.shotOnTarget[e.side],keeperPoints:x.beatKeeper[e.side]});
 const shotSpecial=tryTriggerShotSpecial(e,{state,playerPoint,isGoalkeeper,randomFor,halftimeRound:HALFTIME_ROUND});
 let m=enhanceShot({...ref,...base,ratings:{technique:mode==='header'?e.actor.heading:e.actor.shooting,control:e.actor.control,awareness:e.actor.awareness,keeper:kr},executionTuning:{baseOnTarget:base.diceModel.baseOnTarget,baseBeatKeeper:base.diceModel.baseGivenTarget,onTargetPoints:x.shotOnTarget[e.side],beatKeeperPoints:x.beatKeeper[e.side]}},shotSpecial||specialFinish(e,state));
 m.diceModel={...base.diceModel,aimThreshold:attack*(1-m.onTarget),keeperUpper:inverseConditional(attack,attack*(1-m.onTarget),m.goalGivenOnTarget),specialRewardApplied:!!m.specialReward};return m;
}
const v438ScoreBefore=contestScoreStage1;
function contestScoreStage2(p,point,type,side=-1,distanceOverride=null){const score=v438ScoreBefore(p,point,type,side,distanceOverride),e=state.event;const reward=e&&(e.shotSpecialReward||specialFinish(e,state));if(reward&&type==='SHOT_BLOCK'&&p.side===e.side)return score*reward.policy.shotBlockAttackMultiplier;if(reward&&['HEADER','VOLLEY'].includes(type)&&p.side===e.side)return score*reward.policy.headerAttackMultiplier;if(type!=='SAVE'||!e||!isGoalkeeper(p)||e.result.positionShotModel?.diceModel)return score;const points=v438Execution().beatKeeper[e.side];if(!points)return score;const m=e.result.positionShotModel,base=m?.executionTuning?.baseBeatKeeper??.5,adjusted=shiftProbability(base,points);if(adjusted===1)return -1e9;if(adjusted===0)return 1e9;const ratio=((1-adjusted)/adjusted)/((1-base)/Math.max(base,.000001));return score*Math.sqrt(Math.max(.001,ratio));}

// V4.45: scenes are preflighted once; highlight results are immutable before display.
const v453Chains=createRollingChains({get state(){return state;},point:playerPoint,coaching:v446Coaching,tuning:v429Tuning,decisionConfig:()=>DECISION_CONFIG,shotTarget:chooseShotTarget,random:randomFor});
const v445Highlights=createHighlightRuntime({chains:v453Chains,get teams(){return teams;},get state(){return state;},tuning:v429Tuning,mode:()=>state.highlightMode||'normal',point:playerPoint,project,name:nameOf,isKeeper:isGoalkeeper,performance:v45Performance,passRange:maxPassRange,chemistry:v424Chemistry,rules:v415Rules,random:randomFor,log:addLog,touch:v415Touch});
function prepareEventMotionStage16(e){
 // The classic highlight pass can replace a resolved tackle with a second
 // staged slide. The 3D viewer uses the native contest and the real trajectory.
 if(continuousPitch)prepareEventMotionStage15(e);
 else v445Highlights.prepare(e,prepareEventMotionStage15);
 if(e.v434Preparation)return;
 // Response positions during flight are sampled from the same path used by
 // contact eligibility. Continue the recovery from that path at impact.
 if(e.ballFlight)for(const p of teams.flat()){
  const m=v45Movement(e,p),track=e.motion.tracks.get(p);
  if(m?.path?.length&&!m.ordinaryOffBall&&p!==e.actor&&track)track.anchor={...v45PointAt(e,p,e.impactTime)};
 }
 v540KeepConcurrentPathGridLegal(e);
 v540RecordConcurrentDefence(e);
 v530KeepGoalkeeperLandingFree(e);
 v530PlanSettledDefensiveRun(e);
 // All football outcomes are settled here. Only now may screen time be fitted
 // to the distance of each solved run; this cannot alter a contact or grid.
 v430FitPresentation(e,true);
 const longest=Math.max(e.duration,...e.trace.movements.filter(m=>m.ordinaryOffBall).map(m=>m.arrivalTime||0));
 if(longest>e.duration+.001){e.duration=longest;e.timeline.total=longest;v430FitPresentation(e,true);}
 // A rebound or tackle can stop an approved off-ball run in the middle of a
 // grid step. Keep its complete logical route for the allowance audit, but
 // present only the prefix ending at the settled physical position.
 for(const m of e.trace.movements.filter(m=>m.ordinaryOffBall&&m.path?.length&&dist(m.path.at(-1),m.to)>.1&&m.player!==(e.v437Collection?.owner?nameOf(e.v437Collection.owner):null))){
  const prefix=v543PathToContact(m.path,m.to),seconds=Math.max(.01,(m.arrivalTime||e.duration)-(m.startTime||0));
  m.presentationPath=prefix;m.presentationCurve=buildSmoothPath(prefix,{eraseLoops:true});m.presentationSpeed=m.presentationCurve.length/seconds;
  m.segments=[{startTime:m.startTime||0,path:prefix,seconds}];
 }
 // Both the pickup and collection were prepared before the final time fit.
 // Sample their visible handoff roots again, otherwise a runner changes pace
 // on one side of the contact but inherits the old root on the other side.
 if(e.gridPickup?.frozenRoots?.size){
  const pickup=e.gridPickup,original=e.motion.owner;
  if(e.v46OriginalOwner!==undefined)e.motion.owner=e.v46OriginalOwner;
  try{for(const p of teams.flat()){
   const roots=pickup.frozenRoots.get(p);if(!roots)continue;
   // Later legal settlement may revise a player's final cell after the
   // pickup matching. The pickup playback must end at that same solved cell.
   roots.to={x:p.tx,y:p.ty};
   roots.from={...samplePlayerMotionStage16(e,p,Math.max(0,pickup.time-.0001)).point};
   const seconds=Math.max(.08,dist(roots.from,roots.to)/v45Performance(e,p).playbackSpeed+.025);
   pickup.settleTimes?.set(p,seconds);e.duration=Math.max(e.duration,pickup.time+seconds);
  }}finally{e.motion.owner=original;}
  const ownerRoots=pickup.frozenRoots.get(pickup.owner);
  if(pickup.ownerDribble&&ownerRoots){const seconds=pickup.settleTimes.get(pickup.owner);pickup.ownerDribble=buildDribbleMotion([ownerRoots.from,ownerRoots.to],pickup.time,pickup.time+seconds,{startBall:pickup.point});}
 }
 if(e.v437Collection){
  const c=e.v437Collection;
  // Use the same owner state as the visible pre-contact frame. A null-owner
  // probe omits the receiver's final approach blend and makes them run back
  // to an older point just as the pass arrives.
  c.from={...samplePlayerMotionStage16(e,c.owner,Math.max(0,c.at-.0001)).point};
  c.touchAt=c.at+Math.max(.1,dist(c.from,c.to)/12);
  e.duration=Math.max(e.duration,c.touchAt+.06);e.motion.bufferEnd=Math.max(e.motion.bufferEnd,c.touchAt+.06);
 }
 e.timeline.total=e.duration;
 if(!['goal','out'].includes(e.result.outcome)&&!e.v445Static&&!e.gridPickup){
  const contactSet=new Set(e.contact?[e.contact.carrier,e.contact.challenger,e.contact.helper].filter(Boolean):[]);
  for(const p of teams.flat()){
   if(p===e.motion.owner||p===e.v437Collection?.owner||p===e.v422KeeperHold?.player||p===e.v423LooseHold?.owner||contactSet.has(p))continue;
   const m=v45Movement(e,p);
   if(!m||m.ordinaryOffBall||m.segments||m.landingRun||!m.path?.length)continue;
   const endTarget={x:p.tx,y:p.ty},shownEnd=v45PointAt(e,p,e.duration);
   if(dist(shownEnd,endTarget)<=.04)continue;
   const reachTimes=(e.trace?.reachability||[]).filter(r=>r.eligible&&r.player===m.player&&Number.isFinite(r.contactTime)).map(r=>r.contactTime);
   const speed=Math.max(6,v45Performance(e,p).playbackSpeed);
   if(!m.pathSteps&&!reachTimes.length){
    const start=m.startTime||0,seconds=Math.max(.14,dist(m.path[0],endTarget)/speed);
    m.segments=[{startTime:start,path:[{...m.path[0]},endTarget],seconds}];
    e.duration=Math.max(e.duration,start+seconds+.02);
   }else{
    const baseTime=Math.max(m.arrivalTime||0,e.impactTime||0,...reachTimes);
    const basePoint=v45PointAt(e,p,baseTime),preStart=m.startTime||0,preSec=Math.max(.001,baseTime-preStart);
    const postSec=Math.max(.14,dist(basePoint,endTarget)/speed);
    m.segments=[{startTime:preStart,path:m.path,seconds:Math.max(.001,(m.arrivalTime||baseTime)-preStart)},{startTime:baseTime,path:[{...basePoint},endTarget],seconds:postSec}];
    e.duration=Math.max(e.duration,baseTime+postSec+.02);
   }
  }
  e.timeline.total=e.duration;
 }
 if(e.v437Collection){
  const c=e.v437Collection;
  c.from={...samplePlayerMotionStage16(e,c.owner,Math.max(0,c.at-.0001)).point};
  c.touchAt=Math.min(e.duration-.06,Math.max(c.touchAt,c.at+Math.max(.1,dist(c.from,c.to)/12)));
  if(c.touchAt<=c.at+.01)c.touchAt=c.at+.1;
 }
 if(!['goal','out'].includes(e.result.outcome)){
  const owner=e.motion.owner;if(e.v46OriginalOwner!==undefined)e.motion.owner=e.v46OriginalOwner;
  try{
   e.playbackTerminalCorrections=new Map();
   for(const p of teams.flat()){
    const shown=samplePlayerMotionStage18(e,p,e.duration).point,dx=p.tx-shown.x,dy=p.ty-shown.y;
    if(Math.hypot(dx,dy)>.04)e.playbackTerminalCorrections.set(p,{dx,dy});
   }
  }finally{e.motion.owner=owner;}
 }
}
function v530KeepGoalkeeperLandingFree(e){
 if(continuousPitch||e.rules?.verdict)return;
 for(const keeper of teams.flat().filter(isGoalkeeper)){
  const occupied=teams.flat().some(p=>p!==keeper&&v46CellEqual(playerPoint(p),playerPoint(keeper)));
  if(!occupied)continue;
  const movement=v45Movement(e,keeper),path=movement?.path||[],old={...playerPoint(keeper)},free=[e.initialPositions.get(keeper),...path].filter(Boolean).filter(q=>!teams.flat().some(p=>p!==keeper&&v46CellEqual(playerPoint(p),q))).sort((a,b)=>dist(a,old)-dist(b,old))[0];
  if(!free||teams.flat().some(p=>p!==keeper&&v46CellEqual(playerPoint(p),free)))continue;
  keeper.tx=free.x;keeper.ty=free.y;
  if(movement){const index=path.findIndex(q=>v46CellEqual(q,free));movement.path=index>=0?path.slice(0,index+1):[{...e.initialPositions.get(keeper)},{...free}];movement.to={...free};movement.pathSteps=Math.min(movement.pathSteps,movement.path.length-1);movement.arrivalTime=movement.startTime+pathLength(movement.path)/Math.max(1,v45Performance(e,keeper).playbackSpeed);}
  const track=e.motion.tracks.get(keeper);if(track)track.to={...free};
  if(e.v422KeeperHold?.player===keeper)e.v422KeeperHold.root={...free};
  if(e.trace.keeperHold?.player===nameOf(keeper))e.trace.keeperHold.root={...free};
  if(e.v437Collection?.owner===keeper)e.v437Collection.to={...free};
  if(e.gridPickup?.owner===keeper){const root=e.gridPickup.frozenRoots?.get(keeper);if(root)root.to={...free};e.gridPickup.finalBall=v46ControlBall(free,keeper.side);}
  if(e.motion.owner===keeper)e.motion.bufferRoot={...free};
  e.trace.keeperLandingCorrection={player:nameOf(keeper),from:old,to:{...free},reason:'触球判定已确定；门将落位避开队友已占格，已有触球仍按当时实际位置结算'};
 }
}
// The attacking action and every legal ball response are already final here.
// This one positional run is solved from that result, then played alongside
// the visible action. It cannot retroactively intercept or tackle its ball.
function v530CurrentAttackSeries(side){
 if(state.v530AttackSeries?.side!==side){state.v530AttackSeries={id:(state.v530AttackSeriesSequence||0)+1,side,used:0,defensiveRuns:0,burstUsed:false};state.v530AttackSeriesSequence=state.v530AttackSeries.id;}
 return state.v530AttackSeries;
}
function v530ChooseDefensiveRun(e,defendingSide,ledger,{carrierOnly=false,maxThreatDistance=2}={}){
 const owner=e.gridPickup?.owner||e.motion?.owner||e.actor;
 if(!owner||owner.side!==e.side||isGoalkeeper(owner))return null;
 const all=teams.flat(),points=new Map(all.map(p=>[p,{...playerPoint(p)}])),fixed=new Set([owner,...e.responses.map(r=>r.player)]);
 const plan=v416DutyPlan(e,e.side,playerPoint(owner),points,fixed,null,1,false),tasks=new Map(plan.tasks.map(t=>[t.id,t]));
 const attackers=carrierOnly?[owner]:all.filter(p=>p.side===e.side&&!isGoalkeeper(p));
 const rows=all.filter(p=>p.side===defendingSide&&!isGoalkeeper(p)&&!fixed.has(p)&&p.v530DefRunSeries!==ledger.id&&dist(points.get(p),e.initialPositions.get(p))<.05).map(p=>{
  const id=v416PlayerId(p),task=tasks.get(id),from=points.get(p),threatDistance=Math.min(...attackers.map(q=>cellDistance(cellOf(from),cellOf(points.get(q)))));
  return {id,side:p.side,kind:task?.kind,targetGap:task?.target?dist(from,task.target):0,mayMove:!!task?.target&&dist(from,task.target)>.5,burstSkill:hasDefensiveBurstSkill(p),threatDistance,targetThreatDistance:task?.target?Math.min(...attackers.map(q=>cellDistance(cellOf(task.target),cellOf(points.get(q))))):Infinity};
 });
 const byId=new Map(all.map(p=>[v416PlayerId(p),p]));
 for(let pool=rows;pool.length;){
  const chosen=chooseDefensiveRunners(pool,{defendingSide,remaining:1,burstUsed:ledger.burstUsed,maxThreatDistance})[0];
  if(!chosen)break;
  const p=byId.get(chosen.id),intent=tasks.get(chosen.id),from=points.get(p),perf=v45Performance(e,p,'run'),maxSteps=chosen.kind==='burst'?Math.min(2,perf.maxSteps):perf.maxSteps;
  const solved=resolveTurnExecution({actors:[{id:chosen.id,side:defendingSide,from,maxSteps,intent}],stationary:all.filter(q=>q!==p).map(q=>({id:v416PlayerId(q),...points.get(q)})),orderOffset:state.round*NORMAL_ACTIONS_PER_ROUND+e.actionSlot,maxIterations:4}).movements[0];
  if(!solved?.pathSteps){pool=pool.filter(q=>q.id!==chosen.id);continue;}
  const ballCell=cellOf(points.get(owner));
  if(carriedIntoOwnBox(ballCell,defendingSide)){
   const before=new Map(teams[defendingSide].filter(q=>!isGoalkeeper(q)).map(q=>[q,cellOf(points.get(q))]));
   const after=new Map(before);after.set(p,cellOf(solved.to));
   if(vacatesBoxThreat(boxCoverage(before,ballCell,defendingSide),boxCoverage(after,ballCell,defendingSide))){pool=pool.filter(q=>q.id!==chosen.id);continue;}
  }
  return {p,chosen,intent,from,perf,maxSteps,solved};
 }
 return null;
}
// Plan the defender against the attacking route before the carry is resolved.
// The route and movement budgets are grid facts; playback seconds never decide
// whether a tackle is legal. A defender who only gets near the route can still
// cover the next action, but cannot roll a tackle on this one.
function v540PlanConcurrentDefence(e){
 if(continuousPitch)return;
 if(e.type==='pass')v540PlanConcurrentPassDefence(e);
 else if(e.type==='carry')v540PlanConcurrentDribbleDefence(e);
 if(!e.v540ConcurrentDefense&&['pass','carry'].includes(e.type))v540PlanConcurrentShapeRun(e);
}
function v540PlanConcurrentShapeRun(e){
 const ledger=state.v530AttackSeries;
 if(e.v530SeriesAction<=1||!ledger||ledger.id!==e.v530SeriesId||ledger.defensiveRuns>=DEFENSIVE_RUN_SLOTS||e.v500PlannedSkill||e.result.restart||e.tackleTrigger||e.v428BlockedEncounter)return;
 const selected=v530ChooseDefensiveRun(e,1-e.side,ledger,{carrierOnly:true,maxThreatDistance:4});
 if(!selected)return;
 const {p,chosen,intent,from,perf,maxSteps,solved}=selected,id=chosen.id;
 const path=solved.path.map(q=>({...q})),to={...solved.to};
 e.trace.movements.push({player:nameOf(p),playerId:id,duty:intent.kind,from:{...from},to,path,pathSteps:solved.pathSteps,maxSteps,arrivalTime:pathLength(path)/perf.playbackSpeed,speed:perf.speed,performance:perf,ordinaryOffBall:true,turnExecution:true,defensiveTeamRun:true,concurrentDefence:true});
 p.tx=to.x;p.ty=to.y;p.reaction=intent.kind;p.v530DefRunSeries=ledger.id;ledger.defensiveRuns++;if(chosen.kind==='burst')ledger.burstUsed=true;
 let contactRequested=false;
 if(e.type==='carry'&&e.result.moveIntent!=='protect'&&v437CanTackle(p)&&solved.pathSteps+2<=maxSteps&&attackDir(e.side)*(to.x-playerPoint(e.actor).x)>=-.01&&adjacentContact(e.actor,p,e)&&v434RearChoice(e,p,{a:playerPoint(e.actor),b:to}).attemptRequested){
  e.result.moveIntent='dribble';e.tackleTrigger={intent:'dribble',defender:p,pathIndex:v45Movement(e,e.actor)?.pathSteps||0,cell:cellOf(playerPoint(e.actor)),path:v45Movement(e,e.actor)?.path.map(cellOf)||[],initialDefenderCell:cellOf(from),jointDefence:true};
  e.responses.push({player:p,kind:'PRESS',target:playerPoint(e.actor),priority:150});contactRequested=true;
  (e.trace.tackleDecisions??=[]).push({player:nameOf(p),eligible:true,selected:true,executionSelected:true,attemptRequested:true,mandatoryDribbleAttempt:true,probability:1,roll:null,utility:1000,reason:'攻守共同验算：补位者赶到合法接触点并尝试抢断'});
 }
 e.v540ConcurrentDefense={playerId:id,from:{...from},to,path,steps:solved.pathSteps,contactRequested,kind:chosen.kind,beforeVerdict:true};
}
function v540PlanConcurrentPassDefence(e){
 const ledger=state.v530AttackSeries;
 if(e.v530SeriesAction<=1&&e.v590Flight!=='long-air'||!ledger||ledger.id!==e.v530SeriesId||ledger.defensiveRuns>=DEFENSIVE_RUN_SLOTS||e.v500PlannedSkill||e.result.restart||!e.ballRoute)return;
 const firstFlight=e.v530SeriesAction<=1,flightStart=firstFlight?v45Release(e)+.025:0;
 const all=teams.flat(),occupied=new Set(all.map(p=>v45CellKey(cellOf(playerPoint(p))))),flight=crossedRouteCells(e.ballRoute).filter(c=>c.enter>.08&&c.enter<.94),end=cellOf(e.flightTarget||e.target),choices=[],defendingSide=1-e.side;
 const defenders=teams[defendingSide].filter(p=>!isGoalkeeper(p)),before=defenders.map(p=>cellOf(playerPoint(p))),duties=new Map((e.v430Confirmed?.tasks||[]).map(t=>[t.id,t]));
 const attackers=teams[e.side].filter(p=>!isGoalkeeper(p)&&p!==e.actor).map(p=>({cell:cellOf(playerPoint(p)),receiver:false}));
 attackers.push({cell:end,receiver:true});
 for(const p of teams[1-e.side]){
  if(isGoalkeeper(p)||p.v530DefRunSeries===ledger.id||e.responses.some(r=>r.player===p)||v45Movement(e,p))continue;
  const from=e.initialPositions.get(p),start=cellOf(from),perf=v45Performance(e,p,'run'),blocked=new Set(occupied),ownGoal={x:goalX(e.side),y:40.1818181818182};blocked.delete(v45CellKey(start));
  const targets=[...flight.map(c=>({col:c.col,row:c.row,enter:c.enter,intercept:true})),...[-1,0,1].flatMap(dx=>[-1,0,1].map(dy=>({col:end.col+dx,row:end.row+dy,intercept:false,aerial:e.v590Flight==='long-air'&&(dx!==0||dy!==0)})))];
  for(const target of targets){
   if(target.col<0||target.col>=GRID_COLS||target.row<0||target.row>=GRID_ROWS||occupied.has(v45CellKey(target)))continue;
   if(!target.intercept&&cellDistance(target,end)!==1)continue;
   const route=findGridPath(start,target,blocked,Math.min(2,perf.maxSteps));if(!route||route.length<2)continue;
   const path=route.map((c,i)=>i?cellPoint(c.col,c.row):{...from}),steps=route.length-1,arrival=flightStart+pathLength(path)/perf.playbackSpeed;
   const to=path.at(-1),leavesDanger=dist(from,ownGoal)<42&&dist(to,ownGoal)>dist(from,ownGoal)+CELL_X*.75;
   if(leavesDanger&&!teams[1-e.side].some(q=>q!==p&&!isGoalkeeper(q)&&dist(playerPoint(q),ownGoal)<dist(from,ownGoal)&&Math.abs(playerPoint(q).y-to.y)<=2*CELL_Y))continue;
   const ballArrival=target.intercept?v45Release(e)+e.ballRoute.duration*routeTimeAtT(e.ballRoute,target.enter):target.aerial?v45Release(e)+e.ballRoute.duration:Infinity;
   const intercept=target.intercept&&arrival<=ballArrival+.01&&routePoint(e.ballRoute,target.enter).z<=1.35;
   const aerial=target.aerial&&arrival<=ballArrival+.01;
   if(target.intercept&&!intercept)continue;
   const after=defenders.map(q=>q===p?target:cellOf(playerPoint(q)));
   const value=defensiveMoveValue({before,after,attackers,side:defendingSide,intercept,target});
   const duty=duties.get(v416PlayerId(p)),dutyBonus=duty?.kind==='COUNTER'?-30:duty?.kind==='MARK'&&e.result.receiver&&duty.markedPlayer===v416PlayerId(e.result.receiver)?9:duty?.kind==='CUT_LANE'?7:duty?.kind==='APPROACH'?4:0;
   const score=value-steps*7+(target.intercept?8*(1-target.enter):0)+(aerial?46:0)-cellDistance(target,end)*1.5+dutyBonus;
   if(score<=0)continue;
   choices.push({p,from,perf,path,steps,to,intercept,aerial,score,coverageGain:value-(intercept?100:0)});
  }
 }
 choices.sort((a,b)=>b.score-a.score||a.p.num-b.p.num);
 const selected=choices[0];if(!selected)return;
 const {p,from,perf,path,steps,to,intercept,aerial}=selected,id=v416PlayerId(p);
 e.trace.movements.push({player:nameOf(p),playerId:id,duty:intercept?'CUT_LANE':aerial?'AERIAL_DEFEND':'MARK',from:{...from},to:{...to},path,pathSteps:steps,maxSteps:perf.maxSteps,startTime:flightStart,arrivalTime:flightStart+pathLength(path)/perf.playbackSpeed,speed:perf.speed,performance:perf,ordinaryOffBall:true,turnExecution:true,defensiveTeamRun:true,flightReleaseOnly:firstFlight});
 p.tx=to.x;p.ty=to.y;p.reaction=intercept?'CUT_LANE':aerial?'AERIAL_DEFEND':'MARK';p.v530DefRunSeries=ledger.id;ledger.defensiveRuns++;
 e.v540ConcurrentDefense={playerId:id,from:{...from},to:{...to},path,steps,contactRequested:false,interceptOpportunity:intercept,aerialLanding:aerial,coverageGain:selected.coverageGain,beforeVerdict:true};
}
function v540PlanConcurrentDribbleDefence(e){
 const ledger=state.v530AttackSeries;
 if(e.type!=='carry'||e.v530SeriesAction<=1||!ledger||ledger.id!==e.v530SeriesId||ledger.defensiveRuns>=DEFENSIVE_RUN_SLOTS||e.v500PlannedSkill||e.result.moveIntent==='protect'||e.tackleTrigger||e.v428BlockedEncounter)return;
 const carrierMove=v45Movement(e,e.actor);
 if(!carrierMove?.pathSteps||e.responses.some(r=>r.kind==='PRESS'&&r.player.side!==e.side))return;
 const destination=cellOf(carrierMove.to),travelled=carrierMove.path.map(cellOf),occupied=new Set(teams.flat().filter(p=>p!==e.actor).map(p=>v45CellKey(cellOf(e.initialPositions.get(p))))),choices=[],defendingSide=1-e.side;
 const defenders=teams[defendingSide].filter(p=>!isGoalkeeper(p)),before=defenders.map(p=>cellOf(e.initialPositions.get(p))),duties=new Map((e.v430Confirmed?.tasks||[]).map(t=>[t.id,t]));
 const attackers=teams[e.side].filter(p=>!isGoalkeeper(p)&&p!==e.actor).map(p=>({cell:cellOf(e.initialPositions.get(p)),receiver:false}));
 attackers.push({cell:destination,receiver:true});
 for(const p of teams[1-e.side]){
  if(isGoalkeeper(p)||p.v530DefRunSeries===ledger.id||e.responses.some(r=>r.player===p)||v45Movement(e,p))continue;
  const from=e.initialPositions.get(p),start=cellOf(from),perf=v45Performance(e,p,'run'),blocked=new Set(occupied);blocked.delete(v45CellKey(start));
  if(Math.min(...travelled.map(c=>cellDistance(start,c)))>3)continue;
  for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){
   if(!dx&&!dy)continue;
   const target={col:destination.col+dx,row:destination.row+dy};
   if(target.col<0||target.col>=GRID_COLS||target.row<0||target.row>=GRID_ROWS||attackDir(e.side)*dx<0||occupied.has(v45CellKey(target)))continue;
   const route=findGridPath(start,target,blocked,perf.maxSteps);
   if(!route||route.length<2)continue;
   // Never let a defender visibly pass through a carrier who has already
   // arrived at the same intermediate cell.
   if(route.slice(1).some((step,i)=>travelled.slice(0,i+2).some(c=>v45CellKey(c)===v45CellKey(step))))continue;
   const steps=route.length-1,spot=cellPoint(target.col,target.row);
   const inTime=!continuousPitch||(pathLength(route.map((q,i)=>i?cellPoint(q.col,q.row):from))+Math.max(0,dist(spot,carrierMove.to)-1.7))/perf.playbackSpeed<=carrierMove.arrivalTime+.12;
   const canChallenge=inTime&&v437CanTackle(p)&&steps+2<=perf.maxSteps&&v434RearChoice(e,p,{a:carrierMove.to,b:spot}).attemptRequested;
   const after=defenders.map(q=>q===p?target:cellOf(e.initialPositions.get(q)));
   const value=defensiveMoveValue({before,after,attackers,side:defendingSide,challenge:canChallenge,target});
   const duty=duties.get(v416PlayerId(p)),dutyBonus=duty?.kind==='COUNTER'?-30:duty?.kind==='APPROACH'?9:duty?.kind==='MARK'?4:duty?.kind==='COVER'?3:0;
   const score=value+(e.side===0?target.col:-target.col)*.5-steps*8-Math.abs(target.row-destination.row)*2+dutyBonus;
   if(score<=0)continue;
   choices.push({p,from,perf,route,steps,canChallenge,target,score,coverageGain:value-(canChallenge?100:0)});
  }
 }
 choices.sort((a,b)=>b.score-a.score||a.p.num-b.p.num);
 const selected=choices[0];if(!selected)return;
 const {p,from,perf,route,steps,canChallenge}=selected,path=route.map((c,i)=>i?cellPoint(c.col,c.row):{...from}),to=path.at(-1),id=v416PlayerId(p),movement={player:nameOf(p),playerId:id,duty:canChallenge?'PRESS':'COVER',from:{...from},to:{...to},path,pathSteps:steps,maxSteps:perf.maxSteps,arrivalTime:pathLength(path)/perf.playbackSpeed,speed:perf.speed,performance:perf,ordinaryOffBall:true,turnExecution:true,defensiveTeamRun:true,concurrentDefence:true};
 e.trace.movements.push(movement);p.tx=to.x;p.ty=to.y;p.reaction=canChallenge?'PRESS':'COVER';p.v530DefRunSeries=ledger.id;ledger.defensiveRuns++;
 if(canChallenge){
  e.result.moveIntent='dribble';
  e.tackleTrigger={intent:'dribble',defender:p,pathIndex:carrierMove.pathSteps,cell:destination,path:travelled,initialDefenderCell:cellOf(from),jointDefence:true};
  e.responses.push({player:p,kind:'PRESS',target:carrierMove.to,priority:150});
  (e.trace.tackleDecisions??=[]).push({player:nameOf(p),eligible:true,selected:true,executionSelected:true,attemptRequested:true,mandatoryDribbleAttempt:true,probability:1,roll:null,utility:1000,reason:'攻守共同验算：防守者在突破终点前到达正面或侧面邻格'});
 }
 e.v540ConcurrentDefense={playerId:id,from:{...from},to:{...to},path,steps,contactRequested:canChallenge,coverageGain:selected.coverageGain,attackPath:carrierMove.path.map(q=>({...q})),beforeVerdict:true};
}
function v540RecordConcurrentDefence(e){
 const run=e.v540ConcurrentDefense;if(!run)return;
 const policy=e.trace.offballRunPolicy;
 if(policy){policy.defensiveTeamRunners.push(run.playerId);policy.defensiveTeamUsedAfter=state.v530AttackSeries?.defensiveRuns??policy.defensiveTeamUsedAfter;if(run.kind==='burst')policy.defensiveBurstRunner=run.playerId;}
 e.trace.defensiveRunBeforeVerdict={...run,contactOccurred:!!e.contact&&e.result.contactOccurred&&v416PlayerId(e.contact.challenger)===run.playerId,actionResult:e.result.outcome};
 const row=e.trace.teamMovement?.decisions.find(q=>q.id===run.playerId);
 if(row)Object.assign(row,{from:run.from,to:run.to,pathSteps:run.steps,runOpportunity:'joint-defence',decision:'move',reason:'行动开始前与带球路线共同验算；合法赶到才参与抢断'});
 const p=teams.flat().find(q=>v416PlayerId(q)===run.playerId);
 if(p)registerMotion(e,2,p,0,e.duration,'攻守共同验算后的防守跑位');
}
function v540KeepConcurrentPathGridLegal(e){
 const run=e.v540ConcurrentDefense;
 if(!run)return;
 const p=teams.flat().find(q=>v416PlayerId(q)===run.playerId),m=p&&v45Movement(e,p);
 if(!m)return;
 const key=point=>v45CellKey(cellOf(point)),path=[...run.path.map(q=>({...q}))];
 if(e.contact?.challenger===p&&e.result.contactOccurred&&key(path.at(-1))!==key(e.contact.a))path.push({...e.contact.a});
 if(key(path.at(-1))!==key(m.to))path.push({...m.to});
 else path[path.length-1]={...m.to};
 const legal=path.length-1<=m.maxSteps&&path.slice(1).every((q,i)=>cellDistance(cellOf(q),cellOf(path[i]))<=1);
 const direct=legal?path:findGridPath(cellOf(m.from),cellOf(m.to),new Set(),m.maxSteps)?.map((c,i,route)=>i===0?{...m.from}:i===route.length-1?{...m.to}:cellPoint(c.col,c.row));
 if(!direct)return;
 m.path=direct;m.pathSteps=direct.length-1;
 e.trace.concurrentDefencePath={playerId:run.playerId,steps:m.pathSteps,withinBudget:m.pathSteps<=m.maxSteps,contact:e.contact?.challenger===p&&e.result.contactOccurred};
}
function v530PlanSettledDefensiveRun(e){
 // Continuous per-beat defensive tracking (Plan B) handles positional shifts smoothly in Stage 3.
 return;
 const policy=e.trace.offballRunPolicy,defendingSide=policy?.defendingSide,ledger=state.v530AttackSeries;
 if(defendingSide==null||e.v445Static||e.v530SeriesAction<=1||!ledger||ledger.id!==e.v530SeriesId||ledger.defensiveRuns>=DEFENSIVE_RUN_SLOTS||e.v540ConcurrentDefense||e.v500ComboPart!==2&&e.v500PlannedSkill||e.chainShot||e.rules?.verdict||e.result?.restart||e.result?.outcome==='aerial_pending')return;
 const selected=v530ChooseDefensiveRun(e,defendingSide,ledger);
 if(!selected)return;
 const {p,chosen,intent,from,perf,maxSteps,solved}=selected;
 p.tx=solved.to.x;p.ty=solved.to.y;p.v530DefRunSeries=ledger.id;ledger.defensiveRuns++;if(chosen.kind==='burst')ledger.burstUsed=true;
 const movement={player:nameOf(p),playerId:chosen.id,duty:intent.kind,from,to:solved.to,path:solved.path,pathSteps:solved.pathSteps,maxSteps,speed:perf.speed,performance:perf,ordinaryOffBall:true,turnExecution:true,defensiveTeamRun:true,defensiveBurst:chosen.kind==='burst',executionOrder:solved.order};
  e.trace.movements.push(movement);e.motion.tracks.set(p,{from,approach:from,anchor:from,to:solved.to,moving:true,v45Path:solved.path});
  policy.defensiveTeamRunners.push(chosen.id);if(chosen.kind==='burst')policy.defensiveBurstRunner=chosen.id;policy.defensiveTeamUsedAfter=ledger.defensiveRuns;
  e.trace.defensiveRunAfterVerdict={playerId:chosen.id,kind:chosen.kind,from,to:solved.to,path:solved.path,actionResult:e.result.outcome,affectsCurrentBallVerdict:false};
  const row=e.trace.teamMovement?.decisions.find(q=>q.id===chosen.id);if(row)Object.assign(row,{from,to:solved.to,pathSteps:solved.pathSteps,runOpportunity:chosen.kind,decision:'move',executionStatus:solved.status,taskCompleted:solved.reached,reason:'本次球路及攻防结果已结算，再安排防守跑位；只影响下一次行动'});
  registerMotion(e,2,p,0,e.duration,'已结算后的防守跑位，与本次进攻同屏呈现');
}
function v513BeginFormationReset(prior,ledger,record){
 const owner=state.carrier;if(!owner||owner.side!==ledger.side||isGoalkeeper(owner))return false;
 const all=teams.flat(),points=new Map(all.map(p=>[p,{...playerPoint(p)}])),ball={...playerPoint(owner)};
 const e={type:'formation_reset',side:owner.side,actor:owner,start:ball,target:ball,end:ball,result:{outcome:'formation_reset'},responses:[],initialPositions:points,actionSlot:prior.actionSlot,elapsed:0,duration:.8,releaseTime:.8,impactTime:.8,timeline:{config:{wind:0,response:.8,flight:0,recover:0},windEnd:0,responseEnd:.8,flightEnd:.8,total:.8},trace:{randomDraws:[],tasks:[],movements:[],contests:[],fatigue:[],animations:[],motionSamples:[],positionsBefore:snapshotAllPositions(),ballBefore:snapshotBallState(),v4:{clips:[],branch:{}}},motion:{owner,initialCarrier:owner,tracks:new Map(),controlTouches:[]}};
 const plan=v416DutyPlan(e,owner.side,ball,points,new Set([owner]),null,1,false,postSeriesDraws(all,ledger.id)),tasks=new Map(plan.tasks.map(t=>[t.id,t]));
 const candidates=postSeriesCandidates({players:all,owner,tasks,ball,point:p=>points.get(p),cell:cellOf,cellPoint,performance:p=>v45Performance(e,p,'run')});
 if(!candidates.length)return false;
 const selected=new Set(candidates.map(c=>c.player)),settlement=resolveTurnExecution({actors:candidates.map(({id,side,from,maxSteps,intent})=>({id,side,from,maxSteps,intent})),stationary:all.filter(p=>!selected.has(p)).map(p=>({id:v416PlayerId(p),...points.get(p)})),orderOffset:ledger.id,maxIterations:4});
 if(!settlement.checks.finalCellsUnique||!settlement.checks.withinBudget)return false;
 const byId=new Map(candidates.map(c=>[c.id,c])),movers=settlement.movements.filter(m=>m.pathSteps>0);
 if(!movers.length)return false;
 const timing=new Map(movers.map(m=>{const c=byId.get(m.id),startTime=((c.player.num*3+c.player.side*2)%5)*.065,travel=pathLength(m.path)/Math.max(11,c.performance.playbackSpeed);return [m.id,{startTime,arrivalTime:startTime+travel}];}));
 e.duration=Math.max(.55,...[...timing.values()].map(t=>t.arrivalTime))+.1;e.timeline.config.response=e.duration;e.timeline.responseEnd=e.duration;e.timeline.flightEnd=e.duration;e.timeline.total=e.duration;e.releaseTime=e.impactTime=e.duration;
 for(const m of movers){
  const c=byId.get(m.id),p=c.player,{startTime,arrivalTime}=timing.get(m.id);
  p.tx=m.to.x;p.ty=m.to.y;
  e.trace.movements.push({player:nameOf(p),playerId:m.id,duty:m.intent.kind,from:m.from,to:m.to,path:m.path,pathSteps:m.pathSteps,maxSteps:m.maxSteps,ordinaryOffBall:true,turnExecution:true,formationReset:true,startTime,arrivalTime,presentationSpeed:pathLength(m.path)/Math.max(.01,arrivalTime-startTime),speed:c.performance.speed,performance:c.performance});
  registerMotion(e,2,p,startTime,arrivalTime,'三次进攻完成后双方按职责调整阵型，不争本球');
 }
 const moved=new Set(movers.map(m=>m.id));
 for(const p of all){const root=points.get(p),to=moved.has(v416PlayerId(p))?{x:p.tx,y:p.ty}:root;e.motion.tracks.set(p,{from:root,approach:to,anchor:to,to,moving:moved.has(v416PlayerId(p))});}
 e.v513FormationReset={seriesId:ledger.id,attackingSide:owner.side,sourceEventId:record.eventId,resumePhase:state.phase,countsAsAttackAction:false,noBallContest:true,duration:e.duration,movements:e.trace.movements.map(m=>({playerId:m.playerId,side:Number(m.playerId.split('-')[0]),duty:m.duty,from:m.from,to:m.to,path:m.path,pathSteps:m.pathSteps,maxSteps:m.maxSteps})),checks:settlement.checks};
 record.postSeriesFormation={...e.v513FormationReset,round:record.round,actionSlot:record.actionSlot};
 state.event=e;state.phase='resolving';updateEventMotion(e);addLog(`三次进攻结束，双方 ${movers.length} 名球员按职责调整站位，不争抢当前球。`);
 return true;
}
function v513FinishFormationReset(e){
 const info=e.v513FormationReset;
 for(const p of teams.flat()){p.x=p.tx;p.y=p.ty;p.motionPose=null;p.reaction='';}
 const record=state.actionHistory.find(r=>r.eventId===info.sourceEventId);
 if(record?.postSeriesFormation)record.postSeriesFormation={...record.postSeriesFormation,completed:true,positionsAfter:snapshotAllPositions(),ballStateAfter:snapshotBallState()};
 state.event=null;state.v530AttackSeries=null;state.phase=info.resumePhase;state.nextSide=state.carrier?.side??state.nextSide;
 if(state.phase==='autoWait')state.timer=.08;
 projectRecords.update();
}
function v530AfterAttackAction(e){
 if(e.type==='scramble'){state.v530AttackSeries=null;return;}
 const ledger=state.v530AttackSeries,record=state.actionHistory.find(r=>r.eventId===e.trace.v47EventId);
 if(!ledger||ledger.id!==e.v530SeriesId||!record)return;
 if(!state.carrier||state.carrier.side!==e.side||v415Rules().pending){state.v530AttackSeries=null;return;}
 ledger.used+=record.activeSlotCost;
 if(ledger.used<3)return;
 state.v530AttackSeries=null;
}
function samplePlayerMotionStage18(e,p,t){
 const motion=e.v445Static?v445Highlights.sample(e,p,t):samplePlayerMotionStage17(e,p,t);
 // Old spectacle body animations are disabled. Approved basic clips are applied in Stage19.
 return motion;
 if(e.v445Static&&e.trace.highlight?.bodyAnimation?.id)return motion;
 const announced=(e.trace.spectacles||[]).find(s=>HIGHLIGHT_BODY_IDS.has(s.id));
 const sceneId=e.trace.highlight?.bodyAnimation?.id||announced?.id;
 if(!HIGHLIGHT_BODY_IDS.has(sceneId))return motion;
 const participants=e.trace.highlight?.selectedId===sceneId?e.trace.highlight?.participants?.map(q=>q.id):announced?.participants;
 const pid=p.side+'-'+p.num;
 const role=sceneId==='C24'&&participants?.includes(pid)?'defender':p===e.actor?'actor':pid===announced?.opponentId?'defender':participants?.includes(pid)?'receiver':null;
 if(!role)return motion;
 const u=Math.max(0,Math.min(1,t/e.duration)),body=sampleHighlightBody(sceneId,role,u,{seconds:t,duration:e.duration});
 if(!['C04','C05','C06','C07'].includes(sceneId))return {...motion,pose:body,activeAnimation:`scene:${sceneId}:${role}`};
 const from=e.initialPositions.get(p)||motion.point,to={x:p.tx,y:p.ty},actorFrom=e.initialPositions.get(e.actor)||e.start,actorTo={x:e.actor.tx,y:e.actor.ty};
 const point=technicalPlayerPoint(sceneId,role,u,from,to,{actorFrom,actorTo,attackDirection:e.side?-1:1});
 const direction=sceneId==='C04'&&role==='actor'?spinDirection(sceneId,u,{x:actorTo.x-actorFrom.x,y:actorTo.y-actorFrom.y}):sceneId==='C07'&&u<.39?{x:e.side?-1:1,y:0}:motion.direction;
 return {...motion,point,pose:body,direction,screenDirection:projectWorldDirection(project,point,direction||{x:1,y:0}),activeAnimation:`scene:${sceneId}:${role}`};
}
function samplePlayerMotionStage19(e,p,t){
 const motion=samplePlayerMotionStage18(e,p,t);
 const correction=e.playbackTerminalCorrections?.get(p);
 if(correction){const span=Math.min(.48,e.duration*.42),q=motionEase((t-(e.duration-span))/span);motion.point={x:motion.point.x+correction.dx*q,y:motion.point.y+correction.dy*q};}
 const exit=e.sharedExits?.get(p);
 if(exit&&t>=exit.start){motion.point=motionLerp(exit.from,exit.to,motionEase(clamp((t-exit.start)/exit.seconds,0,1)));}
 return applyMatchAtomicPose(e,p,t,motion);
}
function installPlaybackSeam(entryPositions,entryBall){
 const e=state.event;if(!e?.playbackBasePositions||e.v434Preparation)return;
 const baseBall=e.playbackBaseBall;
 // A restart can begin immediately after its positioning phase. Small root
 // differences there still deserve a seam; a new dead-ball scene across the
 // pitch is instead handled by the brief restart cut in renderStage0.
 const restartCut=!!e.result.restart&&(!entryBall||!baseBall||dist(entryBall,baseBall)>1);
 if(restartCut)return;
 const players=new Map();
 for(const p of teams.flat()){
  const from=entryPositions.get(p),base=e.playbackBasePositions.get(p);if(!from||!base)continue;
  const dx=from.x-base.x,dy=from.y-base.y,d=Math.hypot(dx,dy);
  if(d>.02&&(!e.result.restart||d<3.5))players.set(p,{dx,dy,duration:Math.max(.18,Math.min(.7,d/25))});
 }
 const base=baseBall,ball=entryBall&&base?{dx:entryBall.x-base.x,dy:entryBall.y-base.y,dz:(entryBall.z||0)-(base.z||0),dh:(entryBall.height||0)-(base.height||0)}:null;
 e.playbackSeam={players,ball:ball&&Math.hypot(ball.dx,ball.dy,ball.dz)>.02?{...ball,duration:Math.max(.18,Math.min(.55,Math.hypot(ball.dx,ball.dy)/25))}:null};
}
function applyPlaybackSeam(e){
 const seam=e.playbackSeam;if(!seam)return;
 const t=Math.max(0,Math.min(e.elapsed,e.duration));
 for(const [p,{dx,dy,duration}] of seam.players){if(t>=duration)continue;const fade=1-motionEase(t/duration);p.x+=dx*fade;p.y+=dy*fade;if(p.motionSample)p.motionSample.point={x:p.x,y:p.y};}
 if(seam.ball&&t<seam.ball.duration){const {dx,dy,dz,dh,duration}=seam.ball,fade=1-motionEase(t/duration);state.ball.x+=dx*fade;state.ball.y+=dy*fade;state.ballZ+=dz*fade;state.ballHeight+=dh*fade;}
 const last=e.trace.motionSamples?.at(-1);
 if(last&&Math.abs(last.elapsed-t)<.0001){last.ball.x=state.ball.x;last.ball.y=state.ball.y;last.ball.z=state.ballZ;for(const row of last.players){const p=teams[row.side].find(q=>q.num===row.num);if(p){row.x=p.x;row.y=p.y;}}}
}
// Take a handoff only after the receiver, the ball and every duel have
// finished. Retain the original animation clock while sampling the source
// clip. Logical coordinates change only when that earlier boundary is reached.
// Separate only players who actually shared a cell when this action began.
function planSharedExits(e){
 const all=teams.flat(),starts=e.initialPositions,groups=new Map();
 for(const p of all){
  const key=v45CellKey(cellOf(starts.get(p)));
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(p);
 }
 const shared=[...groups.values()].filter(list=>list.length>1);
 if(!shared.length)return;
 e.sharedStart=shared;
 if(e.v434Preparation||e.v445Static)return;
 const reserved=new Set(all.map(p=>v45CellKey(cellOf(playerPoint(p)))));
 const owner=e.v437Collection?.owner||e.gridPickup?.owner||e.motion?.owner;
 const responders=new Set([e.actor,e.result.receiver,...(e.responses||[]).map(r=>r.player),e.contact?.carrier,e.contact?.challenger,e.contact?.helper]);
 const latestTouch=Math.max(e.impactTime||0,e.gridPickup?.time||0,e.v437Collection?.touchAt||0,
  e.v437Rebound?.end||0,...(e.trace.reachability||[]).filter(v=>v.eligible).map(v=>v.contactTime||0));
 for(const list of shared){
  const finalKey=p=>v45CellKey(cellOf(e.sharedExits?.get(p)?.to||playerPoint(p)));
  for(let round=0;round<list.length-1;round++){
   const clustered=list.filter(p=>!e.sharedExits?.has(p));
   if(clustered.length<2)break;
   const choices=[];
   for(const p of clustered){
    if(p===owner||isGoalkeeper(p)||e.sharedExits?.has(p))continue;
    const reaches=(e.trace.reachability||[]).filter(v=>v.eligible&&v.player===nameOf(p));
    const involved=responders.has(p)||reaches.length>0;
    const original=starts.get(p),planned=playerPoint(p),home=cellOf(original);
    const touched=e.contact&&[e.contact.carrier,e.contact.challenger,e.contact.helper].includes(p);
    const start=Math.max(touched?latestTouch+.02:0,p===e.actor&&['shoot','pass'].includes(e.type)?(e.releaseTime||0)+.02:0,
      ...reaches.map(v=>(v.contactTime||0)+.02),
      e.result.aerial||e.specialMoves?.length||e.trace.routine?latestTouch+.02:0);
    if(start>=e.duration)continue;
    const from=start===0?original:samplePlayerMotion(e,p,start).point;
    const orig=home,base=home;
    for(const [dc,dr] of [[0,1],[0,-1],[-1,0],[1,0],[-1,-1],[1,-1],[-1,1],[1,1]]){
     const col=base.col+dc,row=base.row+dr;
     if(col<0||row<0||col>=GRID_COLS||row>=GRID_ROWS||(reserved.has(v45CellKey({col,row}))&&finalKey(p)!==v45CellKey({col,row}))||cellDistance(orig,{col,row})>1)continue;
     // Cross the cell boundary by a foot, keeping the runner's real coordinates.
     const to={x:clamp(from.x,col*CELL_X+.35,(col+1)*CELL_X-.35),y:clamp(from.y,row*CELL_Y+.35,(row+1)*CELL_Y-.35)};
     const travel=dist(from,to),seconds=Math.max(.12,travel/Math.max(6,v45Performance(e,p).playbackSpeed));
     const window=e.duration-start;if(seconds>window&&travel>Math.max(6,v45Performance(e,p).playbackSpeed)*window*1.5)continue;
     // Fit a short separation to the available action, with a capped running pace.
     const control=e.v437Collection?.touchAt??(e.impactTime||e.duration);
     const fitted=Math.max(seconds/1.5,Math.min(seconds,Math.max(.08,control-start)));
     choices.push({p,from:{...from},to,start,seconds:Math.min(window,fitted),
       score:start*20+(involved?.08:0)+travel+.15*dist(to,planned)});
    }
   }
   choices.sort((a,b)=>a.score-b.score);
   const best=choices[0];if(!best)break;
   (e.sharedExits??=new Map()).set(best.p,best);
   reserved.add(v45CellKey(cellOf(best.to)));
  }
 }
}
function commitSharedExits(e){
 if(e.elapsed<e.duration||!e.sharedExits)return;
 for(const [p] of e.sharedExits){p.tx=p.x;p.ty=p.y;}
}
function planRunningHandoff(e){
 // An unreachable candidate is not another touch. Once a deflection or a
 // missed aerial has actually finished rolling or falling, only presentation
 // recovery remains. Do not move the legal handoff or shorten a ball route.
 if(!e.motion.owner&&!e.v437Collection&&!e.gridPickup&&!e.rules?.verdict&&!e.result.restart&&
    !e.v434Preparation&&!e.v445Static&&e.ballFlight&&
    (e.result.outcome==='loose'||e.result.outcome==='aerial_missed')){
  const point=e.v437Uncontrolled?.point||e.result.landing;
  const start=e.v4UncontactedIncoming?e.releaseTime:e.impactTime;
  const flightEnd=start+(e.ballAfter||[]).reduce((sum,leg)=>sum+leg.duration,0);
  const at=Math.max(flightEnd,e.v437Uncontrolled?.at||0,e.v437Rebound?.end||0,
    e.specialMoves?.length?(e.impactTime||0)+.42:0);
  if(point&&Number.isFinite(at))e.settledFocus={kind:'ball-stopped',at,point:{x:point.x,y:point.y}};
 }
 if(e.result.restart||e.rules?.verdict||e.v434Preparation||e.v445Static||e.specialMoves?.length||
    e.trace.routine||e.v500PlannedSkill||e.chainShot||e.result.aerial||e.v4UncontactedIncoming||
    ['goal','out','wide','high','aerial_pending'].includes(e.result.outcome))return;
 const c=e.v437Collection,owner=c?.owner||e.motion.owner;
 if(owner&&isGoalkeeper(owner))return;
 const original=e.duration,impact=e.impactTime||0;
 const loosePoint=!owner&&(e.v437Uncontrolled?.point||e.result.landing);
 const directControl=['carry','duel','tackle'].includes(e.type)&&owner;
 if(!c&&!directControl&&!loosePoint)return;
 const reachEnd=Math.max(0,...(e.trace.reachability||[]).filter(r=>r.eligible).map(r=>r.contactTime||0));
 const contactEnd=Math.max(impact,reachEnd,e.contact&&e.result.contactOccurred?impact+.16:0);
 let kind,touchEnd;
 if(c){
  kind=e.type==='scramble'?'loose-won':owner.side!==e.side?'turnover':e.contact?'duel':'reception';
  // A completed pass collection supersedes later contacts on the abandoned route.
  // Finish the actual foot-to-ball settle and any executed challenge before handing off.
  const collectedPass=e.type==='pass'&&e.ballFlight&&['complete','intercept'].includes(e.result.outcome);
  const settle=dist(c.point,c.finalBall)/14;
  const actualContactEnd=e.contact&&e.result.contactOccurred?impact+.16:impact;
  touchEnd=collectedPass
   ?Math.max(actualContactEnd,c.touchAt+settle)
   :Math.max(contactEnd,c.touchAt)+Math.max(.10,settle);
 }else if(directControl){
  kind=e.contact?'duel':'carry';
  touchEnd=Math.max(contactEnd,e.motion.bufferEnd||0,e.motion.recoveryDribble?.endTime||0,
    ...(e.motion.controlTouches||[]).map(t=>t.time||0));
 }else{
  // Start the next race only after the final roll/bounce, including an explicit rebound.
  if(!e.v437Uncontrolled&&!e.ballFlight&&!e.quickContact)return;
  kind='ball-stopped';
  const travelEnd=e.v437Rebound?.end??(impact+(e.ballAfter||[]).reduce((t,leg)=>t+leg.duration,0));
  touchEnd=Math.max(contactEnd,travelEnd,e.v437Uncontrolled?.at||0,e.quickContact?impact+.08:0);
 }
 if(!Number.isFinite(touchEnd)||touchEnd>=original-.06)return;
 // Mark only ordinary carries and genuinely stationary loose balls. All future
 // contacts, rolls and touches above must have completed before the tail can run faster.
 if(!e.settledFocus&&(kind==='ball-stopped'||kind==='carry'&&!e.contact)){
  e.settledFocus={kind,at:touchEnd,point:loosePoint?{x:loosePoint.x,y:loosePoint.y}:null};
 }
 const players=teams.flat(),candidates=new Set(e.trace.movements
   .filter(m=>m.ordinaryOffBall&&!m._reachTiming&&!m.presentationBallCritical).map(m=>m.playerId));
 const protectedPlayers=new Set([e.actor,owner,...e.responses.map(r=>r.player),
   e.contact?.carrier,e.contact?.challenger,e.contact?.helper]);
 const contacts=new Set((e.trace.reachability||[]).filter(r=>r.eligible).map(r=>r.player));
 if(kind==='loose-won')e.looseControlReadyAt=touchEnd;
 // Bounded checks on the precomputed clip, never per frame. Include the old midpoint.
 const span=original-touchEnd;
 const checks=[touchEnd,touchEnd+Math.min(.10,span*.25),touchEnd+span*.5,touchEnd+span*.75,original-.065];
 for(const at of checks){
  if(at<touchEnd||at>original-.06)continue;
  if(directControl&&!c){
   const ball=sampleControlledBall(e,at),endBall=sampleControlledBall(e,original);
   if(dist(ball,endBall)>.04||Math.abs((ball.z||0)-(endBall.z||0))>.04)continue;
  }
  const occupied=new Set(),runners=[];
  let legal=true;
  for(const p of players){
   const point=samplePlayerMotion(e,p,at).point,id=v416PlayerId(p);
   const target=e.sharedExits?.get(p)?.to||playerPoint(p),gap=dist(point,target);
   if(!Number.isFinite(gap)){legal=false;break;}
   const partial=gap>.025;
   if(partial&&(owner?p===owner:(!candidates.has(id)||protectedPlayers.has(p)||contacts.has(nameOf(p))))){legal=false;break;}
   const cell=cellOf(partial?point:target),key=v45CellKey(cell);
   if(!owner&&(!continuousPitch&&occupied.has(key)||(loosePoint&&partial&&v46CellEqual(point,loosePoint)!==v46CellEqual(target,loosePoint)))){legal=false;break;}
   occupied.add(key);
   if(partial){
    const previous=samplePlayerMotion(e,p,Math.max(0,at-.035)).point;
    runners.push({p,point:{...point},previous:{...previous},target:{...target}});
   }
  }
  if(!legal)continue;
  e.flowHandoff={original,at,touchEnd,runners,saved:original-at,kind};
  e.trace.runningHandoff={original,at,kind,touchEnd,runners:runners.map(r=>v416PlayerId(r.p)),sharedCells:players.length-occupied.size};
  e.duration=at;e.timeline.total=at;
  return;
 }
}

function updateRunningHandoff(e){
 const h=e.flowHandoff;
 if(!h){updateEventMotionStage8(e);commitSharedExits(e);return;}
 const time=Math.min(e.elapsed,h.at);
 const elapsed=e.elapsed;
 e.elapsed=time;e.duration=h.original;
 try{
  updateEventMotionStage8(e);
  const c=e.v437Collection;
  if(c&&time>=c.touchAt){
   const u=motionEase(clamp((time-c.touchAt)/Math.max(.01,h.touchEnd-c.touchAt),0,1));
   const ball=motionLerp(c.point,c.finalBall,u);
   Object.assign(state.ball,{x:ball.x,y:ball.y});
   const sample=e.trace.motionSamples?.at(-1);
   if(sample&&Math.abs(sample.elapsed-time)<.0001){sample.ball.x=ball.x;sample.ball.y=ball.y;}
  }
 }finally{e.duration=h.at;e.elapsed=elapsed;}
 if(time>=h.at){
  commitSharedExits(e);
  // Preserve the planned end in the audit while recording where the runner
  // really was when play passed to the receiver.
  for(const movement of e.trace.movements){
   if(movement.ordinaryOffBall && movement.arrivalTime>h.at){
    movement.plannedArrivalTime??=movement.arrivalTime;
    movement.interruptedAt=h.at;
   }
  }
  for(const r of h.runners){
   r.p.tx=r.point.x;r.p.ty=r.point.y;r.p.x=r.point.x;r.p.y=r.point.y;
   const id=v416PlayerId(r.p);
   const decision=e.trace.teamMovement?.decisions.find(d=>d.id===id);
   if(decision){decision.actualTo={...r.point};if(e.motion.owner||e.v437Collection){decision.interruptedAtControl=true;delete decision.continuesToward;}else decision.continuesToward={...r.target};}
  }
 }
}

function updateEventMotionStage8(e){
 if(e.v445Static)v445Highlights.update(e);
 else updateEventMotionStage7(e);
 applyPlaybackSeam(e);
 // The rules freeze clears `ballAfter`, but an already settled rebound can
 // remain in flight until it crosses the line. Draw that exact adjudicated
 // rebound route so it does not park at the first contact and jump on whistle.
 const stop=e.rules?.stop;
 if(stop?.ball&&e.outBoundaryRoute){
  const t=Math.min(e.elapsed,e.duration),tail=e.outBoundaryRoute,crossT=e.rules?.verdict?.point?.t??1;
  const begin=Math.min(tail.begin,stop.at-.04);
  if(t>=begin){
   const u=t>=stop.at?1:clamp((t-begin)/Math.max(.03,stop.at-begin),0,1);
   const ball=t>=stop.at?stop.ball:sampleBallRoute(tail.route,u*crossT);
   if(ball){state.ball.x=ball.x;state.ball.y=ball.y;state.ballZ=ball.z||0;state.ballHeight=state.ballZ*22*project(ball.x,ball.y).s;}
  }else if(e.ballFlight&&t>=(e.releaseTime||0)){
   const u=clamp((t-(e.releaseTime||0))/Math.max(.03,begin-(e.releaseTime||0)),0,1);
   const impactT=e.result?.impactT??1,ball=sampleBallRoute(e.ballRoute,u*impactT);
   if(ball){state.ball.x=ball.x;state.ball.y=ball.y;state.ballZ=ball.z||0;state.ballHeight=state.ballZ*22*project(ball.x,ball.y).s;}
  }
 }else if(stop?.ball&&e.ballFlight&&e.rules?.verdict?.routeT!=null){
  const t=Math.min(e.elapsed,e.duration),rel=e.releaseTime||0;
  if(t>=rel){
   const u=t>=stop.at?1:clamp((t-rel)/Math.max(.02,stop.at-rel),0,1);
   const ball=t>=stop.at?stop.ball:sampleBallRoute(e.ballRoute,u*e.rules.verdict.routeT);
   if(ball){state.ball.x=ball.x;state.ball.y=ball.y;state.ballZ=ball.z||0;state.ballHeight=state.ballZ*22*project(ball.x,ball.y).s;}
  }
 }
 // A keeper hand-claim (caught shot, loose-ball scramble, or opponent pass in box)
 // lifts the rendered ball into their hands before settlement instead of snapping z to 0.9m.
 const owner=e.motion.owner;
 const keeperHandsClaim=owner&&isGoalkeeper(owner)&&inGridPenaltyArea(owner.side,playerPoint(owner))&&(e.type==='shoot'&&e.result.outcome==='saved'&&e.result.caught||e.type==='scramble'||e.type==='pass'&&e.side!==owner.side);
 if(keeperHandsClaim){
  const liftStart=Math.max(e.impactTime||0,e.duration-.22);
  const q=motionEase((e.elapsed-liftStart)/Math.max(.06,e.duration-liftStart));
  state.ballZ+=(.9-state.ballZ)*q;
  state.ballHeight=state.ballZ*22*project(state.ball.x,state.ball.y).s;
 }
 // Old spectacle-only ball choreography is dormant; use the settled native route.
 return;
 const sceneId=(e.trace.spectacles||[]).find(s=>['C04','C05','C06','C07'].includes(s.id))?.id;
 if(!sceneId||e.type!=='carry')return;
 const u=Math.max(0,Math.min(1,e.elapsed/e.duration)),from=e.physicalStart||e.start,end=e.result.landing,actor=playerPoint(e.actor);
 const q=technicalBallPoint(sceneId,u,from,end,actor,e.initialPositions.get(e.actor)||e.start,{x:e.actor.tx,y:e.actor.ty},e.side?-1:1);
 Object.assign(state.ball,{x:q.x,y:q.y});state.ballZ=q.z||0;state.ballHeight=state.ballZ*22*project(q.x,q.y).s;
}
function checkCompletedEventStage14(e){return e.v445Static?v445Highlights.checks(e):checkCompletedEventStage13(e);}
function v445AerialChoice(pending){
 // Dormant legacy spectacle decision. Header contests remain native football.
 return null;
 if(pending.mode!=='header'||!v429Tuning().highlights?.enabled)return null;const point=pending.contactPoint,actor=pending.receiver,dir=attackDir(actor.side),flags=v415Rules().aerialOffside?.players||[];
 const options=teams[actor.side].filter(p=>p!==actor&&!isGoalkeeper(p)&&dist(playerPoint(p),point)>=7&&dist(playerPoint(p),point)<=21&&allowsAttackingPass(actor.side,point,playerPoint(p))&&dir*(playerPoint(p).x-point.x)>=-7&&!flags.some(q=>q.num===p.num&&q.offside)).sort((a,b)=>shotLocation(playerPoint(b),actor.side).baseGoal-shotLocation(playerPoint(a),actor.side).baseGoal);
 if(!options.length||!neighbouringBall(playerPoint(actor),point)||dist(playerPoint(actor),point)>6||point.z<1.35||point.z>2.7)return null;const prefs=v419Prefs(actor),probability=clamp(.18+(prefs.pass||0)*.05-(prefs.shoot||0)*.04,.05,.4),roll=randomFor('空中意图：头球摆渡或攻门');if(roll>=probability)return null;const receiver=options[0];return {side:actor.side,actor,type:'pass',target:playerPoint(receiver),result:{receiver,mode:'feet',loft:true,aerialMode:'header',headerLayoff:true,aerial:pending,receiveSpot:playerPoint(receiver)},description:nameOf(actor)+'选择头球摆渡',decision:{type:'aerial-layoff',reason:'已到空中接触阶段，按传球与射门偏好选择摆渡，队友具备合法接应位置',probability,roll,abilitiesAffectChoice:false,passTargetPolicy:'shared-box-backpass-policy',sourceEventId:pending.sourceEventId}};
}
function v445SetMode(mode){if(!['normal','high'].includes(mode))throw Error('精彩概率档位无效');state.highlightMode=mode;state.highlightModeChanges??=[];state.highlightModeChanges.push({mode,round:state.round,slot:state.actionsInRound+1,effective:'next action; baked event unchanged'});projectRecords.update();return mode;}
function v445DrawHighlight(){
 // Dormant legacy spectacle banner; today's page supplies body clips only.
 return;
 if(platform.headless)return;const banner=document.getElementById('match-announcement');if(!banner)return;
 const scenes=state.event?.trace?.spectacles||[],titles=scenes.map(s=>(s.id.startsWith('S')?'必杀':s.side===state.event.side?'精彩进攻':'精彩防守')+' · '+s.name),detail=scenes.map(s=>(s.participantNames||[]).join('、')+'：'+s.scope).join(' ｜ ');
 const title=banner.querySelector('[data-scene-title]'),sub=banner.querySelector('[data-scene-detail]');
 const text=titles.join('　／　')||'观看比赛';if(title.textContent!==text)title.textContent=text;
 const body=detail||'精彩发生时在这里提示，球场保持完整可见';if(sub.textContent!==body)sub.textContent=body;
 banner.dataset.active=String(!!scenes.length);banner.dataset.sceneIds=scenes.map(s=>s.id).join(',');
}

if(!platform.headless)requestAnimationFrame(loop);

 function linkPlaybackRuns(previous){
  const next=state.event;
  if(!previous||!next||previous.v434Preparation||next.v434Preparation||previous.result?.restart||next.result?.restart||['goal','out'].includes(previous.result?.outcome))return 0;
  const old=new Map((previous.trace?.movements||[]).filter(m=>m.ordinaryOffBall&&!m.presentationBallCritical).map(m=>[m.playerId,m]));
  let joined=0;
  for(const m of next.trace?.movements||[]){
   if(!m.ordinaryOffBall||m.presentationBallCritical||!m.pathSteps)continue;
   // The worker may already have booked an exact intermediate position for
   // this runner. Keep its timing identical in worker and renderer.
   if(next.flowHandoff?.runners.some(r=>v416PlayerId(r.p)===m.playerId))continue;
   const prior=old.get(m.playerId);
   const carried=previous.flowHandoff?.runners.find(r=>v416PlayerId(r.p)===m.playerId);
   const exitPath=carried?[carried.previous,carried.point]:prior?.path;
   if(!prior||!m.presentationCurve||!joinCompatibleRun({path:exitPath,length:pathLength(exitPath),arrival:carried?previous.duration:prior.arrivalTime,duration:previous.duration},{path:m.path,length:pathLength(m.path),start:m.startTime}))continue;
   const span=m.arrivalTime;
   m.startTime=0;m.presentationSpeed=m.presentationCurve.length/Math.max(.001,span);m.segments=[{startTime:0,path:m.path,seconds:span}];
   const decision=next.trace.teamMovement?.decisions.find(d=>d.id===m.playerId);
   if(decision){decision.startTime=0;decision.segments=m.segments;}
   joined++;
  }
  next.trace.playbackRunJoins=joined;
  return joined;
 }
 const game={setMorale,setLane,setOrder,teamCommands,setObjective,setPreference,preferenceLabels:PREFERENCE_LABELS,abilityLabels:SKILL_LABELS,installPlaybackSeam,linkPlaybackRuns,v453Select:v419Select,v453SyncConfiguration:()=>{if(state.roleTuning)applyDecisionTuning(state.roleTuning);},vNextBudget:(e,p)=>v45Performance(e,p).maxSteps,vNextScene:actor=>{const scene=v419Scene(actor);return {...scene,players:scene.players.map(p=>({...p,...snapped(p)}))};},vNextCandidates:scene=>v453Chains.candidates(scene),vNextStep:(scene,chain,stage)=>v453Chains.step(scene,chain,stage),vNextBegin:spec=>beginEvent(spec),v453ChainStats:()=>v453Chains.summary(),setRoutinePreference:(side,id,enabled)=>{const next=setRoutinePreference(state,side,id,enabled);projectRecords.update();return next;},state,teams,benches,buildMatchRecord,startMatch,chooseAutoAction,advanceRound,finishEvent,updateEventMotion,resumeSecondHalf,applyFormation,v416SelectRounds,restartSavedMatch,setPossession,v415Rules,v434Eligible,v416PlayerId,playerPoint,v437CanTackle,v437CollectRoot,v429QueueTuning,v429Tuning,v424Chemistry,v424QueueChemistry,v446Coaching,v446QueueCoaching,v446Response,v446Responses,projectRecords,samplePlayerMotion,render,update,v445SetMode,DECISION_CONFIG,TUNING_DEFAULTS};
 if(platform.eventLab)game.loadEventScenario=({kind,side,point,players,seed,minute=1,score=[0,0],mustNotLose=false})=>{
  if(!['kickoff','goal_kick','corner','throw_in','direct_free','penalty','keeper_hold'].includes(kind))throw Error('不支持的验收事件');
  restartSavedMatch();startMatch();if(players){for(const p of teams.flat()){const row=players.find(q=>q.id===v416PlayerId(p));if(!row)throw Error('场景缺少球员 '+v416PlayerId(p));p.x=p.tx=row.x;p.y=p.ty=row.y;}}
  state.event=null;state.v434Preparation=null;state.ball.x=state.ball.tx=point.x;state.ball.y=state.ball.ty=point.y;state.ballZ=0;state.ballHeight=0;state.round=Math.min(TOTAL_ROUNDS,1+Math.floor(minute*TOTAL_ROUNDS/90));state.score=[...score];state.mustNotLoseSide=mustNotLose?side:null;if(seed!=null)state.routineRandomState=seed>>>0;
  if(kind==='keeper_hold'){const rules=v415Rules();rules.pending=null;rules.ballState='live';const keeper=teams[side].find(isGoalkeeper);setPossession(keeper);state.keeperBallMode='hands';state.v434KeeperReady=null;syncControlledBall();}
  else v415Award({kind,side,point:{...point}},'独立验收场景');state.nextSide=side;state.phase='autoWait';state.timer=.15;state.autoPlay=true;if(!platform.headless)render();
 };
 game.setSuspended=value=>{suspended=!!value;continuousFlow?.suspend(suspended);resuming=true;if(suspended){music.pause();}else if(audioStarted&&!muted){music.play().catch(()=>{});}};
 game.setPlaybackTempo=value=>state.playbackTempo=validPlaybackTempo(value);
 const v453Routines=createRoutineRuntime({game,createGame,platform,continuousPitch,random:randomFor,log:addLog});
 game.routineSummary=v453Routines.summary;game.exportRoutineRuntime=v453Routines.exportState;game.importRoutineRuntime=v453Routines.importState;
 continuousFlow=!platform.headless?createContinuousController({game,WorkerClass:Worker,makeWorker:platform.makeWorker,clock:performance,onReady:()=>{if(!suspended)render();},random:Math.random}):null;
 return game;
}
