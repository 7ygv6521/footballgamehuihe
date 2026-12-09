import {PITCH_COLS,PITCH_ROWS} from '../config/pitch.default.js';
// One precomputed ball event may invite a small number of reactive runs.
// These runs spend the player's ordinary grid allowance once; animation time
// only schedules an already legal path and never grants another step.
const key=c=>`${c.col},${c.row}`;
const gap=(a,b)=>Math.max(Math.abs(a.col-b.col),Math.abs(a.row-b.row));

export function classifyBallReaction(e){
 if(e.type==='shoot')return 'shot';
 if(e.type!=='pass'||!e.ballRoute)return null;
 const cells=e.trace.ballRoute?.actual?.cells||[];
 if(cells.length>=3&&(e.result.loft||e.result.clearanceKind==='long'||e.ballRoute.apex>=1.35))return 'long-air';
 if(cells.length>=5&&e.ballRoute.length>=28&&!e.result.clearanceKind)return 'long-ground';
 return null;
}

function chooseRun(e,side,deps,{center,steps=1,landing=false,exclude=[],allowExisting=false,role,goalSide=true,onlyMoved=false}){
 const {teams,point,cell,cellPoint,reachableGridPaths,performance,pathLength,isGoalkeeper,nameOf,release}=deps;
 const all=teams.flat(),avoid=new Set(exclude),used=e.trace.movements.filter(m=>m.pathSteps>0),moved=new Set(used.map(m=>m.playerId)),occupied=new Set(all.map(p=>key(cell(point(p))))),fixed=new Set(all.map(p=>key(cell(e.initialPositions.get(p))))),route=new Set((e.trace.ballRoute?.actual?.cells||[]).map(key));
 for(const m of used)for(const p of m.path||[])fixed.add(key(cell(p)));
 const destination=cell(center),candidates=[],penalty=e.result.restart?.kind==='penalty';
 for(const p of teams[side]){
  if(isGoalkeeper(p)||p===e.actor||avoid.has(p)||e.responses.some(r=>r.player===p))continue;
  const id=`${side}-${p.num}`,wasMoved=moved.has(id),origin=cell(e.initialPositions.get(p)),now=cell(point(p));
  if(onlyMoved&&!wasMoved||wasMoved&&!allowExisting||gap(origin,destination)>(penalty?8:5))continue;
  const perf=performance(e,p,'run'),maxSteps=Math.min(steps,perf.maxSteps);
  if(wasMoved){
   if(gap(now,destination)===1)candidates.push({p,id,from:e.initialPositions.get(p),route:null,perf,score:50-gap(origin,destination)*2,existing:true});
   continue;
  }
  if(!maxSteps)continue;
  const blocked=new Set([...fixed,...occupied]);blocked.delete(key(origin));
  for(const r of reachableGridPaths(origin,blocked,maxSteps).values()){
   if(!r.steps||occupied.has(key(r.cell))||r.cell.col<1||r.cell.col>PITCH_COLS-2)continue;
   const distance=gap(r.cell,destination);if(penalty?distance>=gap(origin,destination):landing?distance>1:distance!==1)continue;
   if(!penalty&&!landing&&(route.has(key(r.cell))||r.path.slice(1).some(c=>route.has(key(c)))))continue;
   const towardGoal=side===0?r.cell.col<=destination.col:r.cell.col>=destination.col;
   const arrival=release(e)+.025+pathLength(r.path.map((c,i)=>i?cellPoint(c.col,c.row):e.initialPositions.get(p)))/Math.max(1,perf.playbackSpeed);
   const extra=(role==='FOLLOW_SHOT'||role==='REBOUND_COVER') ? 0.22 : 0.08;
   if(!penalty&&e.ballRoute&&arrival>release(e)+e.ballRoute.duration+extra)continue;
   const score=(penalty?-8*distance:0)+35-r.steps*3-gap(origin,destination)*2+(goalSide&&towardGoal?3:0)+(distance===0?4:0);
   candidates.push({p,id,from:e.initialPositions.get(p),route:r,perf,score,existing:false});
  }
 }
 candidates.sort((a,b)=>b.score-a.score||a.p.num-b.p.num);
 const chosen=candidates[0];if(!chosen)return null;
 const {p,id,from,route:r,perf}=chosen;
 if(chosen.existing)return {player:p,playerId:id,side,role,steps:0,source:'existing-run',to:cell(point(p))};
 const to=cellPoint(r.cell.col,r.cell.row),path=r.path.map((c,i)=>i?cellPoint(c.col,c.row):from),startTime=release(e)+.025,arrivalTime=startTime+pathLength(path)/Math.max(1,perf.playbackSpeed);
 p.tx=to.x;p.ty=to.y;p.reaction=role;
 e.trace.movements.push({player:nameOf(p),playerId:id,duty:role,from:{...from},to:{...to},path,pathSteps:r.steps,maxSteps:perf.maxSteps,startTime,arrivalTime,speed:perf.speed,performance:perf,flightReaction:true,ordinaryOffBall:true,turnExecution:true,flightReleaseOnly:true});
 occupied.add(key(r.cell));
 return {player:p,playerId:id,side,role,steps:r.steps,source:'new-flight-run',from:cell(from),to:r.cell};
}

export function planFirstBall(e,deps){
 if(e.v590Flight!=='long-air'||e.result.receiver||e.result.restart||e.result.clearanceKind!=='long')return;
 const run=chooseRun(e,e.side,deps,{center:e.flightTarget,steps:2,landing:true,role:'FIRST_BALL',exclude:[e.actor]});
 if(run)e.v590FirstBall=run;
}

