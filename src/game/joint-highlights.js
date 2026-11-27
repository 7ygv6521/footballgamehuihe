import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
import {JOINT_HIGHLIGHTS as POLICY} from './config/joint-highlights.default.js';
import {HIGHLIGHT_CATALOG} from './config/highlights.default.js';
import {shortestGridPath} from './grid-path.js';
import {buildBallRoute,crossedRouteCells} from './ball-routes.js';
import {allowsAttackingPass} from './pitch-zones.js';
const cell=p=>({col:Math.max(0,Math.min(PITCH_COLS-1,Math.floor(p.x/PITCH_CW))),row:Math.max(0,Math.min(PITCH_ROWS-1,Math.floor(p.y/PITCH_CH)))}),key=p=>{const c=cell(p);return c.col+','+c.row;},point=c=>({x:(c.col+.5)*PITCH_CW,y:(c.row+.5)*PITCH_CH}),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),grid=(a,b)=>Math.max(Math.abs(cell(a).col-cell(b).col),Math.abs(cell(a).row-cell(b).row)),inside=p=>p&&p.x>=0&&p.x<116.052631578947&&p.y>=0&&p.y<80.3636363636364;
const pid=p=>p.side+'-'+p.num;
function neighbours(p,radius=1){const c=cell(p),a=[];for(let dy=-radius;dy<=radius;dy++)for(let dx=-radius;dx<=radius;dx++){const q={col:c.col+dx,row:c.row+dy};if(q.col>=0&&q.col<PITCH_COLS&&q.row>=0&&q.row<PITCH_ROWS)a.push(point(q));}return a.sort((a,b)=>dist(a,p)-dist(b,p));}
// Finite, deterministic joint search. No outcomes, ability scores, seconds or new RNG.
export function jointHighlightCandidates(c,base,validate){
 const e=c.event,r=e.result,players=c.players,actor=players.find(p=>p.id===pid(e.actor)),side=e.side,dir=side===0?1:-1,opponents=players.filter(p=>p.side!==side),mates=players.filter(p=>p.side===side&&!p.keeper&&p!==actor),byId=new Map(players.map(p=>[p.id,p])),tasks=e.trace.confirmedDecisions?.tasks||[],task=p=>tasks.find(t=>t.id===p.id),diag={version:POLICY.version,offered:0,attempts:0,rejections:{}};e.trace.jointPreflight=diag;
 if(!POLICY.enabled||!actor||actor.keeper||r.restart||c.deadBall||e.v434Preparation||e.rules?.verdict&&e.rules.verdict.kind!=='goal'||e.rules?.offside?.offside)return [];
 const found=[],offered=new Set(),reject=reason=>{diag.rejections[reason]=(diag.rejections[reason]||0)+1;return null;};
 const actualIntent=p=>p===actor||task(p)||e.responses?.some(q=>q.player&&pid(q.player)===p.id&&/RECEIVE|SUPPORT|WALL|AERIAL/.test(q.kind));
 const attackingRun=p=>['SUPPORT','SUPPORT_WIDE','FORWARD_RUN','COUNTER','BOX_RUN'].includes(task(p)?.kind)||e.responses?.some(q=>q.player&&pid(q.player)===p.id&&/RECEIVE|SUPPORT|WALL|AERIAL/.test(q.kind));
 function solve(targets){
  diag.attempts++;const ids=Object.keys(targets),active=ids.map(id=>byId.get(id)),fixed=players.filter(p=>!ids.includes(p.id)),blocked=new Set(fixed.flatMap(p=>[key(p.from),key(base.positions[p.id])])),dest=new Set(fixed.map(p=>key(base.positions[p.id])));
  if(ids.some(id=>!inside(targets[id])||dest.has(key(targets[id]))))return reject('occupied-endpoint');
  for(const id of ids){if(dest.has(key(targets[id])))return reject('duplicate-endpoint');dest.add(key(targets[id]));}
  const orders=active.length>1?[active,active.slice().reverse()]:[active];
  for(const order of orders){const positions=structuredClone(base.positions),paths=structuredClone(base.paths),occupied=new Set(blocked);for(const p of active)occupied.add(key(p.from));let valid=true;
   for(const p of order){occupied.delete(key(p.from));const cells=shortestGridPath(cell(p.from),cell(targets[p.id]),occupied,p.budget);if(!cells){valid=false;break;}paths[p.id]=cells.map((q,i)=>i?point(q):{...p.from});positions[p.id]=paths[p.id].at(-1);occupied.add(key(positions[p.id]));}
   const plan={positions,paths};if(valid&&validate(plan,players)){plan.jointOrder=order.map(p=>p.id);return plan;}
  }return reject('route-or-movement-budget');
 }
 function offside(side,ball,target,positions){const d=side===0?1:-1,line=players.filter(p=>p.side!==side).map(p=>d*positions[p.id].x).sort((a,b)=>b-a)[1]??116.052631578947;return d*(target.x-58.0263157894737)>0&&d*target.x>Math.max(d*ball.x,line)+.001;}
 function leg(a,b,from,to,plan,{loft=false,cutback=false,positions=null}={}){
  const ps=positions||plan.positions;if(dist(from,to)>Math.min(a.passRange??e.ranges.pass,45)+.01)return reject('pass-range');
  if(!allowsAttackingPass(a.side,from,to,{cutback}))return reject('attacking-box-pass-direction');
  if(offside(a.side,from,to,ps))return reject('offside-at-release');
  const route=buildBallRoute({...from,z:0},{...to,z:0},{kind:loft?'loft':'ground',speed:22,apex:loft?4.5:0,bend:0}),cells=crossedRouteCells(route);
  if(!loft&&players.some(p=>p.side!==a.side&&cells.some(x=>x.enter>.025&&x.enter<.995&&x.col===cell(ps[p.id]).col&&x.row===cell(ps[p.id]).row)))return reject('opponent-in-ball-route');
  return {fromId:a.id,toId:b.id,from:{...from},to:{...to},loft,range:route.length,route};
 }
 function offer(code,plan,people,opponent,passes=[],extra={}){
  if(!plan||offered.has(code)||!validate(plan,players))return false;
  const definition=HIGHLIGHT_CATALOG.find(d=>d.id===code);if(!definition)return false;const recent=c.history.slice(-POLICY.repeatWindowSlots).filter(h=>h.highlight?.selectedId===code&&h.highlight.participants?.some(p=>p.id.startsWith(people[0].side+'-'))).length,response=e.coachContext?.responses?.[people[0].id]||e.decision?.scene?.coachResponses?.[people[0].id],style=response?.strength?(POLICY.styles[response.order]?.[code]||1):1,styleFactor=1+(style-1)*(response?.strength||0),joint={version:POLICY.version,decisionUnit:'one joint intent per action slot',scope:extra.scope||definition.result,participants:people.map(p=>p.id),passes:passes.map(({route,...p})=>p),movementOrder:plan.jointOrder||[],steps:Object.fromEntries(people.map(p=>[p.id,{used:plan.paths[p.id].length-1,budget:p.budget}])),guaranteed:true,extraSlots:0,includesShot:false,...extra};
  plan.joint=joint;plan.passes=passes;plan.route=passes.at(-1)?.route||plan.route;offered.add(code);diag.offered++;
  found.push({definition,plan,people,opponent,side:people[0].side,quality:1,cooperative:definition.group==='team'||code==='D07',joint:true,probabilityFactor:POLICY.probabilityMultiplier*styleFactor/(1+recent*POLICY.repeatPenalty),jointFactors:{multiplier:POLICY.probabilityMultiplier,styleFactor,recentCount:recent,repeatFactor:1/(1+recent*POLICY.repeatPenalty)}});return true;
 }
 const receiver=r.receiver&&byId.get(pid(r.receiver)),ownDepth=side===0?e.start.x:116.052631578947-e.start.x;
 // The selected first pass becomes one jointly confirmed combination, not a second draw.
 if(e.type==='pass'&&receiver&&!receiver.keeper&&!r.loft&&!r.clearanceKind&&!r.headerLayoff&&ownDepth>=POLICY.minimumCombinationOwnDepth&&dist(actor.from,receiver.from)<=POLICY.shortConnectionRange){
  const fronts=opponents.filter(p=>!p.keeper&&grid(p.from,actor.from)<=2&&dir*(p.from.x-actor.from.x)>=-1),bPoints=[receiver.from,base.positions[receiver.id],...neighbours(e.target)].filter((p,i,a)=>a.findIndex(q=>key(q)===key(p))===i).slice(0,6);
  if(fronts.length)outer:for(const end of neighbours(e.target,2).filter(q=>dir*(q.x-actor.from.x)>=PITCH_CW*.8&&grid(actor.from,q)<=actor.budget&&fronts.some(d=>dir*(q.x-d.from.x)>=PITCH_CW*.4)).sort((a,b)=>dist(a,e.target)-dist(b,e.target)))for(const bp of bPoints){
   const plan=solve({[receiver.id]:bp,[actor.id]:end});if(!plan)continue;
   const firstPositions={...plan.positions,[actor.id]:actor.from},first=leg(actor,receiver,actor.from,plan.positions[receiver.id],plan,{positions:firstPositions}),second=first&&leg(receiver,actor,plan.positions[receiver.id],plan.positions[actor.id],plan);
   if(second){Object.assign(plan,{kind:'pass',ownerId:actor.id,landing:plan.positions[actor.id],receiverId:actor.id});offer('T01',plan,[actor,receiver],fronts[0],[first,second],{scope:'本槽完成传球、绕人、回做与接回；不预定射门',wallComplete:true});break outer;}
  }
  const thirds=mates.filter(p=>p!==receiver&&attackingRun(p)&&dir*(base.positions[p.id].x-receiver.from.x)>-PITCH_CW&&dist(receiver.from,p.from)<=POLICY.shortConnectionRange).sort((a,b)=>dir*(b.from.x-a.from.x)).slice(0,3);
  outer:for(const third of thirds)for(const end of neighbours(base.positions[third.id]).filter(q=>dir*(q.x-e.start.x)>=PITCH_CW&&dir*(q.x-receiver.from.x)>=0&&grid(third.from,q)<=third.budget).slice(0,4))for(const bp of bPoints.slice(0,3)){
   const plan=solve({[actor.id]:actor.from,[receiver.id]:bp,[third.id]:end});if(!plan)continue;const first=leg(actor,receiver,actor.from,plan.positions[receiver.id],plan),second=first&&leg(receiver,third,plan.positions[receiver.id],plan.positions[third.id],plan);if(!second)continue;
   Object.assign(plan,{kind:'pass',ownerId:third.id,landing:plan.positions[third.id],receiverId:third.id});offer('T03',plan,[actor,receiver,third],null,[first,second],{scope:'本槽完成两脚传递，由第三人接球；不预定射门'});break outer;
  }
 }
 // Wide deliveries jointly route the receiver and, for crosses, a second box runner.
 if(e.type==='pass'&&receiver&&!receiver.keeper&&!r.clearanceKind&&['cross','cutback'].includes(r.tacticalIntent)){
  const cross=r.tacticalIntent==='cross',code=cross?'T07':'T09',extraRunner=cross?mates.filter(p=>p!==receiver&&attackingRun(p)&&dir*(base.positions[p.id].x-58.0263157894737)>18).sort((a,b)=>dist(base.positions[a.id],e.target)-dist(base.positions[b.id],e.target))[0]:null;
  const endpoints=cross?[e.v4Aerial?.contactPoint||e.target]:[e.target,...neighbours(e.target)].filter(q=>Math.abs(q.y-40.1818181818182)<Math.abs(e.start.y-40.1818181818182));
  for(const end of endpoints){const targets={[actor.id]:actor.from,[receiver.id]:end};if(extraRunner)targets[extraRunner.id]=base.positions[extraRunner.id];const plan=solve(targets);if(!plan)continue;
   const pass=leg(actor,receiver,actor.from,plan.positions[receiver.id],plan,{loft:!!r.loft,cutback:!cross});if(!pass)continue;
   Object.assign(plan,{kind:cross&&e.v4Aerial?'aerial-pass':'pass',ownerId:cross&&e.v4Aerial?null:receiver.id,landing:cross&&e.v4Aerial?{...e.v4Aerial.contactPoint}:plan.positions[receiver.id],receiverId:receiver.id});
   if(cross&&e.v4Aerial){plan.aerial=e.v4Aerial;plan.route=e.v4Aerial.incomingRoute;pass.route=plan.route;}
   if(offer(code,plan,[actor,receiver,...(extraRunner?[extraRunner]:[])],null,[pass],{scope:cross?'传中到真实争顶区域；后续争顶与射门不预定':'完成下底后的倒三角接应；不预定射门'}))break;
  }
 }
 if(e.type==='carry'&&r.moveIntent==='dribble'&&grid(e.start,e.target)>0){
  const fronts=opponents.filter(p=>!p.keeper&&grid(p.from,actor.from)<=2&&dir*(p.from.x-actor.from.x)>=-1).sort((a,b)=>dist(a.from,actor.from)-dist(b.from,actor.from)),defender=fronts[0];
  if(defender){
   const ends=[e.target,...neighbours(e.target)].filter(q=>dir*(q.x-actor.from.x)>0&&grid(actor.from,q)<=actor.budget&&dir*(q.x-defender.from.x)>=PITCH_CW*.35);
   for(const end of ends){const plan=solve({[actor.id]:end});if(!plan)continue;Object.assign(plan,{kind:'carry',ownerId:actor.id,landing:plan.positions[actor.id]});
    if(Math.abs(end.y-actor.from.y)>=PITCH_CH*.8)offer('A03',structuredClone(plan),[actor],defender,[],{scope:'本槽完成变向摆脱并控制球'});
    const dc=cell(defender.from),routes=[];for(const dy of [-1,1]){const via={col:dc.col,row:dc.row+dy};if(via.row<0||via.row>=PITCH_ROWS)continue;const blocked=new Set(players.filter(p=>p!==actor).flatMap(p=>[key(p.from),key(base.positions[p.id])])),a=shortestGridPath(cell(actor.from),via,blocked,actor.budget);if(!a)continue;const b=shortestGridPath(via,cell(end),blocked,actor.budget-a.length+1);if(b)routes.push([...a,...b.slice(1)].map((q,i)=>i?point(q):actor.from));}
    if(routes.length===2){plan.paths[actor.id]=routes[0];plan.ballPath=routes[1];offer('A01',plan,[actor],defender,[],{scope:'人球从不同侧绕行，合法汇合并重新控球'});}
    if(offered.has('A01')&&offered.has('A03'))break;
   }
  }
  // Only an already willing, eligible challenger may receive the successful tackle plan.
  const contact=e.contact,challenger=contact?.challenger&&byId.get(pid(contact.challenger)),at=contact?.point;
  if(challenger?.canTackle&&at){
   const helper=opponents.filter(p=>p!==challenger&&!p.keeper&&actualIntent(p)&&['COVER','MARK','CUT_LANE','APPROACH'].includes(task(p)?.kind)&&grid(p.from,at)<=2).sort((a,b)=>dist(a.from,at)-dist(b.from,at))[0],behind=dir*(challenger.from.x-actor.from.x)<-1;
   for(const code of ['D07','D01']){if(code==='D07'&&!helper||code==='D01'&&!behind)continue;
    let done=false;search:for(const stopped of neighbours(at).filter(p=>grid(actor.from,p)<=actor.budget).sort((a,b)=>dist(a,actor.from)-dist(b,actor.from)))for(const cover of code==='D07'?neighbours(at).filter(p=>dir*(p.x-at.x)>0):[null]){
     const targets={[actor.id]:stopped,[challenger.id]:at};if(cover)targets[helper.id]=cover;const plan=solve(targets);if(!plan)continue;
     // The carrier really reaches the tackle point before leaving it; a short final
     // displacement must not hide an uncharged out-and-back movement.
     const active=new Set(Object.keys(targets)),blocked=new Set(players.filter(p=>!active.has(p.id)).flatMap(p=>[key(p.from),key(base.positions[p.id])])),a=shortestGridPath(cell(actor.from),cell(at),blocked,actor.budget);if(!a)continue;
     const b=shortestGridPath(cell(at),cell(stopped),blocked,actor.budget-a.length+1);if(!b)continue;plan.paths[actor.id]=[...a,...b.slice(1)].map((q,i)=>i?point(q):actor.from);
     const cp={...structuredClone(plan),kind:'carry',ownerId:challenger.id,landing:plan.positions[challenger.id]};Object.assign(plan,{kind:'tackle',ownerId:null,landing:plan.positions[challenger.id],contactPoint:plan.positions[challenger.id],defenderId:challenger.id,controlPlan:cp});
     if(offer(code,plan,[challenger,...(cover?[helper]:[])],actor,[],{scope:'完成本次合法抢断；球权仍按40%控制、60%弹球结算',contactAt:{...at},protectsExit:!!cover})){done=true;break search;}
    }if(done)continue;
   }
  }
 }
 return found;
}
