import {runRate} from '../open-play.js';
import {PITCH} from '../config/pitch.default.js';

// Coordinates in the engine are slightly wider and longer than a 105 x 68 m pitch.
// Decision targets, personal space and running budgets below use metres.
const sx=105/PITCH.width,sy=68/PITCH.height;
const metres=p=>({x:p.x*sx,y:p.y*sy}),world=p=>({x:p.x/sx,y:p.y/sy});
const id=p=>p.side+'-'+p.num;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const distance=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
const mix=(p,q,k)=>({x:p.x+(q.x-p.x)*k,y:p.y+(q.y-p.y)*k});
const towards=(p,q,m)=>mix(p,q,Math.min(1,m/Math.max(.001,distance(p,q))));
const inside=p=>({x:clamp(p.x,.65,104.35),y:clamp(p.y,.65,67.35)});
const outfield=p=>!p.role?.includes('门将');

// Called before the contest. Only the announced play, assignments and starting
// positions are available here. No scores, challenge rolls or eventual owner.
export function readShape(e,teams,point,memory={}){
 if(!['pass','carry','shoot','scramble'].includes(e.type)||e.result.restart||e.v434Preparation||e.v445Static)return;
 const side=1-e.side,sign=side?1:-1,goal={x:side?105:0,y:34};
 const players=teams.flat(),origins=new Map(players.map(p=>[id(p),metres(e.initialPositions.get(p))]));
 const last=memory.previousStarts;
 const activeMemory=memory.flow,now=activeMemory?.clock||0;
 const loose=e.type==='scramble';
 const samePhase=!loose&&activeMemory?.side===e.side;
 memory.previousStarts=origins;
 const jobs=new Map(e.v430Confirmed.tasks.map(t=>[t.id,t]));
 const fixed=new Set([e.actor,e.result.receiver,...e.responses.map(r=>r.player)]);
 const booked=new Set(e.trace.movements.filter(m=>m.pathSteps).map(m=>m.playerId));
 // A primary press can be cancelled after the tactical roles were
 // assigned. The released defender has no task in that initial list.
 if(e.type==='carry')for(const p of teams[side]){
  const key=id(p);
  if(!outfield(p)||fixed.has(p)||booked.has(key)||jobs.get(key)?.target)continue;
  jobs.set(key,{id:key,kind:'APPROACH',purpose:'recover',target:{...point(e.actor)}});
 }
 const free=p=>outfield(p)&&!fixed.has(p)&&!booked.has(id(p))&&jobs.get(id(p))?.target;
 const choices=new Map(),at=p=>origins.get(id(p)),job=p=>jobs.get(id(p));
 const start=metres(e.start),pass=e.type==='pass';
 const dest=pass?metres(e.result.receiveSpot||e.target):e.type==='carry'?metres(point(e.actor)):start;
 const put=(p,task,to,pace,mark=null)=>{
  const from=at(p),gap=distance(from,dest);
  // Local runners can react earlier than the far side. Do not use wall time.
  const old=last?.get(id(p)),prior=old?distance(old,from):0;
  const continuing=prior>.3&&prior<16&&
   (from.x-old.x)*(to.x-from.x)+(from.y-old.y)*(to.y-from.y)>.5*prior*distance(from,to);
  const priorTask=activeMemory?.jobs?.[id(p)]||activeMemory?.motion?.[id(p)];
  const valid=priorTask&&distance(priorTask.at,from)<1.25;
  const urgent=task==='close'||task==='screen'||!loose&&distance(dest,goal)<18&&gap<9;
  const sameJob=valid&&priorTask.target&&samePhase&&!urgent&&priorTask.task===task&&priorTask.mark===mark;
  const reaction=.045+Math.min(.19,gap*.004)+(p.num%4)*.016;
  const retain=sameJob&&priorTask.until>now&&distance(priorTask.target,from)>.6;
  if(retain)to=priorTask.target;
  else if(sameJob&&distance(to,priorTask.target)<5)to=mix(priorTask.target,to,.48);
  if(valid&&priorTask.speed>1&&!urgent&&!retain){
   // Only the first part of a new run inherits momentum. The old target
   // itself is discarded on turnover, but the player cannot turn instantly.
   const gain=Math.min(.23,reaction/Math.max(.4,e.duration||.5));
   to=mix(to,{x:from.x+priorTask.vx*reaction,y:from.y+priorTask.vy*reaction},gain);
  }
  const moving=valid&&priorTask.speed>.45;
  const alignment=moving?((to.x-from.x)*priorTask.vx+(to.y-from.y)*priorTask.vy)/
   Math.max(.01,priorTask.speed*distance(to,from)):0;
  // A runner already facing the duty doesn't restart the reaction clock.
  const delay=retain||moving&&alignment>.52||continuing&&!valid?0:
   moving?Math.min(reaction,.055+.096*(1-alignment)):reaction;
  const until=retain?priorTask.until:now+reaction+.52+((p.num*7+p.side*3)%9)*.087;
  // Shape, press and recovery use the same sprint ceiling. The first
  // stride from rest and a turn against momentum cannot use all of it.
  const aligned=moving?clamp(alignment,-1,1):0;
  const stride=moving?.81+.19*aligned:.77;
  pace*=stride;
  const ready=Math.max(delay,p.recoverFor||0);
  const inherit=moving&&alignment>.52&&ready<.01;
  if(inherit){
   const stats=e.pitchProbes??={};
   const source=priorTask.task?'strideKept':'fromContact';
   stats[source]=(stats[source]||0)+1
  }
  choices.set(id(p),{task,target:inside(to),pace,delay:ready,mark,until,retain:!!retain,entry:inherit?priorTask.speed*alignment:0});
 };
 // One real chaser per team, everyone else reads the same unresolved
 // situation. No assumptions about who will control the next touch.
 if(loose){
  for(const group of teams){
   const peers=group.filter(free).sort((p,q)=>distance(at(p),start)-distance(at(q),start));
   const watch=new Map(),oldJobs=activeMemory?.jobs||{};
   const near=peers.filter(p=>{
    const a=at(p),old=oldJobs[id(p)],runner=old?.mark&&origins.get(old.mark);
    const own={x:p.side?105:0,y:34};
    if(runner&&distance(old.at,a)<1.2&&distance(runner,a)<9&&distance(runner,own)<41){
     watch.set(p,{key:old.mark,to:towards(runner,own,distance(runner,own)<17?1.8:3)});
     return false
    }
    return distance(a,start)<15
   });
   const offered=near.some(p=>{
    const a=at(p),d=distance(a,start);
    return d>=3.5&&d<8&&Math.abs(a.y-start.y)>2&&
      !teams[1-p.side].some(q=>distance(at(q),a)<2)
   });
   let outlet=!offered,safety=true;
   for(const p of peers){
    const from=at(p),dir=p.side?-1:1,gap=distance(from,start);
    const line=metres(job(p).shape||job(p).target);
    const flank=from.y===start.y?(start.y<34?1:-1):Math.sign(from.y-start.y);
    const before=activeMemory?.jobs?.[id(p)]||activeMemory?.motion?.[id(p)];
    const momentum=before&&distance(before.at,from)<1&&before.speed>.5;
    const mark=watch.get(p);
    const resists=q=>momentum&&((q.x-from.x)*before.vx+(q.y-from.y)*before.vy)<-.24*before.speed*distance(from,q);
    if(mark){
     put(p,'mark',mark.to,.86,mark.key);
     const stats=e.pitchProbes??={};stats.looseMark=(stats.looseMark||0)+1;
     continue
    }
    if(near.includes(p)){
     const depth=clamp(dir*(start.x-from.x),1.4,5.6);
     const open=inside({x:start.x-dir*depth,y:start.y+flank*clamp(Math.abs(line.y-start.y)*.53,3.9,8)});
     const own={x:p.side?105:0,y:34},back=towards(start,own,clamp(gap,4,8));
     const safetyPoint=mix(back,line,.18);
     if(outlet&&!resists(open)&&distance(open,start)>3.4&&distance(open,from)<9&&
      !teams[1-p.side].some(q=>distance(at(q),open)<2)){
       outlet=false;put(p,'offer',open,.84);continue
     }
     if(safety&&!resists(safetyPoint)&&distance(safetyPoint,from)<9){
       safety=false;put(p,'insure',safetyPoint,.79);continue
     }
    }
    // A former ball actor has momentum without a continuing assignment.
    if(momentum&&before.target&&distance(before.target,start)>4){
     put(p,'continue',mix(before.target,line,.16),.65);
    }else{
     const target=mix(from,line,gap>19?.30:.50);
     put(p,'reshape',target,gap>19?.48:.62);
    }
   }
  }
  e.continuousShape=choices;
  return;
 }
 const threats=new Map();
 for(const p of teams[e.side].filter(outfield)){
  const t=job(p),v=activeMemory?.motion?.[id(p)],startPos=at(p);
  // Read a runner's last visible stride. Do not use the opponent's
  // unexecuted tactical target when allocating the initial marker.
  const seen=v&&distance(v.at,startPos)<1.25?
   inside({x:startPos.x+v.vx*.17,y:startPos.y+v.vy*.17}):startPos;
  const run=p===e.result.receiver||p===e.actor&&!pass?dest:towards(startPos,seen,2.4);
  threats.set(id(p),run);
  if(!free(p))continue;
  const depth=t.kind==='FORWARD_RUN'||t.kind==='COUNTER';
  const cover=t.kind==='REST_DEFENCE'||t.kind==='MARK'||t.kind==='COVER';
  let to=t.target?metres(t.target):startPos;
  if((t.kind==='SUPPORT'||t.kind==='SUPPORT_WIDE')&&distance(startPos,dest)<33){
   const source=pass?dest:start,wide=t.kind==='SUPPORT_WIDE';
   const lineScore=q=>{
    const dx=q.x-source.x,dy=q.y-source.y,len=dx*dx+dy*dy;
    if(len<5)return -15;
    let score=0;
    for(const rival of teams[side]){
     const r=at(rival),u=clamp(((r.x-source.x)*dx+(r.y-source.y)*dy)/len,0,1);
     if(u<.13)continue;
     const gap=Math.hypot(r.x-source.x-u*dx,r.y-source.y-u*dy);
     score-=Math.max(0,1.6-gap)*2.5;
    }
    for(const mate of teams[e.side])if(mate!==p)score-=Math.max(0,3-distance(q,at(mate)));
    return score
   };
   let best=lineScore(to),offer=to;
   if(best<-.4)for(const dy of [-2.4,2.4,0])for(const retreat of [0,2.1]){
    const q=inside({x:to.x-sign*retreat,y:to.y+dy});
    if(wide&&Math.min(q.y,68-q.y)>10.4)continue;
    const score=lineScore(q)-distance(to,q)*.32;
    if(score>best+.05){best=score;offer=q}
   }
   if(offer!==to){
    const stats=e.pitchProbes??={};stats.uncover=(stats.uncover||0)+1;
    to=offer
   }
  }
  if(t.markedPlayer&&origins.has(t.markedPlayer)){
   const own={x:105-goal.x,y:34};
   to=towards(origins.get(t.markedPlayer),own,3.5);
  }
  if(cover&&t.protectionAnchor){
   const limit=metres(t.protectionAnchor).x+sign*2;
   if(sign*(to.x-limit)>0)to={...to,x:limit};
  }
  if(t.kind==='SUPPORT_WIDE'){
   const stats=e.pitchProbes??={};stats.wingOffers=(stats.wingOffers||0)+1;
   put(p,t.kind,to,.91,t.markedPlayer)
  }else put(p,t.kind,to,depth?0.94:cover?0.62:0.75,t.markedPlayer);
 }
 // A wide player who is level with play can keep offering the flank
 // through the next pass. Do not recall him to the centre on every read.
 if(distance(dest,goal)>16&&sign*(dest.x-52.5)>-8){
  const flank=dest.y<34?-1:1;
  const wide=q=>flank*(q.y-34)>23.54;
  const usable=q=>wide(q)&&sign*(q.x-dest.x)>-14&&distance(q,dest)<35;
  const operators=teams[e.side].filter(free);
  const bookedWide=operators.some(p=>choices.get(id(p))?.task==='SUPPORT_WIDE'&&usable(choices.get(id(p)).target));
  if(!bookedWide){
   let best=null;
   for(const p of operators){
    const t=job(p),from=at(p);
    if(!['SUPPORT','SHAPE','FORWARD_RUN','SUPPORT_WIDE'].includes(t.kind)||t.deliveryRole||t.purpose==='box-reception'||t.purpose==='rear-protection')continue;
    if(!/边|前卫|翼卫/.test(p.role)||flank*(from.y-34)<10||sign*(dest.x-from.x)>23||distance(from,dest)>34)continue;
    const to=choices.get(id(p))?.target;
    if(!to||distance(from,goal)<16)continue;
    const y=34+flank*26.1,x=sign*Math.min(sign*to.x,sign*(dest.x+sign*5));
    const offer=inside({x,y});
    if(!usable(offer)||distance(offer,dest)<5||distance(offer,from)>15)continue;
    const cost=distance(offer,from)+(wide(from)?-4:0);
    if(!best||cost<best.cost)best={p,offer,cost};
   }
   if(best){
    put(best.p,'SUPPORT_WIDE',best.offer,.9);
    const stats=e.pitchProbes??={};stats.heldWing=(stats.heldWing||0)+1;
   }
  }
 }
 const defenders=teams[side].filter(outfield);
 const available=defenders.filter(p=>free(p)&&job(p).kind!=='COUNTER'&&!job(p).normalDefenceOutlet);
 const close=distance(dest,goal)<24;
 const onDuty=p=>job(p).kind==='APPROACH';
 const nearest=(pool,cost)=>pool.reduce((best,p)=>!best||cost(p)<cost(best)?p:best,null);
 // Existing pressure has priority. A second runner screens the inside lane
 // instead of doubling up on the ball or being frozen outside a grid radius.
 const covered=defenders.some(p=>(fixed.has(p)||booked.has(id(p)))&&distance(metres(point(p)),dest)<4);
 // Keep an assigned box marker with a dangerous runner while another
 // defender still has a viable approach.
 const protectsBox=p=>{
  const q=threats.get(job(p).markedPlayer);
  return q&&Math.abs(q.x-goal.x)<16.5&&Math.abs(q.y-34)<20.16;
 };
 const relief=available.filter(p=>!protectsBox(p)&&distance(at(p),dest)<(close?24:16));
 const engage=e.type==='carry'?mix(start,dest,.78):dest;
 const pressure=covered||e.type==='shoot'?null:nearest(relief.length?relief:available,p=>{
   // Someone already protecting the channel can meet a run. A chaser
   // behind the carrier or still recovering cannot cover the same ground.
   const q=at(p),behind=sign*(q.x-engage.x)<0;
   return distance(q,engage)*.67+distance(q,dest)*.33+
     (p.recoverFor||0)*7+(behind?1:0)+(job(p).markedPlayer?3:0)-(onDuty(p)?2:0)
 });
 const chasing=pressure&&distance(at(pressure),dest)<(close?24:16)?pressure:null;
 const screen=towards(dest,goal,close?3.9:6.2);
 const boxNeedsHelp=[...threats].some(([key,q])=>Math.abs(q.x-goal.x)<16.5&&Math.abs(q.y-34)<20.16&&
  key!==id(e.actor)&&!available.some(p=>p!==chasing&&job(p).markedPlayer===key));
 const central=boxNeedsHelp?null:nearest(available.filter(p=>p!==chasing&&!job(p).markedPlayer),
  p=>distance(at(p),screen)+(sign*(dest.x-at(p).x)>0?4:0)-(job(p).kind==='COVER'?2:0));
 // Maintain valid pairs before handing an unmarked runner to a free
 // defender. A central emergency or a switch of possession takes priority.
 const claimed=new Set(available.map(p=>job(p).markedPlayer).filter(Boolean));
 if(samePhase)for(const p of available){
  const old=activeMemory.jobs[id(p)],runner=old?.mark&&threats.get(old.mark);
  if(!runner||p===chasing||p===central||job(p).markedPlayer||claimed.has(old.mark)||
     distance(at(p),old.at)>1.25||distance(at(p),runner)>10||old.until<now-.36||
     distance(goal,runner)>38||old.mark===id(e.actor)||e.result.receiver&&old.mark===id(e.result.receiver))continue;
  jobs.set(id(p),{...job(p),markedPlayer:old.mark});claimed.add(old.mark)
 }
 const occupied=new Set([e.result.receiver&&id(e.result.receiver),!pass&&id(e.actor)]);
 for(const p of available)if(p!==chasing&&job(p).markedPlayer)occupied.add(job(p).markedPlayer);
 const unmarked=[...threats].filter(([key,p])=>!occupied.has(key)&&distance(goal,p)<30)
  .sort((a,b)=>distance(goal,a[1])-distance(goal,b[1]));
 const coverPool=available.filter(p=>p!==chasing&&p!==central&&!job(p).markedPlayer);
 for(const [key,runner] of unmarked){
  const p=nearest(coverPool,d=>distance(at(d),runner));
  if(!p||distance(at(p),runner)>13)continue;
  coverPool.splice(coverPool.indexOf(p),1);
  put(p,'track',towards(runner,goal,close?1.8:3),.91,key);
 }
 for(const p of defenders.filter(free)){
  const t=job(p),from=at(p),target=metres(t.target);
  // A nearby opponent who escapes this defender still has to be followed.
  // Keep an existing mark when someone else has closed down the ball.
  if(e.type==='carry'&&p!==chasing&&distance(from,start)<8&&distance(start,dest)>2.8&&
     distance(from,dest)>3.6&&!t.markedPlayer&&!choices.has(id(p))&&
     (distance(from,goal)<32||t.kind!=='COUNTER')){
   const back=towards(dest,goal,close?2.2:3.4);
   const shade=clamp((from.y-dest.y)*.4,-2.5,2.5);
   put(p,'recover',{x:back.x,y:back.y+shade},.95);continue;
  }
  if(choices.has(id(p)))continue;
  if(t.kind==='COUNTER'||t.normalDefenceOutlet){put(p,'outlet',target,.58);continue}
  if(p===chasing){
   // Recover on the inside shoulder. This is a positioning run only.
   put(p,'close',towards(engage,goal,pass?2.1:1.35),1);
  }else if(t.markedPlayer&&threats.has(t.markedPlayer)){
   const runner=threats.get(t.markedPlayer);
   put(p,'mark',towards(runner,goal,distance(runner,goal)<22?1.9:3.1),.95,t.markedPlayer);
  }else if(p===central&&distance(from,screen)<19){
   put(p,'screen',screen,.91);
  }else{
   // Shift once with the play. Preserve the weak side and the coach's line.
   const cover=t.kind==='COVER'||t.kind==='CUT_LANE'||onDuty(p);
   const line=cover?mix(target,screen,.31):target;
   const y=line.y+clamp((dest.y-start.y)*.26,-3.5,3.5);
   const x=line.x+sign*clamp(sign*(dest.x-start.x)*.24,-1.9,3.5);
   put(p,'balance',{x,y},close?0.8:0.64);
  }
 }
 e.continuousShape=choices;
}

