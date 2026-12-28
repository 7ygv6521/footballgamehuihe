import {pitchDistance} from '../open-play.js';
import {tackleRates} from '../config/tackle-rates.js';
import {rescaleDefenders} from '../calibration-model.js';
import {once as executionDie,upper as diceUpper,winProbability} from '../dice-model.js';
import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from '../config/pitch.default.js';
import {earlyLongPassBlockApplies,longPassBlockLanding} from '../long-pass-block.js';
import {isLastNormalSlot} from '../config/turn-budget.js';
export function createEventResolution(runtime){
const groundPoint=point=>({x:point.x,y:point.y});
function resolveContestStage0(players, point, contestType, attackingSide = -1, distanceOverride = null) {
  const e=runtime.state.event,c=e?.contact;
  if(contestType==='TACKLE'&&c){
    const combo=runtime.v4DoubleSupport(e,c.carrier,c.challenger);
    if(combo && runtime.adjacentContact(c.carrier,combo.helper,e)){
      const h=combo.helper,ha=runtime.adjacentContact(c.carrier,h,e);c.helper=h;c.helperAnchor=ha.b;c.time=runtime.Math.max(c.time,ha.time);
      if(!players.includes(h))players=[...players,h];
      let m=e.trace.movements.find(x=>x.player===runtime.nameOf(h));
      if(!m){m={player:runtime.nameOf(h),duty:'DOUBLE_PRESS',from:{...runtime.playerPoint(h)},to:{...runtime.playerPoint(h)},maxSteps:runtime.v45Performance(e,h).maxSteps};e.trace.movements.push(m);}
      m.via={...runtime.playerPoint(c.carrier)};m.pathSteps=2;m.maxSteps=runtime.v45Performance(e,h).maxSteps;m.contactSteps=1;m.returnSteps=1;
      e.result.doubleTeam={helper:h,bonus:combo.bonus,maximumBonus:6,singleContest:true,participants:3};
    }
  }
  const ranked = players.filter(Boolean).map((player) => ({
    player,
    score: runtime.contestScore(player, point, contestType, attackingSide, distanceOverride),
  })).sort((a, b) => b.score - a.score);
  if (runtime.state.event?.trace?.contests) {
    runtime.state.event.trace.contests.push({
      type: contestType, point,
      ranking: ranked.map((item) => ({ player: runtime.nameOf(item.player), score: Number(item.score.toFixed(2)) })),
      winner: ranked[0] ? runtime.nameOf(ranked[0].player) : null,
    });
  }
  return {
    winner: ranked[0]?.player || null,
    margin: contestType==='TACKLE'&&ranked.length ? ranked[0].score-(ranked.find(x=>x.player.side!==ranked[0].player.side)?.score??-Infinity) : ranked.length>1?ranked[0].score-ranked[1].score:Infinity,
    ranked,
  };
}

function resolveDuelStage0(event) {
  const {result}=event, carrier=result.carrier || result.opponent, challenger=result.challenger || event.actor;
  const reachable=runtime.adjacentContact(carrier,challenger);
  const contact=reachable&&runtime.tackleApproachChoice(event,challenger,reachable).attemptRequested?reachable:null;
  result.contactOccurred=!!contact;result.approachDistance=contact?.distance ?? runtime.dist(runtime.playerPoint(carrier),runtime.playerPoint(challenger));
  result.contactFactor=contact?1:0;result.landing=runtime.playerPoint(carrier);event.end={...result.landing};
  if (!contact) {result.outcome='unreached';result.whiffReason='no-contact-and-exit-within-budget';return;}
  event.contact={...contact,carrier,challenger};runtime.recordContactExcursion(event);result.contactPoint=contact.point;
  const duel=runtime.resolveContest([carrier,challenger],contact.point,'TACKLE',carrier.side,contact.distance);
  result.participants=duel.ranked.map(i=>({player:runtime.nameOf(i.player),score:Number(i.score.toFixed(2))}));
  result.margin=Number.isFinite(duel.margin)?Number(duel.margin.toFixed(2)):null;
  if (duel.winner===carrier) {result.outcome='beaten';result.beaten=challenger;runtime.planControlRecovery(event,carrier);}
  else if (duel.margin<4.5) {result.outcome='loose';result.landing=groundPoint(contact.point);event.end={...result.landing};}
  else {result.outcome='won';result.turnoverPlayer=duel.winner;runtime.planControlRecovery(event,duel.winner);}
}

function resolveCarryStage0(event) {
  const {side,actor,result}=event, spot=runtime.playerPoint(actor);
  result.landing=spot;event.end={...spot};result.contactOccurred=false;
  const attempts=event.responses.filter(r=>r.player.side!==side && r.kind==='PRESS')
    .map(r=>({player:r.player,contact:runtime.adjacentContact(actor,r.player)})).filter(i=>i.contact);
  const attempt=attempts[0];
  if (!runtime.v46TackleAllowed(event,attempt?.player) || !attempt || !runtime.tackleApproachChoice(event,attempt.player,attempt.contact).attemptRequested) {result.outcome='kept';result.tackleGate=event.result.moveIntent==='advance'?'ordinary-advance':'no-eligible-adjacent-contact';return;}
  event.contact={...attempt.contact,carrier:actor,challenger:attempt.player};runtime.recordContactExcursion(event);
  result.contactOccurred=true;result.contactPoint=attempt.contact.point;
  const contest=runtime.resolveContest([actor,attempt.player],attempt.contact.point,'TACKLE',side,attempt.contact.distance);
  result.turnoverPlayer=contest.winner?.side===1-side?contest.winner:null;
  if (result.turnoverPlayer) {
    result.outcome=contest.margin<5?'loose':'tackled';
    if (result.outcome==='loose') result.landing=groundPoint(attempt.contact.point);
    else runtime.planControlRecovery(event,result.turnoverPlayer);
  } else {result.outcome='kept';runtime.planControlRecovery(event,actor);}
  event.end={...result.landing};
}

function resolveTackleStage0(event) {
  const {actor,result}=event, opponent=result.opponent, spot=runtime.playerPoint(opponent);
  result.turnoverSpot=spot;result.landing=spot;event.end={...spot};
  result.engagementDistance=Number(runtime.dist(runtime.playerPoint(actor),spot).toFixed(2));
  const reachable=!result.outOfRange&&runtime.adjacentContact(opponent,actor);
  const contact=reachable&&runtime.tackleApproachChoice(event,actor,reachable).attemptRequested?reachable:null;
  result.contactOccurred=!!contact;
  if (!contact) {result.outcome='failed';result.whiffReason='out-of-range';return;}
  event.contact={...contact,carrier:opponent,challenger:actor};runtime.recordContactExcursion(event);result.contactPoint=contact.point;
  const contest=runtime.resolveContest([actor,opponent],contact.point,'TACKLE',opponent.side,contact.distance);
  if (contest.winner?.side===actor.side && contest.margin>=4) {result.outcome='won';result.turnoverPlayer=contest.winner;runtime.planControlRecovery(event,contest.winner);}
  else if (contest.margin<4) {result.outcome='loose';result.landing=groundPoint(contact.point);}
  else {result.outcome='failed';runtime.planControlRecovery(event,opponent);}
  result.turnoverSpot=result.landing;event.end={...result.landing};
}

function resolveShotStage0(event) {
  const {side,actor,result}=event,keeper=runtime.teams[1-side].find(runtime.isGoalkeeper);
  result.goalSpot={x:runtime.goalX(side),y:event.target.y};result.blocker=null;result.blockAttempts=[];
  const contacts=runtime.teams[1-side].filter(p=>!runtime.isGoalkeeper(p)).map(player=>({kind:'BLOCK',player,route:runtime.eventRouteContact(event,player)})).filter(i=>i.route);
  if(result.onTarget&&keeper&&event.responses.some(r=>r.player===keeper&&r.kind==='SAVE')){
    const hit=runtime.eventRouteContact(event,keeper,{minT:.06,maxT:.999});
    if(hit&&runtime.isInPenaltyArea(keeper.side,hit.point))contacts.push({kind:'SAVE',player:keeper,route:hit});
  }
  contacts.sort((a,b)=>a.route.timeFraction-b.route.timeFraction);
  for(const item of contacts){
    if(event.v434FlightUsed?.has(item.player))continue;
    const {point,t,timeFraction}=item.route;
    const contest=runtime.resolveContest([runtime.contestProxy(actor,point),item.player],point,item.kind==='BLOCK'?'SHOT_BLOCK':'SAVE',side);
    if(item.kind==='BLOCK')result.blockAttempts.push({player:runtime.nameOf(item.player),point,t,timeFraction,result:contest.winner===item.player?'won':'failed'});
    if(!contest.winner||contest.winner.num===0)continue;
    item.player=contest.winner;item.kind=runtime.isGoalkeeper(item.player)?'SAVE':'BLOCK';
    result.impactPoint=point;result.impactT=t;result.impactFraction=timeFraction;
    if(item.kind==='BLOCK'){
      result.outcome='blocked';result.blocker=item.player;
      result.controlled=runtime.resolveContest([item.player,runtime.contestProxy(actor,point)],point,'CLAIM',side).winner===item.player;
      result.landing=result.controlled?runtime.playerPoint(item.player):runtime.deflectionSpot(event,point,'block');
    }else{
      result.outcome='saved';
      const keeperRoot=runtime.v434ReactionRoot(event,keeper,item.route.time);
      result.keeperTouchRoot={...keeperRoot};
      const claimers=event.responses.map(r=>r.player).filter(p=>p.side===side&&runtime.canReachBall(p,point));
      const claimWon=runtime.resolveContest([item.player,...claimers],point,'CLAIM',side).winner===item.player;
      const incomingSpeed=runtime.sampleBallRoute(event.ballRoute,timeFraction).speed;
      const specialSave=event.specialMoves?.find(m=>m.kind==='save'&&m.side===keeper.side);
      const catchChance=runtime.clamp(runtime.BALANCE.main.keeperCatch.base+(runtime.skill(keeper,'goalkeeping')-runtime.BALANCE.main.keeperCatch.reference)*runtime.BALANCE.main.keeperCatch.goalkeeping+(runtime.skill(keeper,'control')-runtime.BALANCE.main.keeperCatch.reference)*runtime.BALANCE.main.keeperCatch.control
        -runtime.Math.max(0,incomingSpeed-runtime.BALANCE.main.keeperCatch.fastSpeed)*runtime.BALANCE.main.keeperCatch.speedCost-runtime.Math.abs(event.routeBend||0)*runtime.BALANCE.main.keeperCatch.bendCost+(specialSave?.catchBonus||0),runtime.BALANCE.main.keeperCatch.min,runtime.BALANCE.main.keeperCatch.max);
      const catchRoll=runtime.randomFor(`扑救后收球检定:${runtime.nameOf(keeper)}`,event,{threshold:catchChance,compare:'lt'});
      result.catchChance=Number(catchChance.toFixed(4));result.catchRoll=Number(catchRoll.toFixed(4));
      result.caught=claimWon&&catchRoll<catchChance;
      result.landing=result.caught?runtime.playerPoint(keeper):runtime.deflectionSpot(event,point,'parry');
    }
    event.end={...result.landing};return;
  }
  result.impactPoint=runtime.routePoint(event.ballRoute,1);result.impactT=1;result.impactFraction=1;
  result.outcome=result.onTarget?'goal':result.shotAim?.kind==='high'?'high':'wide';
  // No invented goal-kick rule: a wide shot settles in its actual boundary cell.
  result.landing=result.onTarget?result.impactPoint:runtime.snapped(runtime.inBounds(event.flightTarget));event.end={...result.landing};
}

function resolveEventStage0(event) {
  if (event.type==='pass') runtime.resolvePass(event);
  else if (event.type==='duel') runtime.resolveDuel(event);
  else if (event.type==='carry') runtime.resolveCarry(event);
  else if (event.type==='tackle') runtime.resolveTackle(event);
  else if (event.type==='shoot') runtime.resolveShot(event);
  else if (event.type==='scramble') {
    const winner=runtime.resolveLooseContest({...event.physicalStart,z:0});
    event.result.winner=winner;event.result.impactPoint={...event.physicalStart,z:0};
    event.result.landing=winner?runtime.playerPoint(winner):groundPoint(event.physicalStart);
    event.result.outcome=winner?'won':'loose';event.end={...event.result.landing};
  }
}

function resolveDuelStage1(e){runtime.v4OldResolveDuel(e);runtime.v4ContactTags(e);}

function resolveCarryStage1(e){runtime.v4OldResolveCarry(e);runtime.v4ContactTags(e);}

function resolveTackleStage1(e){runtime.v4OldResolveTackle(e);runtime.v4ContactTags(e);}

function resolveShotStage1(event){
 const r=event.result,a=r.aerial;
 if(a){
  const point=a.contactPoint,attack=event.actor,defenders=event.responses.filter(q=>q.kind==='AERIAL_DEFEND').map(q=>q.player);
  const attackCan=runtime.v4CanAerial(attack,point,a.mode),defence=defenders.filter(p=>runtime.canReachBall(p,point)&&point.z>=.4&&point.z<=2.7);
  const participants=[...(attackCan?[attack]:[]),...defence];
  const committed=a.mode==='volley'&&attackCan&&runtime.state.simpleCommittedFinish?.id==='C19'&&runtime.state.simpleCommittedFinish.event===runtime.state.actionHistory.length+1;
  const contest=committed?{winner:attack}:runtime.resolveContest(participants,point,a.mode==='header'?'HEADER':'VOLLEY',event.side);
  const success=contest.winner===attack;const roll=committed?0:success?runtime.randomFor(`${a.mode}接触准确性:${runtime.nameOf(attack)}`,event):null;
  const contactChance=committed?1:runtime.clamp(.30+runtime.skill(attack,a.mode==='header'?'heading':'shooting')*.0055+runtime.skill(attack,'awareness')*.001,.32,.95);
  r.aerialAttempt={committedTechnicalContact:committed,mode:a.mode,point,participants:(event.trace.adjacentReactions?.findLast(q=>q.phase==='aerial')?.participants||participants.map(p=>({player:runtime.nameOf(p)}))).map(q=>q.player),winner:contest.winner?runtime.nameOf(contest.winner):null,attackCan,contactChance,contactRoll:roll,sourceEventId:a.sourceEventId};
  if(!success||roll>=contactChance){
   r.outcome=contest.winner&&contest.winner!==attack?(contest.winner.side===event.side?'aerial_redirected':'aerial_defended'):'aerial_missed';r.aerialAttempt.actualShot=false;
   r.impactPoint={...point};r.impactT=0;r.impactFraction=0;
   r.landing=['aerial_defended','aerial_redirected'].includes(r.outcome)?runtime.deflectionSpot(event,point,'block'):{...a.incomingRoute.to,z:0};
   event.end={...r.landing};return;
  }
  r.aerialAttempt.actualShot=true;
 }
 runtime.v4OldResolveShot(event);
}

function resolvePassStage2(e){
 v434ResolvePass(e);if(e.result.outcome!=='complete'||!e.result.winner)return;
 const p=e.result.winner,q=runtime.v45Quality(e,p,'receive');
 const incoming=runtime.sampleBallRoute(e.ballRoute,e.result.impactFraction??1).speed;
 if((e.result.impactPoint.z||0)<=.08&&runtime.v46CellEqual(runtime.v45PointAt(e,p,runtime.v45BallTime(e,e.result.impactPoint)),e.result.impactPoint)){e.result.receiveQuality={...q,incomingSpeed:incoming,chance:1,controlled:true,automatic:true,reason:'落地球在自己的格内，直接控制'};return;}
 const chance=runtime.clamp(.42+q.quality*.60-runtime.Math.max(0,incoming-23)*.008,.35,.985),roll=runtime.randomFor('停球检定:'+runtime.nameOf(p),e,{threshold:chance});
 e.result.receiveQuality={...q,incomingSpeed:incoming,chance,roll,controlled:roll<chance};
 if(roll>=chance){e.result.outcome='loose';e.result.winner=null;e.result.landing=groundPoint(e.result.impactPoint);e.result.receiveFailure='来球已到，停球未形成有效控制';e.end={...e.result.landing};}
}

function resolveEventStage1(e){
 runtime.v47Resolve(e);
 if(e.type==='carry'&&e.result.moveIntent==='dribble'&&!e.result.contactOccurred&&e.v47RequestedMove&&!e.v428BlockedEncounter){
  const c=runtime.v47ClearCarryChoice(e,e.v47RequestedMove),m=runtime.v45Movement(e,e.actor);m.path=c.path;m.pathSteps=c.steps;m.to=c.point;m.arrivalTime=runtime.pathLength(c.path)/runtime.v45Performance(e,e.actor).playbackSpeed;e.actor.tx=c.point.x;e.actor.ty=c.point.y;e.result.landing=c.point;e.end={...c.point};e.trace.dribbleContinuation={reason:'没有实际接触，继续合法推进路径',actualSteps:c.steps};
 }
 if(e.type==='carry'&&e.result.outcome==='kept'){const d=runtime.v45ShotDecision(e);e.trace.continuation=d;e.chainShot=d.selected&&(runtime.v45Movement(e,e.actor)?.pathSteps||0)>0&&runtime.state.round<=runtime.TOTAL_ROUNDS&&!(isLastNormalSlot(runtime.state.actionsInRound)&&[runtime.HALFTIME_ROUND-1,runtime.TOTAL_ROUNDS].includes(runtime.state.round));}
 if(e.type==='pass'&&e.result.outcome==='intercept')e.result.winner=null;
 if(e.type==='pass'&&e.result.outcome==='complete')e.result.intercepter=null;
}

function resolveContestStage1(players,point,type,side=-1,distanceOverride=null){
 const e=runtime.state.event;
 if(type!=='SAVE'||e?.type!=='shoot'||!e.result.positionShotModel)return runtime.v411Contest(players,point,type,side,distanceOverride);
 if(e.result.positionShotModel.diceModel)return runtime.v411Contest(players,point,type,side,distanceOverride);
 const keeper=players.find(p=>p.side!==e.side&&runtime.isGoalkeeper(p)),shooter=players.find(p=>p.side===e.side),model=e.result.positionShotModel;if(!keeper||!shooter)return runtime.v411Contest(players,point,type,side,distanceOverride);
 const roll=runtime.randomFor('位置与能力扑救检定:'+runtime.nameOf(keeper),e,{threshold:model.saveChance,compare:'lt'}),saved=roll<model.saveChance;
 const ranked=[{player:saved?keeper:shooter,score:1},{player:saved?shooter:keeper,score:0}];
 e.trace.contests.push({type,point,ranking:ranked.map(r=>({player:runtime.nameOf(r.player),score:r.score})),winner:runtime.nameOf(ranked[0].player),probability:model.saveChance,roll,model:'position-and-ability-calibration',physicalContactRequired:true});
 e.trace.abilityContests.push({type,player:runtime.nameOf(keeper),model,roll,saved});return {winner:ranked[0].player,ranked,margin:1};
}

function planControlRecoveryStage2(e,winner){
 if(!winner)return;

 const movement=runtime.v45Movement(e,winner),stole=e.contact&&(e.contact.challenger===winner||e.contact.helper===winner),retaining=e.contact?.carrier===winner;
 const origin=e.initialPositions.get(winner),via=stole?runtime.playerPoint(e.contact.carrier):runtime.playerPoint(winner),cell=runtime.cellOf(via),spent=stole?(movement?.approachSteps||0)+1:movement?.pathSteps||0,perf=runtime.v45Performance(e,winner);
 const contactPlayers=new Set([e.contact?.carrier,e.contact?.challenger,e.contact?.helper].filter(Boolean));
 const occupied=new Set(runtime.teams.flat().filter(p=>p!==winner&&!contactPlayers.has(p)).map(p=>runtime.v45CellKey(runtime.cellOf(runtime.playerPoint(p))))),options=[];
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
  if(!dx&&!dy)continue;const c={col:cell.col+dx,row:cell.row+dy};if(c.col<0||c.col>=PITCH_COLS||c.row<0||c.row>=PITCH_ROWS||occupied.has(runtime.v45CellKey(c))||spent+1>perf.maxSteps||runtime.cellDistance(runtime.cellOf(origin),c)>perf.maxSteps||!runtime.findGridPath(cell,c,occupied,1))continue;
  const point=runtime.cellPoint(c.col,c.row),pressure=runtime.nearestEnemyDistance(winner.side,point),progress=runtime.attackDir(winner.side)*(point.x-via.x),central=(runtime.Math.abs(via.y-40.1818181818182)-runtime.Math.abs(point.y-40.1818181818182))*.35;
  const support=runtime.teams[winner.side].filter(p=>p!==winner&&!runtime.isGoalkeeper(p)&&runtime.dist(runtime.playerPoint(p),point)<=runtime.maxPassRange(winner)).reduce((n,p)=>n+(runtime.laneDefenders(winner.side,point,runtime.playerPoint(p),3).length?0:1),0);
  const shot=runtime.shotLocation(point,winner.side);const score=pressure*.8+progress*.7+central+support*1.2+(shot.smallBox?5:0);
  options.push({point,score,pressure,progress,support});
 }
 options.sort((a,b)=>b.score-a.score);
 const currentPressure=runtime.nearestEnemyDistance(winner.side,via);
 if(retaining&&!options[0]){e.result.recoveryReason='退出额度或路径不足，不能虚构带球离开';return;}
 if(!options[0]){e.result.recoveryReason='没有合法剩余预算退出格';return;}
 const choice=options[0];winner.tx=choice.point.x;winner.ty=choice.point.y;
 if(movement){movement.via={...via};movement.to=choice.point;movement.pathSteps=spent+1;movement.recoverySteps=1;if(stole)movement.returnSteps=0;}
 e.result.retentionMode=stole?'stolen-escape':'escape';e.result.recoveryReason='结合远离压力、进攻方向、接应和射门机会选择邻格';e.result.controlPoint=choice.point;e.result.landing=choice.point;e.end={...choice.point};
 e.trace.recoveryDecision={player:runtime.nameOf(winner),spent,remainingBudget:perf.maxSteps-spent,candidates:options,selected:choice.point};
}

