import {match,tick} from './rules.mjs';
import {DT,wrap,clamp,len,advance,dir,target} from './world.mjs';
// Ball positions are floats. Each player uses 12 bytes per physics sample,
// with positions resolved to two millimetres. Never quantize AI inputs.
const S=6,P=22,T=Math.PI*2, steps=1/DT;
const labels={touchline:'出边线',behind:'出底线',pass:'传球',clear:'解围',trap:'接球',recover:'控制落点',header:'头球攻门',drive:'带球',shot:'射门',intercept:'拦截',block:'封堵',save:'扑救',catch:'抱球',slide:'铲球',tackle:'上抢',goal:'进球',foul:'犯规',offside:'越位',post:'中柱',poke:'断球',won:'抢断',nod:'争顶',deflect:'折射',loose:'争抢',red:'红牌',yellow:'黄牌',cushion:'停球',setup:'准备开球',complete:'接应'};
const restartNames={penalty:'点球',free:'任意球',throw:'界外球',goalKick:'球门球',kickoff:'中圈开球',corner:'角球'};
export function record(seed,options={},progress){
 const w=match(seed,options),cap=Math.ceil((w.halfSecs*2+140)*steps);
 const motion=new Uint16Array(cap*P*S),balls=new Float32Array(cap*4),info=new Uint16Array(cap*5);
 const ids=w.players.map(p=>p.id),names=Object.fromEntries(w.players.map(p=>[p.id,p.name]));
 let index=0,cursor=0,dead=0,cut=0,walk=null,sent=null,standIn=null;
 do{
  if(w.phase!=='dead')dead=w.t;
  // TV elides the idle middle of long stoppages. The next sample is a hard cut.
  if(w.halfSecs<1200||w.phase!=='dead'||w.t-dead<1||w.t-w.celebrate<3.1||w.log.length>cursor){
   if(index>=cap)throw Error('record capacity');
   if(index&&w.t-balls[(index-1)*4+3]>DT*1.5&&w.cut!==w.t)cut++;
   while(cursor<w.log.length){
    const e=w.log[cursor++];
    // Run post-goal walks on copies: even an unused velocity can change who takes a restart.
    if(e.type==='goal'){
     walk={n:w.n,t:w.t,phase:'dead',players:w.players.map(p=>({...p})),ball:{...w.ball}};
     for(const q of walk.players){
      if(q.out||!q.i)continue;
      if(q.s!==e.team&&q.i%3!==0)target(q,q.x-dir(w,e.team)*(1.7+(q.i%4)*.83),q.z+(34-q.z)*.13,.62+.14*(q.i%5),'reset');
      else if(q.job==='celebrate'&&q.id!==e.id)q.pace=4.9+.28*(q.i%5)
     }
    }
    if(e.type==='red')sent=e.id;
    if(e.type==='emergencyKeeper')standIn=e.id;
    if(e.type==='setup'){walk=null;sent=null;standIn=null}
    e.frame=Math.max(0,index-(e.t<w.t?1:0));e.time=e.frame*DT;
    if(e.type==='setup')cut++
   }
   const b=w.ball;
   let j=index*4;balls[j]=b.x;balls[j+1]=b.y;balls[j+2]=b.z;balls[j+3]=w.t;
   j=index*5;info[j]=cut;info[j+1]=w.own?.id||0;info[j+2]=w.score[0];info[j+3]=w.score[1];info[j+4]=w.half;
   j=index*P*S;
   for(const p of walk?.players??w.players){
    // Red removes a player from play immediately, but keep him in the
    // broadcast during the whistle. Change keeper shirts at the restart.
    const dismissed=p.id===sent;
    motion[j++]=p.out&&!dismissed?65535:Math.round((p.x+2)*500);
    motion[j++]=Math.round((p.z+2)*500);
    motion[j++]=Math.round((wrap(p.yaw)+Math.PI)*10000);
    motion[j++]=Math.round((p.stride%1)*60000);
    motion[j++]=dismissed?0:Math.round(len(p.vx,p.vz)*5000);
    motion[j++]=Math.round(p.energy*10000)+(p.hands>w.t?16384:0)+(((standIn&&dismissed)||(!p.i&&p.id!==standIn))?32768:0)
   }
   index++
  }
  if(w.phase==='end')break;
  if(walk&&w.t-w.celebrate<3.24){walk.ball={...w.ball};advance(walk)}else walk=null;
  tick(w);
  if(progress&&w.n%3000===0)progress(clamp(w.t/(2*w.halfSecs)))
 }while(true);
 return {motion,balls,info,count:index,events:w.log,seed,names,ids,half:w.halfSecs,score:w.score,shapes:options.shapes,stats:w.stats}
}
function upper(events,key,t){
 let a=0,b=events.length;
 while(a<b){const m=(a+b)>>1;if(events[m][key]<=t)a=m+1;else b=m}
 return a
}
const ease=a=>{a=clamp(a);return a*a*(3-2*a)};
const turn=(dx,dz,yaw)=>({x:dx*Math.cos(yaw)-dz*Math.sin(yaw),z:dz*Math.cos(yaw)+dx*Math.sin(yaw)});
export function createTape(rec){
 const {motion:M,balls:B,info:I,count,events,seed,names,ids,half}=rec;
 const duration=(count-1)*DT,by=Object.fromEntries(ids.map(id=>[id,[]]));
 const live=[],markers=[],goals=[],cuts=[];
 let shot;
 for(const e of events){
  e.cut=I[e.frame*5];
  if(e.type==='setup'){cuts.push(e.time);shot=null}
  if(labels[e.type]&&e.id){
   const last=live.at(-1);
   if(e.type==='post'&&last?.cut===e.cut&&last.id===e.id){
    if(last.type==='block'||last.type==='deflect')e.postLabel=last.type==='block'?'封堵后中柱':'折射后中柱';
    if(last.type==='save')e.postLabel='扑救后中柱'
   }
   const detail=e.type==='trap'||e.type==='cushion';
   const keep=last?.id===e.id&&last.cut===e.cut&&e.time-last.time<.39&&
     ['intercept','won','poke','recover','catch','save','block','complete'].includes(last.type);
   if(!detail||!keep)live.push(e)
  }
  if(e.id&&by[e.id])by[e.id].push(e);
  if(e.type==='shot'||e.type==='header'){
    shot={actor:e.id,time:e.time,finish:e.time+.65,goal:false,index:markers.length,cut:e.cut,restart:e.restart};
    markers.push(shot)
  }
  if(e.type==='goal'){
   if(!shot||e.time-shot.time>2.6||e.ownGoal){
    shot={actor:e.id,time:Math.max(0,e.time-.8),index:markers.length,cut:e.cut};markers.push(shot)
   }
   Object.assign(shot,{finish:e.time,goal:true,team:e.team,ownGoal:e.ownGoal,actor:e.id||shot.actor});
   goals.push(shot);shot=null
  }
 }
 // A keeper can react without touching the ball. Read the flight up to its
 // closest pass, stopping at the next touch/cut. Never invent a save or move the ball.
 const misses=new Map(),pressure=new Map();
 const whistles=events.filter(e=>e.type==='foul');
 const listOfSlides=new Set(events.filter(e=>e.type==='slide').map(e=>e.frame));
 // The shooter winds up in view of nearby defenders. A brace is not an interception.
 for(const e of events){
  if(e.type!=='shot'&&e.type!=='clear')continue;
  ids.forEach((id,k)=>{
    if((id>100)===(e.id>100))return;
    const l=(e.frame*P+k)*S;
    if((M[l+5]&32768)||M[l]===65535)return;
    const dx=e.x+2-M[l]/500,dz=e.z+2-M[l+1]/500,d=Math.hypot(dx,dz);
    if(d>1.92)return;
    const local=turn(dx,dz,M[l+2]/10000-Math.PI);
    if(local.z<-.2)return;
    if(!pressure.has(id))pressure.set(id,[]);
    pressure.get(id).push({cut:e.cut,time:e.time,side:local.x<0?-1:1,power:clamp((1.92-d)/1.25)})
  })
 }
 for(const shot of markers){
  const start=Math.round(shot.time*steps),end=Math.min(start+76,count-1);
  const foe=ids.findIndex((id,k)=>(id>100)!==(shot.actor>100)&&(M[(start*P+k)*S+5]&32768)&&M[(start*P+k)*S]!==65535);
  if(foe<0)continue;
  const id=ids[foe];
  let best=6,near;
  for(let i=start+3;i<=end;i++){
   if(I[i*5]!==I[start*5]||I[i*5+1]||B[i*4]<-.45||B[i*4]>105.45)break;
   const l=(i*P+foe)*S,dx=B[i*4]+2-M[l]/500,dz=B[i*4+2]+2-M[l+1]/500;
   if(M[l]===65535)break;
   const d=Math.hypot(dx,dz);
   if(d<best){best=d;near={i,dx,dz,y:B[i*4+1]}}
  }
  if(!near||best<1.1||near.y>3.7||near.i<=start+5)continue;
  const time=near.i*DT;
  if(by[id].some(e=>['dive','catch','save'].includes(e.type)&&e.time>=shot.time-.3&&e.time<time+.48))continue;
  const ref=Math.max(start,near.i-12),yaw=M[(ref*P+foe)*S+2]/10000-Math.PI;
  const lateral=turn(near.dx,near.dz,yaw).x;
  if(Math.abs(lateral)<.45)continue;
  if(!misses.has(id))misses.set(id,[]);
  misses.get(id).push({time,cut:I[near.i*5],start:Math.max(shot.time+.1,time-.34),
    yaw,side:Math.sign(lateral),clearance:best,height:near.y,
   strength:clamp((best-.58)*1.21,.55,.99)*clamp((6-best)/1.8,.18,1)})
 }
 function at(t){
  const a=clamp(t*steps,0,count-1),i=Math.floor(a+1e-7);
  const j=i+1<count&&I[5*i]===I[5*(i+1)]?i+1:i;
  return [i,j,Math.max(0,a-i)]
 }
 // The camera cuts directly to a player with the ball in his hands.
 // Wind up from his chest, then draw the ball behind the crown. End at the
 // unmodified sample of the throw, so the whole flight is still authoritative.
 // The recorded stance can face the flag or the other goal. Derive the
 // striking frame from launch, retaining exactly the recorded release point.
 const starts=new Map();
 for(const e of events){
  let len={kickoff:.52,corner:1.56,free:e.type==='shot'?1.82:1.16,goalKick:2.17,penalty:2.28}[e.restart];
  if(!len||!['pass','shot','clear'].includes(e.type))continue;
  const key=ids.indexOf(e.id),a=Math.min(count-1,e.frame+2)*4;
  const face=Math.atan2(B[a]-e.x,B[a+2]-e.z);
  const corner=e.restart==='corner';
  const foot=corner?(e.z<34?1:-1)*(e.x<52?-1:1):e.id%3===0?1:-1;
  const bend=corner?foot*.21:foot*(e.restart==='penalty'?.18:.12);
  const dx=-Math.sin(face+bend),dz=-Math.cos(face+bend);
  const point={x:foot*.122,z:.562};
  const px=e.x-point.z*Math.sin(face)-point.x*Math.cos(face);
  const pz=e.z-point.z*Math.cos(face)+point.x*Math.sin(face);
  for(let i=0;i<P;i++){
   if(i===key)continue;
   const j=(e.frame*P+i)*S;
   const x=M[j]/500-2-px,z=M[j+1]/500-2-pz;
   const along=dx*x+dz*z;
   if(along>0&&Math.abs(dx*z-dz*x)<.62)len=Math.min(len,Math.max(0,along-.63))
  }
  const next=by[e.id].find(q=>q.cut===e.cut&&q.frame>e.frame);
  const span=Math.max(.145,Math.min(.64,next?next.time-e.time-.03:.64));
  starts.set(e,{px,pz,face,dx,dz,len,bend,point,span})
 }
 // Only animate a wall where the recorded restart actually put defenders in one.
 const calls=new Map();
 // Choose one nearby defender from the whistle frame. Keep that player for
 // the whole cut even when another defender moves closer to the ball.
 for(const e of events){
  if(e.type!=='offside')continue;
  const a=(e.frame*P+ids.indexOf(e.id))*S;
  let best=9;
  ids.forEach((id,k)=>{
   if((id>100)===(e.id>100))return;
   const j=(e.frame*P+k)*S;
   if(M[j]===65535||M[j+5]&32768)return;
   const d=Math.hypot(M[a]-M[j],M[a+1]-M[j+1])/500;
   if(d<best){best=d;calls.set(e,id)}
  })
 }
 const walls=new Map();
 for(const e of starts.keys()){
  if(e.restart!=='free'||e.type!=='shot')continue;
  const dx=(e.x<52.5?0:105)-e.x,dz=34-e.z,d=Math.hypot(dx,dz);
  if(d<9||d>29)continue;
  const line=[];
  ids.forEach((id,k)=>{
   if((id>100)===(e.id>100))return;
   const a=(e.frame*P+k)*S,x=M[a]/500-2-e.x,z=M[a+1]/500-2-e.z;
   if(Math.abs(x-9.3*dx/d)>.25||Math.abs(z-9.3*dz/d)>1.17)return;
   const end=(Math.min(count-1,e.frame+37)*P+k)*S;
   line.push({id,x:x+e.x,z:z+e.z,time:e.time,cut:e.cut,face:Math.atan2(-x,-z),out:M[end+2]/10000-Math.PI})
  });
  if(line.length>=2)for(const wall of line){
   if(!walls.has(wall.id))walls.set(wall.id,[]);
   walls.get(wall.id).push(wall)
  }
 }
 const throws=events.filter(e=>e.type==='pass'&&e.restart==='throw');
 for(const e of throws){
  const a=e.frame*4,b=Math.min(count-1,e.frame+2)*4,near=e.z>34;
  const base=near?Math.PI:0;
  e.throwYaw=base+clamp(wrap(Math.atan2(B[b]-B[a],B[b+2]-B[a+2])-base),-.94,.94)
 }
 // Reconstruct only the recorded woodwork ricochets. The simulation
 // detects the ball crossing the goal plane, while the visible surfaces
 // touch sooner. Both halves of the arc meet on the pitch side of the post.
 const posts=events.filter(e=>e.type==='post').map(e=>{
  const side=e.x<52.5?1:-1,face=side===1?0:105;
  const bar=Math.abs(e.z-34)<3.49&&Math.abs(e.y-2.44)<.39;
  const span=(dir)=>{
   let n=0;
   for(;n<5;n++){
    const i=e.frame+(n+1)*dir;
    if(i<0||i>=count||I[i*5]!==e.cut)break;
    if(events.some(q=>q.frame===i&&q.id&&q.type!=='post'))break
   }
   return n
  };
  const pre=span(-1),post=span(1);
  return {...e,bar,face,side,pre,post}
 });
 function ballAt(t){
  let [i,j,h]=at(t);i*=4;j*=4;
  const delivery=throws[upper(throws,'time',t-1e-7)];
  if(delivery&&delivery.time>=t&&delivery.time-t<.85&&delivery.cut===I[5*i/4]){
   const e=delivery,dt=t-e.time;
   const path=.22*(1-ease((dt+.54)/.22))-.345*ease((dt+.47)/.22)*(1-ease((dt+.19)/.19));
   return [e.x+path*Math.sin(e.throwYaw),1.275+.802*ease((dt+.72)/.39)+(e.y-2.077)*ease((dt+.16)/.16),e.z+path*Math.cos(e.throwYaw)]
  }
  const b=[B[i]+h*(B[j]-B[i]),B[i+1]+h*(B[j+1]-B[i+1]),B[i+2]+h*(B[j+2]-B[i+2])];
  if(posts.length){
   const e=posts[upper(posts,'time',t+.105)-1];
   if(e&&I[5*i/4]===e.cut){
    const d=t-e.time,n=d<0?-e.pre:e.post;
    if(n&&Math.abs(d)<Math.abs(n)*DT){
     const u=Math.abs(d/(n*DT)),edge=(e.frame+n)*4;
     const rad=e.bar?.178:.1765;
     const r=rad+u*(Math.max(rad,e.side*(B[edge]-e.face))-rad);
     b[0]=e.face+e.side*r;
     const k=e.bar?1:2,mid=e.bar?2.44:(e.z<34?30.34:37.66);
     b[k]+=(mid-B[4*e.frame+k])*(1-ease(u))
    }
   }
  }
  return b
 }
 function cutBetween(t,u){return I[5*at(t)[0]]!==I[5*at(u)[0]]}
 function sample(t){
  t=clamp(t,0,duration);
  const [i,j,h]=at(t),a=i*5,cut=I[a],own=I[a+1],ball=ballAt(t),ps={};
  const last=live[upper(live,'time',t+1e-7)-1],goal=goals[upper(goals,'finish',t+1e-7)-1];
  const wh=whistles[upper(whistles,'time',t)-1];
  const cheer=goal&&goal.cut===cut?ease((t-goal.finish)/.45):0;
  const offside=last?.type==='offside'&&last.cut===cut&&t-last.time<1.4?last:null;
  const card=last?.cut===cut&&(last.type==='red'||last.type==='yellow')?last.type:null;
  let focus=card?last.id:own||last?.id;
  const label=last?.postLabel||(last?.type==='setup'?restartNames[last.kind]:labels[last?.type]||'');
  for(let k=0;k<P;k++){
   const id=ids[k],l=(i*P+k)*S,r=M[(j*P+k)*S]===65535?l:(j*P+k)*S;
   if(M[l]===65535)continue;
   const x=(M[l]+(M[r]-M[l])*h)/500-2,z=(M[l+1]+(M[r+1]-M[l+1])*h)/500-2;
   const yaw=M[l+2]/10000-Math.PI+h*wrap((M[r+2]-M[l+2])/10000);
   const phase=(M[l+3]+h*((M[r+3]-M[l+3]+90000)%60000-30000))/60000;
   const speed=(M[l+4]+h*(M[r+4]-M[l+4]))/5000;
   const p=ps[id]={x,z,yaw,speed,phase:phase+1,energy:(M[l+5]&16383)/10000,keeper:!!(M[l+5]&32768),recovery:0,
     look:clamp(wrap(Math.atan2(ball[0]-x,ball[2]-z)-yaw),-.86,.86)};
   const prev=l>=P*S&&I[a-5]===cut?l-P*S:l;
   // Read the same short window for every seek. Never bleed a restart into
   // the preceding step or let an isolated velocity sample snap the shoulders.
   let bank=0,brake=0,wt=0;
   for(let n=-2;n<=3;n++){
    const frame=i+n;
    if(frame<1||frame>=count||I[(frame-1)*5]!==cut||I[frame*5]!==cut)continue;
    const mark=l+n*P*S,before=mark-P*S;
    if(M[mark]===65535||M[before]===65535)continue;
    const gain=Math.max(0,3-Math.abs(n-h));
    bank+=gain*clamp(wrap((M[mark+2]-M[before+2])/10000)*11,-1,1);
    brake+=gain*clamp((M[before+4]-M[mark+4])/940);wt+=gain
   }
   p.bank=bank/Math.max(1,wt)*Math.min(1,speed/4);
   p.brake=brake/Math.max(1,wt);
   if(cheer&&Number(id>100)===goal.team){
    p.scorer=id===goal.actor;p.cheer=cheer*(p.scorer?1:.7);p.celebrationTime=t-goal.finish
   }else if(cheer&&!p.keeper){
    const age=t-goal.finish;
    p.concede=ease((age-.18-(id%5)*.14)/.58)*(1-clamp(speed/3.4));
    p.ask=p.concede*ease((age-.67)/.55)*(1-ease((age-1.95)/.74))
   }
   if(offside?.id===id){
    const age=t-offside.time;
    // The referee has stopped play. A late jostle must not spin an
    // otherwise stationary forward first one way, then the other.
    const atWhistle=(offside.frame*P+k)*S,settled=Math.min(count-1,offside.frame+38);
    if(I[5*settled]===cut){
     const start=M[atWhistle+2]/10000-Math.PI;
     const arc=wrap(M[(settled*P+k)*S+2]/10000-Math.PI-start);
     const u=clamp((age-.06)/.65);
     if(Math.abs(arc)>.49){
      p.yaw=start+arc*ease(u)+wrap(p.yaw-start-arc)*ease((age-.76)/.094);
      p.pivot={arc,u};
      if(M[atWhistle+4]<7200)p.speed*=1-ease(age/.096);
      p.bank*=1-ease(age/.144);p.brake*=1-ease(age/.156)
     }
    }
    p.protest=ease((age-.04)/.24)*(1-ease((age-.62)/.55));
    p.look+=p.protest*(.81*(p.z>34?1:-1)-p.look)
   }
   if(offside&&calls.get(offside)===id){
    const age=t-offside.time;
    p.flag=ease((age-.05)/.33)*(1-ease((age-.55)/.32));
    const base=(offside.frame*P+k)*S;
    const from=turn(offside.x+2-M[base]/500,offside.z+2-M[base+1]/500,M[base+2]/10000-Math.PI);
    p.signalSide=from.x>0?-1:1;
    p.look+=(.72*(p.z>34?1:-1)-p.look)*p.flag
   }
   if(wh&&wh.cut===cut){
    const age=t-wh.time;
    if(wh.victim===id){
     const other=ids.indexOf(wh.id),idx=(wh.frame*P+other)*S,base=(wh.frame*P+k)*S;
     p.impactSide=Math.sign(turn(M[idx]-M[base],M[idx+1]-M[base+1],M[base+2]/10000-Math.PI).x)||1;
     // Stay on the original hip axis until the first recovery step is down.
     const facing=M[base+2]/10000-Math.PI;
     const end=Math.min(count-1,wh.frame+39);
     if(I[end*5]===cut){
      const final=M[(end*P+k)*S+2]/10000-Math.PI;
      const follow=ease((age-.23)/.49);
      const goal=facing+wrap(final-facing)*follow;
      p.yaw+=wrap(goal-p.yaw)*(1-ease((age-.78)/.19));
      p.look*=.20+.8*follow
     }
     p.stumble=ease(age/.13)*(1-ease((age-.22)/.55));
     // Lift the trailing boot over the defender and catch the weight on the other leg.
     p.hurdle=(listOfSlides.has(wh.frame)?1:.38)*ease(age/.118)*(1-ease((age-.14)/.216));
     p.catchStep=ease((age-.076)/.15)*(1-ease((age-.339)/.34));
     p.question=ease((age-.24)/.3)*(1-ease((age-.83)/.34))
    }else if(wh.id===id){
     p.protest=ease((age-.29)/.36)*(1-ease((age-.85)/.35));
     // Back off in the TV interval only. The restart taker and setup use untouched simulation positions.
     const victim=(wh.frame*P+ids.indexOf(wh.victim))*S,base=(wh.frame*P+k)*S;
     const dx=M[base]-M[victim],dz=M[base+1]-M[victim+1],norm=Math.max(1,len(dx,dz));
     const sliding=listOfSlides.has(wh.frame);
     const step=sliding?clamp((age-.69)/.5):clamp((age-.31)/.88),dist=(sliding?.55:.98)*ease(step);
     p.x=clamp(x+dist*(dx+dz*.56)/norm,0,105);
     p.z=clamp(z+dist*(dz-dx*.56)/norm,0,68);
     p.speed=Math.max(p.speed,step*(1-step)*7.1);
     p.phase+=dist*.67;p.withdraw=ease((age-.21)/.18)
    }
   }
   const rel=turn(ball[0]-x,ball[2]-z,yaw);
   if(p.keeper){
    p.ready=clamp((20-Math.hypot(rel.x,rel.z))/14);
    p.saveX=rel.x;p.saveY=ball[1];p.saveZ=rel.z;
    p.hold=(M[l+5]&16384)?1:0;
    for(const miss of misses.get(id)||[]){
     const dt=t-miss.time;
     if(miss.cut!==cut||t<miss.start||dt>1.95||p.hold)continue;
     const push=ease((t-miss.start)/Math.max(.335,miss.time+.045-miss.start));
     const land=ease((dt+.035)/.28),rise=ease((dt-.5)/.85);
     const reach=push*(1-rise),side=miss.side;
     // A rebound or restart may need the keeper back before a full recovery.
     const next=by[id][upper(by[id],'time',miss.time+.01)];
     const release=next?ease((next.time-t)/.35):1;
     const face=push*(1-ease((dt-.66)/1.25))*release;
     p.diveSign=side;p.dive=miss.strength*reach*release;p.recovery=rise;
     p.stretch=push*push*miss.strength*release*(1-ease((dt-.23)/.54));
     p.getUp=ease((dt-.32)/.32)*(1-ease((dt-.92)/.54))*miss.strength*release;
     p.air=push*(1-land)*miss.strength*release;
     p.sweep=side*miss.strength*release*(clamp(miss.clearance-1.41,.04,.69)*push+.29*land)*(1-ease((dt-.57)/1.15));
     p.landed=land*(1-rise)*miss.strength*release;
     p.lift=clamp(miss.height-.22,0,.91);
     p.yaw+=wrap(miss.yaw-p.yaw)*face;p.look*=1-face;
    }
    // Resolve motion in the keeper's facing frame, including side shuffles and retreat.
    const front=r===l?l:r;
    const v=turn(M[front]-M[prev],M[front+1]-M[prev+1],p.yaw);
    const length=Math.max(12,Math.hypot(v.x,v.z));
    p.shuffle=v.x/length;p.backstep=clamp(-v.z/length);
   }
   const list=by[id],end=upper(list,'time',t+.84);
   let best=10,closestGlove=10,bestHit=10;
   for(let q=end-1;q>=0;q--){
    const e=list[q],dt=t-e.time,age=Math.abs(dt);
    if(dt>1.34)break;if(e.cut!==cut)continue;
    const runUp=starts.get(e);
    if(runUp&&dt<runUp.span){
     const {px,pz,face,dx,dz,len,bend,span}=runUp;
     const a=clamp((dt+.788)/.698),f=1-ease(a);
     const b=clamp(dt/span),blend=ease(b);
     const gap=Math.hypot(px-x,pz-z);
     p.x+=(px+dx*len*f-x)*(1-blend);
     p.z+=(pz+dz*len*f-z)*(1-blend);
     const endYaw=M[(Math.min(count-1,e.frame+Math.round(span*steps))*P+k)*S+2]/10000-Math.PI;
     // Follow just one signed arc. The live yaw can reverse by 180 degrees
     // while the kick is still following through. Rejoin only near the endpoint.
     p.yaw=face+bend*f+blend*wrap(endYaw-face)+ease((b-.83)/.17)*wrap(yaw-endYaw);
     p.speed=p.speed*blend+6*a*(1-a)*len/.698+6*b*(1-b)*gap/span;
     p.approach=ease(len*(1-f)/.31)*ease(len*f/.54)+ease(b/.44);
     if(dt<0)p.phase=1.55+(len>1.55?1.1:.86)*(1-f);
     p.look*=blend
    }
    if(e.type==='pass'&&e.restart==='throw'){
      // Face into the pitch on both touchlines. The hand release stays on
      // the recorded ball. Only the rendered thrower steps in after delivery.
      const near=e.z>34,inside=near?-1:1;
      const inward=near?Math.PI:0;
      const hold=1-ease((dt-.055)/.51);
      const face=e.throwYaw??inward;
      p.yaw=face+wrap(yaw-face)*(1-hold);
      p.x+=(e.x-.30*Math.sin(face)-x)*hold;
      p.z+=(e.z-.30*Math.cos(face)-z)*hold;
      p.look*=1-hold;
      const step=ease((dt-.03)/.5);
      p.speed=p.speed*(1-hold)+2.26*4*step*(1-step);// Finish a whole stride before retiring the reach event.
      p.phase+=.54*step+.46*ease((dt-.53)/.75);
      p.throwing=1-ease((dt-.045)/.39);p.stepIn=step;
      const off=turn(ball[0]-p.x,ball[2]-p.z,face);
      p.saveX=0;p.saveZ=dt>0?.30+ease(dt/.155)*.38:off.z;
      p.saveY=dt>0?2.15-.82*ease(dt/.328):ball[1];
      p.heave=ease((dt+.62)/.38)*(1-ease((dt+.126)/.19));
      p.release=ease((dt+.11)/.135)*(1-ease((dt-.045)/.34));
      continue
    }
    if((e.type==='save'||e.type==='catch'||e.type==='dive')&&age<closestGlove){
     closestGlove=age;
     const side=turn(e.dx,e.dz,M[(e.frame*P+k)*S+2]/10000-Math.PI);
     const amount=clamp((Math.abs(side.x)-.25)*.79+Math.max(0,.88-e.y)*.72-Math.max(0,e.y-1.25)*.56);
     p.diveSign=Math.sign(side.x)||1;
     p.dive=ease((dt+.29)/.34)*(1-ease((dt-.34)/.51))*amount;
     p.recovery=ease((dt-.22)/.53);
     if(dt>0&&amount>.23&&!p.hold){
      const next=list.find(q=>q.time>e.time&&q.cut===cut&&['catch','save','dive','pass','clear'].includes(q.type));
      const free=next?ease((next.time-t)/.34):1;
      // A half-crouch can pivot on a boot. A lateral dive must land first.
      const grounded=ease((.66-amount)/.18)*ease((e.y-.51)/.39);
      const rise=ease((dt-.39+.28*grounded)/(.69-.28*grounded)),settle=amount*free;
      p.dive=(1-rise)*settle;
      p.recovery=rise;
      p.landed=ease(dt/.23)*(1-rise)*settle;
      p.getUp=ease((dt-.23)/.31)*(1-ease((dt-.76)/.45))*settle*(1-grounded);
      // Keep the landing shoulder in the original dive plane until the
      // keeper can turn on his hands and knees.
      const facing=M[(e.frame*P+k)*S+2]/10000-Math.PI;
      const anchor=(1-ease((dt-.43+.22*grounded)/(.82-.28*grounded)))*free;
      const pivotFrame=Math.min(count-1,e.frame+38);
      const pivot=I[pivotFrame*5]===cut?M[(pivotFrame*P+k)*S+2]/10000-Math.PI:facing;
      const locked=yaw+wrap(facing-yaw)*anchor;
      const upright=facing+wrap(pivot-facing)*(1-anchor)+wrap(yaw-pivot)*ease((dt-.636)/.12);
      p.yaw=locked+wrap(upright-locked)*grounded*free;
      p.look*=1-anchor;p.speed*=1-anchor;p.bank*=1-anchor;p.brake*=1-anchor;
      if(e.type==='save'){
       const scan=ease((dt-.045)/.21)*(1-ease((dt-.55)/.56))*free;
       const ref=Math.min(count-1,e.frame+9)*4;
       const out=turn(B[ref]-e.x,B[ref+2]-e.z,facing);
       p.trackSave=scan*clamp(Math.atan2(out.x,out.z),-1.19,1.19);
       if(grounded){
        const target=Math.atan2(ball[0]-p.x,ball[2]-p.z);
        const rel=wrap(target-p.yaw);
        const ahead=ease((dt-.062)/.31)*anchor*grounded;
        const pivot=clamp(rel,-1.73,1.73);
        p.yaw+=ahead*pivot;
        p.speed+=.73*grounded*ease((dt-.14)/.16)*anchor;
        p.trackSave+=grounded*(clamp(wrap(target-p.yaw),-1.1,1.1)*scan-p.trackSave)
       }
       p.look=clamp(p.look+p.trackSave,-1.2,1.2)
      }
     }
     if(!p.hold&&e.type!=='dive'){
      p.punch=ease((dt+.28)/.25)*(1-ease((dt-.02)/.26));
      p.saveX=side.x;p.saveY=e.y;p.saveZ=side.z
     }
    }
    if(e.type==='slide'&&dt>=-.47&&dt<.94){
     const stopped=wh?.id===id&&wh.cut===cut&&Math.abs(wh.time-e.time)<.025;
     const span=stopped?.91:.68;
     const recovery=ease((dt-.14)/(span-.14));
     const next=list.find(q=>q.time>e.time+.016&&q.cut===e.cut&&['pass','trap','shot','drive','slide'].includes(q.type));
     const free=next?ease((next.time-t)/.19):1;
     const fade=(1-recovery)*free;
     const a=(e.frame*P+k)*S;
     const contact=turn(e.x+2-M[a]/500,e.z+2-M[a+1]/500,M[a+2]/10000-Math.PI);
     p.slide=ease((dt+.18)/.21)*fade;
     p.leadLeg=contact.x>.045?1:-1;
     p.fold=ease((dt-.13)/.24)*(1-ease((dt-span*.64)/(span*.36)))*free;
     const yaw0=M[a+2]/10000-Math.PI;
     const offset=clamp(Math.atan2(contact.x,contact.z)-p.leadLeg*.19,-1.56,1.56);
     const rotate=ease((dt+.46)/.452)*fade;
     // Reference the approach direction so crossing ±pi cannot reverse the turn.
     const approach=(Math.max(0,e.frame-23)*P+k)*S;
     const start=M[approach+2]/10000-Math.PI;
     const yawEnd=yaw0+offset;
     const rotateBy=dt<0?wrap(yawEnd-start)-wrap(p.yaw-start):wrap(yawEnd-p.yaw);
     p.yaw+=rotateBy*rotate;
     p.look*=1-rotate;
     p.slideTurn=offset*rotate;
     if(dt>0)p.speed*=1-fade
    }
    if((e.type==='pass'||e.type==='shot'||e.type==='clear'||e.type==='nod'||e.type==='header')&&age<.39&&age<bestHit){
      bestHit=age;
      const c=(e.frame*P+k)*S;
      p.hit={point:{...runUp?.point??turn(e.x+2-M[c]/500,e.z+2-M[c+1]/500,M[c+2]/10000-Math.PI),y:e.y},time:e.time,power:e.type==='shot'?1:e.loft?.83:.6,header:e.type==='nod'||e.type==='header',kind:e.type}
      p.hit.side=p.hit.point.x>.045?1:-1;
      if(p.hit.header){
       const prev=Math.max(0,e.frame-6)*4;
       const from=wrap(Math.atan2(B[prev]-e.x,B[prev+2]-e.z)-(M[c+2]/10000-Math.PI));
       p.hit.meet=clamp(from,-2.49,2.49)
      }
    }
    if(age<(e.y>.92?.35:.22)&&age<best&&['pass','clear','shot','drive','trap','block','poke','tackle','slide','deflect','cushion'].includes(e.type)){
      const c=(e.frame*P+k)*S,off=runUp?.point??turn(e.x+2-M[c]/500,e.z+2-M[c+1]/500,M[c+2]/10000-Math.PI);
      if(e.y>.92){p.block={time:e.time,limb:'chest',point:{...off,y:e.y}};continue}
      p.contact={...off,y:e.y,weight:1-ease(age/(e.type==='drive'?.117:.16)),side:off.x>.045?1:-1};
      delete p.trap;
      if(e.type==='trap'){
       const cutOut=list[q-1]?.type==='intercept'&&list[q-1].frame===e.frame;
       p.trap={time:e.time,kind:cutOut?'intercept':e.type,side:p.contact.side};
       if(cutOut){
        // If the ball arrives from behind, show the glance and the braced stance.
        const prevBall=B.subarray(Math.max(0,e.frame-5)*4);
        const from=wrap(Math.atan2(prevBall[0]-x,prevBall[2]-z)-yaw);
        const glance=ease((dt+.21)/.095)*(1-ease((dt+.06)/.19));
        p.look+=glance*(clamp(from,-1.06,1.06)-p.look);
        p.brace=.74*glance;p.coverSide=Math.sign(from)||1
       }
      }
      p.contact.at=e.time;
      best=age
    }
   }
   if(!p.slide&&!p.hit)for(const wall of walls.get(id)||[]){
    const dt=t-wall.time;
    if(cut!==wall.cut||dt<-.84||dt>.74)continue;
    const lag=(id%3)*.026;
    const release=ease((dt-.345-lag)/(.395-lag));
    const yaw0=p.yaw;
    p.yaw=wall.face+wrap(wall.out-wall.face)*release+wrap(yaw0-wall.out)*ease((dt-.6)/.14);
    p.wall=ease((dt+.78)/.43)*(1-release);
    p.wallLift=(.115+.035*(id%3))*Math.sin(Math.PI*clamp((dt-.114-lag)/.37));
    p.gather=ease((dt+.11-lag)/.13)*(1-ease((dt-.032-lag)/.09));
    // Hold the planted boot until liftoff. Rejoin the recording in the air,
    // before contact. The lead foot must already be stepping at touchdown.
    const plant=1-ease((dt-.11-lag)/.14);
    p.x+=(wall.x-p.x)*plant;p.z+=(wall.z-p.z)*plant;
    const land=ease((dt-.395-lag)/.105);
    p.speed*=land;p.bank*=land;p.brake*=land;
    p.look*=.1+.9*release;
    const point=p.block?.point||p.contact;
    if(point){
     Object.assign(point,turn(point.x,point.z,p.yaw-yaw0));
     point.y-=p.wallLift
    }
   }
   if(!p.slide&&!p.hit&&!p.block&&!p.wall){
    for(const q of pressure.get(id)||[]){
     const dt=t-q.time;
     if(q.cut!==cut||dt<-.22||dt>.4)continue;
     const w=ease((dt+.22)/.23)*(1-ease((dt-.07)/.33))*q.power;
     if(w>(p.brace||0)){p.brace=w;p.coverSide=q.side}
    }
   }
   if(p.slideTurn&&p.contact&&p.contact.side===p.leadLeg){
    const c=p.contact;
    Object.assign(c,turn(c.x,c.z,p.slideTurn))
   }
   if(p.hit?.header){
    // Keep the incoming side even as the ball crosses behind the shoulder.
    const dt=t-p.hit.time,blend=ease((dt+.38)/.30)*(1-ease((dt-.095)/.286));
    const a=p.hit.meet*blend,shift=.59*a,r=p.hit.point;
    p.yaw+=shift;p.openChest=.29*a;
    Object.assign(r,turn(r.x,r.z,shift));
    p.look=(1-blend)*p.look+.22*a
   }
   if(p.hit&&p.contact&&p.contact.at!==p.hit.time){
     p.hit.mix=1-ease((p.contact.weight-.01)/.62);
     if(p.hit.time>t&&p.contact.at<=t)p.hit.mix*=ease((t-p.contact.at)/.12);
     if(p.hit.time<t&&p.contact.at>t)p.hit.mix*=ease((p.contact.at-t)/.12)
   }
  }
  if(!ps[focus])focus=Object.keys(ps).map(Number)[0];
  const held=own&&(i<5||I[a-25]!==cut||[1,2,3,4,5].every(back=>I[a+1-5*back]===own));
  return {time:t,poseTime:t,p:ps,ball,focus,own,held,card,showCard:card&&t>=last.time+.235,offside,label,half:I[a+4],cut,score:[I[a+2],I[a+3]],seconds:B[i*4+3]+h*(B[j*4+3]-B[i*4+3])}
 }
 return {ids,seed,names,duration,events,ballAt,cutBetween,sample,markers,goals,cuts,half,stats:rec.stats,score:rec.score}
}