// Intersect the runner's line with a moving body over the same seconds.
// Before its first stride and after its last it is a stationary obstacle.
export function availableLength(p,from,dx,dy,speed,start,travel){
 const margin=.81;
 const end=p.dest||p;
 if(Math.min(p.x,end.x)>from.x+travel+margin||Math.max(p.x,end.x)<from.x-travel-margin||
    Math.min(p.y,end.y)>from.y+travel+margin||Math.max(p.y,end.y)<from.y-travel-margin)return travel;
 const window=(lo,hi,x,y,vx,vy)=>{
  lo=Math.max(start,lo);hi=Math.min(start+travel/speed,hi);
  if(hi<=lo)return;
  x+=vx*lo-from.x-dx*speed*(lo-start);y+=vy*lo-from.y-dy*speed*(lo-start);
  vx-=dx*speed;vy-=dy*speed;
  const a=vx*vx+vy*vy,b=x*vx+y*vy,c=x*x+y*y-margin*margin;
  if(b>=0||a<.000001||b*b<=a*c)return;
  const contact=lo+Math.max(0,(-b-Math.sqrt(b*b-a*c))/a);
  if(contact<hi)travel=Math.max(0,(contact-start)*speed)
 };
 if(!p.dest||p.until<=p.begin){window(0,Infinity,p.x,p.y,0,0);return travel}
 const vx=(end.x-p.x)/(p.until-p.begin),vy=(end.y-p.y)/(p.until-p.begin);
 window(0,p.begin,p.x,p.y,0,0);
 window(p.begin,p.until,p.x-p.begin*vx,p.y-p.begin*vy,vx,vy);
 window(p.until,Infinity,end.x,end.y,0,0);
 return travel
}

