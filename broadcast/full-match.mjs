// Run the maintained headless friendly. Never edit player positions or force an outcome.
import {sampleBallRoute} from '../src/game/ball-routes.js';
import {createGame} from '../src/game/runtime.js';

const round=x=>+x.toFixed(3);
const pt=p=>!p?null:[round(p.x*105/116.052631578947),round(p.y*68/80.3636363636364)];
export function play(seed,detail=true,continuousPitch=false,fixture=null){
 let rand=seed,calls=0;
 const draw=()=>(calls++,(rand=(Math.imul(rand,1664525)+1013904223)>>>0)/4294967296);
 const originalRandom=Math.random;
 Math.random=draw;
 try{

const noop=()=>{};
const node = {
  style: {},
  remove: noop,
  appendChild: noop,
  append: noop,
  replaceChildren: noop,
  addEventListener: noop,
  getContext: () => ({}),
  setAttribute: noop,
};
const game = createGame({
  headless: true, continuousPitch,
  Math,
  crypto: globalThis.crypto,
  document: { createElement: () => ({ ...node }), getElementById: () => ({ ...node }) },
  window: {},
  innerWidth: 1920,
  innerHeight: 1080,
  addEventListener: noop,
  Image: class {},
  Audio: class {
    play() {
      return Promise.resolve();
    }
  },
  requestAnimationFrame: noop,
  performance: { now: () => 0 },
  location: { search: '' },
  records: { update: noop, archive: noop, newMatch: noop },
  setTimeout: noop,
  clearTimeout: noop,
});



 const state=game.state, key=p=>p?p.num+100*p.side:0;
 function pose(){
  return Object.fromEntries(game.teams.flat().map(p=>[key(p),pt(p)]))
 }
 let events=[],halves=0;

 // The matrix changes only the pre-match sheet of a fresh headless friendly.
 if(fixture){
   game.applyFormation(fixture.formation);
   if(state.formationIndex!==fixture.formation||!game.setOrder(fixture.order)||!game.setLane(fixture.lane))throw Error('Invalid fixture '+JSON.stringify(fixture));
   for(let side=0;side<2;side++){
     const delta=side?-fixture.delta:fixture.delta;
     for(const player of [...game.teams[side],...game.benches[side]]){
      for(const k of Object.keys(game.abilityLabels)){
        if(k==='awareness'||k==='mental')continue;
        if(!Number.isFinite(player[k]))throw Error('Unknown ability '+k);
        player[k]=Math.min(10,Math.max(1,player[k]+delta));
      }
     }
   }
 }
 game.startMatch();
 if(fixture&&(state.formationIndex!==fixture.formation||state.focusLane[0]!==fixture.lane||state.coachOrders[0]!==fixture.order))throw Error('Fixture overwritten at kick-off');
 for(let i=0;i<3500&&state.phase!=='end';i++){
  if(state.phase==='halftime'){halves++;game.resumeSecondHalf();continue}
  if(state.phase==='tactics')game.advanceRound();
  const tag=state.v419NextIntent?.selection?.readBy;
  if(!state.event)game.chooseAutoAction(state.nextSide);
  const e=state.event;if(!e)continue;
  const info=e.result||{},rules=e.rules||{};
  const a={offset:events.length,origin:rules.previousOutcome,outcome:info.outcome,caught:info.caught,actual:info.aerialAttempt?.actualShot,impactPoint:pt(info.impactPoint),touch:rules.lastTouch?.num!=null?key(rules.lastTouch):0,keepers:game.teams.map(team=>key(team.find(p=>p.role?.includes('门将')))),squad:Object.fromEntries(game.teams.flat().map(p=>[key(p),p.displayName||p.name||String(p.num)])),index:i,type:e.type,actor:key(e.actor),side:e.side,start:pt(e.start),target:pt(e.target),round:state.round,duration:round(e.duration),score:state.score.slice(),carrier:key(state.carrier),previous:pose(),release:e.releaseTime,impact:e.impactTime,desc:e.description};
  if(continuousPitch||process.env.CAPTURE_LIVE){
    const owner=e.motion?.owner;
    Object.assign(a,{
      first: key(info.blocker||info.intercepter||info.winner), claimed:key(owner),
      receiver:key(info.receiver),mode:info.aerial?.mode,aerialCount:info.aerialAttempt?.participants?.length,
      aerialWinner:key(game.teams.flat().find(p=>info.aerialAttempt?.winner===(p.side===0?'我方':'对手')+p.num+'号'+p.role)),reset:info.restart?.kind||rules?.verdict?.restart?.kind, stoppage:!!rules.verdict,
      atRest:!!e.gridPickup,
      pickup:e.gridPickup?{id:key(e.gridPickup.owner),point:pt(e.gridPickup.point),time:e.gridPickup.time,cause:e.gridPickup.cause}:null,
      leadShort:e.trace.receivingLead?.lead<e.trace.receivingLead?.plannedDistance-.01,
      landingRuns:e.trace.landingRuns?.length,
      handoff:e.trace.aerialHandoff?.ready,
      raceDrop:e.type==='scramble'&&(e.v437Uncontrolled?'post':e.rules?.verdict?'restart':!e.motion?.owner?'noWinner':'control'),diag:e.type==='pass'&&info.outcome==='loose'?[
       e.v437Uncontrolled?'post':info.receiveFailure?'failed':e.v444LongPassBlocker?'blocked':info.clearanceKind?'clearance':!info.receiver?'open':e.trace.receivingRuns?.length?'run':'unplanned',
       info.loft?'air':'ground',e.trace.receivingRuns?.[0]?.gap,e.trace.passReception?.reason]:null,held:!!info.controlled,loft:!!info.loft,
      flight:e.ballRoute?.duration,contactT:info.impactFraction,impactZ:info.impactPoint?.z,
      change:e.continuousDecisions,probes:e.pitchProbes,
      reboundTest:continuousPitch&&e.v437Rebound?{
       owner:key(e.v437Rebound.owner),target:pt(e.v437Rebound.route?.end||e.v437TackleResult.landing),
       root:pt(e.v437Rebound.root),from:pt(e.v437Collection?.from),
       priorPickup:e.timeline?.interruptedAt!=null||!!e.gridPickup,
       lostRuns:e.trace.movements.filter(m=>m.continuousRun?.metres>=.35&&!m.pathSteps&&m.interruptedAt!=null).length
      }:null,
      roles:e.trace?.teamMovement?.decisions?.filter(d=>d.kind||d.intent?.kind).map(d=>[d.id,d.kind||d.intent?.kind,d.decision]),
      look:e.trace.firstLook?{...e.trace.firstLook,target:pt(e.trace.firstLook.target)}:null,
      entered:tag,ordinary:e.decision?.freshness?.policy||e.decision?.type||"replacement",
      usedLook:e.decision?.freshness?.readBy,
      duties:e.type==='carry'?Object.fromEntries(game.teams[1-e.side].map(p=>{
       const id=p.side+'-'+p.num,row=e.trace.movements.find(x=>x.playerId===id||x.player===p.name);
       const plan=e.shapePaths?.get(id);
       return [key(p),e.tackleTrigger?.defender===p?e.contact?'contact':'press':row?.duty||plan?.continuousRun?.task||e.continuousShape?.get(id)?.task||e.responses.find(r=>r.player===p)?.kind||(!e.continuousShape?e.v445Static?'static':e.result.restart?'restart':e.trace.routine?'routine':'noShape':!e.v430Confirmed?.tasks.find(q=>q.id===id)?.target?'noTask':'none')]
      })):null,
      stillCause:e.type==='carry'?Object.fromEntries(game.teams[1-e.side].map(p=>{
        const id=p.side+'-'+p.num,plan=e.shapePaths?.get(id),run=plan?.continuousRun;
        return [key(p),p.recoverFor>.05?'recovery':e.contact?.challenger===p?'contact':!plan?'fixed':
         run.metres<.25?plan.reached?'arrived':'blocked':run.start+.05>e.duration?'brief':'other']
      })):null,
      chasers:e.v546Race?.chases.map(c=>key(c.player)),
      active:e.responses?.map(r=>[key(r.player),r.kind]),
      restartSide:rules?.verdict?.side
    });
  }
  a.path=e.ballRoute?{keys:Object.keys(e.ballRoute),type:e.ballRoute.kind,arc:e.ballRoute.arc,height:e.ballRoute.height}:null;
  a.time=state.round;
  a.stamina=Object.fromEntries(game.teams.flat().map(p=>[key(p),Math.round(p.currentStamina??100)]));
  if(detail){
    a.samples=[];
    a.curve=e.ballRoute?Array.from({length:61},(_,j)=>{let p=sampleBallRoute(e.ballRoute,j/60);return [...pt(p),round(p.z||0)]}):null;
    const instants=[['exactContact',a.impact],['exactPickup',a.pickup?.time]].filter(([k,t])=>Number.isFinite(t)&&t>=0&&t<=e.duration).sort((u,v)=>u[1]-v[1]);
    for(let j=0;j<=24;j++){
      const t=e.duration*j/24;
      while(instants.length&&instants[0][1]<=t){
       const [key,at]=instants.shift();
       e.elapsed=at;game.updateEventMotion(e);a[key]=pose()
      }
      if(j===24)break;
      e.elapsed=t;game.updateEventMotion(e);
      a.samples.push({players:pose(),ball:[...pt(state.ball),round(state.ballZ||0)]})
    }
  }
  e.elapsed=e.duration;game.updateEventMotion(e);
  a.ball=pt(state.ball);a.height=state.ballZ||0;a.end=pose();
  a.pitch=e.pitchTrace;a.blockedBy=key(e.result.blocker||e.v444LongPassBlocker);
  a.restart=info.restart?.kind||e.v434Preparation?.kind;
  // Persist only the participants, not a second full pose for all 22.
  // Seconds here are engine time, never browser or scoreboard time.
  if(detail&&continuousPitch){
   const stamps=[];
   const push=(kind,id,t,point,z,bodies)=>{
    if(id&&Number.isFinite(t)&&point)stamps.push({kind,id,t,point,z:z||0,root:bodies?.[id]||null});
   };
   const deflected=a.blockedBy||(a.outcome==='blocked'?a.first:0);
   const hit=deflected||(a.outcome==='saved'?a.keepers[1-a.side]:
     a.outcome==='complete'||a.outcome==='intercept'?a.first:0);
   if(a.type==='pass'||a.type==='shoot')push('release',a.actor,a.release,a.start,a.curve?.[0]?.[2],a.previous);
   if(hit&&(!a.pickup||deflected||a.outcome==='saved'))push('impact',hit,a.impact,a.impactPoint,a.impactZ,a.exactContact);
   if(a.pickup)push('control',a.pickup.id,a.pickup.time,a.pickup.point,0,a.exactPickup);
   if(stamps.length)a.contactTape=stamps;
  }
  a.lastOutcome=e.result?.outcome;
  a.lastTouch=e.rules?.lastTouch?.num!=null?key(e.rules.lastTouch):0;
  // The half-time reset can release a player after the tackle is settled.
  // Observe the actual owner written by the settlement, including null.
  const settled=[];
  if(a.reboundTest){
   const prop=Object.getOwnPropertyDescriptor(state,'carrier');
   let holder=state.carrier;
   Object.defineProperty(state,'carrier',{configurable:true,enumerable:prop.enumerable,
     get:()=>holder,set(p){holder=p;settled.push(key(p))}});
   try{game.finishEvent()}finally{Object.defineProperty(state,'carrier',{...prop,value:holder})}
  }else game.finishEvent();
  if(a.look)a.heldRead=state.v419NextIntent?.selection?.readBy||0;
  if(continuousPitch){
   const attempts=e.trace?.tackleAllowance?.attempts||[];
   const meet=e.tackleTrigger?.meet;
   if(new Set(attempts.map(p=>p.side+'-'+p.num)).size!==attempts.length||
     attempts.some(p=>p.ready>p.at+.001))throw Error('Recovery mismatch '+JSON.stringify({seed,i,type:e.type,attempts,meet,impact:e.impactTime,at:e.contact?.time,duration:e.duration}));
   if(meet&&(meet.arrival>meet.time+.001||meet.distance>1.76||
     e.contact&&Math.abs(meet.time-e.contact.time)>.002))throw Error('Mistimed approach');
  }
  if(continuousPitch&&e.type==='scramble'){
   const racers=e.v546Race.chases;
   if(!e.continuousShape||!e.shapePaths||racers.length!==2||racers[0].player.side===racers[1].player.side)throw Error('Missing two-sided neutral race');
   const [first,second]=racers.slice().sort((a,b)=>a.arrivalTime-b.arrivalTime);
   if(!state.carrier||!racers.some(c=>c.player===state.carrier)||second.arrivalTime-first.arrivalTime>.25+1e-9&&first.player!==state.carrier)
     throw Error('Wrong chaser or arrival order');
   if(racers.some(c=>e.shapePaths.has(c.player.side+'-'+c.player.num)))throw Error('Chaser also got support duty');
  }
  if(continuousPitch&&e.continuousShape&&e.v510PaidRunCount)throw Error('Free positioning charged an action');
  if(continuousPitch&&e.sharedExits?.size)throw Error('Legacy grid exit in open play');
  if(continuousPitch&&a.reboundTest&&!e.rules?.verdict){
   const interval=state.phase==='halftime'||state.phase==='end';
   if(!settled.length||settled[0]!==a.reboundTest.owner||(!interval||state.carrier)&&a.reboundTest.owner!==key(state.carrier))throw Error('Rebound has a different owner after settlement '+seed+' '+i+' '+JSON.stringify([a.reboundTest.owner,settled,key(state.carrier),state.phase]));
  }
  if(continuousPitch&&a.outcome==='loose'&&state.carrier&&!e.rules?.verdict)
    throw Error('Unclaimed ball became controlled after settlement '+seed+' '+i);
  a.next=key(state.carrier);a.after=pose();events.push(a);a.scoreAfter=state.score.slice();a.phase=state.phase;

 }
 if(state.phase!=='end'||!events.length)throw Error('No final whistle '+seed+' '+state.phase+' '+state.round);
 return {seed,calls,halves,score:state.score.slice(),round:state.round,phase:state.phase,events}
 }finally{Math.random=originalRandom}
}