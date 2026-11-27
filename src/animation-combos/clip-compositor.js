// Compose complete approved action frames. Decisions and outcomes are supplied
// by the storyboard; this module only places those frames on one pitch.
import {sampleAtomicClip,atomicDuration} from '../animation-atomic/clip-runtime.js';
import {drawAtomicFigure,drawKickCue,drawSlideTrail,drawPitchDepth,drawKeeperImpact} from '../animation-atomic/clip-renderer.js';
import {drawLegacyFigure} from '../animation-atomic/legacy-basic.js';
import {directionChoices} from '../animation-atomic/direction-variants.js';
import {sampleFootballPose} from '../game/football-actions.js';
import {FIGURE_RADIUS} from '../animation-atomic/player-figure.js';
import {project,drawProjectedPitch} from '../animation-atomic/pitch-camera.js';

const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const lerp=(a,b,q)=>a+(b-a)*q;
const near=(a,b)=>Math.hypot((a?.x||0)-(b?.x||0),(a?.y||0)-(b?.y||0));
const roleSide=r=>['d','e'].includes(r)?1:0;
const roleColor=r=>r==='g'?'#f5c518':roleSide(r)?'#e53935':'#1e6fff';
const roleNumber={a:9,b:11,c:7,d:4,e:6,g:1};
const still=sampleFootballPose('mark_run',0);
const pad=(p,z=0)=>({x:p?.x||0,y:p?.y||0,z:p?.z??z});
const trackCache=new Map();
const planCache=new Map();
const exactClipTrials={K08:{startX:35.921052631578945},K09:{startX:46.973684210526315}};