// Calculate legal progress along the intended direction in one logical time
// window. Physical clearance is checked against bodies, never a strip of
// empty cells along the ball path. This function cannot award a touch.
export function runShape(e,actors,stationary,cell){
 const moves=[],occupied=new Map(stationary.map(p=>[p.id,p.track||metres(p)]));
 for(const a of actors)occupied.set(a.id,metres(a.from));
 // Plan beyond the nominal animation. Only the final clip or a real stop
 // can cut a run short. The contest sees the same route at every time t.
 const stop=e.shapePaths?Math.min(e.duration,e.type==='scramble'?e.impactTime:Infinity,e.rules?.stop?.at??Infinity,e.gridPickup?.time??Infinity):
  Math.max(e.duration,(e.plannedRelease||0)+(e.ballRoute?.duration||0)+.6,2.5);
 const plan=e.continuousShape;
 const order=actors.slice().sort((a,b)=>plan.get(b.id).pace-plan.get(a.id).pace);
 for(const a of order){
  const frozen=e.shapePaths?.get(a.id);
  if(frozen){
   const r=frozen.continuousRun,arrival=Math.min(stop,r.arrival),start=Math.min(stop,r.start);
   const to=shapeAt(frozen,stop);
   const local=frozen.local?trimLocal(frozen,stop):null;
   const metresRun=local?local.reduce((n,s)=>n+s.seconds*r.speed,0):distance(metres(a.from),metres(to));
   const steps=local?local.length:Math.ceil(metresRun/4);
   const path=local?[a.from,...local.map(s=>s.path[1])]:[a.from];
   if(!local)for(let j=1;j<=steps;j++)path.push(mix(a.from,to,j/steps));
   if(arrival>e.shapeWindow+.1){
    const stats=e.pitchProbes??={};
    stats.beyond=(stats.beyond||0)+1
   }
   const reached=frozen.reached&&arrival>=r.arrival;
   moves.push({...frozen,local,maxSteps:Math.max(steps,frozen.maxSteps),intent:a.intent,path,pathSteps:steps,to,reached,status:reached?'arrived':steps?'partial':'held',
     continuousRun:{...r,local,arrival,start,limit:(stop-start)*r.speed,metres:metresRun}});
   occupied.set(a.id,metres(to));continue
  }
  const goal=plan.get(a.id),from=metres(a.from),d=distance(from,goal.target);
  const start=Math.min(goal.delay,stop),time=Math.max(0,stop-start);
  const intended=a.speed*goal.pace;
  const speed=goal.entry>0?clamp(intended+(goal.entry-intended)*.30,intended*.8,Math.min(a.speed,intended*1.2)):intended;
  const limit=speed*time;
  let to=from,walked=0;
  const tolerance=['cut','recover','close','mark','screen','track','follow'].includes(goal.task)?.23:
   goal.pace>=.57?.64:1.1;
  if(d>tolerance&&limit>.1){
   const span=Math.min(d,limit),ux=(goal.target.x-from.x)/d,uy=(goal.target.y-from.y)/d;
   // Find a small lateral adjustment or slow down if another body is there.
   // Avoid waypoints through bodies; nearest approach uses a continuous segment.
   occupied.delete(a.id);
   let best=0;
   for(const turn of [0,.37,-.37,.72,-.72,1.06,-1.06,1.25,-1.25]){
    const c=Math.cos(turn),s=Math.sin(turn),dx=c*ux-s*uy,dy=s*ux+c*uy;
    let travel=span*Math.max(.16,Math.cos(turn));
    for(const p of occupied.values()){
     travel=availableLength(p,from,dx,dy,speed,start,travel);
     if(travel<.1)break
    }
    if(travel<.1)continue;
    const q=inside({x:from.x+dx*travel,y:from.y+dy*travel});
    const length=distance(from,q);
    if(length>limit+.00001||length>travel+.00001)continue;
    const gain=d-distance(q,goal.target)-length*Math.abs(turn)*.125;
    if(gain>best){best=gain;to=q;walked=length}
    if(!turn&&gain>=span-.01)break;
   }
  }
  occupied.set(a.id,{...from,begin:start,until:start+walked/speed,dest:to});
  // Split straight runs only for compatibility with legacy path consumers.
  // No centre snapping, diagonal discount, or arbitrary per-turn step cap.
  const steps=Math.ceil(walked/4),path=[{...a.from}];
  for(let j=1;j<=steps;j++)path.push(world(mix(from,to,j/steps)));
  const reached=distance(to,goal.target)<=tolerance;
  moves.push({id:a.id,side:a.side,intent:a.intent,from:a.from,to:path.at(-1),path,pathSteps:steps,
   maxSteps:Math.ceil(limit/4),order:moves.length,pass:0,reached,
   status:reached?'arrived':steps?'partial':'held',reason:'按实际距离与动作时间执行站位',
   continuousRun:{task:goal.task,mark:goal.mark,start,arrival:start+walked/speed,speed,metres:walked,limit}});
 }
 if(e.shapePaths)for(const m of moves){
  const r=m.continuousRun;
  if(!Number.isFinite(r.metres+r.limit+r.speed)||r.metres>r.limit+.0001)throw Error('Off-ball run exceeds time budget: '+m.id);
 }
 const keys=[...occupied.values()].map(p=>{const q=cell(world(p.dest||p));return q.col+','+q.row});
 return {version:'continuous-positioning-1',movements:moves,decisions:actors.map(a=>a.intent),
  checks:{withinBudget:moves.every(m=>m.continuousRun.metres<=m.continuousRun.limit+.0001),
   finalCellsUnique:new Set(keys).size===keys.length,noRandomReroll:true,noAnimationTimeInput:true,intentUnchanged:true},
  passes:[{pass:0,settled:moves.length,remaining:0}],purposeFixed:true};
}