function resolveCarryStage2(e){runtime.v413OwnedContact(e);if(e.contact&&e.result.outcome==='loose'&&runtime.v46CellEqual(e.result.landing,e.contact.a)){
 const winner=e.result.turnoverPlayer||e.contact.carrier;e.result.outcome=winner.side===e.side?'kept':'tackled';
 e.result.occupiedContactControl={player:runtime.nameOf(winner),reason:'接触球落在有参与者的原球格，沿用已烘焙争抢排序直接归属，不制造松球'};
 runtime.planControlRecovery(e,winner);
}}

function resolveEventStage2(e){
 e.rules??={restart:e.result.restart||null};
 if(e.ballRoute)e.rules.offside=e.result.aerial?runtime.v415Rules().aerialOffside||runtime.v415Snapshot(e):runtime.v415Snapshot(e);
 runtime.v415Resolve(e);e.rules.lastTouch=runtime.v415LastTouch(e);
 const r=e.result,snapshot=e.rules.offside;
 if(snapshot){
  let touch=r.outcome==='complete'?r.winner:r.aerial&&r.aerialAttempt?.winner?runtime.teams.flat().find(p=>runtime.nameOf(p)===r.aerialAttempt.winner):null;
  if(!touch&&e.type==='pass'&&r.receiveFailure)touch=r.receiver;
  let flag=touch&&snapshot.players.find(p=>p.num===touch.num&&p.offside),interference=null;
  // A nearby offside attacker who actually challenges, or stands directly in
  // the keeper's sight line, can offend without receiving the ball.
  if(!flag&&e.type==='shoot'&&r.aerialAttempt?.actualShot!==false){
   const keeper=runtime.teams[1-e.side].find(runtime.isGoalkeeper),kp=keeper&&runtime.v45PointAt(e,keeper,runtime.v45Release(e));
   if(kp)for(const p of snapshot.players.filter(p=>p.offside)){const actual=runtime.teams[e.side].find(q=>q.num===p.num),root=runtime.v45PointAt(e,actual,runtime.v45Release(e)),line=runtime.closestOnSegment(root,e.physicalStart,kp);if(line.distance<.85&&runtime.dist(root,kp)<5&&line.t>.3&&line.t<1){flag=p;interference='遮挡门将视线';break;}}
  }
  if(flag)e.rules.verdict={kind:'offside',side:1-e.side,player:flag.player,point:r.aerial?{...r.aerial.contactPoint}:r.impactPoint||r.landing,reason:interference||'出球时越位，随后实际参与接球或争球',restart:'indirect_free'};
 }
 if(!e.rules.verdict){const foul=runtime.v415ContactFoul(e);if(foul)e.rules.verdict=foul;}
 const cross=e.rules.firstCross;
 if(!e.rules.verdict&&cross&&(r.impactT??1)>=cross.t-1e-5&&r.aerialAttempt?.actualShot!==false){
  e.rules.lastTouch=runtime.v415Touch(e.actor,e.type);
  let restart=runtime.boundaryRestart(cross,e.rules.lastTouch);
  const restriction=e.result.restart?.kind==='throw_in'||!!e.result.restart&&restart.kind==='goal'&&restart.side!==e.side;
  if(restart.kind==='goal'&&restriction)restart={kind:restart.side===e.side?'goal_kick':'corner',side:1-e.side,point:{x:restart.side===e.side?(cross.boundary==='left'?3.5:112.552631578947):(cross.boundary==='left'?0:116.052631578947),y:restart.side===e.side?40.1818181818182:cross.y<40.1818181818182?0:80.3636363636364},cross,disallowedDirectGoal:true};
  e.rules.verdict={...restart,kind:restart.kind==='goal'?'goal':'out',restart:restart.kind,point:{...cross},restartPoint:restart.point,routeT:cross.t,reason:restart.disallowedDirectGoal?'本次重启不能直接进球':'球整体越过场地边界'};
 }
 if(e.rules.verdict?.kind==='goal')e.result.outcome='goal';
 if(e.rules.verdict){e.chainShot=false;e.trace.continuation??={selected:false};e.trace.continuation.selected=false;}
}

