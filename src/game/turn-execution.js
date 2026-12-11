import {TACTICAL_POLICY} from './config/tactical-policy.default.js';
import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
import {preparationMoveLegal} from './phase-mechanics.js';
import {cellKey,reachableGridPaths} from './grid-path.js';
const point=c=>({x:(c.col+.5)*PITCH_CW,y:(c.row+.5)*80.3636363636364/PITCH_ROWS}),cell=p=>({col:Math.max(0,Math.min(PITCH_COLS-1,Math.floor(p.x/PITCH_CW))),row:Math.max(0,Math.min(PITCH_ROWS-1,Math.floor(p.y/(80.3636363636364/PITCH_ROWS))))}),distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const keyPoint=p=>cellKey(cell(p));
// No preferences, abilities, random draws or seconds here. Decisions and budgets are inputs.
function settleOnce({actors,stationary=[],forbidden=[],orderOffset=0,maxIterations=4},objects){
 const inputs=actors.map(a=>({...a,from:{...a.from},intent:JSON.parse(JSON.stringify(a.intent)),maxSteps:Math.max(0,Math.floor(a.maxSteps))})),positions=new Map(inputs.map(a=>[a.id,a.from]));
 const occupied=new Map();
 function addOccupant(point,id){
  const k=keyPoint(point);
  if(!occupied.has(k))occupied.set(k,new Set());
  occupied.get(k).add(id);
 }
 for(const p of stationary)addOccupant(p,p.id??'fixed');
 for(const a of inputs)addOccupant(a.from,a.id);
 const hard=new Set(forbidden.map(p=>typeof p==='string'?p:keyPoint(p))),pending=new Map(inputs.map(a=>[a.id,a])),settled=[],passes=[],compare=(a,b)=>a.cost-b.cost||a.steps-b.steps||a.length-b.length;
 const rotated=inputs.slice().sort((a,b)=>a.id.localeCompare(b.id));if(rotated.length){const offset=((orderOffset%rotated.length)+rotated.length)%rotated.length;rotated.push(...rotated.splice(0,offset));}
 function options(a,blocked){const origin=cell(a.from),b=new Set([...blocked,...hard]);b.delete(cellKey(origin));const routes=reachableGridPaths(origin,b,a.maxSteps),target=executionIntentAnchor(a.intent,a.side,objects),shape=a.intent.goalRegion?target:a.intent.shape||target;
  return [...routes.values()].map(r=>{const p=r.steps?point(r.cell):a.from,dir=a.side===0?1:-1,protection=a.intent.kind==='REST_DEFENCE'&&a.intent.protectionAnchor;
   if(a.intent.restartConstraint&&!r.path.slice(1).map(point).every(q=>preparationMoveLegal(q,a.intent.restartConstraint)))return null;
   if(a.intent.normalDefenceOutlet&&(a.side===0?a.from.x:116.052631578947-a.from.x)>58.0263157894737&&(a.side===0?p.x:116.052631578947-p.x)<=58.0263157894737)return null;
   if(protection&&r.steps&&dir*(p.x-protection.x)>3.5&&dir*(p.x-a.from.x)>=0)return null;
   const region=a.intent.goalRegion,object=region&&objects.get(region.objectId),u=q=>a.side===0?q.x:116.052631578947-q.x,violation=object?Math.max(0,u(p)-u(object)+region.goalSideGap)+Math.max(0,distance(p,object)-region.radius)+Math.max(0,u(p)-region.maxOwnDepth):0;const routineIndex=a.intent.routineCells?.findIndex(q=>keyPoint(q)===keyPoint(p)),routineCost=routineIndex==null?null:routineIndex>=0?routineIndex*.3:30+distance(p,target);const cost=(routineCost??(region?distance(p,target)*.35+violation*3:distance(p,target)))+(a.intent.shapeWeight??.12)*distance(p,shape)+r.steps*.15;const n=TACTICAL_POLICY.organization,spacing=['SUPPORT','SUPPORT_WIDE','FORWARD_RUN','SHAPE'].includes(a.intent.kind)&&!a.intent.crossingRun&&!a.intent.emergency?inputs.filter(q=>q.id!==a.id&&q.side===a.side).reduce((v,q)=>v+Math.max(0,1-distance(p,positions.get(q.id)||q.from)/n.endpointSpacingRadius),0)*n.endpointSpacingCost*Math.max(0,((a.intent.familiarity??0)+2)/4):0;return {point:p,path:r.path.map((c,i)=>i?point(c):a.from),steps:r.steps,length:r.distance,cost:cost+spacing};}).filter(Boolean).sort(compare);
 }
 function commit(a,choice,pass,reason){const origin=keyPoint(a.from),ids=occupied.get(origin);ids.delete(a.id);if(!ids.size)occupied.delete(origin);addOccupant(choice.point,a.id);positions.set(a.id,choice.point);pending.delete(a.id);const reached=executionIntentSatisfied(a.intent,choice.point,a.side,objects);settled.push({id:a.id,side:a.side,intent:JSON.parse(JSON.stringify(a.intent)),from:a.from,to:choice.point,path:choice.path,pathSteps:choice.steps,maxSteps:a.maxSteps,order:settled.length,pass,status:reached?'arrived':choice.steps?'partial':'blocked',reason,reached});}
 for(let pass=0;pass<maxIterations&&pending.size;pass++){
  let progress=0;
  for(const a of rotated){if(!pending.has(a.id))continue;
   const flexible=new Set([...occupied].filter(([,ids])=>[...ids].some(id=>!pending.has(id))).map(([k])=>k)),ideal=options(a,flexible)[0];
   const blockers=new Set([...occupied].filter(([,ids])=>[...ids].some(id=>id!==a.id)).map(([k])=>k)),now=options(a,blockers),stay=now.find(x=>!x.steps),best=now[0]||stay;
   const wantsToMove=ideal&&ideal.steps&&(!stay||ideal.cost<stay.cost-.2),needsDeparture=wantsToMove&&ideal.path.slice(1).some(p=>[...(occupied.get(keyPoint(p))||[])].some(id=>pending.has(id)));
   if(needsDeparture&&pass<maxIterations-1&&(!best.steps||best.cost>ideal.cost+.2))continue;
   const shared=occupied.get(keyPoint(a.from)).size>1;
   const separate=shared&&now.find(option=>option.steps>0);
   const chosen=separate|| (best.steps&&stay&&best.cost>=stay.cost-.2?stay:best);
   if(chosen){commit(a,chosen,pass,chosen.steps?'在已确认目的内按格执行；实际腾空格可被后续使用':a.maxSteps===0?'本回合无剩余移动额度':'路径/落点冲突或已在合理位置；保留原意图');progress++;}
  }
  passes.push({pass,settled:progress,remaining:pending.size});
  // A dependency cycle gets a bounded rerouting pass; it never grants a second action.
  if(!progress&&pass<maxIterations-2)pass=maxIterations-2;
 }
 for(const a of pending.values())commit(a,{point:a.from,path:[a.from],steps:0},maxIterations,'无合法执行方案，原地保留失败结果');
 const finalKeys=[...positions.values(),...stationary].map(keyPoint),unique=new Set(finalKeys).size===finalKeys.length;
 return {version:'v432-object-region-execution-1',decisions:inputs.map(a=>({id:a.id,...a.intent})),movements:settled,passes,checks:{finalCellsUnique:unique,withinBudget:settled.every(m=>m.pathSteps<=m.maxSteps),intentUnchanged:settled.every(m=>JSON.stringify(m.intent)===JSON.stringify(inputs.find(a=>a.id===m.id).intent)),noRandomReroll:true,noAnimationTimeInput:true},policy:'confirmed intent -> fixed per-turn budget -> bounded dependency/routing settlement -> presentation'};
}