// The generic animation pass also visits off-ball runners. Keep physical
// start/arrival instead of fitting free movement to arbitrary step durations.
// A real touch or an adjudicated stop still owns its own path and timing.
export function fitShapeTiming(e){
 for(const m of e.trace.movements){
  const r=m.continuousRun;
  if(!r||m._reachTiming||m.interruptedAt!=null||!m.pathSteps)continue;
  const start=Math.min(r.start,e.duration);
  const arrival=Math.min(r.arrival,e.duration);
  if(arrival<=start)continue;
  const seconds=arrival-start;
  let length=0;
  for(let k=1;k<m.path.length;k++)length+=distance(m.path[k-1],m.path[k]);
  m.presentationCurve=null;
  m.startTime=start;m.arrivalTime=arrival;
  m.presentationSpeed=length/seconds;
  m.segments=r.local?.length?r.local:[{startTime:start,path:m.path,seconds}];
  const row=e.trace.teamMovement?.decisions.find(q=>q.id===m.playerId);
  if(row)Object.assign(row,{startTime:start,arrivalTime:arrival,segments:m.segments});
 }
}

// Allocate one route per ordinary runner before resolving the pass. This
// independent map cannot steal an on-ball role or grant a reaction slot.
export function planShape(e,teams,movement,performance,cell){
 if(!e.continuousShape)return;
 releaseLaneWatch(e,movement);
 const actors=[],fixed=[];
 for(const p of teams.flat()){
  const key=id(p),from=e.initialPositions.get(p),plan=e.continuousShape.get(key);
  if(!plan||!from||movement(e,p)||p===e.actor||p===e.result.receiver||e.responses.some(r=>r.player===p)){
   if(from){
    const m=movement(e,p);
    // Only the first visible leg informs initial avoidance. Preserve
     // each later correction at the time the receiver actually turns.
     const first=m?.segments?.[0];
     const track=first?{...metres(from),dest:metres(first.path.at(-1)),begin:first.startTime,
      until:first.startTime+first.seconds,from,local:m.segments}:
      m?.path?.length>1&&m.arrivalTime>.01?
     {...metres(from),dest:metres(m.path.at(-1)),begin:m.startTime||0,until:m.arrivalTime}:null;
    fixed.push({id:key,...from,track})
   }
   continue
  }
  actors.push({id:key,from,speed:runRate(performance(e,p,'run')),side:p.side,intent:plan.task})
 }
 coverLane(e,actors,teams,e.continuousShape);
 e.shapeWindow=e.duration;
 const {movements}=runShape(e,actors,fixed,cell);
 refreshDuties(e,movements,fixed);
 e.shapePaths=new Map(movements.map(m=>[m.id,m]));
 const probes=e.pitchProbes??={};
 probes.prepared=actors.length;
 probes.coasting=actors.filter(a=>e.continuousShape.get(a.id).retain).length;
 probes.marking=actors.filter(a=>e.continuousShape.get(a.id).mark).length;
}
// Reconsider only unfinished work. Inputs are positions at the current
// decision instant and earlier; the random contest has not been resolved.
function refreshDuties(e,moves,fixed){
 if(e.type!=='pass'&&e.type!=='carry')return;
 const plans=e.continuousShape,stats=e.pitchProbes??={};
 const roots=new Map(fixed.map(a=>[a.id,a.track||metres(a)]));
 const runs=new Map(moves.map(m=>[m.id,m]));
 const roster=[...roots.keys(),...runs.keys()];
 const observe=(key,t)=>{
  const m=runs.get(key);
  if(m)return metres(shapeAt(m,t));
  const b=roots.get(key);
  if(b?.local)return metres(localPoint(b,t));
  if(!b?.dest)return b;
  return mix(b,b.dest,clamp((t-b.begin)/Math.max(.001,b.until-b.begin),0,1))
 };
 const actor=id(e.actor),origin=metres(e.start),goal={x:e.side===0?105:0,y:34};
 const horizon=Math.min(4,Math.max(e.duration||0,(e.plannedRelease||0)+(e.ballRoute?.duration||0)+.24,1.2));
 const forecast=(key,at,lead,here=observe(key,at))=>{
  const prior=observe(key,Math.max(0,at-.10));
  if(!here||!prior)return here;
  const k=Math.min(lead/.10,2.1/Math.max(.001,distance(here,prior)));
  return inside({x:here.x+(here.x-prior.x)*k,y:here.y+(here.y-prior.y)*k});
 };
 // The first plan provides visible motion until the first individual read.
 // Only an amended run gets a segment list. A later player may see its
 // history, never a destination selected after the observation time.
 for(const m of moves){
  const job=plans.get(m.id),r=m.continuousRun;
  const mark=job.mark&&['track','mark','MARK'].includes(job.task)?job.mark:null;
  const press=e.type==='carry'&&['close','screen','recover'].includes(job.task);
  const blocked=!m.reached&&r.metres+1<r.limit&&distance(metres(m.to),job.target)>1;
  if(!mark&&!press&&!blocked)continue;
  const near=distance(metres(m.from),origin);
  const period=press&&near<6?.10:near<12?.20:mark||near<24?.30:.60;
  const first=Math.max(r.start,period+Number(m.id.split('-')[1])%4*.014);
  const segments=[];
  let changed=false;
  for(let t=first;t<horizon-.015;t+=period){
   const at=observe(m.id,t);
   let target=job.target;
   if(mark){
    const man=forecast(mark,t,.18);
    if(!man)break;
    const own=m.side?{x:105,y:34}:{x:0,y:34};
    target=towards(man,own,distance(man,own)<20?1.65:2.6);
   }else if(press){
    const seen=forecast(actor,t,job.task==='close'?.12:.18);
    if(!seen)break;
    target=towards(seen,goal,job.task==='screen'?4.1:job.task==='close'?1.2:2.4);
   }
   const need=distance(at,target);
   if(!changed&&(!blocked&&distance(target,job.target)<.75||blocked&&!press&&!mark&&t<r.arrival-.01))continue;
   if(!changed){
    const stop=Math.min(t,r.arrival);
    if(stop>r.start)segments.push({startTime:r.start,seconds:stop-r.start,path:[m.from,shapeAt(m,stop)]});
    if(mark)stats.retrack=(stats.retrack||0)+1;
    if(press)stats.repress=(stats.repress||0)+1;
    if(blocked)stats.recheck=(stats.recheck||0)+1;
    changed=true
   }
   const seconds=Math.min(period,horizon-t);
   let next=at;
   if(need>.3){
    const span=Math.min(need,r.speed*seconds),ux=(target.x-at.x)/need,uy=(target.y-at.y)/need;
    let travel=span;
    const range=span+seconds*19+1;
    for(const key of roster){
     if(key===m.id)continue;
     const other=observe(key,t);
     if(!other||Math.abs(other.x-at.x)>range||Math.abs(other.y-at.y)>range||distance(other,at)>range)continue;
     const predicted=forecast(key,t,seconds,other);
     travel=availableLength({...other,begin:t,until:t+seconds,dest:predicted},at,ux,uy,r.speed,t,travel);
     if(travel<=.025)break;
    }
    if(travel>.025)next=inside({x:at.x+ux*travel,y:at.y+uy*travel})
   }
   const length=distance(at,next);
   if(length>.001&&length<=r.speed*seconds+.00001){
    const dt=length/r.speed;
    segments.push({startTime:t,seconds:dt,path:[world(at),world(next)]})
   }
   m.local=segments;
   if(!press&&!mark&&length>=need-.3)break
  }
  if(changed){
   m.to=segments.at(-1)?.path[1]||m.from;
   r.arrival=segments.length?segments.at(-1).startTime+segments.at(-1).seconds:r.start;
   r.metres=segments.reduce((sum,s)=>sum+s.seconds*r.speed,0);
   m.reached=distance(metres(m.to),job.target)<.65;
  }
 }
}