function resolveEventStage3(e){runtime.v415AerialResolve(e);if(e.result.aerial&&e.rules.offside?.players.some(p=>p.num===e.actor.num&&p.offside)&&e.result.aerialAttempt?.attackCan){e.rules.verdict={kind:'offside',side:1-e.side,player:runtime.nameOf(e.actor),point:{...e.result.aerial.contactPoint},restart:'indirect_free',reason:'高球出球时越位，随后参与实际争顶'};e.chainShot=false;}}

function resolveContestStage2(players,point,type,side=-1,distanceOverride=null){
 const e=runtime.state.event,c=e?.contact;if(type!=='TACKLE'||!c)return runtime.v417Contest(players,point,type,side,distanceOverride);
 const combo=runtime.v4DoubleSupport(e,c.carrier,c.challenger);
 const helperContact=combo&&runtime.adjacentContact(c.carrier,combo.helper,e);
 const helperChoice=helperContact&&runtime.tackleApproachChoice(e,combo.helper,helperContact);
 if(helperChoice?.attemptRequested){const h=combo.helper,ha=helperContact;c.helper=h;c.helperSlide=helperChoice.rear;c.helperSector=helperChoice.sector;c.helperAnchor=ha.b;c.time=runtime.Math.max(c.time,ha.time);if(!players.includes(h))players=[...players,h];let m=runtime.v45Movement(e,h);if(!m){m={player:runtime.nameOf(h),duty:'DOUBLE_PRESS',from:{...runtime.playerPoint(h)},to:{...runtime.playerPoint(h)},maxSteps:runtime.v45Performance(e,h).maxSteps};e.trace.movements.push(m);}m.via={...runtime.playerPoint(c.carrier)};m.pathSteps=2;m.contactSteps=1;m.returnSteps=1;e.result.doubleTeam={helper:h,bonus:combo.bonus,maximumBonus:6,singleContest:true,participants:3};}
 const defenders=[...new Set([c.challenger,c.helper].filter(Boolean))],participants=[c.carrier,...defenders];
 const attackUpper=diceUpper(c.carrier,'dribble');
 const tuning=runtime.state.roleTuning?.executionAdjustments?.tackle?.[defenders[0].side]??0;
 const individualScales=new Map(defenders.map(p=>{
  const slide=p===c.challenger?e.result.slide:c.helperSlide;
  const sector=p===c.challenger?e.trace.tackleStyle.sector:c.helperSector;
  const points = Math.round(100 * tackleRates(slide, sector).win) - 50;
  return [p,rescaleDefenders(attackUpper,[diceUpper(p,'tackle')],points).scale];
 }));
 const adjustment=rescaleDefenders(attackUpper,defenders.map(p=>diceUpper(p,'tackle')*individualScales.get(p)),tuning);
 const rows=participants.map(p=>{const kind=p===c.carrier?'dribble':'tackle',die=executionDie(e,kind+':'+p.side+'-'+p.num,diceUpper(p,kind),runtime.randomFor,{kind,player:runtime.nameOf(p)});let score=p===c.carrier?die.score:die.score*individualScales.get(p)*adjustment.scale;if(adjustment.desired===0&&p===c.carrier)score=-1;if(adjustment.desired===1&&p!==c.carrier)score=-1;return {player:p,score,die};}).sort((a,b)=>b.score-a.score);
 const winner=rows[0].player,carrierDie=rows.find(x=>x.player===c.carrier).die,defenderDice=rows.filter(x=>x.player!==c.carrier).map(x=>x.die),probability=winProbability(carrierDie.upper,defenderDice.map(d=>d.upper));
 // Preserve the existing winner->40/60 possession/rebound rule; no new margin branch.
 const margin=5.01+Math.abs(rows[0].score-rows[1].score),ranked=rows.map(x=>({player:x.player,score:x.score}));
 e.trace.contests.push({type,point,ranking:ranked.map(x=>({player:runtime.nameOf(x.player),score:x.score})),winner:runtime.nameOf(winner),probability,model:'continuous-uniform-dice',margin});
 e.trace.diceTackle={carrier:runtime.nameOf(c.carrier),winner:runtime.nameOf(winner),carrierWin:adjustment.desired,baseCarrierWin:probability,defenderAdjustment:adjustment,defenders:defenderDice,carrierDie};
 e.trace.abilityContests??=[];for(const x of rows)e.trace.abilityContests.push({type,player:runtime.nameOf(x.player),ability:x.die.upper,roll:x.die.u,score:x.score,model:'one-execution-die'});
 return {winner,ranked,margin};
}

