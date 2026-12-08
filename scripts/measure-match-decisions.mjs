import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {createGame} from '../src/game/runtime.js';
import {PITCH_CW,PITCH_CH} from '../src/game/config/pitch.default.js';

const seed=Number(process.argv[2]||445001),maxSteps=Number(process.argv[3]||2200);
let randomState=seed;
const noop=()=>{};
const math=Object.create(Math);
math.random=()=>((randomState=(randomState*1664525+1013904223)>>>0)/4294967296);
const node={style:{},remove:noop,appendChild:noop,append:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
const game=createGame({headless:true,Math:math,crypto:globalThis.crypto,document:{createElement:()=>({...node}),getElementById:()=>({...node})},window:{},innerWidth:1920,innerHeight:1080,addEventListener:noop,Image:class{},Audio:class{play(){return Promise.resolve()}},requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop});
game.startMatch();
const actionTiming=createHash("sha256");
const continuity={byKind:{},measuredChases:0,firstChaseVisibleBy25ms:0,raceSeparationClips:0,raceSeparationSecondsSaved:0,handoffs:0,unfinishedRuns:0,clipSecondsSaved:0,largestSupportGroup:0,largestDefensiveGroup:0};
let steps=0,visualEndMismatch=0,maxVisualEndGap=0,terminalCorrections=0,maxTerminalCorrection=0,largestCorrections=[],contactRootMismatch=0,maxContactRootGap=0,largestContactMismatches=[],actualContactMismatch=0,maxActualContactGap=0,largestActualContactMismatches=[],uncontrolledBoundaryJumps=0,maxUncontrolledBoundaryJump=0,openForwardOpportunities=0,openForwardCarries=0,vacatedGapChoices=0;
for(;steps<maxSteps&&game.state.phase!=='end';steps++){
 if(game.state.phase==='halftime'){game.resumeSecondHalf();continue;}
 if(game.state.phase==='tactics')game.advanceRound();
 if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
 const event=game.state.event;
 if(!event)continue;
 actionTiming.update(JSON.stringify([event.type,event.actor?.side,event.actor?.num,event.result?.outcome,
  event.releaseTime,event.impactTime,event.duration,event.flowHandoff?.at,event.v437Collection?.touchAt,
  event.contact?.time,event.start,event.target,event.result?.landing])+'\n');
 if(event.type==='scramble'){
  const routes=event.v546Race?.chases.filter(chase=>chase.path.length>1)||[];
  if(routes.length){
   continuity.measuredChases++;
   if(routes.some(({player})=>{
    const a=game.samplePlayerMotion(event,player,0).point,b=game.samplePlayerMotion(event,player,Math.min(.025,event.impactTime)).point;
    return Math.hypot(a.x-b.x,a.y-b.y)>.05;
   }))continuity.firstChaseVisibleBy25ms++;
  }
 }
 const teamMoves=event.trace.teamMovement?.decisions||[];
 for(const [kind,field] of [['support-shift','largestSupportGroup'],['defensive-shift','largestDefensiveGroup']]){
  continuity[field]=Math.max(continuity[field],teamMoves.filter(d=>d.runOpportunity===kind&&d.pathSteps>0).length);
 }
 if(!event.flowHandoff&&Number.isFinite(event.looseControlReadyAt)){
  const tail=Math.max(0,event.duration-event.looseControlReadyAt);
  continuity.raceSeparationClips++;continuity.raceSeparationSecondsSaved+=tail*(1-1/1.65);
 }
 if(event.flowHandoff){
  const h=event.flowHandoff,kind=h.kind||'reception';
  const group=continuity.byKind[kind]??={count:0,secondsSaved:0};
  group.count++;group.secondsSaved+=h.saved;
  assert.equal(h.at+.00001>=h.touchEnd,true);
  if(kind==='ball-stopped')assert.equal(h.at+.00001>=Math.max(event.v437Rebound?.end||0,event.v437Uncontrolled?.at||0),true);
  continuity.handoffs++;continuity.unfinishedRuns+=event.flowHandoff.runners.length;
  continuity.clipSecondsSaved+=event.flowHandoff.saved;
 }
 if(event.decision?.candidates?.some(a=>a.openForward)){openForwardOpportunities++;if(event.type==='carry'&&event.decision?.selected?.openForward)openForwardCarries++;}
 if(event.decision?.selected?.vacatedGap)vacatedGapChoices++;
 for(const row of event.trace.reachability||[]){
  if(!row.eligible||!row.root||!Number.isFinite(row.contactTime))continue;
  const p=game.teams.flat().find(p=>row.player?.includes((p.side===0?'我方':'对手')+p.num+'号'));
  if(!p)continue;
  const savedOwner=event.motion.owner;
  if(event.v46OriginalOwner!==undefined)event.motion.owner=event.v46OriginalOwner;
  let shown;
  try{shown=game.samplePlayerMotion(event,p,Math.max(0,row.contactTime-.0001)).point;}
  finally{event.motion.owner=savedOwner;}
  const gap=Math.hypot(shown.x-row.root.x,shown.y-row.root.y);
  if(gap>.7){contactRootMismatch++;largestContactMismatches.push({event:steps,action:event.type,player:row.player,gap:Number(gap.toFixed(2)),kind:row.kind||null,time:Number(row.contactTime.toFixed(3)),movement:event.trace.movements.find(m=>m.player===row.player)?.duty||null});largestContactMismatches.sort((a,b)=>b.gap-a.gap);largestContactMismatches.length=Math.min(8,largestContactMismatches.length);}
  maxContactRootGap=Math.max(maxContactRootGap,gap);
  const actual=event.result?.winner||event.result?.intercepter||event.result?.turnoverPlayer;
  if(actual===p&&p.num!==1){if(gap>.7){actualContactMismatch++;largestActualContactMismatches.push({event:steps,action:event.type,player:row.player,gap:Number(gap.toFixed(2))});largestActualContactMismatches.sort((a,b)=>b.gap-a.gap);largestActualContactMismatches.length=Math.min(8,largestActualContactMismatches.length);}maxActualContactGap=Math.max(maxActualContactGap,gap);}
 }
 event.elapsed=event.duration;
 game.updateEventMotion(event);
 for(const p of game.teams.flat()){
  const gap=Math.hypot(p.x-p.tx,p.y-p.ty);
  if(gap>.15)visualEndMismatch++;
  maxVisualEndGap=Math.max(maxVisualEndGap,gap);
 }
 for(const [p,correction] of event.playbackTerminalCorrections||[]){const gap=Math.hypot(correction.dx,correction.dy);terminalCorrections++;maxTerminalCorrection=Math.max(maxTerminalCorrection,gap);largestCorrections.push({event:steps,action:event.type,player:p.side+'-'+p.num,gap:Number(gap.toFixed(2)),movement:event.trace.movements.find(m=>m.player?.includes(p.num+'号'))?.duty||null,static:!!event.v445Static,highlight:event.trace.highlight?.selectedId||null,pickup:!!event.gridPickup});largestCorrections.sort((a,b)=>b.gap-a.gap);largestCorrections.length=Math.min(largestCorrections.length,8);}
 const ballBeforeSettlement={x:game.state.ball.x,y:game.state.ball.y};
 game.finishEvent();
 if(!game.state.carrier&&!game.v415Rules().pending&&!game.state.event){const jump=Math.hypot(game.state.ball.x-ballBeforeSettlement.x,game.state.ball.y-ballBeforeSettlement.y);if(jump>.1)uncontrolledBoundaryJumps++;maxUncontrolledBoundaryJump=Math.max(maxUncontrolledBoundaryJump,jump);}
}
if(maxSteps>=2200)assert.equal(game.state.phase,'end');
const match=game.buildMatchRecord(),events=match.events||[];
const stats={continuity,seed,gameVersion:match.gameVersion,steps,score:game.state.score,rounds:game.state.roundHistory.length,totalEvents:events.length,activeSlots:events.reduce((n,e)=>n+(e.activeSlotCost||0),0),carries:0,shots:0,ordinaryPasses:0,longPasses:0,clearances:0,wingActions:0,centralActions:0,forwardWingActions:0,openForwardOpportunities,openForwardCarries,vacatedGapChoices,keeperUnderPressure:0,keeperForcedClearance:0,keeperSafeForwardPasses:0,looseContests:0,failedChecks:0,failedCheckKeys:{},failedCriticalEvents:[],visualEndMismatch,maxVisualEndGap:Number(maxVisualEndGap.toFixed(2)),terminalCorrections,maxTerminalCorrection:Number(maxTerminalCorrection.toFixed(2)),largestCorrections,contactRootMismatch,maxContactRootGap:Number(maxContactRootGap.toFixed(2)),largestContactMismatches,actualContactMismatch,maxActualContactGap:Number(maxActualContactGap.toFixed(2)),largestActualContactMismatches,uncontrolledBoundaryJumps,maxUncontrolledBoundaryJump:Number(maxUncontrolledBoundaryJump.toFixed(2))};
for(const [eventIndex,e] of events.entries()){
 if(e.action==='carry')stats.carries++;
 if(e.action==='shoot')stats.shots++;
 if(e.action==='scramble')stats.looseContests++;
 if(e.action==='pass'){
  if(e.decision?.selected?.clearanceKind)stats.clearances++;
  else {stats.ordinaryPasses++;const target=e.intendedTarget||e.start,gridDistance=Math.max(Math.abs(Math.floor(target.x/PITCH_CW)-Math.floor(e.start.x/PITCH_CW)),Math.abs(Math.floor(target.y/PITCH_CH)-Math.floor(e.start.y/PITCH_CH)));if(gridDistance>=4)stats.longPasses++;}
 }
 if(['carry','pass'].includes(e.action)&&!e.decision?.selected?.clearanceKind&&!e.result?.restart){
  const y=e.intendedTarget?.y;
  if(Number.isFinite(y)){
   if(y<80.3636363636364/3||y>80.3636363636364*2/3){stats.wingActions++;if((e.side===0?1:-1)*(e.intendedTarget.x-e.start.x)>1)stats.forwardWingActions++;}
   else stats.centralActions++;
  }
 }
 if(e.decision?.keeperDecision?.pressured){stats.keeperUnderPressure++;if(e.decision.keeperDecision.forcedClearance)stats.keeperForcedClearance++;if(e.action==='pass'&&!e.decision?.selected?.clearanceKind&&(e.side===0?1:-1)*(e.intendedTarget.x-e.start.x)>1)stats.keeperSafeForwardPasses++;}
 if(e.checks){let failed=false;for(const [key,value] of Object.entries(e.checks))if(key!=='samplesTruncated'&&value===false){stats.failedCheckKeys[key]=(stats.failedCheckKeys[key]||0)+1;failed=true;if(['uniqueFinalCells','onePlayerPerFinalCell','gridSolverFinalCellsUnique','loosePromptNextAction'].includes(key))stats.failedCriticalEvents.push({event:eventIndex,key,action:e.action});}if(failed)stats.failedChecks++;}
}
stats.wingRate=Number((stats.wingActions/Math.max(1,stats.wingActions+stats.centralActions)).toFixed(4));
stats.carrySlotRate=Number((stats.carries/Math.max(1,stats.activeSlots)).toFixed(4));
stats.openForwardCarryRate=Number((stats.openForwardCarries/Math.max(1,stats.openForwardOpportunities)).toFixed(4));
stats.longPassRate=Number((stats.longPasses/Math.max(1,stats.ordinaryPasses)).toFixed(4));
stats.actionTimingHash=actionTiming.digest('hex');
console.log(JSON.stringify(stats));
