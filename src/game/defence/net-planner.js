import {readShape} from './continuous-shape.js';
import {PITCH_COLS,PITCH_ROWS} from '../config/pitch.default.js';
const MID_ROW=(PITCH_ROWS-1)/2;
import {carriedIntoOwnBox,boxCoverage,boxCoveragePenalty,vacatesBoxThreat} from './box-guard.js';

// Positional back-line shift. Only the existing active defender may tackle or
// intercept this action; the unit's other members cover space for the next.
export function createNetPlanner({maxMovers=4,longMove=3,dangerWeighted=true,supportEnabled=false,continuousPitch=false}={}){
 // Standalone callers use their own memory. Live matches supply the memory
 // in the snapshot graph so the worker inherits marks and per-series usage.
 const local={};
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 const key=c=>`${c.col},${c.row}`;
 const ch=(a,b)=>Math.max(Math.abs(a.col-b.col),Math.abs(a.row-b.row));
 const own=(c,side)=>side===0?c.col:PITCH_COLS-1-c.col;
 const cover=(d,a,side,range=2)=>(own(a,side)<=2?own(d,side)<=own(a,side)+1:own(d,side)<own(a,side))&&ch(d,a)<=range&&Math.abs(d.row-a.row)<=1;
 const threatWeight=(a,attackers,side)=>{
  if(!dangerWeighted)return 1;
  const edge=Math.min(a.row,PITCH_ROWS-1-a.row);
  if(edge>=3)return 1;
  if(edge===2)return .8;
  const centralTarget=attackers.some(b=>b!==a&&Math.abs(b.row-MID_ROW)<=2&&own(b,side)<=8&&ch(a,b)<=7);
  return centralTarget?.8:.5;
 };
 function chooseSupport(e,{teams,point,cell,reachableGridPaths,performance}){
  if(e.type!=='carry'||e.result.restart||e.v434Preparation||e.v500PlannedSkill)return null;
  const side=e.side,dir=side===0?1:-1,target=cell(e.type==='carry'?point(e.actor):e.target),occupied=new Set(teams.flat().map(p=>key(cell(point(p)))));
  if((side===0?target.col:PITCH_COLS-1-target.col)<Math.floor(PITCH_COLS/2)-1)return null;
  const defenders=teams[1-side].filter(p=>!p.role.includes('门将')).map(p=>cell(point(p)));
  let best=null;
  for(const p of teams[side]){
   if(p===e.actor||p===e.result.receiver||p.role.includes('门将')||e.responses.some(r=>r.player===p)||e.trace.movements.some(m=>m.playerId===`${side}-${p.num}`))continue;
   if(!/锋|中场|前腰|前卫|后腰/.test(p.role))continue;
   const from=e.initialPositions.get(p),root=cell(from),perf=performance(e,p,'run'),steps=Math.min(2,perf.maxSteps);if(!steps||ch(root,target)>6||ch(root,target)<=1)continue;
   const blocked=new Set(occupied);blocked.delete(key(root));
   for(const route of reachableGridPaths(root,blocked,steps).values()){
    if(!route.steps||occupied.has(key(route.cell))||route.cell.col<1||route.cell.col>PITCH_COLS-2||key(route.cell)===key(target))continue;
    const forward=dir*(route.cell.col-root.col),near=ch(route.cell,target);if(forward<0||near>4)continue;
    const pressure=defenders.filter(d=>ch(d,route.cell)<=1).length;
    const width=Math.abs(route.cell.row-target.row),score=forward*4.5+Math.min(2,width)*1.2-near*.8-pressure*3-route.steps*.4+(p.num>=9?1:0);
    if(!best||score>best.score)best={p,from,route,perf,score};
   }
  }
  return best?.score>0?best:null;
 }
 function chooseMarks(backs,att,positions,attackerCells,ballStart,ballTarget,side,carrier,marks){
  const relevant=att.map(p=>({p,c:attackerCells.get(p)})).filter(t=>own(t.c,side)>=0&&own(t.c,side)<=9);
  const priority=t=>{
   const depth=own(t.c,side),central=Math.max(0,4-Math.abs(t.c.row-MID_ROW));
   const reachable=ch(t.c,ballStart)<=8?3:0;
   const forward=t.p.role.includes('锋')?3:0;
   const unguarded=backs.every(p=>!cover(positions.get(p),t.c,side,2))?5:0;
   return (10-depth)*2+central*1.5+reachable+forward+unguarded+(marks.has(t.p.num)?2:0)+(t.p===carrier?32:0);
  };
  const ranked=[...relevant].sort((a,b)=>priority(b)-priority(a)||a.p.num-b.p.num);
  const primary=ranked[0],far=ranked.find(t=>t!==primary&&Math.abs(t.c.row-primary.c.row)>=3);
  const direct=ranked.find(t=>t!==primary&&ch(t.c,ballTarget)<=3);
  const threats=[primary,far||direct].filter(Boolean);
  const used=new Set(),result=[];
  for(const t of threats){
   const cost=p=>{const q=positions.get(p);return ch(q,t.c)+Math.max(0,own(q,side)-own(t.c,side))*3+Math.abs(q.row-t.c.row)-(marks.get(t.p.num)===p?1:0);};
   const defender=[...backs].filter(p=>!used.has(p)).sort((a,b)=>cost(a)-cost(b)||a.num-b.num)[0];
   if(!defender)continue;
   marks.set(t.p.num,defender);used.add(defender);result.push({p:t.p,c:t.c,defender,kind:t===primary?'primary':t===far?'far':'secondary',priority:priority(t)});
  }
  return result;
 }
 function objective(positions,backs,screens,attackers,ball,side,assigned,boxThreat){
  const rear=backs.map(p=>positions.get(p)),front=screens.map(p=>positions.get(p));
  const ordered=[...rear].sort((a,b)=>a.row-b.row),ballDepth=own(ball,side);
  const lineDepth=clamp(ballDepth-2,2,9),farThreat=attackers.some(a=>own(a,side)<=9&&Math.abs(a.row-ball.row)>=3);
  const topGoal=ball.row<=MID_ROW-2?MID_ROW-4:MID_ROW-3,bottomGoal=ball.row>=MID_ROW+2?MID_ROW+4:MID_ROW+3;
  const rowTargets=ball.row<=MID_ROW-2?[topGoal,MID_ROW-2,MID_ROW,bottomGoal]:ball.row>=MID_ROW+2?[topGoal,MID_ROW,MID_ROW+2,bottomGoal]:[MID_ROW-3,MID_ROW-1,MID_ROW+1,MID_ROW+3];
  let penalty=0;
  for(let i=0;i<ordered.length;i++){
   const b=ordered[i];penalty+=1.7*Math.abs(own(b,side)-lineDepth)+1.3*Math.abs(b.row-rowTargets[i]);
   if(i)penalty+=Math.max(0,b.row-ordered[i-1].row-3)*17;
  }
  penalty+=Math.max(0,ordered[0].row-(MID_ROW-3))*13+Math.max(0,MID_ROW+3-ordered.at(-1).row)*13;
  const depths=rear.map(p=>own(p,side));penalty+=(Math.max(...depths)-Math.min(...depths))*2.2;
  for(const a of attackers){
   const d=own(a,side);if(d<0||d>9)continue;
   const marked=rear.some(b=>cover(b,a,side,3));
   if(!marked)penalty+=(d<=8?46:18)*threatWeight(a,attackers,side);
   const ahead={col:clamp(a.col+(side===0?-2:2),0,PITCH_COLS-1),row:a.row};
   if(d>=4&&!rear.some(b=>own(b,side)<own(ahead,side)&&ch(b,ahead)<=3&&Math.abs(b.row-ahead.row)<=1))penalty+=14*threatWeight(a,attackers,side);
  }
  for(const t of assigned){
   const c=t.c,near=rear.some(d=>cover(d,c,side,2));
   const weight=threatWeight(c,attackers,side);
   if(!near)penalty+=(t.kind==='primary'?43:t.kind==='far'?50:25)*weight;
   const forward={col:clamp(c.col+(side===0?-2:2),0,PITCH_COLS-1),row:c.row};
   if(own(c,side)>=4&&!rear.some(d=>cover(d,forward,side,3)))penalty+=(t.kind==='primary'?20:10)*weight;
   const marker=positions.get(t.defender);
   if(marker&&!cover(marker,c,side,2))penalty+=(t.kind==='primary'?42:t.kind==='far'?32:9)*weight;
   if(t.kind==='primary'&&own(c,side)>=4){
    const behind=rear.some((d,i)=>backs[i]!==t.defender&&own(d,side)<own(c,side)-1&&ch(d,c)<=3&&Math.abs(d.row-c.row)<=1);
    if(!behind)penalty+=42*weight;
   }
  }
  for(let i=0;i<front.length;i++){
   const f=front[i],idealDepth=clamp(lineDepth+2,3,11),idealRow=clamp(ball.row+(i?2:-2),MID_ROW-4,MID_ROW+4);
   penalty+=.85*Math.abs(own(f,side)-idealDepth)+.65*Math.abs(f.row-idealRow);
  }
  if(front.length===2&&Math.abs(front[0].row-front[1].row)<2)penalty+=7;
  if(boxThreat)penalty+=boxCoveragePenalty(positions,boxThreat,side);
  return penalty;
 }
 function planRemoteShape(e,memory,{teams,point,cell,cellPoint,reachableGridPaths,performance,pathLength,routeCells}){
  if(!memory.remoteUsed||memory.remoteSeriesId!==e.v530SeriesId){memory.remoteSeriesId=e.v530SeriesId;memory.remoteUsed=[0,0];}
  if(e.motion?.owner&&e.motion.owner.side!==e.side)return;
  const ball=e.type==='carry'?cell(point(e.actor)):cell(e.target),flight=new Set(e.type==='pass'&&e.ballRoute?routeCells(e.ballRoute).map(key):[]),moved=[];
  for(const side of [e.side,1-e.side]){
   if(memory.remoteUsed[side]>=1)continue;
   const attacking=side===e.side,occupied=new Set(teams.flat().map(p=>key(cell(point(p)))));
   let best=null;
   for(const p of teams[side]){
    if(p.role.includes('门将')||e.actor===p||e.result.receiver===p||e.responses.some(r=>r.player===p)||e.trace.movements.some(m=>m.playerId===`${side}-${p.num}`))continue;
    if(attacking?!/后卫|后腰/.test(p.role):!/锋|前腰|前卫/.test(p.role))continue;
    const row=e.v430Confirmed?.tasks.find(r=>r.id===`${side}-${p.num}`),task=row?.kind;
    if(attacking?!['REST_DEFENCE','SUPPORT','SUPPORT_WIDE','SHAPE'].includes(task):task!=='COUNTER')continue;
    const from=e.initialPositions.get(p),origin=cell(from),desired=row?.target&&cell(row.target),perf=performance(e,p,'run'),steps=Math.min(2,perf.maxSteps);
    // A counter outlet often needs only a one- or two-cell lateral adjustment.
    // The old four-cell threshold left confirmed outlets stationary all match.
    if(!desired||!steps||ch(origin,desired)<(attacking?4:2)||ch(origin,ball)<3||attacking&&own(origin,side)>own(ball,side)-3)continue;
    const blocked=new Set(occupied);blocked.delete(key(origin));
    for(const route of reachableGridPaths(origin,blocked,steps).values()){
     const target=route.cell;if(!route.steps||occupied.has(key(target))||flight.has(key(target))||target.col<1||target.col>PITCH_COLS-2||ch(target,ball)<2)continue;
     if(attacking&&own(target,side)>own(ball,side)-3)continue;
     const gain=ch(origin,desired)-ch(target,desired),score=gain*10-route.steps*2;
     if(gain<1||score<=0)continue;
     if(!best||score>best.score||score===best.score&&p.num<best.p.num)best={p,from,route,perf,score,task};
    }
   }
   if(!best)continue;
   const {p,from,route,perf,task}=best,to=cellPoint(route.cell.col,route.cell.row),path=route.path.map((c,i)=>i?cellPoint(c.col,c.row):from);
   p.tx=to.x;p.ty=to.y;memory.remoteUsed[side]++;
   const flightReleaseOnly=e.v530SeriesAction<=1&&e.v590Flight==='long-air',startTime=flightReleaseOnly?(e.plannedRelease||0)+.025:0;
   e.trace.movements.push({player:`${side?'对手':'我方'}${p.num}号${p.role}`,playerId:`${side}-${p.num}`,duty:attacking?'REAR_BALANCE':'FRONT_OUTLET',from:{...from},to:{...to},path,pathSteps:route.steps,maxSteps:perf.maxSteps,startTime,arrivalTime:startTime+pathLength(path)/Math.max(1,perf.playbackSpeed),speed:perf.speed,performance:perf,ordinaryOffBall:true,remoteShape:true,netTrial:true,flightReleaseOnly});
   moved.push({player:p,side,role:attacking?'rear-balance':'front-outlet',task,from:cell(from),to:route.cell,steps:route.steps,affectsCurrentBall:false});
  }
  if(moved.length)e.v580RemoteShape=moved;
 }
 return {plan(e,{memory=local,teams,point,cell,cellPoint,reachableGridPaths,performance,pathLength,routeCells}){
  if(continuousPitch&&!e.result.restart)return readShape(e,teams,point,memory);
  if(!['pass','carry'].includes(e.type)||e.v530SeriesAction<=1&&e.v590Flight!=='long-air'||e.result.restart||e.v434Preparation||e.v500PlannedSkill)return;
  const marks=memory.marks??=new Map();
  if(memory.supportSeriesUsed==null||memory.supportSeriesId!==e.v530SeriesId){memory.supportSeriesId=e.v530SeriesId;memory.supportSeriesUsed=0;}
  const plannedAt=globalThis.performance?.now?.()??Date.now();
  const side=1-e.side,all=teams.flat(),def=teams[side].filter(p=>!p.role.includes('门将')),att=teams[e.side].filter(p=>!p.role.includes('门将'));
  const from=p=>e.initialPositions.get(p),initial=p=>cell(from(p)),now=p=>cell(point(p));
  if(memory.currentAttack!==e.side||!memory.unit||![...memory.unit.backs,...memory.unit.screens].every(p=>def.includes(p)&&from(p))){
   marks.clear();
   const ordered=[...def].sort((a,b)=>own(initial(a),side)-own(initial(b),side)||Number(b.role.includes('后卫'))-Number(a.role.includes('后卫'))||a.num-b.num);
   memory.unit={backs:ordered.slice(0,4),screens:ordered.slice(4,6)};memory.currentAttack=e.side;
  }
  const {backs,screens}=memory.unit,members=[...backs,...screens];
  const phase=e.v430Confirmed?.defensiveContext?.phase||null;
  const counterIds=new Set((e.v430Confirmed?.defensiveContext?.reservedOutlets||[]).map(row=>row.id));
  const carrier=e.type==='carry'?e.trace.movements.find(m=>m.playerId===`${e.side}-${e.actor.num}`):null;
  // The final contest is not resolved yet. Defenders can read the actor's
  // reachable planned cell, but cannot assume which side will win the ball.
  const reachableCarrier=e.type==='carry'?now(e.actor):null;
  const plannedCarrierCells=(carrier?.path||[]).map(cell),reached=reachableCarrier?plannedCarrierCells.findIndex(c=>key(c)===key(reachableCarrier)):-1;
  const carrierCells=e.type==='carry'?[cell(e.start),...(reachableCarrier&&reached>=0?plannedCarrierCells.slice(0,reached+1):plannedCarrierCells),reachableCarrier||cell(e.target)]:[];
  const travel=ch(cell(e.start),reachableCarrier||cell(e.target)),limit=e.type==='carry'?(travel<=1?1:longMove):(travel<=3?1:longMove);
  if(!limit)return;
  const support=supportEnabled&&memory.supportSeriesUsed<1?chooseSupport(e,{teams,point,cell,reachableGridPaths,performance}):null;
  const occupied=new Set(all.map(p=>key(now(p)))),positions=new Map(def.map(p=>[p,now(p)]));
  // A pass into space exposes its announced landing area. Marking the
  // receiver's previous cell would reward a perfectly executed wrong task.
  const receiverTarget=e.type==='pass'&&e.result.receiver?cell(e.result.receiveSpot||e.target):null;
  const attackerCells=new Map(att.map(p=>[p,p===e.result.receiver&&receiverTarget?receiverTarget:support?.p===p?support.route.cell:now(p)])),attackers=att.map(p=>attackerCells.get(p)),ball=reachableCarrier||cell(e.target);
  const activeFlight=new Set(e.type==='pass'&&e.ballRoute?routeCells(e.ballRoute).map(key):[]);
  if(support)occupied.add(key(support.route.cell));
  const boxThreat=reachableCarrier&&carriedIntoOwnBox(ball,side)?ball:null;
  const assigned=chooseMarks(backs.filter(p=>!counterIds.has(`${side}-${p.num}`)),att,positions,attackerCells,cell(e.start),ball,side,boxThreat?e.actor:null,marks);
  const already=new Set(members.filter(p=>ch(initial(p),now(p))>0||e.trace.movements.some(m=>m.playerId===`${side}-${p.num}`)));
  const remaining=Math.max(0,maxMovers-already.size);
  let current=objective(positions,backs,screens,attackers,ball,side,assigned,boxThreat),moved=[];
  for(let turn=0;turn<remaining;turn++){
   let best=null;
   for(const p of members){
    if(already.has(p)||moved.includes(p)||counterIds.has(`${side}-${p.num}`)||e.responses.some(r=>r.player===p))continue;
    const start=initial(p),perf=performance(e,p,'run'),steps=Math.min(limit,perf.maxSteps);if(!steps)continue;
    const blocked=new Set(occupied);blocked.delete(key(start));
    const routes=reachableGridPaths(start,blocked,steps);
    for(const route of routes.values()){
     if(!route.steps||occupied.has(key(route.cell)))continue;
     // Extra line-shift movers position for the next action. Only the one
     // defender charged to this action can enter and contest its live route.
     if(e.type==='pass'&&route.path.slice(1).some(c=>activeFlight.has(key(c))))continue;
     // Inside the box a non-contesting defender may reach a nearby cover
     // cell, but must never enter a cell occupied by the carrier's live route.
     if(e.type==='carry'&&route.path.slice(1).some(c=>carrierCells.some(a=>boxThreat?key(c)===key(a):ch(c,a)<=2)))continue;
     positions.set(p,route.cell);
     const afterBox=boxThreat?boxCoverage(positions,boxThreat,side):null;
     const score=objective(positions,backs,screens,attackers,ball,side,assigned,boxThreat)+route.steps*.45;
     positions.set(p,now(p));
     if(boxThreat&&vacatesBoxThreat(boxCoverage(positions,boxThreat,side),afterBox))continue;
     if(score>=current-.25)continue;
     const gain=current-score;
     if(!best||gain>best.gain+.0001||Math.abs(gain-best.gain)<.0001&&p.num<best.p.num)best={p,route,perf,gain,score};
    }
   }
   if(!best)break;
   const {p,route,perf}=best,start=from(p),to=cellPoint(route.cell.col,route.cell.row),path=route.path.map((c,i)=>i?cellPoint(c.col,c.row):start);
   occupied.delete(key(now(p)));occupied.add(key(route.cell));positions.set(p,route.cell);p.tx=to.x;p.ty=to.y;moved.push(p);current=best.score;
   const flightReleaseOnly=e.v530SeriesAction<=1&&e.v590Flight==='long-air',startTime=flightReleaseOnly?(e.plannedRelease||0)+.025:0;
   e.trace.movements.push({player:`${side?'对手':'我方'}${p.num}号${p.role}`,playerId:`${side}-${p.num}`,duty:'DEFENSIVE_LINE',from:{...start},to:{...to},path,pathSteps:route.steps,maxSteps:Math.max(perf.maxSteps,route.steps),startTime,arrivalTime:startTime+pathLength(path)/Math.max(1,perf.playbackSpeed),speed:perf.speed,performance:perf,ordinaryOffBall:true,netTrial:true,flightReleaseOnly});
  }
  if(support){
   memory.supportSeriesUsed++;
   const {p,from,route,perf}=support,to=cellPoint(route.cell.col,route.cell.row),path=route.path.map((c,i)=>i?cellPoint(c.col,c.row):from);
   p.tx=to.x;p.ty=to.y;
   e.trace.movements.push({player:`${e.side?'对手':'我方'}${p.num}号${p.role}`,playerId:`${e.side}-${p.num}`,duty:'JOINT_SUPPORT_TRIAL',from:{...from},to:{...to},path,pathSteps:route.steps,maxSteps:perf.maxSteps,arrivalTime:pathLength(path)/Math.max(1,perf.playbackSpeed),speed:perf.speed,performance:perf,ordinaryOffBall:true,attackSupportTrial:true});
   e.vAttackSupportTrial={player:p.num,from:cell(from),to:route.cell,kind:'coordinated-support'};
  }
  planRemoteShape(e,memory,{teams,point,cell,cellPoint,reachableGridPaths,performance,pathLength,routeCells});
  e.vNetTrial={defendingSide:side,backs:backs.map(p=>p.num),screens:screens.map(p=>p.num),movers:moved.map(p=>p.num),counterOutlets:[...counterIds],phase:phase?{danger:phase.danger,order:phase.order,pressSlots:phase.pressSlots,markSlots:phase.markSlots}:null,ballTarget:ball,linePenalty:current,marks:assigned.map(t=>({attacker:t.p.num,defender:t.defender.num,kind:t.kind,priority:t.priority,target:t.c})),planMs:(globalThis.performance?.now?.()??Date.now())-plannedAt};
 }};
}