function planControlRecoveryStage3(e,winner){
 if(e.type==='scramble'){e.result.retentionMode='stay';e.result.recoveryReason='松球控制后原地选择下一正常行动';return;}
 if(runtime.isGoalkeeper(winner)){e.result.retentionMode='stay';e.result.recoveryReason='门将控制后停住，只能在下一正常行动出球';e.trace.keeperNoCarry=true;return;}
 if(runtime.continuousPitch&&e.contact){
  const c=e.contact,root=winner===c.carrier?c.a:winner===c.challenger?c.b:c.helperAnchor;
  if(root){
   winner.tx=root.x;winner.ty=root.y;
   const move=runtime.v45Movement(e,winner);
   if(move){move.to={...root};move.returnSteps=0}
   e.result.retentionMode='stay';e.result.recoveryReason='争抢结束后从实际触球位置继续';
   e.result.controlPoint={...root};e.result.landing={...root};e.end={...root};
   return;
  }
 }
 return runtime.v422Recovery(e,winner);
}

function resolveContestStage3(players,point,type,side=-1,distanceOverride=null){
 const e=runtime.state.event;if(!e||!['PASS','SHOT_BLOCK','SAVE','CLAIM','HEADER','VOLLEY','LOOSE'].includes(type)||e.v434InContest)return runtime.v434Contest(players,point,type,side,distanceOverride);
 const phase=e.v434ReactionPhase||(type==='LOOSE'?'loose':['HEADER','VOLLEY'].includes(type)?'aerial':type==='CLAIM'?'claim':'flight'),time=e.ballRoute?runtime.v45BallTime(e,point):0,projectiles=players.filter(p=>p?.num===0),height=phase==='aerial'?type==='HEADER'?2.7:1.3:null;
 const used=e.v434FlightUsed??=new Set(),eligible=runtime.teams.flat().filter(p=>runtime.v434Eligible(e,p,point,time,phase,height)&&(!['SHOT_BLOCK','SAVE'].includes(type)||p.side!==e.side&&(!runtime.isGoalkeeper(p)||e.result.onTarget))&&(!runtime.isGoalkeeper(p)||type!=='HEADER'&&type!=='VOLLEY')&&(!['PASS','SHOT_BLOCK','SAVE'].includes(type)||!used.has(p)));
 // Aerial attacker participates in the incoming-ball contact, not as a projectile.
 if(!runtime.continuousPitch&&phase==='aerial'&&runtime.neighbouringBall(runtime.v434ReactionRoot(e,e.actor,time),point)&&!false&&(point.z||0)<=height&&runtime.v434Willing(e,e.actor,phase).selected&&!eligible.includes(e.actor))eligible.push(e.actor);
 const inputs=[...projectiles,...new Set(eligible)],row={phase,type,point:{...point},time,participants:eligible.map(p=>({player:runtime.nameOf(p),side:p.side,root:runtime.v434ReactionRoot(e,p,time),cellDistance:runtime.cellDistance(runtime.cellOf(runtime.v434ReactionRoot(e,p,time)),runtime.cellOf(point)),extraSteps:0,passRole:e.type==='pass'?runtime.v435PassRole(e,p,point,phase).reason:null})),winner:null,flightContinues:false,oneSharedResult:true};
 if(['PASS','SHOT_BLOCK','SAVE'].includes(type))for(const p of eligible)used.add(p);
 let result;e.v434InContest=true;
 try{
  // Keep the calibrated save model for a lone keeper; multiple simultaneous contacts
  // use one mixed ranking, with goalkeeping weights for the keeper.
  if(inputs.length<=2||!['SHOT_BLOCK','SAVE'].includes(type))result=runtime.v434Contest(inputs,point,type,side,0);
  else{const ranked=inputs.map(p=>({player:p,score:runtime.contestScore(p,point,runtime.isGoalkeeper(p)||p.num===0?'SAVE':'SHOT_BLOCK',side,0)})).sort((a,b)=>b.score-a.score);result={winner:ranked[0]?.player||null,ranked,margin:ranked.length>1?ranked[0].score-ranked[1].score:Infinity};e.trace.contests.push({type:'ADJACENT_SHOT',point,ranking:ranked.map(x=>({player:runtime.nameOf(x.player),score:Number(x.score.toFixed(3))})),winner:result.winner?runtime.nameOf(result.winner):null});}
 }finally{e.v434InContest=false;}
 row.flightContinues=result.winner?.num===0;row.winner=row.flightContinues?null:result.winner?runtime.nameOf(result.winner):null;(e.trace.adjacentReactions??=[]).push(row);return result;
}