// A confirmed marking object/purpose stays fixed. Its permissible region follows the object.
function executionIntentAnchor(intent,side,objects){const r=intent.goalRegion,o=r&&objects.get(r.objectId);if(!o)return intent.target;const u=side===0?o.x:116.052631578947-o.x,depth=Math.max(3.5,Math.min(r.maxOwnDepth,u-r.offset));return {x:side===0?depth:116.052631578947-depth,y:o.y};}
export function executionIntentSatisfied(intent,point,side,objects=new Map()){
 if(intent.routineCells?.length)return intent.routineCells.some(q=>keyPoint(q)===keyPoint(point));
 const r=intent.goalRegion,o=r&&objects.get(r.objectId);if(!o)return keyPoint(point)===keyPoint(intent.target);const u=q=>side===0?q.x:116.052631578947-q.x;return u(point)<=u(o)-r.goalSideGap+.01&&distance(point,o)<=r.radius+.01&&u(point)<=r.maxOwnDepth+.01;
}
export function resolveTurnExecution(input){
 let objects=new Map([...(input.stationary||[]),...input.actors.map(a=>({id:a.id,...a.from}))].map(p=>[p.id,p])),solved,passes=0;const limit=input.actors.some(a=>a.intent.goalRegion)?4:1;
 for(let i=0;i<limit;i++){solved=settleOnce(input,objects);passes++;const next=new Map(objects);for(const m of solved.movements)next.set(m.id,{...m.to});const same=solved.movements.every(m=>distance(next.get(m.id),objects.get(m.id))<.01);objects=next;if(same)break;}
 // Re-evaluate against the final object positions even if bounded iteration did not converge.
 for(const m of solved.movements){m.reached=executionIntentSatisfied(m.intent,m.to,m.side,objects);m.status=m.reached?'arrived':m.pathSteps?'partial':'blocked';}
 return {...solved,objectPasses:passes,objectPositions:Object.fromEntries(objects),purposeFixed:true};
}