// Presentation only: when the ball is intercepted before a planned runner
// reaches the later waypoints, show the runner stopping at the already
// confirmed control point instead of continuing and visually running back.
// The resolved path, final cell, contact and possession remain untouched.
export function sanitizeNetPresentation(e,{cell,pathLength}){
 const key=c=>`${c.col},${c.row}`;
 let count=0;
 for(const m of e.trace.movements){
  if(!m.netTrial&&!m.attackSupportTrial||!m.path||m.path.length<3||!m.to)continue;
  const target=key(cell(m.to)),first=m.path.findIndex((p,i)=>i>0&&key(cell(p))===target);
  const returnedToStart=target===key(cell(m.from))&&m.path.slice(1,-1).some(p=>key(cell(p))!==target);
  const later=first>=1&&first<m.path.length-1&&m.path.slice(first+1).some(p=>key(cell(p))!==target);
  if(!returnedToStart&&!later)continue;
  const shortened=returnedToStart?[{...m.from},{...m.to}]:[...m.path.slice(0,first),{...m.to}];
  m.presentationPath=shortened;
  const originalDuration=Math.max(.12,(m.arrivalTime||e.duration)-(m.startTime||0));
  m.presentationSpeed=pathLength(shortened)/originalDuration;
  (e.trace.presentationPathCorrections??=[]).push({playerId:m.playerId,resolvedCells:m.path.map(p=>cell(p)),shownCells:shortened.map(p=>cell(p)),outcome:e.result.outcome});
  count++;
 }
 return count;
}