function v434ApplyPassWinner(e,winner,hit){const r=e.result;
 if(earlyLongPassBlockApplies({type:e.type,side:e.side,winnerSide:winner.side,start:e.start,target:e.target,point:hit.point,phase:e.v435ContactPhase||'flight',deliveryKind:r.deliveryKind,clearanceKind:r.clearanceKind})){
  runtime.deflectionSpot(e,hit.point,'early-long-pass-block');const sampled=e.trace.deflections.at(-1),bounce=longPassBlockLanding(hit.point,sampled.direction,sampled.rangeRoll);
  e.v444LongPassBlocker=winner;r.impactPoint={...hit.point};r.impactT=hit.t;r.impactFraction=hit.timeFraction;r.landing={...bounce.target};r.outcome='loose';r.winner=null;r.intercepter=null;r.retentionMode='stay';r.passInterceptDeflected=true;e.end={...r.landing};
  e.trace.longPassBlock={deflector:runtime.nameOf(winner),side:winner.side,passer:runtime.nameOf(e.actor),origin:{...e.start},contact:{...hit.point},landing:{...bounce.target},cells:bounce.steps,direction:bounce.direction,rangeRoll:sampled.rangeRoll,contactT:hit.t,automaticControl:false,reason:'出球格附近长传被实际拦截，球弹开2—3格；之后按真实落点控制、松球或出界处理'};
  sampled.target={...bounce.target};sampled.length=runtime.dist(hit.point,bounce.target);sampled.gridCells=bounce.steps;
  e.trace.passReception={phase:'flight',intendedReceiver:r.receiver?runtime.nameOf(r.receiver):null,actualReceiver:null,sameTeam:false,deflector:runtime.nameOf(winner),reason:'near-passer-long-pass-block-deflection',contactPoint:{...hit.point},contactT:hit.t,destination:{...e.flightTarget},extraSteps:0};return;
 }
 r.impactPoint={...hit.point};r.impactT=hit.t;r.impactFraction=hit.timeFraction;r.landing={...runtime.playerPoint(winner)};r.outcome=winner.side===e.side?'complete':'intercept';r.winner=winner.side===e.side?winner:null;r.intercepter=winner.side!==e.side?winner:null;r.retentionMode='stay';e.end={...r.landing};e.trace.passReception={phase:e.v435ContactPhase||'flight',intendedReceiver:r.receiver?runtime.nameOf(r.receiver):null,actualReceiver:runtime.nameOf(winner),sameTeam:winner.side===e.side,targetMissed:!runtime.v46CellEqual(e.flightTarget,e.target),reason:e.v435SettledOccupant?'settled-occupied-cell':runtime.v435PassRole(e,winner,hit.point,e.v435ContactPhase||'flight').reason,contactPoint:{...hit.point},contactT:hit.t,destination:{...e.flightTarget},extraSteps:0};}