export function planSecondBall(e,deps){
 const kind=e.v590Flight;
 if(e.result.restart?.kind==='penalty'){
  const attack=e.side,dir=attack===0?1:-1,center={x:e.target.x-dir*7,y:e.start.y};
  const runs=[];
  for(const side of [attack,1-attack])for(let i=0;i<3;i++){
   const aim={x:center.x,y:center.y+[0,-5,5][i]};
   const r=chooseRun(e,side,deps,{center:aim,steps:2,role:side===attack?'FOLLOW_SHOT':'REBOUND_COVER',exclude:runs.map(v=>v.player)});
   if(r)runs.push(r);
  }
  e.v590ShotFollow=runs;return;
 }
 if(!['long-air','long-ground','shot'].includes(kind))return;
 const center=kind==='shot'?{x:e.side===0?99.5:5.5,y:e.target.y}:e.flightTarget;
 const role=kind==='shot'?'FOLLOW_SHOT':kind==='long-air'?'SECOND_BALL':'GROUND_SUPPORT';
 const defenseRole=kind==='shot'?'REBOUND_COVER':kind==='long-air'?'SECOND_BALL':'GROUND_COVER';
 const exclude=[e.actor,e.result.receiver,e.v590FirstBall?.player,e.v540ConcurrentDefense&&deps.teams.flat().find(p=>`${p.side}-${p.num}`===e.v540ConcurrentDefense.playerId)].filter(Boolean);
 const result=[];
 for(const side of [e.side,1-e.side]){
  if(kind==='long-ground'&&e.v530SeriesAction<=1&&side!==e.side)continue;
  const defensiveNew=e.trace.movements.filter(m=>m.pathSteps>0&&m.playerId?.startsWith(`${side}-`)).length;
  const allowExisting=kind!=='shot';
  const params={center,steps:kind==='long-air'?2:1,exclude:[...exclude,...result.map(r=>r.player)],allowExisting,role:side===e.side?role:defenseRole};
  let run=chooseRun(e,side,deps,{...params,onlyMoved:defensiveNew>=4&&side!==e.side});
  if(!run&&kind==='long-air'&&side!==e.side&&defensiveNew<4)run=chooseRun(e,side,deps,{...params,allowExisting:false});
  if(run)result.push(run);
 }
 if(kind==='shot')e.v590ShotFollow=result;
 else e.v590SecondBall=result;
}

export function planFormationReaction(e,deps){
 if(e.v590Flight!=='long-air'||e.result.restart||e.v580RemoteShape?.some(r=>r.side===e.side))return;
 const {teams,point,cell,cellPoint,reachableGridPaths,performance,pathLength,nameOf,release,isGoalkeeper}=deps;
 const occupied=new Set(teams.flat().map(p=>key(cell(point(p))))),route=new Set((e.trace.ballRoute?.actual?.cells||[]).map(key)),landing=cell(e.flightTarget),delta={col:landing.col-cell(e.start).col,row:landing.row-cell(e.start).row};
 let best=null;
 for(const p of teams[e.side]){
  if(isGoalkeeper(p)||p===e.actor||p===e.result.receiver||e.responses.some(r=>r.player===p)||e.trace.movements.some(m=>m.playerId===`${p.side}-${p.num}`))continue;
  const task=e.v430Confirmed?.tasks.find(t=>t.id===`${p.side}-${p.num}`),from=e.initialPositions.get(p),origin=cell(from),perf=performance(e,p,'run');
  if(!task?.target||!['REST_DEFENCE','SHAPE','SUPPORT','SUPPORT_WIDE','COUNTER','FORWARD_RUN'].includes(task.kind)||!perf.maxSteps||gap(origin,landing)<3)continue;
  const base=cell(task.target),desired={col:Math.max(1,Math.min(PITCH_COLS-2,Math.round(base.col+delta.col*.35))),row:Math.max(1,Math.min(PITCH_ROWS-2,Math.round(base.row+delta.row*.35)))};
  if(gap(origin,desired)<2)continue;
  const blocked=new Set(occupied);blocked.delete(key(origin));
  for(const r of reachableGridPaths(origin,blocked,1).values()){
   if(r.steps!==1||occupied.has(key(r.cell))||route.has(key(r.cell))||gap(r.cell,landing)<2)continue;
   const gain=gap(origin,desired)-gap(r.cell,desired),score=gain*10-gap(r.cell,landing)*.2;
   if(gain<1)continue;
   if(!best||score>best.score)best={p,from,r,perf,task,score};
  }
 }
 if(!best)return;
 const {p,from,r,perf,task}=best,to=cellPoint(r.cell.col,r.cell.row),path=r.path.map((c,i)=>i?cellPoint(c.col,c.row):from),startTime=release(e)+.04;
 p.tx=to.x;p.ty=to.y;p.reaction='FORMATION_SHIFT';
 e.trace.movements.push({player:nameOf(p),playerId:`${p.side}-${p.num}`,duty:'FORMATION_SHIFT',from:{...from},to:{...to},path,pathSteps:1,maxSteps:perf.maxSteps,startTime,arrivalTime:startTime+pathLength(path)/Math.max(1,perf.playbackSpeed),speed:perf.speed,performance:perf,flightReaction:true,ordinaryOffBall:true,turnExecution:true,flightReleaseOnly:true});
 e.v590Formation=[{player:p,playerId:`${p.side}-${p.num}`,side:p.side,role:task.kind,steps:1,from:cell(from),to:r.cell}];
}