function localPoint(m,time){
 const list=m.local;let p=m.from;
 for(const s of list){
  if(time<=s.startTime)return p;
  if(time<s.startTime+s.seconds)return mix(s.path[0],s.path[1],(time-s.startTime)/s.seconds);
  p=s.path[1]
 }
 return p
}
function trimLocal(m,stop){
 const a=[];
 for(const s of m.local){
  if(s.startTime>=stop)break;
  const seconds=Math.min(stop-s.startTime,s.seconds);
  a.push({startTime:s.startTime,seconds,path:seconds>=s.seconds?s.path:[s.path[0],localPoint(m,stop)]});
 }
 return a
}

export function shapeAt(m,t){
 if(m.local)return localPoint(m,t);
 const r=m.continuousRun;
 return mix(m.from,m.to,clamp((t-r.start)/Math.max(.00001,r.arrival-r.start),0,1))
}
// Physical memory survives a change of assignment. Old tactical goals
// do not. A defender coming off a block still has a heading and speed.
export function finishShape(e,teams,memory,sample){
 if(!memory)return;
 if(!e?.shapePaths||e.rules?.verdict||e.result?.restart||e.v434Preparation||e.v445Static){
  delete memory.flow;delete memory.previousStarts;return
 }
 const jobs={},motion={},clock=(memory.flow?.clock||0)+e.duration;
 const dt=Math.min(e.duration,.14);
 for(const p of teams.flat()){
  const key=id(p),plan=e.continuousShape.get(key),m=e.shapePaths.get(key);
  const at=metres(p),origin=e.initialPositions.get(p);
  if(!origin)continue;
  const free=m&&plan&&e.motion?.owner!==p;
  const t=e.duration-dt;
  const old=metres(free?shapeAt(m,t):sample(e,p,t).point);
  const ds=distance(old,at),travel=distance(metres(origin),at);
  const perf=e._performances?.get(p);
  const speed=dt<.01||ds<.035||travel<.05?0:Math.min(perf?runRate(perf):13,ds/dt);
  const k=speed/Math.max(.001,ds),vx=k*(at.x-old.x),vy=k*(at.y-old.y);
  const face=speed>.35?{x:vx/speed,y:vy/speed}:p.runHeading||memory.flow?.motion?.[key]?.face;
  motion[key]={at,speed,vx,vy,face};
  p.runHeading=face||null;
  if(free)jobs[key]={...motion[key],task:plan.task,mark:plan.mark,target:plan.target,until:plan.until};
 }
 memory.flow={clock,side:e.type==='scramble'?null:e.side,jobs,motion};
}