function v434ResolvePass(e){
 const r=e.result;r.interceptAttempts=[];r.landing=e.flightTarget;
 const pending=e.result.loft&&e.v4Aerial&&!isLastNormalSlot(runtime.state.actionsInRound)?e.v4Aerial:null;
 const contacts=runtime.teams.flat().filter(p=>p!==e.actor).map(player=>({player,hit:runtime.eventRouteContact(e,player,{maxT:pending?pending.handoffT:.999})})).filter(x=>x.hit).sort((a,b)=>a.hit.t-b.hit.t||a.player.side-b.player.side||a.player.num-b.player.num);
 for(const item of contacts){if(e.v434FlightUsed?.has(item.player))continue;const contest=runtime.resolveContest([runtime.contestProxy(e.actor,item.hit.point),item.player],item.hit.point,'PASS',e.side,0),winner=contest.winner;r.interceptAttempts.push({player:runtime.nameOf(item.player),point:item.hit.point,t:item.hit.t,timeFraction:item.hit.timeFraction,result:winner?.num!==0&&winner?'won':'failed',winner:winner?.num!==0&&winner?runtime.nameOf(winner):null,shared:true});if(winner&&winner.num!==0){v434ApplyPassWinner(e,winner,item.hit);return;}}
 if(pending){r.outcome='aerial_pending';r.impactT=pending.handoffT;r.impactFraction=pending.handoffFraction;r.impactPoint=runtime.routePoint(e.ballRoute,pending.handoffT);r.landing={...r.impactPoint};e.end={...r.landing};return;}
 const landing=runtime.routePoint(e.ballRoute,1),time=runtime.v45Release(e)+e.ballRoute.duration,contenders=runtime.teams.flat().filter(p=>runtime.v434Eligible(e,p,landing,time,'landing'));
 // A stationary occupant of a settled ground-ball cell always controls it.
 const occupant=runtime.continuousPitch?((landing.z||0)<=.08?contenders.find(p=>runtime.dist(runtime.v434ReactionRoot(e,p,time),landing)<.64):null):(landing.z||0)<=.08?runtime.teams.flat().find(p=>runtime.v46CellEqual(runtime.v434ReactionRoot(e,p,time),landing)):null;
 e.v434ReactionPhase='landing';const contest=occupant?{winner:occupant}:runtime.resolveContest(contenders,landing,'CLAIM',e.side,0);e.v434ReactionPhase=null;if(contest.winner){e.v435ContactPhase='landing';e.v435SettledOccupant=!!occupant;v434ApplyPassWinner(e,contest.winner,{point:landing,t:1,timeFraction:1});return;}
 r.impactPoint=landing;r.impactT=1;r.impactFraction=1;r.outcome='loose';r.landing=groundPoint(landing);e.end={...r.landing};
}

