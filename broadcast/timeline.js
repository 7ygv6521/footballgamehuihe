import {separate} from './spacing.js';
// Playback of a recorded decision sequence. Only presentation time and body mechanics are synthesized.
const {sin,cos,atan2,PI,hypot,min,max,abs}=Math;
export const clamp=(x,lo=0,hi=1)=>min(hi,max(lo,x)),mix=(a,b,t)=>a+(b-a)*t;
export const smooth=t=>(t=clamp(t),t*t*(3-2*t));
const angle=(a,b,u)=>a+atan2(sin(b-a),cos(b-a))*u;
const lerp=(a,b,t)=>a.map((x,j)=>mix(x,b[j],t));
const delta=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]);
function arc(path){
 const dist=[0];
 for(let j=1;j<path.length;j++)dist.push(dist[j-1]+hypot(delta(path[j],path[j-1]),(path[j][2]||0)-(path[j-1][2]||0)));
 const length=dist.at(-1);
 const at=u=>{
  const target=length*clamp(u);
  let j=1;while(j<dist.length-1&&dist[j]<target)j++;
  return lerp(path[j-1],path[j],clamp((target-dist[j-1])/(dist[j]-dist[j-1]||1)))
 };
 // Samples are simultaneous. Preserve their start, coast and stop times when
 // the distance fits at a plausible speed. Only borrow time from adjacent
 // intervals if a sampled grid transition is too fast for the visible runner.
 const timed=(span,steps)=>{
  if(length<.001)return ()=>path[0].slice();
  const v=max(1,8.85*span/length)/steps;
  const f=[0];
  for(let j=1;j<steps;j++){
   const d=(dist[j-1]+2*dist[j]+dist[j+1])/(4*length);
   f.push(clamp(d,max(f[j-1],1-(steps-j)*v),min(1,f[j-1]+v)))
  }
  f.push(1);
  return u=>{
   const t=steps*clamp(u),i=min(steps-1,Math.floor(t));
   return at(mix(f[i],f[i+1],t-i))
  }
 };
 return {length,at,timed}
}
const bodyScale=n=>n===110?1.018:n%100===1?1.062:.96+((n*7)%10)*.009;
const boot=(a,d,side=-1)=>[a.x+sin(a.yaw)*d+side*.142*cos(a.yaw),.114,a.z+cos(a.yaw)*d-side*.142*sin(a.yaw)];
// A header and a catch can resolve to the same grid cell. Leave enough
// depth for the catch in front of the keeper, even if both contacts are
// protected by the normal shoulder solver. Rebuild the glove target from
// the adjusted body later, so no invisible or lengthened arms are needed.
function spaceCatch(tracks,actor,keeper,attack,hz){
 const A=tracks[actor],K=tracks[keeper];
 const first=Math.max(0,Math.floor(attack.st*hz));
 const end=Math.min(A.length-1,Math.ceil((attack.end+.24)*hz));
 const touch=Math.round(attack.hit*hz);
 let near=Infinity,index=first;
 for(let j=first;j<=end;j++){
  const d=delta(A[j],K[j]);
  if(d<near){near=d;index=j}
 }
 if(near>=.61)return;
 const start=Math.max(0,first-Math.ceil(1.4*hz));
 const weight=j=>first===0?1:smooth((j-start)/(first-start));
 let best=Infinity,offset=null;
 for(const dx of [1.32,1.06,.82,1.58,.44,0])for(const dz of [0,.39,-.39,.77,-.77,1.13,-1.13]){
  let cost=dx*dx+1.5*dz*dz,dmin=Infinity;
  for(let j=start;j<=end;j++){
   const w=weight(j),x=K[j][0]+w*dx,z=K[j][1]+w*dz;
   if(x>104.96||z<.15||z>67.85){cost=Infinity;break}
   if(j<first)continue;
   const gap=hypot(x-A[j][0],z-A[j][1]);
   dmin=min(dmin,gap);
   if(j===touch||j===index)cost+=28*max(0,1.25-(x-A[j][0]))**2
  }
  cost+=340*max(0,.77-dmin)**2;
  if(cost<best){best=cost;offset=[dx,dz]}
 }
 if(!offset)return;
 for(let j=start;j<K.length;j++){
  const w=weight(j);
  K[j]=[K[j][0]+offset[0]*w,K[j][1]+offset[1]*w]
 }
}
// The current and the next clip use the same code path. Yield between
// small blocks so the browser can prepare the next run between frames.
export function compile(record){
 const job=prepare(record);let q;
 do q=job.next();while(!q.done);
 return q.value
}
export function* prepare(record){
 const {squad:names,list:actions}=record,ids=Object.keys(names).map(Number);
 const shot=actions.find(a=>a.index===record.shot);
 if(!shot)throw Error('Missing chosen finish '+record.shot);
 const si=actions.indexOf(shot),hero=shot.actor;
 const scoring=shot.scoreAfter.findIndex((v,i)=>v>shot.score[i]),goal=scoring>=0;
 const ownGoal=goal&&shot.side!==scoring;
 const keeper=shot.keepers?.[1-(goal?scoring:shot.side)]||(hero>100?1:101),flip=(goal?scoring:shot.side)===1;
 const caught=!goal&&(shot.outcome?shot.outcome==='saved'&&shot.caught===true:shot.next===keeper);
 const result=goal?'goal':shot.actual===false?'duel':caught?'caught':shot.outcome==='saved'||shot.origin==='saved'?'parried':shot.outcome||'loose';
 const resetPresent=goal&&actions.at(-1).index!==shot.index;
 const orient=a=>flip?[105-a[0],68-a[1]]:a.slice(0,2);
 // Stage the high camera opposite the finish so the near upright stays clear of the net.
 const view=goal?(orient(shot.ball)[1]>34?-1:1):(hero>100?1:-1);
 const score=q=>q.slice().reverse().join('–');
 const before=score(shot.score),after=score(shot.scoreAfter),finish=Math.round(5400*(shot.round-1)/80),minute=1+Math.floor(finish/60);
 const parts=[],hits=[],traps=[];
 let clock=0;
 for(let i=0;i<actions.length;i++){
  const a=actions[i],reset=i>si;
  if(a.type==='preparation')continue;
  const paths={},shoot=i===si;
  let longest=0;
  for(const n of ids){
   const points=a.samples.map(s=>orient(s.players[n]));
   points.push(orient(a.end[n]));
   if(!shoot&&!reset)points.push(orient(actions[i+1].samples[0].players[n]));
   paths[n]=arc(points);longest=max(longest,paths[n].length)
  }
  const from=orient(a.previous[a.actor]),to=orient(a.ball),meters=delta(from,to);
  const carry=a.type==='carry';
  const air=shoot&&typeof a.actual==='boolean',header=air&&a.actual;
  // Distances must use a single coordinate frame even when attacking left.
  const first=orient(a.samples[0].ball);
  const meet=air?clamp(Math.round(24*a.release/a.duration)||4,1,22):0;
  const blocker=shoot&&result==='blocked'&&a.lastTouch!==a.actor&&paths[a.lastTouch]?a.lastTouch:0;
  const target=blocker?paths[blocker].at(1):null;
  const toBlock=blocker?clamp(delta(from,target)/18,.26,.72):0;
  let wind=air?max(.42,delta(first,orient(a.start))/12,header?(delta(first,from)+3)/17:.42):carry?0:reset?.73:shoot?.35:i===0?.43:.39;
  // The grid allowed a defender to block from a neighbouring cell. Keep
  // that defender's route and let the flight meet the end of the run.
  if(blocker)wind=max(wind,paths[blocker].length/7.15+.13-toBlock);
  let span=carry?max(.65,paths[a.actor].length/6.25,longest/8.52):max(wind+meters/(shoot?23:a.curve?.some(v=>v[2]>1)?16.6:14.3),wind+.42,longest/8.7);
  if(shoot)span=wind+clamp(meters/22.4,.47,1.27);
  const deflected=shoot&&ownGoal;
  const physical=shoot&&!goal&&!caught;
  const route=carry?null:physical||deflected||!a.curve?[...a.samples.slice(meet).map(f=>f.ball),[...a.ball,a.height]]:a.curve;
  if(deflected){
   // The original clearance curve aims upfield. Use the resolved bounce
   // after the opponent's touch instead of warping that curve into the net.
   span=max(span,wind+(arc(route).length+1.5)/18)
  }
  if(physical){
   // The turning point is part of the distance, even if the ball comes back
   // to the shooter. A lost header cannot leave at the pace of a full strike.
   const travel=arc(route).length+(header?delta(from,orient(route[0]))+wind*8.5+2:0);
   span=max(span,wind+(travel+1.0)/(result==='duel'?13.5:23.5));
   if(result==='parried'){
    const k=paths[keeper];
    const bound=max(...[k.at(0),k.at(.5),k.at(1)].map(p=>delta(from,p)+delta(to,p)));
    span=max(span,wind+(bound+5.2)/21)
   }
  }
  if(blocker)span=max(span,wind+toBlock+max(.43,delta(target,to)/9.7));
  if(shoot&&result==='parried'&&a.next===keeper)
   span=max(span,wind+delta(from,paths[keeper].at(1))/21+.46);
  const st=clock,hit=clock+wind,end=clock+span;
  const part={air,header,meet,a,st,hit,end,paths,carry,shoot,reset,span,longest};
  if(blocker){
   const at=clamp(Math.round(a.impact/a.duration*a.samples.length)||meet,0,a.samples.length-1);
   const chest=a.samples[at].ball[2]>.74;
   part.block={id:blocker,time:hit+toBlock,limb:chest?'chest':'foot',side:-1,
    yaw:atan2(from[0]-target[0],from[1]-target[1])}
  }
  const timed=part.timed={};
  for(const n of ids){
   if(n===keeper||n===a.actor||n===a.next||n===blocker)continue;
   const duration=shoot?max(span,paths[n].length/8.45+.15):span;
   timed[n]=paths[n].timed(duration,a.samples.length)
  }
  if(!carry){
   // Preserve the resolved route of a deflection, miss or a lost header.
   const curve=route.map(v=>[...orient(v),v[2]]);
   const src=curve[0],dest=curve.at(-1),tap=curve[min(8,curve.length-1)];
   const yaw=blocker?atan2(target[0]-from[0],target[1]-from[1]):atan2(tap[0]-src[0],tap[1]-src[1]);
   const strike={header,time:hit,id:a.actor,yaw,power:shoot?1:clamp(meters/33+.26,.48,.89)};
   if(!air||header)hits.push(strike);
   Object.assign(part,{curve,src,dest,strike});
   if(!shoot){
    const incoming=atan2(src[0]-dest[0],src[1]-dest[1]);
    const next=actions[i+1],v=next?orient(next.ball):src;
    const toward=atan2(v[0]-dest[0],v[1]-dest[1]);
    const trap={time:end,id:a.next,yaw:angle(incoming,toward,.42),side:-1,
     kind:a.lastOutcome==='intercept'||a.outcome==='intercept'?'intercept':'receive'};
    traps.push(trap);part.trap=trap
   }else if((blocker||result==='parried')&&a.next&&paths[a.next]){
    // A deflection and a controlled second ball are two different contacts.
    // Do not assign anyone a trap for a genuinely loose ball.
    const at=paths[a.next].at(1),source=target||paths[keeper].at(1);
    const yaw=a.next===keeper?-PI/2:atan2(source[0]-at[0],source[1]-at[1]);
    part.recovery={kind:'recovery',time:end,id:a.next,side:-1,yaw};
    traps.push(part.recovery)
   }
  }
  parts.push(part);clock=shoot?Math.ceil((end+(goal?5.25:2.4))*10)/10:end
 }
 // A carry that continues over a turn boundary is one uninterrupted dribble.
 for(let i=0;i<parts.length;i++){
  const p=parts[i];if(!p.carry)continue;
  const same=k=>parts[k]?.carry&&parts[k].a.actor===p.a.actor;
  let first=i,last=i;
  while(same(first-1))first--;
  while(same(last+1))last++;
  p.runStart=parts[first].st;p.runEnd=parts[last].end
 }
 const attack=parts.find(p=>p.shoot),last=parts.at(-1),shotTime=attack.hit,goalTime=attack.end;
 const restartTime=resetPresent?last.st:clock,stop=resetPresent?last.end+.58:clock;
 // An out-of-play endpoint may already be behind the goal and wide of
 // both posts. Reconstruct the line crossing, not the resting position.
 function crossing(){
  let at=[...orient(shot.ball),shot.height];
  const points=[...shot.samples.map(f=>[...orient(f.ball),f.ball[2]]),at];
  for(let i=1;i<points.length;i++){
   const a=points[i-1],b=points[i];
   if(a[0]<105&&b[0]>=105){at=lerp(a,b,(105-a[0])/(b[0]-a[0]));break}
  }
  // Coarse grid traces can miss the actual touch. Keep the awarded goal
  // and give the physical ball its radius of clearance from post and bar.
  return [105,clamp(at[2],.116,2.254),clamp(at[1],30.53,37.47)]
 }
 const goalPoint=goal?crossing():[105,clamp(shot.height,.116,2.28),orient(shot.ball)[1]];
 const choose=t=>parts.find(p=>t<p.end||p.shoot&&t<restartTime)||last;
 const heroPos=attack.paths[hero].at(1);
 const wing=heroPos[1]>34?-1:1;
 const friends=ids.filter(n=>n!==hero&&(n>100)===(hero>100)&&n%100!==1).sort((a,b)=>delta(attack.paths[a].at(1),heroPos)-delta(attack.paths[b].at(1),heroPos)).slice(0,2);
 const chase=clamp((102-heroPos[0])*.13,-.38,1.85);
 function location(n,t){
  const p=choose(t),path=p.paths[n];
  const span=p.shoot?Math.max(p.span,path.length/8.45+.15):p.span;
  let u=clamp((t-p.st)/span);
  const ease=.058*clamp((8.8-path.length/span)*.46);
  // A recorded save point is the reach of the hands. Delay the trunk laterally
  // behind that point until the dive, continuing along the original track.
  if(p.shoot&&n===keeper&&goal&&!ownGoal&&abs(goalPoint[2]-34)>.6){
   const delay=smooth((t-p.st)/.18)*0.22;
   u=clamp((t-p.st-delay)/span)
  }
  // A shallow ease at the two ends avoids asking the blocker to sprint
  // through the contact. The middle of the recorded run stays below 9 m/s.
  const run=p.block?.id===n?clamp((t-p.st)/(p.block.time-p.st-.075)):0;
  const point=p.block?.id===n?path.at(run-.03*sin(2*PI*run)):
    p.timed[n]?p.timed[n](u):path.at(u-ease*sin(2*PI*u));
  // A central finish can go through a wrong-footed keeper. Let him fall clear
  // to the same side as his recorded lean, staying within his original cell.
  if(p.shoot&&n===keeper&&goal&&!ownGoal&&abs(goalPoint[2]-34)<.6)point[1]+=1.16*diveSign*smooth((t-shotTime-.06)/.42);
  if(p.shoot&&n===keeper&&goal&&!ownGoal&&abs(goalPoint[2]-34)>.6)point[1]-=1.06*diveSign*smooth((t-p.st)/.48)*smooth((p.end+.74-t)/.63);
  if(p.reset&&n===p.a.actor){
   const w=1-smooth((t-p.hit-.035)/.6),yaw=p.strike.yaw;
   point[0]=mix(point[0],52.5-.615*sin(yaw)+.142*cos(yaw),w);
   point[1]=mix(point[1],34-.615*cos(yaw)-.142*sin(yaw),w)
  }
  if(p.shoot&&goal&&!ownGoal&&t>goalTime+.15){
   const dt=t-goalTime-.15,k=dt*smooth(dt/.67);
   if(n===hero)return [point[0]+k*chase,point[1]+k*3.34*wing];
   let j=friends.indexOf(n);
   if(j>=0){
    const end=[heroPos[0]+5*chase-2.1-j*1.65,heroPos[1]+(16-j*3)*wing];
    return lerp(point,end,clamp((dt-.16)/max(5,delta(point,end)/6.6))*smooth(dt/.85))
   }
  }
  return point
 }
 const hz=90,endTick=Math.ceil(stop*hz),frames=Array.from({length:endTick+1},(_,j)=>({t:j/hz,p:{}}));
 // Keep the restart on the correct side of the cut, including t*90=...999999.
 const tick=t=>{const q=t*hz,j=Math.round(q);return abs(q-j)<1e-8?j:q};
 const near=(a,b)=>Math.abs(a-b);
 const diveSign=abs(goalPoint[2]-34)<.6?Math.sign(attack.paths[keeper].at(1)[1]-34)||1:Math.sign(goalPoint[2]-34);
 const diveStart=max(shotTime+.09,goalTime-.50);
 const tracks={};
 for(const n of ids){
  const positions=tracks[n]=[];
  for(let j=0;j<=endTick;j++){
   if((j&255)===0)yield;
   positions.push(location(n,frames[j].t))
  }
  // Blend a finishing run into a celebration without adding the two velocities.
  // Never interpolate through the cut to the centre spot.
  const boundary=Math.round(restartTime*hz);
  for(let j=1;j<=endTick;j++){
   if(j===boundary)continue;
   const d=delta(positions[j-1],positions[j]);
   if(d>9.55/hz)positions[j]=lerp(positions[j-1],positions[j],9.55/(d*hz))
  }
 }
 yield;
 if(caught&&attack.header&&keeper!==hero)spaceCatch(tracks,hero,keeper,attack,hz);
 separate(tracks,ids,Math.round(restartTime*hz),hz,parts,keeper,hits,traps,caught||result==='parried');
 yield;
 for(const n of ids){
  const positions=tracks[n];
  const kicks=hits.filter(k=>k.id===n),receives=traps.filter(k=>k.id===n);
  let phase=.137*n,yaw=(n>100)===(hero>100)?PI/2:-PI/2;
  for(let j=0;j<=endTick;j++){
   if((j&255)===0)yield;
   const f=frames[j],t=f.t,live=t<restartTime,p=choose(t);
   const cut=Math.round(restartTime*hz);
   const pt=d=>positions[clamp(j+d,live?0:cut,live?cut-1:endTick)];
   const loc=[0,1].map(k=>(pt(-10)[k]+3*pt(-5)[k]+6*pt(0)[k]+3*pt(5)[k]+pt(10)[k])/14);
   const [x,z]=loc;
   const dir=(a,b)=>atan2(b[0]-a[0],b[1]-a[1]);
   const v=delta(pt(-7),pt(7))*hz/14;
   let aim=p.carry?orient(p.a.end[p.a.actor]):lerp(p.src,p.dest,clamp((t-p.hit)/(p.end-p.hit)));
   if(p.shoot&&t>shotTime){
    if(goal)aim=[goalPoint[0],goalPoint[2]];
    else if(p.block){
     const contact=p.paths[p.block.id].at(1);
     aim=t<p.block.time?lerp(p.src,contact,clamp((t-p.hit)/(p.block.time-p.hit))):
       lerp(contact,p.dest,clamp((t-p.block.time)/(p.end-p.block.time)))
    }else if(result==='parried'){
     const save=p.paths[keeper].at(.5),u=clamp((t-p.hit)/(p.end-p.hit));
     aim=u<.5?lerp(p.src,save,2*u):lerp(save,p.dest,2*u-1)
    }
   }
   const toward=p.recovery?.id===n&&t>=p.end?p.recovery.yaw:dir(loc,aim);
   let face=v>.87?dir(pt(-7),pt(7)):toward;
   if(n===keeper)face=-PI/2;
   if(n%100===1&&n!==keeper)face=PI/2;
   const block=attack.block?.id===n&&near(t,attack.block.time)<.59?attack.block:null;
   if(block)face=angle(face,block.yaw,smooth((.59-near(t,block.time))/.35));
   const hit=kicks.find(k=>near(t,k.time)<.53);
   const trap=receives.find(k=>near(t,k.time)<.45);
   if(trap)face=angle(face,trap.yaw,smooth((.45-near(t,trap.time))/.33));
   if(hit)face=angle(face,hit.yaw,smooth((.53-near(t,hit.time))/.34));
   if(p.reset&&n===p.a.actor&&t<p.hit+.16)face=p.strike.yaw;
   if(!j||j===cut)yaw=face;
   yaw+=clamp(atan2(sin(face-yaw),cos(face-yaw)),-.079,.079);
   const prev=j&&j!==cut?frames[j-1].p[n]:null;
   if(prev)phase+=hypot(x-prev.x,z-prev.z)/mix(1.38,3.93,clamp(v/6.8));
   const dive=goal&&!ownGoal&&n===keeper&&live?smooth((t-diveStart)/.395):0;
   // Keep the saving stance out of a clearance. Its spread feet would
   // otherwise retract the striking boot just as it reaches the ball.
   const handling=hit||trap;
   const ready=n===keeper&&live?smooth((t-shotTime+2.66)/1.45)*(1-dive)*(handling?smooth((abs(t-handling.time)-.19)/.26):1):0;
   const cheer=goal&&!ownGoal&&live?(n===hero?smooth((t-goalTime-.48)/.72):friends.includes(n)?.94*smooth((t-goalTime-1.08-.64*friends.indexOf(n)-.049*(n%5))/.91):0):0;
   const look=clamp(atan2(sin(toward-yaw),cos(toward-yaw)),-.88,.88)*(1-cheer);
   const dribble=p.carry&&p.a.actor===n?smooth((t-p.runStart)/.29)*smooth((p.runEnd-t)/.33):0;
   const hold=caught&&n===keeper?smooth((t-goalTime+.32)/.27):0;
   const saveZ=.526-.17*smooth((t-goalTime)/.34),saveY=.938+.16*smooth((t-goalTime)/.51);
   f.p[n]={x,z,hold,punch:0,saveZ,saveY,yaw,look,phase,speed:v,cheer,dive,diveSign,ready,hit,trap,block,dribble,recovery:smooth((t-goalTime-.07)/.73),backstep:n===keeper?smooth((pt(7)[0]-pt(-7)[0]+.025)/.175):0,celebrationTime:max(0,t-goalTime)}
  }
 }
 // Angular easing uses only the recorded presentation poses, never the AI.
 // A segment cut must not bleed into the approach to a kick-off.
 for(const n of ids){
  const cut=Math.round(restartTime*hz),source=frames.map(f=>f.p[n]);
  const rot=source.map(p=>p.yaw),gaze=source.map(p=>p.look);
  for(let j=0;j<=endTick;j++){
   if((j&255)===0)yield;
   const lo=j<cut?0:cut,hi=j<cut?cut-1:endTick;
   const p=source[j],at=i=>clamp(j+i,lo,hi);
   let y=0,g=0;
   for(let i=-9;i<=9;i++){
    const w=(10-abs(i))*.01;
    y+=w*rot[at(i)];g+=w*gaze[at(i)]
   }
   p.yaw=y;p.look=g;
   const running=clamp(p.speed/5);
   p.bank=n%100===1?0:running*clamp((rot[at(9)]-rot[at(-7)])*.78,-1,1);
   p.brake=n%100===1?0:clamp((source[at(-6)].speed-source[at(11)].speed)/5.5,-1,1)
  }
 }
 // Lock each stance to its own pitch-space contact. Resolve it once on the
 // sampled track, independent of playback speed, seeks and camera order.
 const cut=Math.round(restartTime*hz);
 for(const n of ids)for(const s of [-1,1]){
  let anchor=null;
  for(let j=0;j<frames.length;j++){
   if((j&511)===0)yield;
   const p=frames[j].p[n],phase=p.phase+(s>0?.5:0),cycle=Math.floor(phase);
   const u=phase-cycle,run=clamp(p.speed/6.8),support=.58-.35*run;
   if(j===cut)anchor=null;
   if(u>support||p.speed<.85)continue;
   if(!anchor||anchor.cycle!==cycle){
    // A runner can brake, turn or accelerate during this stance. Use the
    // actual two ends of support, not the predicted phase at take-off.
    const offset=s>0?.5:0,first=j;
    let last=j;
    const limit=j<cut?cut:frames.length;
    while(last+1<limit){
     const q=frames[last+1].p[n];
     if(q.phase+offset-cycle>.58-.35*clamp(q.speed/6.8)||q.speed<.85)break;
     last++
    }
    const a=frames[first].p[n],b=frames[last].p[n],yaw=(a.yaw+b.yaw)/2;
    const x=(a.x+b.x)*.5+s*.107*cos(yaw),z=(a.z+b.z)*.5-s*.107*sin(yaw);
    anchor={cycle,x,z,yaw}
   }
   // Blend only on heel strike and toe-off. The shoe must stay fixed in
   // world space across the weight-bearing phase, including a side step.
   const w=smooth((p.speed-.85)/.62)*smooth(u/.029)*smooth((support-u)/.034);
   const dx=anchor.x-p.x,dz=anchor.z-p.z;
   const a=dx*cos(p.yaw)-dz*sin(p.yaw),b=dx*sin(p.yaw)+dz*cos(p.yaw);
   p[s<0?'leftPlant':'rightPlant']={x:clamp(a,-.42,.42),z:clamp(b,-.48,.48),turn:clamp(angle(p.yaw,anchor.yaw,1)-p.yaw,-.42,.42),weight:w}
  }
 }
 const held=k=>[k.x-k.saveZ,k.saveY,k.z];
 // Contact keyframes use exactly the same sub-frame as the rendered skeleton.
 const actor=(n,t)=>{
  const q=tick(t),j=Math.floor(q),a=frames[j].p[n],b=frames[min(j+1,endTick)].p[n];
  const u=frames[min(j+1,endTick)].t===restartTime?0:q-j;
  return {x:mix(a.x,b.x,u),z:mix(a.z,b.z,u),yaw:mix(a.yaw,b.yaw,u),saveZ:mix(a.saveZ,b.saveZ,u),saveY:mix(a.saveY,b.saveY,u)}
 };
 for(const p of parts){
  if(p.carry)continue;
  const body=actor(p.a.actor,p.hit),tr=p.trap;
  let start=boot(body,.615);
  if(p.air){
   const inbound=p.a.samples.slice(0,p.meet+1).map(f=>[...orient(f.ball),max(.112,f.ball[2])]);
   const b=inbound.at(-1),n=p.a.actor;
   const size=bodyScale(n);
   // Never fabricate a strike on an aerial duel that the engine marked missed.
   start=p.header?[body.x+.338*sin(body.yaw),1.846*size,body.z+.338*cos(body.yaw)]:[b[0],b[2],b[1]];
   const incoming=arc(p.header?[[inbound[0][0],inbound[0][2],inbound[0][1]],start]:inbound.map(([x,z,y])=>[x,y,z]));
   p.arrival=u=>{const point=incoming.at(u);if(p.header)point[1]+=.28*sin(PI*u);return point}
  }
  const end=p.recovery?boot(actor(p.recovery.id,p.end),.47,p.recovery.side):p.shoot?(goal?goalPoint:caught?held(actor(keeper,p.end)):[p.dest[0],max(.112,p.dest[2]),p.dest[1]]):boot(actor(tr.id,p.end),.47,tr.side);
  if(p.recovery)p.recovery.point=end;
  if(p.shoot&&ownGoal){
   const points=[start];
   for(const [x,z,y] of p.curve){
    if(x>=105)break;
    if(points.length===1&&hypot(x-start[0],z-start[2])<.95)continue;
    points.push([x,max(.112,y),z])
   }
   points.push(end);
   const travel=arc(points);
   p.flight=u=>travel.at(u+.1*u*(1-u));
   continue
  }
  if(p.shoot&&!goal&&!caught){
   // Re-anchor once at the boot. Retain all later sampled deflections.
   const points=p.curve.map(q=>[q[0],max(.112,q[2]),q[1]]);
   if(p.block){
    const q=p.block,defender=actor(q.id,q.time),s=bodyScale(q.id);
    const reach=.13*s+.112;
    const contact=q.point=q.limb==='foot'?boot(defender,.545,q.side):
     [defender.x+reach*sin(defender.yaw),1.174*s,defender.z+reach*cos(defender.yaw)];
    const cut=(q.time-p.hit)/(p.end-p.hit);
    p.flight=u=>{
     const first=u<=cut,w=first?u/cut:(u-cut)/(1-cut);
     const v=first?lerp(start,contact,w):lerp(contact,end,w+.18*w*(1-w));
     if(!first&&q.limb==='chest'&&!p.recovery){
      // A chest deflection falls to the turf, then takes one small bounce.
      const t=w*(p.end-q.time),fall=(Math.sqrt(.72**2+19.62*(contact[1]-.112))-.72)/9.81;
      v[1]=t<fall?contact[1]-.72*t-4.905*t*t:.112+.074*sin(PI*clamp((t-fall)/.24))
     }else v[1]+=(first?(p.header?.1:.035):.17)*sin(PI*w);
     return v
    };
    continue
   }
   if(result==='parried'){
    // Deflect at the actual keeper pose instead of bending past a stationary keeper.
    // Preserve the engine's touch, second-ball destination and possession outcome.
    const contact=u=>held(actor(keeper,mix(p.hit,p.end,u)));
    const segment=(a,b)=>hypot(...a.map((v,j)=>v-b[j]));
    let cut=.64;
    for(let j=0;j<6;j++){
     const g=contact(cut),inbound=segment(start,g)/21,rebound=segment(g,end)/12;
     cut=clamp(inbound/max(.01,inbound+rebound),.12,p.recovery?.id===keeper?1-.43/(p.end-p.hit):.92)
    }
    const g=contact(cut);
    p.parry=mix(p.hit,p.end,cut);
    for(const f of frames){
     const dt=f.t-p.parry,arm=f.p[keeper];
     arm.punch=smooth((dt+.27)/.21)*smooth((.23-dt)/.18)
    }
    p.flight=u=>{
     const incoming=u<=cut,s=incoming?u/cut:(u-cut)/(1-cut);
     const v=incoming?lerp(start,g,s):lerp(g,end,s+.16*s*(1-s));
     if(!incoming&&p.recovery?.id===keeper){
      // Drop the parry in front of the keeper before gathering at the boot.
      v[0]-=.54*sin(PI*s);v[1]=mix(g[1],.114,min(1,(s/.76)**2))+.074*sin(PI*clamp((s-.76)/.24))
     }else v[1]+=(incoming?.19:.32)*sin(PI*s);
     return v
    };
    continue
   }
   // Preserve which side of the goal the ball exited. Give a ball skimming
   // the upright its physical radius and continue the flight outside the frame.
   if(result==='out'&&end[0]>104.85&&abs(end[2]-34)>3.5&&end[1]<2.6){
    const side=Math.sign(end[2]-34),margin=3.66+.064+.112+.036;
    for(const q of [...points,end]){
     const w=smooth((q[0]-103.1)/1.72);
     q[2]=34+side*mix(side*(q[2]-34),max(margin,side*(q[2]-34)),w)
    }
   }
   const path=[start,...points.slice(1,-1),end];
   // Early samples can still be at the shooter's centre. Do not wind back
   // from the striking foot to that spot before the ball accelerates.
   if(!p.air&&path.length>2){
    const vx=sin(p.strike.yaw),vz=cos(p.strike.yaw);
    while(path.length>2&&hypot(path[1][0]-start[0],path[1][2]-start[2])<1.05&&
     (path[1][0]-start[0])*vx+(path[1][2]-start[2])*vz<0)path.splice(1,1)
   }
   const route=arc(path);
   const bounce=result==='blocked'||result==='parried';
   p.flight=u=>route.at(u+(bounce?.27:.12)*u*(1-u));
   continue
  }
  const curve=arc(p.curve);
  p.flight=u=>{
   const w=u+(p.shoot?.04:.124)*u*(1-u),q=curve.at(w),v=lerp(start,end,w);
   v[0]+=q[0]-mix(p.src[0],p.dest[0],w);
   v[2]+=q[1]-mix(p.src[1],p.dest[1],w);
   v[1]=max(.112,v[1]+1*(q[2]-mix(p.src[2],p.dest[2],w)));
   return v
  }
 }
 function ballAt(t,players){
  const p=choose(t);
  if(t>=goalTime&&t<restartTime){
   if(p.recovery)return boot(players[p.recovery.id],.47,p.recovery.side);
   if(!goal)return caught?held(players[keeper]):attack.flight(1);
   const d=t-goalTime;
   const depth=d<.126?d*18.5:2.331-1.12*(1-Math.exp(-(d-.126)*4.1));
   const fall=Math.sqrt((goalPoint[1]-.111)/4.9);
   return [105+depth,.111+max(0,goalPoint[1]-.111-4.9*d*d)+max(0,sin(max(0,d-fall)*12))*.13*clamp(1-(d-fall)*2),goalPoint[2]-diveSign*min(.69,max(0,d-.126)*1.5)]
  }
  if(p.air&&t<p.hit)return p.arrival(clamp((t-p.st)/(p.hit-p.st)));
  if(p.reset&&t>=p.end)return boot(players[p.a.next],.47,p.trap.side);
  if(!p.carry&&t>=p.hit)return p.flight(clamp((t-p.hit)/(p.end-p.hit)));
  const prev=parts[parts.indexOf(p)-1],a=players[p.a.actor];
  if(!p.carry){
   if(p.reset||!prev)return p.flight(0);
   const st=prev.carry?boot(actor(p.a.actor,p.st),.615):prev.flight(1);
   return lerp(st,p.flight(0),smooth((t-p.st)/(p.hit-p.st)))
  }
  // A push is faster through the first half of the stride, followed by roll-out.
  const u=(a.phase+.04)%1,travel=clamp((a.speed-1.6)/6);
  const cycle=(1-cos(2*PI*(u+.092*sin(PI*u))))*.5;
  const dr=boot(a,.676+(.145+.355*travel)*cycle);
  dr[1]+=(.02+.046*travel)*cycle;
  const d=prev&&!prev.carry?.47:.615;
  return lerp(boot(a,mix(d,.615,smooth((t-p.st)/.25))),dr,smooth((t-p.runStart)/.29)*smooth((p.runEnd-t)/.33))
 }
 const channels=['x','z','bank','brake','yaw','look','phase','speed','ready','dive','cheer','dribble','recovery','celebrationTime','hold','punch','saveZ','saveY','backstep'];
 function sample(t){
  t=clamp(t,0,stop);const q=tick(t),j=Math.floor(q),a=frames[j],b=frames[min(j+1,endTick)],p={};
  const u=b.t===restartTime?0:q-j;
  for(const n of ids){
   const x=a.p[n],y=b.p[n],v=p[n]={scorer:n===hero,hit:x.hit,trap:x.trap,block:x.block,diveSign,retreat:x.retreat};
   for(const k of channels)v[k]=mix(x[k],y[k],u);
   for(const key of ['leftPlant','rightPlant']){
    const c=x[key],d=y[key];if(!c&&!d)continue;
    const lo=c||d,hi=d||c;
    v[key]={x:mix(lo.x,hi.x,u),z:mix(lo.z,hi.z,u),turn:mix(lo.turn,hi.turn,u),weight:mix(c?.weight||0,d?.weight||0,u)}
   }
  }
  const part=choose(t),act=part.a,focus=part.trap&&t>mix(part.hit,part.end,
     .44-.30*smooth(((part.src[1]-34)*view-12)/11)+.22*smooth(((part.dest[1]-34)*view-15)/12))?act.next:act.actor;
  const selected=part.recovery&&t>=part.recovery.time?part.recovery.id:focus;
  return {t,p,ball:ballAt(t,p),focus:selected,energy:act.stamina[selected]||95,clip}
 }
 const previous=parts[parts.indexOf(attack)-1];
 const start=previous?.carry?max(.01,shotTime-1.45):max(.01,attack.st-.18);
 const chapters=[
  {name:'现场转播',from:0,to:goalTime+1,rate:1,index:0},
  {name:'进球庆祝',from:goalTime+1,to:restartTime-.02,rate:1,index:1},
  {name:'回放 · 禁区侧面',from:start,to:goalTime+.69,rate:.65,index:2},
  {name:'回放 · 射手身后',from:max(start,shotTime-1.13),to:goalTime+.59,rate:.58,index:3},
  {name:'回放 · 球门后方',from:max(.01,shotTime-.67),to:goalTime+.7,rate:.49,index:4},
  {name:'中圈开球',from:restartTime,to:stop,rate:1,index:5}
 ].filter(c=>c.index===1?goal&&!ownGoal:c.index===5?resetPresent:true);
 let duration=0;
 for(let c of chapters){c.start=duration;duration+=(c.to-c.from)/c.rate;c.end=duration}
 function moment(time){
  const c=chapters.find(c=>time<c.end)||chapters.at(-1);
  return {...sample(c.from+(clamp(time,c.start,c.end)-c.start)*c.rate),index:c.index,chapter:c,clock:time}
 }
 const clip={block:attack.block,recovery:attack.recovery,ownGoal,parry:attack.parry,aerial:attack.air,header:attack.header,result,caught,scoring,chapters,sample,moment,duration,names,ids,title:record.title,seed:record.seed,view,wing,chase,goal,hero,keeper,goalPoint,goalTime,restartTime,shotTime,before,after,finish,minute,stop,hits,traps};
 return clip
}

// Preserve match time across camera cuts, even when their playback rates differ.
export function matchAngle(clip,clock,target){
 const origin=clip.chapters.find(c=>clock<c.end)||clip.chapters.at(-1);
 const t=origin.from+clamp(clock-origin.start,0,origin.end-origin.start)*origin.rate;
 const common=c=>c.index===0||c.index>=2&&c.index<=4;
 if(common(origin)&&common(target)&&t>=target.from&&t<target.to)
  return target.start+(t-target.from)/target.rate;
 return target.start+.15
}