// Read the announced lane, never its eventual success, deflection or winner.
// A low pass offers a crossing point. A lofted ball invites a run to the drop.
function coverLane(e,actors,teams,plans){
 if(e.type!=='pass'||!e.result.receiver||e.result.restart||e.result.aerial||!e.ballRoute)return;
 const start=metres(e.start),end=metres(e.result.receiveSpot||e.target);
 const length=distance(start,end);
 if(length<3.2)return;
 const duration=length/(e.result.loft?21:e.result.mode==='space'?25:18);
 const wait=e.plannedRelease||0;
 const side=1-e.side,goal={x:side?105:0,y:34};
 let best;
 for(const a of actors){
  if(a.side!==side)continue;
  const plan=plans.get(a.id);
  if(!plan||plan.mark||!['close','screen','balance','recover'].includes(plan.task))continue;
  const p=teams[side].find(p=>id(p)===a.id),from=metres(a.from);
  for(let j=e.result.loft?12:2;j<=12;j++){
   const f=j/12,target=mix(start,end,f);
   const time=wait+duration*f;
   const d=distance(from,target);
   if(d<.85||d>7.6||d>length*.42)continue;
   if(distance(from,goal)<27&&distance(target,goal)>distance(from,goal)+3)continue;
   const delay=Math.max(wait+.13,p.recoverFor||0);
   const h=p.runHeading;
   const direction=h?(h.x*(target.x-from.x)+h.y*(target.y-from.y))/d:0;
   const pace=h?.76+.18*direction:.68;
   if(time<=delay||d-.62>(time-delay)*a.speed*pace)continue;
   const score=time+d*.09+(plan.task==='screen'?.25:0);
   if(!best||score<best.score)best={id:a.id,score,target,delay,pace};
   break
  }
 }
 if(!best)return;
 Object.assign(plans.get(best.id),{task:'cut',target:inside(best.target),delay:best.delay,pace:best.pace,retain:false});
 (e.pitchProbes??={}).cut=1;
}