function resolveLooseContestStage2(point){
 const e=runtime.state.event,race=e.v546Race,chases=race.chases,arrived=chases.filter(c=>c.reachesBall).sort((a,b)=>a.arrivalTime-b.arrivalTime),first=arrived[0],second=arrived[1],close=!!second&&second.arrivalTime-first.arrivalTime<=race.simultaneousWindow+(first.continuous?1e-9:0);
 let contest={winner:first?.player||null,ranked:first?[{player:first.player,score:1}]:[]};
 if(close)contest=runtime.v434Contest([first.player,second.player],point,'LOOSE',-1,0);
 const winner=contest.winner,controlTime=close?second.arrivalTime:first?.arrivalTime??Math.max(.3,...chases.map(c=>runtime.Math.min(1.1,Number.isFinite(c.arrivalTime)?c.arrivalTime:runtime.dist(c.from,c.plannedEnd)/c.playbackSpeed)));
 e.result.looseControlTime=Math.max(.16,controlTime);e.looseEarliest=first?.arrivalTime??null;
 const occupied=new Set(runtime.teams.flat().filter(p=>!chases.some(c=>c.player===p)).map(p=>runtime.v45CellKey(runtime.cellOf(runtime.playerPoint(p)))));
 if(winner)occupied.add(runtime.v45CellKey(runtime.cellOf(point)));
 e.looseArrivals=chases.map(c=>{const p=c.player,m=e.trace.movements.find(row=>row.player===runtime.nameOf(p)),isWinner=p===winner,loserAtBall=c.reachesBall&&close&&!isWinner;
  if(c.continuous){
   // The slower chaser completes only the distance available before
   // control. The contest winner and die have already been resolved.
   const u=runtime.Math.min(1,controlTime/runtime.Math.max(.001,c.arrivalTime));
   const end={x:c.from.x+(c.plannedEnd.x-c.from.x)*u,y:c.from.y+(c.plannedEnd.y-c.from.y)*u};
   if(!isWinner){
    const w=chases.find(q=>q.player===winner)?.plannedEnd;
    if(w&&pitchDistance(w,end)<.74){
     const d=runtime.Math.max(.001,pitchDistance(c.from,w));
     const t=runtime.Math.min(1,.81/d);
     end.x=w.x+(c.from.x-w.x)*t;end.y=w.y+(c.from.y-w.y)*t;
    }
   }
   p.tx=end.x;p.ty=end.y;
   const path=[c.from,end];
   if(m)Object.assign(m,{path,to:{...end},pathSteps:1,arrivalTime:runtime.Math.min(controlTime,c.arrivalTime)});
   return {player:p,anchor:{...end},from:c.from,final:{...end},steps:1,excursion:false,path,arrivalTime:c.arrivalTime};
  }
  let end=isWinner?runtime.cellPoint(runtime.cellOf(point).col,runtime.cellOf(point).row):c.plannedEnd;
  if(!isWinner&&runtime.v45CellKey(runtime.cellOf(end))===runtime.v45CellKey(runtime.cellOf(point))){const choices=[...c.path.slice(0,-1).reverse(),c.from];end=choices.find(q=>!occupied.has(runtime.v45CellKey(runtime.cellOf(q))))||c.from;}
  if(!isWinner&&occupied.has(runtime.v45CellKey(runtime.cellOf(end))))end=c.from;
  occupied.add(runtime.v45CellKey(runtime.cellOf(end)));
  p.tx=end.x;p.ty=end.y;
  const anchor=isWinner||loserAtBall?{x:point.x,y:point.y}:end;
  if(m){m.to={...end};m.path=isWinner?c.path:c.path.slice(0,Math.max(1,c.path.findIndex(q=>runtime.v45CellKey(runtime.cellOf(q))===runtime.v45CellKey(runtime.cellOf(end)))+1));m.pathSteps=m.path.length-1;m.arrivalTime=Number.isFinite(c.arrivalTime)?c.arrivalTime:runtime.dist(c.from,end)/c.playbackSpeed;}
  return {player:p,anchor,from:c.from,final:{...end},steps:m?.pathSteps||0,excursion:loserAtBall,path:isWinner||loserAtBall?c.path:m?.path||[c.from],arrivalTime:c.arrivalTime};
 });
 const trace=e.trace.looseBallRace;trace.participants=e.looseArrivals.map(a=>({player:runtime.nameOf(a.player),side:a.player.side,anchor:a.anchor,final:a.final,pathSteps:a.steps,arrivalAt:Number.isFinite(a.arrivalTime)?Number(a.arrivalTime.toFixed(3)):null,eligible:Number.isFinite(a.arrivalTime)}));trace.ranking=contest.ranked.map(x=>({player:runtime.nameOf(x.player),score:Number(x.score.toFixed(3))}));trace.winner=winner?runtime.nameOf(winner):null;trace.arrivalGap=second?Number((second.arrivalTime-first.arrivalTime).toFixed(3)):null;trace.contested=close;trace.controlWindowEnd=e.result.looseControlTime;e.result.participants=trace.ranking;e.result.multiPlayerContest=close;return winner;
}

