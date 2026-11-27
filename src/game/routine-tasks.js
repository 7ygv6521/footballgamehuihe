export function routineTasks(e,plan,state){
 const p=state.routinePlan;if(!p||e.v434Preparation)return plan;
 for(const role of p.roles){const directReceiver=e.result.receiver&&role.id===e.result.receiver.side+'-'+e.result.receiver.num;if(directReceiver){Object.assign(role.target,e.target);role.purpose='primary-reception-run';}
  if(!directReceiver){const response=e.responses?.find(r=>r.player&&role.id===r.player.side+'-'+r.player.num);if(response){response.target={...role.target};response.routineId=p.id;}}
  const t=plan.tasks.find(t=>t.id===role.id);if(!t||role.id===e.actor.side+'-'+e.actor.num)continue;
  if(role.kind==='FORWARD_RUN'&&(t.kind==='REST_DEFENCE'||t.attackMark||t.attackCover||t.defenceSlot))continue;
  Object.assign(t,{kind:role.kind,target:{...role.target},purpose:role.purpose,reason:'预确认协作套路：'+p.name,routineId:p.id,chainTemplate:p.id});
  t.routineCells=(role.options||[role.target]).map(q=>({...q}));
  delete t.goalRegion;delete t.protectionAnchor;delete t.attackMark;delete t.markedPlayer;delete t.defenceSlot;delete t.attackCover;delete t.coverAnchor;
 }
 return plan;
}
// Solve confirmed supporting routes before the native final contest. No success/result draws here.
export function prepositionRoutine(e,api){
 const plan=api.state.routinePlan;if(!plan||e.v434Preparation)return;
 const all=api.teams.flat(),ref=new Map(all.map(p=>[p.side+'-'+p.num,p]));
 for(const role of plan.roles){const p=ref.get(role.id);if(!p||p===e.actor||p===e.result.receiver)continue;const task=e.v430Confirmed?.tasks.find(t=>t.id===role.id),from=e.initialPositions.get(p),budget=api.performance(e,p,'run').maxSteps;
  if(task?.chainTemplate!==plan.id)continue;
  const own=q=>p.side===0?q.x:116.052631578947-q.x;if(task?.normalDefenceOutlet&&own(from)>58.0263157894737&&own(role.target)<=58.0263157894737)continue;
  const blocked=new Set(all.filter(q=>q!==p).map(q=>api.key({x:q.tx,y:q.ty}))),cells=(role.options||[role.target]).map(target=>api.path(api.cell(from),api.cell(target),blocked,budget)).find(Boolean);if(!cells)continue;const path=cells.map((c,i)=>i?api.point(c.col,c.row):{...from}),to=path.at(-1);role.executionTarget={...to};p.tx=to.x;p.ty=to.y;
  let m=e.trace.movements.find(m=>m.player===api.name(p));if(!m){m={player:api.name(p),playerId:role.id};e.trace.movements.push(m);}Object.assign(m,{from:{...from},to:{...to},path,pathSteps:path.length-1,maxSteps:budget,duty:role.kind,ordinaryOffBall:true,turnExecution:true,startTime:0,arrivalTime:.1,presentationSpeed:1,routinePlannedBeforeContest:true});
 }
}