// A nominated interceptor can already be in the intended *cell*. Keep the
// lane covered until the pass crosses it, then follow the receiver's inside
// shoulder. This is one preplanned route, not a second interception roll.
function releaseLaneWatch(e,movement){
 if(!e.continuousShape||e.type!=='pass'||!e.ballRoute||e.result.restart||e.result.aerial)return;
 const a=metres(e.start),b=metres(e.result.receiveSpot||e.target),dx=b.x-a.x,dy=b.y-a.y;
 const l2=dx*dx+dy*dy;
 if(l2<5)return;
 const kick=e.plannedRelease||0,flight=Math.sqrt(l2)/(e.result.loft?21:e.result.mode==='space'?25:18);
 const changed=new Set();
 for(const r of e.responses){
  const p=r.player;
  if(r.kind!=='INTERCEPT'||p.side===e.side||!outfield(p)||p===e.result.receiver)continue;
  const m=movement(e,p);
  if(!m||m.pathSteps||m.receivingRun||m.segments||m.landingRun)continue;
  const from=metres(e.initialPositions.get(p));
  const u=clamp(((from.x-a.x)*dx+(from.y-a.y)*dy)/l2,0,1);
  const lane=mix(a,b,u),gap=distance(from,lane);
  const foot=!e.result.loft||u<.06||u>.93;
  const holding=foot&&gap<=1.08;
  const delay=Math.max(p.recoverFor||0,kick+(holding?flight*u+.04:.1));
  if(delay>=kick+flight-.055)continue;
  const goal={x:p.side?105:0,y:34};
  const protect=towards(b,goal,2);
  // Slide across a playable ground lane. If the ball is above reach,
  // recover towards the drop without abandoning the entire line.
  const chase=foot&&!holding&&gap<3.8&&flight*u>.18?lane:protect;
  const target=towards(from,chase,foot?4.2:5.6);
  if(distance(from,target)<.4)continue;
  e.continuousShape.set(id(p),{task:'follow',target:inside(target),pace:.74,delay,
    mark:null,until:0,retain:false});
  changed.add(r);
  e.trace.movements=e.trace.movements.filter(q=>q!==m);
 }
 if(changed.size){
  e.responses=e.responses.filter(q=>!changed.has(q));
  (e.pitchProbes??={}).follow=changed.size;
 }
}