function resolveContestStage4(players,point,type,side=-1,distanceOverride=null){
 const e=runtime.state.event,c=e?.contact;if(type!=='TACKLE'||!c)return runtime.v437ContestBefore(players,point,type,side,distanceOverride);
 if(!runtime.v437CanTackle(c.challenger))return {winner:c.carrier,ranked:[{player:c.carrier,score:1}],margin:10};
 if(!e.trace.tackleStyle){
  const approach=runtime.tackleApproachChoice(e,c.challenger,c);
  const pref=c.challenger.preferences?.xTough||0;
  const chance=approach.rear?1:([.10,.20,.35,.50,.65][pref+2]??.35);
  const roll=approach.rear?null:runtime.randomFor('防守方式选择:'+runtime.nameOf(c.challenger),e);
  e.result.slide=!runtime.isGoalkeeper(c.challenger)&&(approach.rear||roll<chance);
  e.trace.tackleStyle={player:runtime.nameOf(c.challenger),sector:approach.sector,preference:pref,probability:chance,roll,slide:e.result.slide,chosenBeforeContest:true};
 }
 const result=runtime.v437ContestBefore(players,point,type,side,distanceOverride);
 e.v437AttemptPlayers=[...new Set([c.challenger,c.helper].filter(p=>p&&p.side!==c.carrier.side&&runtime.v437CanTackle(p)))];
 if(result.winner&&result.winner.side!==c.carrier.side){
  const roll=runtime.randomFor('成功抢断后的控球或弹球',e,{threshold:.4,compare:'lt'});
  e.v437TackleResult={winner:result.winner,roll,branch:roll<.4?'control':'rebound',point:{...point}};
 }
 return result;
}

function planControlRecoveryStage4(e,winner){if(e.v437TackleResult?.branch==='rebound'&&winner?.side!==e.contact?.carrier.side){e.result.retentionMode='poke';e.result.recoveryReason='成功捅球后弹到随机邻格，不自动带离';return;}return runtime.v437RecoveryBefore(e,winner);}

function resolveEventStage4(e){
 runtime.v437ResolveBefore(e);const t=e.v437TackleResult;if(!t||t.branch!=='rebound')return;
 const center=runtime.cellOf(t.point),cells=[];for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const col=center.col+dx,row=center.row+dy;if((dx||dy)&&col>=0&&col<runtime.GRID_COLS&&row>=0&&row<runtime.GRID_ROWS)cells.push({col,row});}
 const roll=runtime.randomFor('抢断捅球随机邻格',e),cell=cells[runtime.Math.min(cells.length-1,runtime.Math.floor(roll*cells.length))];
 t.cell=cell;t.landing=runtime.cellPoint(cell.col,cell.row);t.directionRoll=roll;t.validNeighbours=cells;
 Object.assign(e.result,{outcome:'loose',turnoverPlayer:null,winner:null,landing:{...t.landing},controlPoint:null,retentionMode:'poke'});e.end={...t.landing};e.chainShot=false;
}
return {resolveContestStage0,resolveDuelStage0,resolveCarryStage0,resolveTackleStage0,resolveShotStage0,resolveEventStage0,resolveDuelStage1,resolveCarryStage1,resolveTackleStage1,resolveShotStage1,resolvePassStage2,resolveEventStage1,resolveContestStage1,planControlRecoveryStage2,resolveCarryStage2,resolveEventStage2,resolveEventStage3,resolveContestStage2,planControlRecoveryStage3,resolveContestStage3,v434ApplyPassWinner,v434ResolvePass,resolveLooseContestStage2,resolveContestStage4,planControlRecoveryStage4,resolveEventStage4};
}