function sample(action,outcome,q,direction){return sampleAtomicClip(action,outcome,clamp(q),direction);}
function rawTracks(frame){
 if(frame.legacy)return (frame.actors||[]).map((person,i)=>({id:`legacy${i}`,point:person,pose:person.pose,legacy:true,side:person.color==='#e53935'?1:0,keeper:person.color==='#f5c518',keeperHands:person.keeperHands,dir:person.dir||1}));
 return [
  frame.actor&&{id:'actor',point:frame.actor,pose:frame.actorPose,side:frame.actorGoalkeeper?0:0,keeper:!!frame.actorGoalkeeper,direction:frame.target||{x:1,y:0}},
  frame.defender&&{id:'defender',point:frame.defender,pose:frame.defenderPose,side:1,direction:frame.defenderDirection||{x:-1,y:0},sliding:frame.slideDefender},
  ...(frame.extras||[]).map((person,i)=>({id:`extra${i}`,point:person.point,pose:person.pose,side:person.side||0,direction:person.direction||{x:1,y:0},keeper:!!person.goalkeeper})),
 ].filter(Boolean);
}
function directionKey(action,outcome,from,to){
 const dx=(to?.x||0)-(from?.x||0),dy=(to?.y||0)-(from?.y||0);
 if(action==='cross')return dy>0?'upper':'lower';
 const goal=['shoot','block','header','volley','keeperHands'].includes(action)||action==='oneTouch'&&outcome==='shot';
 if(goal)return dy<-5?'top':dy>5?'bottom':'straight';
 const angle=Math.atan2(dy,dx||1e-9),octant=Math.round(angle/(Math.PI/4));
 return ['E','SE','S','SW','W','NW','N','NE'][(octant+8)%8];
}
function nearestRole(roles,positions,point,used=new Set()){
 return roles.filter(r=>positions[r]&&!used.has(r)).sort((a,b)=>near(positions[a],point)-near(positions[b],point))[0]||null;
}
function assignTracks(beat,mid,starts,ends,startBall,endBall){
 const tracks=rawTracks(mid),byId=new Map(tracks.map(t=>[t.id,t])),used=new Set(),mapping=new Map();
 const ids=mid.legacy?{actor:'legacy0',defender:'legacy1',receiver:'legacy1',interceptor:'legacy2'}:{actor:'actor',defender:'defender',receiver:'extra0',interceptor:'defender'};
 const put=(id,role)=>{if(id&&role&&byId.has(id)&&!used.has(role)){mapping.set(id,role);used.add(role);}};
 const blue=Object.keys(starts).filter(r=>roleSide(r)===0&&r!=='g');
 const red=Object.keys(starts).filter(r=>roleSide(r)===1);
 const focus=beat.focus;
 const holder=beat.ballOwner||nearestRole(blue,starts,startBall);
 const defensive=roleSide(focus)===1&&['press','intercept','block','slide','poke'].includes(beat.action);
 if(beat.action==='poke'&&beat.outcome==='win'){
  // In the approved poke clip the defender makes the winning touch. A
  // counterattack may assign that winning touch to either team.
  put(ids.defender,focus);
  put(ids.actor,nearestRole(roleSide(focus)===1?blue:red,starts,startBall,used));
 }else if(beat.action==='looseBall'){
  const chosenBlue=beat.outcome==='blue'&&roleSide(focus)===0?focus:nearestRole(blue,ends,endBall);
  const chosenRed=beat.outcome==='red'&&roleSide(focus)===1?focus:nearestRole(red,ends,endBall);
  put(ids.actor,chosenBlue);put(ids.defender,chosenRed);
 }else if(beat.action==='header'){
  put(ids.actor,roleSide(focus)===0?focus:nearestRole(blue,starts,startBall));
  put(ids.defender,roleSide(focus)===1?focus:nearestRole(red,starts,startBall));
 }else if(defensive){
  put(ids.defender,focus);put(ids.actor,holder);
 }else{
  put(ids.actor,focus);
  if(beat.action==='shoot'&&beat.outcome==='saved')put(ids.defender,'g');
  else if(beat.action==='shoot'&&beat.outcome==='blocked')put(ids.defender,nearestRole(red,starts,endBall,used));
  else if(beat.action==='pass'){
   put(ids.receiver,nearestRole(roleSide(focus)===0?blue:red,ends,endBall,used));
   if(beat.outcome==='intercepted')put(ids.interceptor,nearestRole(roleSide(focus)===0?red:blue,ends,endBall,used));
  }else if(['cross','loftPass'].includes(beat.action))put(ids.receiver,nearestRole(blue,ends,endBall,used));
  else if(byId.has(ids.defender))put(ids.defender,nearestRole(red,starts,startBall,used));
 }
 for(const track of tracks){
  if(mapping.has(track.id))continue;
  const candidates=track.keeper?['g']:track.side===1?red:blue;
  put(track.id,nearestRole(candidates,starts,track.point,used));
 }
 return mapping;
}
function mapPoint(point,rawStart,rawEnd,toStart,toEnd,q){
 const a=pad(rawStart),b=pad(rawEnd),p=pad(point),s=pad(toStart),e=pad(toEnd);
 const ux=b.x-a.x,uy=b.y-a.y,denom=ux*ux+uy*uy,tx=e.x-s.x,ty=e.y-s.y;
 if(denom<.25)return {x:lerp(s.x,e.x,smooth(q))+clamp(p.x-a.x,-1.2,1.2),y:lerp(s.y,e.y,smooth(q))+clamp(p.y-a.y,-1.2,1.2),z:p.z};
 const vx=p.x-a.x,vy=p.y-a.y,along=(vx*ux+vy*uy)/denom,side=(ux*vy-uy*vx)/denom;
 const offset=clamp(side*Math.hypot(tx,ty),-2.2,2.2),length=Math.hypot(tx,ty)||1;
 return {x:s.x+along*tx-offset*ty/length,y:s.y+along*ty+offset*tx/length,z:p.z};
}
function mapBall(point,rawStart,rawEnd,toStart,toEnd,q){
 const result=mapPoint(point,rawStart,rawEnd,toStart,toEnd,q);
 const startCorrection=(toStart?.z||0)-(rawStart?.z||0),endCorrection=(toEnd?.z||0)-(rawEnd?.z||0);
 result.z=(point?.z||0)+lerp(startCorrection,endCorrection,clamp(q));
 return result;
}
function controlledBall(beat,plan,frame,people,starts,startBall,q){
 if(beat.mode!=='carry')return null;
 const owner=beat.ballOwner||beat.focus,person=people.get(owner);
 if(!person||!starts[owner]||!beat.actors[owner])return null;
 let clips=[plan.first,frame,plan.last],roleTrack=clip=>rawTracks(clip).find(track=>plan.mapping.get(track.id)===owner);
 const performer=beat.performers?.[owner],performerAction=typeof performer==='string'?performer:performer?.action;
 if(performerAction==='carry'){
  const key=directionKey('carry','kept',starts[owner],beat.actors[owner]);
  clips=[sample('carry','kept',0,key),sample('carry','kept',q,key),sample('carry','kept',1,key)];
  roleTrack=clip=>rawTracks(clip)[0];
 }else if(!(['carry','feint','jumpSlide','rainbow'].includes(beat.action)&&beat.outcome==='kept'||beat.action==='leadReceive'&&['forward','side'].includes(beat.outcome)))return null;
 const [first,current,last]=clips,track=roleTrack(current),a=roleTrack(first),b=roleTrack(last);
 if(!track?.point||!a?.point||!b?.point||!current.ball||!first.ball||!last.ball)return null;
 const difference=(ball,player)=>({x:ball.x-player.x,y:ball.y-player.y,z:(ball.z||0)-(player.z||0)});
 const raw=difference(current.ball,track.point),begin=difference(first.ball,a.point),end=difference(last.ball,b.point);
 const targetBegin=difference(startBall,starts[owner]),targetEnd=difference(beat.ball,beat.actors[owner]);
 const blend=smooth(q),correct=(axis)=>lerp(targetBegin[axis]-begin[axis],targetEnd[axis]-end[axis],blend);
 return {x:person.point.x+raw.x+correct('x'),y:person.point.y+raw.y+correct('y'),z:Math.max(0,(person.point.z||0)+raw.z+correct('z'))};
}
function beatPlan(combo,beat,index,starts,startBall){
 const ends=beat.actors,endBall=beat.ball,aim=['pass','shoot','cross','loftPass','clearance','oneTouch','header','volley'].includes(beat.action)?endBall:ends[beat.focus]||startBall;
 const source=starts[beat.focus]||startBall,direction=directionKey(beat.action,beat.outcome,source,aim);
 const key=`${combo.id}/${index}/${beat.action}/${beat.outcome}/${beat.clipFrom||0}/${beat.focus}/${startBall.x}/${startBall.y}/${startBall.z||0}/${endBall.x}/${endBall.y}/${endBall.z||0}/${source.x}/${source.y}/${direction}`;
 if(planCache.has(key))return planCache.get(key);
 const from=beat.clipFrom||0,first=sample(beat.action,beat.outcome,from,direction),last=sample(beat.action,beat.outcome,1,direction),middle=sample(beat.action,beat.outcome,(from+1)/2,direction);
 const mapping=assignTracks(beat,middle,starts,ends,startBall,endBall);
 const a=new Map(rawTracks(first).map(t=>[t.id,t])),b=new Map(rawTracks(last).map(t=>[t.id,t]));
 const plan={direction,first,last,mapping,trackStart:a,trackEnd:b,starts,ends,startBall,endBall};
 planCache.set(key,plan);return plan;
}
function trackForRole(role,action,outcome,q,starts,ends){
 const from=starts[role],to=ends[role],key=directionKey(action,outcome,from,to);
 const cacheKey=`${action}/${outcome}/${key}`;
 if(!trackCache.has(cacheKey))trackCache.set(cacheKey,{first:rawTracks(sample(action,outcome,0,key))[0],last:rawTracks(sample(action,outcome,1,key))[0]});
 const endpoints=trackCache.get(cacheKey),frame=sample(action,outcome,q,key),track=rawTracks(frame)[0];
 return {point:mapPoint(track.point,endpoints.first.point,endpoints.last.point,from,to,q),pose:track.pose,legacy:track.legacy,direction:track.direction||{x:to.x-from.x,y:to.y-from.y},dir:track.dir||1};
}
function sampleExactClipTrial(combo,steps,t){
 const firstBeat=steps[0],firstStart=sample(firstBeat.action,firstBeat.outcome,0,'E');
 const firstActor=rawTracks(firstStart).find(track=>track.id==='actor');
 const firstShift={x:exactClipTrials[combo.id].startX-firstActor.point.x,y:34-firstActor.point.y};
 const translate=(point,shift)=>point&&({x:point.x+shift.x,y:point.y+shift.y,z:point.z||0});
 const firstEnd=sample(firstBeat.action,firstBeat.outcome,1,'E');
 const firstEndActor=rawTracks(firstEnd).find(track=>track.id==='actor');
 const lastDefender=rawTracks(firstEnd).find(track=>track.id==='defender');
 const firstEndPoint=translate(firstEndActor.point,firstShift);
 const secondStart=steps[1]&&sample(steps[1].action,steps[1].outcome,0,'E');
 const secondActor=secondStart&&rawTracks(secondStart).find(track=>track.id==='legacy0');
 const secondReceiver=secondStart&&rawTracks(secondStart).find(track=>track.id==='legacy1');
 const secondShift=secondActor?{x:firstEndPoint.x-secondActor.point.x,y:firstEndPoint.y-secondActor.point.y}:null;
 const waitingReceiver=secondReceiver&&translate(secondReceiver.point,secondShift);
 let index=0,elapsed=0;
 for(let i=0;i<steps.length-1;i++){if(t>elapsed+steps[i].seconds){elapsed+=steps[i].seconds;index=i+1;}else break;}
 const beat=steps[index],q=clamp((t-elapsed)/beat.seconds),raw=sample(beat.action,beat.outcome,q,'E');
 const shift=index?secondShift:firstShift,people=[];
 for(const track of rawTracks(raw)){
  const role=index?({legacy0:'a',legacy1:'b'}[track.id]):({actor:'a',defender:'d'}[track.id]);
  if(!role)continue;
  people.push({role,point:translate(track.point,shift),pose:track.pose,legacy:track.legacy,dir:track.dir||1,direction:track.direction||{x:1,y:0},sliding:track.sliding||0,keeper:false,keeperHands:track.keeperHands});
 }
 if(index&&lastDefender)people.push({role:'d',point:translate(lastDefender.point,firstShift),pose:still,legacy:false,direction:{x:-1,y:0},sliding:0,keeper:false});
 if(!index&&waitingReceiver)people.push({role:'b',point:waitingReceiver,pose:still,legacy:false,direction:{x:-1,y:0},sliding:0,keeper:false});
 const ball=translate(raw.ball,shift),cue=raw.kickCue?{...raw.kickCue,point:translate(raw.kickCue.point,shift)}:null;
 const trail=raw.slideTrail?{...raw.slideTrail,point:translate(raw.slideTrail.point,shift)}:null;
 return {index,at:q,beat,actors:Object.fromEntries(people.map(person=>[person.role,person.point])),people,ball,controlledOwner:beat.mode==='carry'?'a':null,kickCue:cue,slideTrail:trail,keeperMotion:null};
}
export function sampleComboScene(combo,steps,t){
 if(exactClipTrials[combo.id])return sampleExactClipTrial(combo,steps,t);
 let elapsed=0,starts=combo.start,startBall=combo.ball;
 for(let index=0;index<steps.length;index++){
  const beat=steps[index],lastBeat=index===steps.length-1;
  if(t<=elapsed+beat.seconds||lastBeat){
   const q=clamp((t-elapsed)/beat.seconds),plan=beatPlan(combo,beat,index,starts,startBall);
   const frame=sample(beat.action,beat.outcome,(beat.clipFrom||0)+(1-(beat.clipFrom||0))*q,plan.direction),tracks=rawTracks(frame),people=new Map();
   for(const track of tracks){
    const role=plan.mapping.get(track.id);if(!role)continue;
    const from=plan.trackStart.get(track.id)?.point||track.point,to=plan.trackEnd.get(track.id)?.point||track.point;
    const point=mapPoint(track.point,from,to,starts[role],beat.actors[role]||starts[role],q);
    people.set(role,{role,point,pose:track.pose,legacy:track.legacy,dir:track.dir||1,direction:track.direction||{x:(beat.actors[role]?.x||point.x)-starts[role].x,y:(beat.actors[role]?.y||point.y)-starts[role].y},sliding:track.sliding||0,keeper:role==='g'||track.keeper,keeperHands:track.keeperHands});
   }
   for(const [role,from] of Object.entries(starts)){
    if(people.has(role))continue;
    const to=beat.actors[role]||from,moving=near(from,to)>.35;
    const motion=moving&&role!=='g'?trackForRole(role,'run','kept',q,starts,beat.actors):null;
    people.set(role,{role,point:motion?.point||from,pose:motion?.pose||still,legacy:!!motion?.legacy,dir:motion?.dir||1,direction:motion?.direction||{x:roleSide(role)?-1:1,y:0},sliding:0,keeper:role==='g'});
   }
   // A runner may start with the pass or only after the passer's contact.
   // The ball still follows the single preselected pass clip; this only
   // schedules an existing action for another participant on the same beat.
   for(const [role,rawSpec] of Object.entries(beat.performers||{})){
    const current=people.get(role),from=starts[role],to=beat.actors[role];
    if(!current||!from||!to)continue;
    const spec=typeof rawSpec==='string'?{action:rawSpec}:rawSpec;
    const begin=clamp(spec.start??0),finish=clamp(spec.end??1);
    if(finish<=begin)continue;
    if(q<begin){current.point=from;continue;}
    if(q>finish){current.point=to;continue;}
    const u=clamp((q-begin)/(finish-begin));
    const motion=trackForRole(role,spec.action,spec.outcome||'kept',u,starts,beat.actors);
    current.point=motion.point;current.pose=motion.pose;current.legacy=motion.legacy;
    current.direction=motion.direction;current.dir=motion.dir;
   }
   // A keeper who is not part of the shooting clip still uses the approved
   // save clip when the preselected ball result stops at the goalmouth.
   if(people.has('g')&&!rawTracks(frame).some(track=>plan.mapping.get(track.id)==='g')&&['shoot','oneTouch'].includes(beat.action)&&beat.ball.x<104){
    const from=starts.g,to=beat.actors.g||from,key=directionKey('keeperHands','save',from,startBall);
    const first=rawTracks(sample('keeperHands','save',0,key))[0],end=rawTracks(sample('keeperHands','save',1,key))[0],currentFrame=sample('keeperHands','save',q,key),current=rawTracks(currentFrame)[0];
    people.set('g',{role:'g',point:mapPoint(current.point,first.point,end.point,from,to,q),pose:current.pose,legacy:false,direction:current.direction,sliding:0,keeper:true,keeperHands:currentFrame.actorHands,keeperMotion:currentFrame.keeperMotion});
   }
   const attached=beat.mode==='hold'?null:controlledBall(beat,plan,frame,people,starts,startBall,q);
   const ball=beat.mode==='hold'?pad(startBall):attached||mapBall(frame.ball,plan.first.ball,plan.last.ball,startBall,beat.ball,q);
   const cue=frame.kickCue?{...frame.kickCue,point:mapBall(frame.kickCue.point,plan.first.ball,plan.last.ball,startBall,beat.ball,q)}:null;
   let trail=null;if(frame.slideTrail){const defender=tracks.find(x=>x.id===(frame.legacy?'legacy1':'defender')),role=defender&&plan.mapping.get(defender.id);if(role)trail={...frame.slideTrail,point:people.get(role)?.point||frame.slideTrail.point};}
   const keeperMotion=frame.keeperMotion?{...frame.keeperMotion,target:mapBall(frame.keeperMotion.target,plan.first.ball,plan.last.ball,startBall,beat.ball,q)}:people.get('g')?.keeperMotion||null;
   return {index,at:q,beat,actors:Object.fromEntries([...people].map(([role,p])=>[role,p.point])),people:[...people.values()],ball,controlledOwner:attached?(beat.ballOwner||beat.focus):null,kickCue:cue,slideTrail:trail,keeperMotion};
  }
  elapsed+=beat.seconds;starts=beat.actors;startBall=beat.mode==='hold'?startBall:beat.ball;
 }
}

export function drawComboScene(combo,steps,t,canvas){
 const ctx=canvas.getContext('2d'),scene=sampleComboScene(combo,steps,t);
 ctx.setTransform(2,0,0,2,0,0);drawProjectedPitch(ctx);drawSlideTrail(ctx,scene.slideTrail);
 drawPitchDepth(ctx,scene.people,scene.ball,person=>{
  const side=roleSide(person.role),number=roleNumber[person.role];
  if(person.legacy){const p=project(person.point.x,person.point.y);drawLegacyFigure(ctx,p.x,p.y,FIGURE_RADIUS*p.s,person.pose,person.dir,number,roleColor(person.role),1,person.keeperHands||null);}
  else drawAtomicFigure(ctx,person.point,person.pose,side,number,person.direction,person.keeper,person.sliding,person.keeperHands,person.keeperMotion);
 },scene.people.find(person=>person.role===scene.controlledOwner));
 drawKickCue(ctx,scene.kickCue);drawKeeperImpact(ctx,scene.keeperMotion);
 return scene;
}
