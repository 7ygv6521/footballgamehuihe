import {wallReturnValue} from '../wall-purpose.js';
import {ESCAPES,repeatAdmission} from '../highlight-admission.js';
import {protectQuickAttack,quickAttackCompatible} from './intent-compatibility.js';
import {simpleRecipeCandidates} from '../simple-entry.js';
import {checkpoint,restore,deepClone,id,hash} from './snapshot.js';
import {newCandidates,defenceCandidates,ordinaryRoutineCandidates,rank,probability} from './planner.js';
import {rehearse} from './rehearsal.js';
import {CATALOG} from './catalog.js';
import {ROUTINE_POLICY} from '../config/routines.default.js';
// Current game whitelist: four user switches and three approved individual techniques.
// All earlier spectacle and automatic named-routine proposals remain in source but are dormant.
const CURRENT_ROUTINES=new Set(['CA07','CA03','CA01','CA04','EX_C01','EX_A01','EX_C02']);

// Input controls belong to the live match. A frozen sequence must never overwrite a new user setting.
const LIVE_KEYS=['matchForm','simpleAdmissionBlock','simpleEntryInputLog','actionHistory','roundHistory','preparationHistory','log','autoPlay','selectedPlayer','draggingPlayer','dragOffset','benchSelection','coachOrders','focusLane','highlightMode','highlightModeChanges','roleTuning','pendingRoleTuning','roleTuningChanges','teamCoaching','pendingTeamCoaching','teamCoachingChanges','teamChemistry','pendingChemistry','chemistryChanges','routinePreferences','routinePreferenceChanges','routineMatchSeed','routineRuntimeStats','motionClock','exportFeedback','exportFeedbackTimer'];
// Queued stages replay against the live match history. Copying the history of
// every already-played action into every future stage can stall the UI thread.
function queuedStage(frame){
 const state={...frame.before.graph.state};
 for(const field of LIVE_KEYS)delete state[field];
 return {...frame,before:{graph:{...frame.before.graph,state},history:[]}};
}
function shadowPlatform(){
 const noop=()=>{},node={style:{},remove:noop,append:noop,appendChild:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
 return {headless:true,disableRoutines:true,routineShadow:true,Math,crypto:globalThis.crypto,document:{createElement:()=>({...node}),getElementById:()=>({...node})},window:{},innerWidth:1920,innerHeight:1080,addEventListener:noop,Image:class{},Audio:class{play(){return Promise.resolve()}},requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop};
}
export function createRoutineRuntime({game:g,createGame,platform,continuousPitch=platform.continuousPitch,random,log}){
 let shadow=null,match=null,queue=[],book=[],stats=null;
 const ensure=()=>{if(match!==g.state.matchStartedAt){match=g.state.matchStartedAt;queue=[];book=[];stats={version:ROUTINE_POLICY.version,started:0,covered:0,rejections:{},playbackMismatches:[],maxPlanningMs:0};g.state.routineRuntimeStats=stats;g.state.routineMatchSeed=Math.floor(random('协作套路比赛种子')*4294967296);}};
 function play(frame){
  const history=g.state.actionHistory,logBefore=g.state.log,roundHistory=g.state.roundHistory;
  const entryPositions=!platform.headless?new Map(g.teams.flat().map(p=>[p,{x:p.x,y:p.y}])):null;
  const entryBall=!platform.headless?{x:g.state.ball.x,y:g.state.ball.y,z:g.state.ballZ,height:g.state.ballHeight}:null;
  // A queued routine can span a clock tick or a morale event. Never roll back
  // the actual player's state when adopting a rehearsed motion frame.
  const forms=g.teams.flat().map(p=>[p,p.formTier,p.formReason,p.formUntil]);
  restore(g,frame.before,{history,preserve:LIVE_KEYS});
  for(const [p,tier,reason,until] of forms){p.formTier=tier;p.formReason=reason;p.formUntil=until;}
  g.state.roundHistory=roundHistory;g.state.log=logBefore;
  delete g.state.wholeFlowRehearsal;delete g.state.routinePlan;delete g.state.routineTerminal;
  g.state.event.elapsed=0;g.state.event.trace.motionSamples=[];
  g.state.event.trace.routine.expectedSettlement=frame.expected;
  g.state.event.trace.routine.playbackVerified=false;g.state.event.trace.routine.totalStages=frame.totalStages;
  if(entryPositions&&g.state.event){
   g.state.event.playbackBasePositions=new Map(g.teams.flat().map(p=>[p,{x:p.x,y:p.y}]));
   g.state.event.playbackBaseBall={x:g.state.ball.x,y:g.state.ball.y,z:g.state.ballZ,height:g.state.ballHeight};
   g.installPlaybackSeam?.(entryPositions,entryBall);
  }
  g.updateEventMotion(g.state.event);stats.covered++;log('套路 · '+g.state.event.trace.routine.name+'（'+g.state.event.trace.routine.stage+'/'+frame.totalStages+'）');
  return true;
 }
 function tryStart(){
  if(platform.disableRoutines||g.state.event||['setup','end','halftime'].includes(g.state.phase))return false;
  ensure();if(queue.length)return play(queue.shift());
  if(g.state.v434Preparation||g.v415Rules().pending)return false;
  const now=globalThis.performance?.now?.()||0,actor=g.state.carrier;
  let selection=null;
  if(actor&&!g.state.pendingAerial){selection=g.state.v419NextIntent?.actor===actor?g.state.v419NextIntent.selection:g.v453Select(actor);g.state.v419NextIntent={actor,selection};}
  const attackScene=actor?g.vNextScene(actor):null,quickForward=actor&&protectQuickAttack({order:g.state.coachOrders[actor.side],response:attackScene.coachResponses?.[actor.side+'-'+actor.num],selection:selection?{...selection,actorPoint:g.playerPoint(actor)}:null,side:actor.side});
  if(g.state.wallPair&&actor){const scene=g.vNextScene(actor),a=scene.players.find(p=>p.id===scene.actorId),useful=selection?.candidates?.some(c=>{const r=scene.players.find(p=>p.id===c.receiverId);return c.type==='pass'&&r&&wallReturnValue(scene,a,r,c.target,c.blockers||[])>0;});if(useful&&selection?.selected.type!=='shoot'){stats.wallPurposeProtected=(stats.wallPurposeProtected||0)+1;return false;}}
  if(selection?.selected.wallPhase){stats.wallIntentPreserved=(stats.wallIntentPreserved||0)+1;return false;}
  const forced=selection?.behaviourDecision?.forced||selection?.selected.clearanceKind||selection?.selected.type==='shoot';
  // Only the three approved personal clips from today's page enter here.
  let cs=!forced?[...simpleRecipeCandidates(g,selection),...newCandidates(g)]:[];
  if(!forced&&actor&&!g.state.pendingAerial)cs.push(...g.vNextCandidates(g.vNextScene(actor)));
  cs=cs.filter(c=>CURRENT_ROUTINES.has(c.template));
  const remaining=((g.state.round<41?41:81)-g.state.round)*2-g.state.actionsInRound,event=g.state.actionHistory.length+1,fixture={seed:g.state.routineMatchSeed};
  cs=rank(g,cs.filter(c=>(c.single?1:CATALOG[c.template].steps)<=remaining),fixture,event,book);
  // The old RA/RF organisation labels no longer compete with actual player actions.
  const ordinarySupport=[];
  const types=new Set(),first=[],alternates=[];for(const c of cs.filter(c=>c.exp)){if(!types.has(c.exp)){types.add(c.exp);first.push(c);}else alternates.push(c);}
  const selectedCandidates=new Set([...first,...alternates].slice(0,4).concat(cs.filter(c=>!c.exp).slice(0,Math.min(3,ROUTINE_POLICY.maximumCandidates))));
  cs=[...cs.filter(c=>selectedCandidates.has(c)),...ordinarySupport];
  stats.candidateOpportunities??=[];stats.candidateOpportunities.push({event,generatedTypes:[...new Set([...types,...cs.filter(c=>!c.exp).map(c=>c.template)])],previewTypes:[...new Set(cs.map(c=>c.exp||c.template))]});
  if(!cs.length)return false;
  const checkAdmission=c=>{
   const repetition=ESCAPES.has(c.exp)?repeatAdmission(g.state,c.side,id(actor)):null;
   const parameters=probability(g,c);if(repetition){parameters.repetition=repetition;parameters.probability*=repetition.factor;}
   const roll=hash(fixture.seed,event,c.template,c.side,'admission');
   return {repetition,parameters,roll,admitted:roll<parameters.probability};
  };
  const evaluated=cs.map(c=>({c,admission:checkAdmission(c)}));
  if(!evaluated.some(x=>x.admission.admitted)){
   const firstRejected=evaluated[0];
   if(firstRejected){
    const {c,admission:{repetition,roll}}=firstRejected;
    if(repetition){g.state.highlightAdmissionSuppression={event,side:c.side,proposal:c.exp,repetition,roll};stats.repetitionFallbacks??=[];stats.repetitionFallbacks.push({...g.state.highlightAdmissionSuppression,originalIntent:selection?.selected.type});}
    if(c.exp)g.state.simpleAdmissionBlock={event,side:c.side,id:c.exp};
   }
   return false;
  }
  shadow??=createGame(shadowPlatform(),{continuousPitch:continuousPitch===true});// restore copies the entire graph immediately into the private rehearsal instance.
  // Only the shallow state shell is modified before the copy. Never enqueue this live view.
  const original=checkpoint(g,value=>value,['roundHistory','preparationHistory','routineRuntimeStats','simpleEntryInputLog']);original.graph.state.roundHistory=[];original.graph.state.preparationHistory=[];restore(shadow,original);shadow.v453SyncConfiguration();
  for(const {c,admission} of evaluated){
   if(!admission.admitted){
    const {repetition,roll}=admission;
    if(repetition){g.state.highlightAdmissionSuppression={event,side:c.side,proposal:c.exp,repetition,roll};stats.repetitionFallbacks??=[];stats.repetitionFallbacks.push({...g.state.highlightAdmissionSuppression,originalIntent:selection?.selected.type});}
    if(c.exp)g.state.simpleAdmissionBlock={event,side:c.side,id:c.exp};
    return false;
   }
   const preview=rehearse(shadow,c,fixture,event,false);if(c.exp){stats.simpleTrials??=[];stats.simpleTrials.push({event,id:c.exp,ok:preview.ok,reason:preview.reason||null,terminal:preview.terminal||null,steps:preview.steps});}
   if(!preview.ok){if(preview.stack&&!preview.reason.startsWith('simple-')&&!preview.reason.startsWith('native-')&&!['phase-boundary','missing-aerial-continuation','intermediate-possession','initial-offside','finish-out-of-range'].includes(preview.reason)){stats.exceptionSamples??=[];if(stats.exceptionSamples.length<3)stats.exceptionSamples.push({template:c.template,stack:preview.stack});}const reason=(c.exp?c.exp+':':'')+preview.reason;stats.rejections[reason]=(stats.rejections[reason]||0)+1;continue;}
   const compatibility=quickAttackCompatible({active:quickForward&&c.side===actor?.side,candidate:c,preview,start:actor?g.playerPoint(actor):null,side:c.side});if(!compatibility.allowed){stats.intentRejections??=[];stats.intentRejections.push({event,id:c.template,...compatibility});continue;}
   const {parameters,roll}=admission;
   queue=preview.frames.map(f=>({...queuedStage(f),totalStages:preview.frames.length}));
   for(const f of queue)Object.assign(f.before.graph.state.event.trace.routine,{parameters,roll,initialChoice:selection?{type:selection.selected.type,target:selection.selected.target,finishingWindow:selection.finishingWindow}:null});
   stats.started++;book.push({event,template:c.template,side:c.side,steps:preview.steps.length});
   stats.maxPlanningMs=Math.max(stats.maxPlanningMs,(globalThis.performance?.now?.()||now)-now);
   return play(queue.shift());
  }
  stats.maxPlanningMs=Math.max(stats.maxPlanningMs,(globalThis.performance?.now?.()||now)-now);return false;
 }
 return {tryStart,summary:()=>({book:book.map(b=>({...b})),stats,queued:queue.length}),
  exportState:(clone=deepClone)=>clone({match,queue,book,stats}),
  importState:value=>{match=value?.match??null;queue=deepClone((value?.queue||[]).map(queuedStage));book=deepClone(value?.book||[]);stats=deepClone(value?.stats||null);g.state.routineRuntimeStats=stats;}};
}
