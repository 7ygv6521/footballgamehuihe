// Convert a complete engine tape to one continuous, seekable match clock.
// Positions are in metres. No rule decisions, RNG, tactical choices or alternate
// results are evaluated by the renderer. All cameras use this same sampler.
const {min,max,sin,cos,atan2,hypot,PI,abs,floor}=Math;
const clamp=(n,l=0,r=1)=>max(l,min(r,n)),mix=(a,b,u)=>a+u*(b-a);
const smooth=x=>(x=clamp(x),x*x*(3-2*x)),wrap=x=>atan2(sin(x),cos(x));
const d=(p,q)=>hypot(p[0]-q[0],p[1]-q[1]);
const distance=(p,q)=>hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);
const line=(p,q,u)=>p.map((v,j)=>mix(v,q[j],u));
const flat=b=>[b[0],b[2]], ball=(a,z=.112)=>[a[0],max(.112,z),a[1]];
const aim=(u,v,f=0)=>d(u,v)<.06?f:atan2(v[0]-u[0],v[1]-u[1]);
const home=id=>id>100?-PI/2:PI/2,keeper=n=>n%100===1;
const height=n=>n===110?1.018:keeper(n)?1.062:.96+((n*7)%10)*.009;
const size=24;
const easeAngle=(u,v,s)=>u+wrap(v-u)*s;
const label=a=>a.type==='preparation'?'定位准备':a.type==='scramble'?'争抢落点':a.outcome==='foul'?'犯规':a.type==='carry'?'持球推进':a.type==='pass'?(a.loft?'高球转移':'传递'):a.actual===false?'空中争抢':a.actual?a.mode==='volley'?'凌空攻门':'头球攻门':'射门';
function locate(list,t,attr){
 let lo=0,hi=list.length-1;
 while(lo<hi){const mid=(lo+hi+1)>>1;if(list[mid][attr]<=t)lo=mid;else hi=mid-1}
 return lo
}
function xy(c,u,id){
 const q=clamp(u)*size,j=min(size-1,floor(q)),s=q-j;
 const pts=c.paths[id];
 return line(pts[j],pts[j+1],s)
}
function knot(event,id,at){
 return xy(event,clamp((at-event.start)/event.span),id)
}
// A controlled run may reach its end before the action clock ends.
// Retire the inherited touch offset on the moving part of the route.
// Fading past arrival otherwise drives an already planted player backwards.
function carryArrival(a,id){
 if(a.type!=='carry'||a.actor!==id||!a.end[id])return size;
 const end=a.end[id];let k=size;
 while(k>1&&a.samples[k-1]?.players[id]&&d(a.samples[k-1].players[id],end)<.003)k--;
 return k
}
function routes(data){
 const list=[];
 for(const [i,a] of data.events.entries()){
  const next=data.events[i+1],prev=data.events[i-1],ids=Object.keys(a.squad).map(Number);
  const prep=a.type==='preparation',goal=a.scoreAfter.some((v,j)=>v>a.score[j]);
  const hard=prep||!!(prev?.stoppage&&prev?.next===0)||!!(prev&&prev.round<=40&&a.round>40);
  const paths={},travel={},sample=a.samples;
  const from=id=>sample[0].players[id]||a.previous[id];
  let longest=0;
  for(const id of ids){
   const start=(!hard&&prev?.end[id])||from(id),end=a.end[id]||from(id);
   let src=sample.map(f=>f.players[id]||from(id)).concat([end]);
   const offset=[start[0]-src[0][0],start[1]-src[0][1]];
   const retire=min(13,carryArrival(a,id));
   src=src.map((p,k)=>[p[0]+offset[0]*(1-smooth(k/retire)),p[1]+offset[1]*(1-smooth(k/retire))]);
   // Keep starts, waits and turns. Do not turn a 24-point path into an
   // equal-distance walk. Smooth tiny grid corners and settlement seams.
   let dist=0;
   const path=paths[id]=src.map((p,k)=>{
    if(!k||k===size)return p.slice();
    const s=src[k-1],b=src[k+1];
    return [p[0]*.5+(s[0]+b[0])*.25,p[1]*.5+(s[1]+b[1])*.25]
   });
   const arr=travel[id]=[0];
   for(let k=1;k<=size;k++){dist+=d(path[k],path[k-1]);arr.push(dist)}
   longest=max(longest,dist)
  }
  const carrier=a.actor,run=a.type==='carry',shot=a.type==='shoot',pass=a.type==='pass',race=a.type==='scramble';
  const header=shot&&a.actual===true&&a.mode!=='volley',miss=shot&&a.actual===false;
  const block=a.blockedBy||(a.outcome==='blocked'?a.first:0);
  const save=shot&&a.outcome==='saved'?a.keepers[1-a.side]:0;
  const xg=goal?a.scoreAfter.findIndex((v,j)=>v>a.score[j])===0?105:0:null;
  const incoming=a.samples[0].ball;
  const pos=goal?[xg,clamp(a.ball[1],30.61,37.39)]:a.ball;
  const target=a.impactPoint||pos;
  const first=a.previous[carrier]||incoming;
  let strike=pass||shot&&!miss;
  const gap=d(first,block||save?target:pos);
  const firstLook=prev?.look,ready=firstLook&&firstLook.id===carrier&&prev.next===carrier&&prev.outcome==='complete'&&!hard&&!a.restart;
   const quick=ready&&firstLook.action===a.type&&!firstLook.pressure;
   let delay=strike?header?max(.36,d(incoming,first)/15):pass?(quick?.155:ready?.24:.31):quick?.21:ready?.26:.32:0;
  let flight=strike?max(.34,(gap+1)/(shot?23:a.loft?17:15)):0;
  const second=block||save&&!a.caught;
  let tail=second?max(.36,(d(target,a.next&&a.end[a.next]||pos)+.6)/11):0;
  const tape=a.contactTape||[],release=tape.find(s=>s.kind==='release'),
    impact=tape.find(s=>s.kind==='impact'),control=tape.find(s=>s.kind==='control');
  // Map engine time into broadcast time with a common scale for the
  // flight and rebound. Clamp only against a physical minimum and the
  // follow-through. Both actors use this same clock.
  if(strike&&release&&release.t>0&&!header&&a.mode!=='volley'){
   const end=impact||control,dt=(end?.t??a.impact)-release.t;
   if(dt>0){
    const scale=clamp(flight/dt,.82,2.25);
    delay=clamp(release.t*scale,quick?.145:.19,.36);
    flight=max(.22,gap/(shot?29:22),dt*scale);
    if(second&&impact&&control&&control.t>impact.t)tail=max(.18,tail*.78,(control.t-impact.t)*scale);
   }
  }
  const active=run?max(.43,travel[carrier].at(-1)/6.55):race?max(.31,(travel[a.next]?.at(-1)??0)/8.3):strike?delay+flight+tail:miss?max(.56,d(incoming,pos)/12):.64;
  let span=prep?clamp(longest/10,.65,2.65):max(active,.3);
  const previous=list.at(-1),start=previous?.end||0;
  const hold=goal?1.65:0;
  const row={active,a,ids,release,impactStamp:impact,control,paths,travel,hard,prep,goal,save,header,block,pass,run,shot,race,miss,carrier,second,strike,xg,index:a.index,pos,target,delay,tail,flight,span,start,hold,stop:start+span,end:start+span+hold};
  list.push(row)
 }
 return list
}
// In a continuous passage every new action starts at the actual final body
// locations. Keep the ball stationary when the previous action left it loose.
// Retain actor identity, winner, call, team and score from the engine.
function essential(c,n){
 return n===c.a.next||n===c.block||n===c.save||n===c.a.aerialWinner||n===c.carrier&&!c.plant
}
function anchorRuns(c,prev){
 const a=c.a,n=a.next,id=c.carrier;
 const adjust=(who,k,dest)=>{
  const path=c.paths[who];if(!path)return;
  const diff=[dest[0]-path[k][0],dest[1]-path[k][1]];
  const retire=k?size:carryArrival(a,who);
  for(let j=0;j<=size;j++){
   const v=k?smooth(j/size):1-smooth(j/retire);
   path[j][0]+=diff[0]*v;path[j][1]+=diff[1]*v
  }
 };
 if(!c.hard&&prev){
  for(const who of c.ids)if(prev.paths[who])adjust(who,0,prev.paths[who][size])
 }
 const origin=prev&&!c.hard?prev.final:atBall(c,0);
 // A player may hold at his plant point but must not depart for his
 // follow-through before the release.
 if(c.strike&&!c.header&&a.mode!=='volley'){
  const path=c.paths[id],p=path[0],fraction=c.delay/(c.delay+c.flight+c.tail);
  const at=clamp(Math.ceil(fraction*size),1,22);
  c.plant=at;
   const raw=path.map(p=>p.slice());
  for(let j=1;j<size;j++){
   let k=max(0,(j-at)*size/(size-at)),l=floor(k);
   path[j]=line(raw[l],raw[l+1],k-l)
  }
  // Plant the kicking foot near the end of the preceding touch. Leave
  // time for a change of stance rather than walking away from the ball.
  if(a.restart!=='throw_in'&&origin[1]<1.4){
   const yaw=aim(p,c.block||c.save?c.target:n&&c.paths[n]?c.paths[n][size]:c.pos,home(id));
   const reach=strikePoint(p,yaw,.615);
   const gap=d(flat(reach),flat(origin));
   const fixed=origin[1]<.17&&(a.restart||prev?.prep||c.hard||!prev);
    const shift=fixed?1:clamp((gap-.11)/max(.01,gap));
    if(fixed)c.setYaw=yaw;
   for(let j=1;j<size;j++){
    const t=shift*(j<=at?smooth(j/max(1,at-1)):1-smooth((j-at)/(size-at)));
    path[j][0]+=(origin[0]-reach[0])*t;path[j][1]+=(origin[2]-reach[2])*t
   }
   c.span=max(c.span,d(path[at],p)/(fraction*8.2))
  }
 }
 // Solve the planted leg relative to the measured ball, rather than
 // redirecting a successful pass to the receiver's final centre.
 const stamp=c.control||c.impactStamp;
 if(c.pass&&stamp&&stamp.id===n&&c.paths[n]&&!keeper(n)&&!c.block){
  const end=c.paths[n][size],root=stamp.root||end,at=stamp.point;
  const toward=aim(end,flat(origin),home(n)),toe=aim(root,at,toward)+atan2(.142,.47);
  const close=d(root,at)>.16;
  const face=close?toe:toward;
  const reach=stamp.z>1.46?'head':stamp.z>.75?'chest':'trap';
  const offset=reach==='trap'?strikePoint([0,0],face,.47):strikePoint([0,0],face,reach==='head'?.338:.13*height(n)+.112,0);
  const dest=[at[0]-offset[0],at[1]-offset[2]];
  const delta=d(end,dest);
  if(delta<=1.65){
   adjust(n,size,dest);c.arrivalFace=face;c.arrivalKind=reach
  }
 }
 if(c.race&&n&&c.paths[n]){
  const q=flat(origin),p=c.paths[n][0],yaw=aim(p,q,home(n));
  const foot=strikePoint([0,0],yaw,.47,-1);
  adjust(n,size,[q[0]-foot[0],q[1]-foot[2]]);
  c.pickupYaw=yaw
 }
 if(c.run&&n&&n!==id&&c.paths[n]){
  const target=c.paths[id][size],start=c.paths[n][0];
  const dir=aim(target,start,home(id));
  adjust(n,size,[target[0]+1.14*sin(dir),target[1]+1.14*cos(dir)]);
  c.duel=dir
 }
 // The first time slice is inherited. If an engine path includes a
 // settlement correction at the end, reserve time for the resulting run.
 let far=0;
 for(const who of c.ids){
  const path=c.paths[who];let len=0;
  for(let j=1;j<=size;j++)len+=d(path[j-1],path[j]);
  if(essential(c,who))far=max(far,len)
 }
 if(!c.prep){
  c.span=max(c.span,far/8.65);c.stop=c.start+c.span;c.end=c.stop+c.hold;
  // A distant run can continue across the next ball event. Do not
  // stretch the pass to make a third player reach an unrelated endpoint.
  for(const who of c.ids){
   if(essential(c,who))continue;
   const path=c.paths[who],at=who===id&&c.plant||0,limit=c.span*8.45*(size-at)/size;
   const len=d(path[at],path[size]);
   if(len<=limit)continue;
   c.deferred=(c.deferred||0)+1;
   for(let j=at+1;j<=size;j++)path[j]=line(path[at],path[j],limit/len)
  }
 }
}
// Plan lateral clearance for crossing runs. Use a single side for each pair
// through the entire crossing, so the two bodies do not swap through one
// another simply because their nearest samples lie on opposite sides.
// A sprint pinned to its speed limit cannot also step sideways. If the
// first passes leave a crossing, search only the yielding runner's route.
// Test continuous relative motion, including between consecutive samples.
function yieldRun(c,id){
 if(essential(c,id)||id===c.carrier||c.prep)return false;
 const path=c.paths[id],limit=9.44*c.span/size,from=path[0],end=path[size];
 const gap=d(from,end),vx=gap?(end[0]-from[0])/gap:1,vz=gap?(end[1]-from[1])/gap:0;
 function safe(pts){
  for(let j=1;j<=size;j++){
   if(d(pts[j-1],pts[j])>limit)return false;
   for(const who of c.ids){
    if(id===who)continue;
    const q=c.paths[who],x=pts[j-1][0]-q[j-1][0],z=pts[j-1][1]-q[j-1][1];
    const dx=pts[j][0]-q[j][0]-x,dz=pts[j][1]-q[j][1]-z;
    const u=clamp(-(x*dx+z*dz)/(dx*dx+dz*dz+1e-12));
    if((x+u*dx)**2+(z+u*dz)**2<.305**2)return false;
   }
  }
  return true
 }
 for(const keep of [1,.95,.86,.72,.48,0])for(const bend of [0,.36,-.36,.72,-.72,1.1,-1.1,1.6,-1.6]){
  const pts=path.map((p,k)=>{
   const u=k/size,offset=bend*sin(PI*u),v=line(from,end,u*keep);
   return [v[0]-vz*offset,v[1]+vx*offset]
  });
  if(safe(pts)){c.paths[id]=pts;c.yields=(c.yields||0)+1;return true}
 }
 return false
}
function spaceRuns(c){
 const {paths,ids}=c;
 const priority=n=>n===c.carrier||n===c.a.next||n===c.block||n===c.save;
 for(let pass=0;pass<9;pass++){
  let changed=false;
  for(let k=0;k<ids.length;k++)for(let h=0;h<k;h++){
   const n=ids[k],m=ids[h],p=paths[n],q=paths[m];
   const mul=c.race&&n===c.a.next?0:c.race&&m===c.a.next?1:priority(n)===priority(m)?.5:priority(n)?0:1;
   let nearest=pass>4?.39:.50,ix=-1,delta=0,offX=0,offZ=0;
   for(let j=1;j<=size;j++){
    const x=p[j-1][0]-q[j-1][0],z=p[j-1][1]-q[j-1][1];
    const dx=p[j][0]-q[j][0]-x,dz=p[j][1]-q[j][1]-z;
    const u=clamp(-(x*dx+z*dz)/(dx*dx+dz*dz+.000001));
    const X=x+dx*u,Z=z+dz*u,sep=X*X+Z*Z;
    if(sep>=nearest*nearest)continue;
    nearest=Math.sqrt(sep);ix=j-1+u;delta=(pass>4?.48:.64)-nearest;
    if(nearest>.002){offX=X/nearest;offZ=Z/nearest}
    else{const l=hypot(dx,dz)||1;offX=-dz/l;offZ=dx/l;if(!offX&&!offZ)offX=1}
   }
   if(ix<0)continue;
   if(pass>=5&&nearest<.31&&(yieldRun(c,n)||yieldRun(c,m)))continue;
   for(let j=1;j<=size;j++){
    const gain=smooth(1-abs(j-ix)/max(4,min(14,10/c.span)))*delta;
    if(gain<=0)continue;
    p[j][0]+=gain*offX*mul;p[j][1]+=gain*offZ*mul;
    q[j][0]-=gain*offX*(1-mul);q[j][1]-=gain*offZ*(1-mul);
    changed=true
   }
  }
  if(!changed)break;
  if(!c.prep)for(const n of ids){
   if(!essential(c,n)){
    const path=paths[n],gap=d(path[0],path[size]);
    if(gap>9.44*c.span)path[size]=line(path[0],path[size],9.44*c.span/gap);
    continue
   }
   c.span=max(c.span,d(paths[n][0],paths[n][size])/9.26);
   // Rare crossings where a runner uses the entire speed allowance
   // need some additional elapsed time for a side-step.
   if(pass>=5){
    const pts=paths[n];let peak=0;
    for(let j=1;j<=size;j++)peak=max(peak,d(pts[j],pts[j-1]));
    c.span=max(c.span,peak*size/9.42)
   }
  }
  c.stop=c.start+c.span;c.end=c.stop+c.hold;
  velocityControl(c)
 }
}

// Parameterize running by distance. A clock boundary is not a physical stop.
// The previous exit velocity follows the same player through a tactical reset.
function strideRuns(c,prev,next){
 if(c.prep)return;
 for(const id of c.ids){
  if(keeper(id)||c.strike&&id===c.carrier||c.block===id||c.save===id||c.a.aerialWinner===id)continue;
  // Ordinary runs already have start, arrival and dwell samples. Do not
  // redistribute those seconds by arc length. The speed limiter below
  // handles over-budget segments without changing the team's clock.
  if(!essential(c,id)&&id!==c.carrier&&id!==c.a.receiver&&
     id!==c.a.first&&!c.a.chasers?.includes(id))continue;
  const path=c.paths[id],before=!c.hard&&prev&&!prev.prep&&!prev.goal&&prev.paths[id];
  const arc=[0];for(let j=1;j<=size;j++)arc.push(arc.at(-1)+d(path[j-1],path[j]));
  const len=arc[size],dist=d(path[0],path[size]);
  if(len<.35)continue;
  const point=s=>{
   const k=arc.findIndex(x=>x>=s);
   return k<1?path[k<0?size:0]:line(path[k-1],path[k],(s-arc[k-1])/max(.00001,arc[k]-arc[k-1]))
  };
  const from=path[0],p=before&&before[size-3],target=point(min(len,max(1.8,len*.25)));
  const entering=p?d(from,p)*8/prev.span:0;
  const turn=entering>.25?wrap(aim(p,from)-aim(from,target)):0;
  const coasting=entering>.6&&abs(turn)<2.18;
  const onBall=c.carrier===id&&c.run;
  const reaction=coasting?0:min(.28,(onBall?.048:.04+((id*17)%19)*.007)/c.span);
  const speed=len/c.span;
  const entry=coasting?clamp(entering/max(.5,speed),.52,1.32):.19;
  const change=coasting?min(.95,entering*.14):0;
  const blend=clamp((len-1.28*dist)/max(.75,len*.38),0,.82);
  // A planned cut across the direction of travel needs a braking stride
  // BEFORE the pivot. Only the actor's own new direction is relevant.
  let braking=0;
  if(onBall&&next?.run&&next.carrier===id&&!next.hard&&c.a.next===id){
   const exit=path[size],look=next.paths[id],probe=max(1.7,.28*d(exit,look[size]));
   const newLine=look.find(p=>d(exit,p)>probe)||look[size];
   if(newLine){
    const angle=abs(wrap(aim(line(point(len*.72),line(from,exit,.72),blend),exit)-aim(exit,newLine)));
    braking=clamp((angle-1.1)/1.30)*.89;
   }
  }
  const build=[from];
  for(let j=1;j<size;j++){
   const u=clamp((j/size-reaction)/(1-reaction));
   const q=u+(entry-1)*u*(1-u)**3+braking*u**max(3,c.span*2.6)*(1-u);
   const base=line(point(q*len),line(from,path[size],q),blend);
   if(onBall&&len>3.5){
    // A correcting sample at a grid handover can point backwards even
    // though the run is continuous. Merge it into the approaching stride.
    const cut=.24;
    const interp=q<cut?line(from,point(len*cut),q/cut):
     q>1-cut?line(point(len*(1-cut)),path[size],1-(1-q)/cut):null;
    if(interp)for(let k=0;k<2;k++)base[k]=mix(interp[k],line(from,path[size],q)[k],blend);
   }
   if(coasting){
    const prior=aim(p,from),next=aim(from,target);
    const gain=change*(1-Math.exp(-u*c.span/.14))*(1-smooth(u));
    base[0]+=(sin(prior)-sin(next))*gain;
    base[1]+=(cos(prior)-cos(next))*gain
   }
   build.push(base)
  }
  build.push(path[size]);c.paths[id]=build
 }
}

function velocityControl(row){
 // Each knot has one time for the ball and every player. Redistribute small
 // pauses to absorb discontinuities. Preserve endpoints and achievable runs.
 if(row.prep)return;
 for(const id of row.ids){
  const pts=row.paths[id],limit=9.45*row.span/size,dist=d(pts[0],pts[size]);
  if(dist>limit*size+.001)throw Error('impossible path duration');
  for(let j=1;j<size;j++){
   let a=pts[j-1],b=pts[j],end=pts[size],L=d(a,b),remaining=(size-j)*limit;
   if(L>limit)b=line(a,b,limit/L);
   if(d(b,end)>remaining){
    // Walk along the chord until the finish lies inside the remaining
    // speed budget. This convex combination cannot exceed the step limit.
    const alt=line(a,end,min(1,limit/max(.0001,d(a,end))));
    let lo=0,hi=1;
    for(let k=0;k<10;k++){const u=(lo+hi)/2;if(d(line(b,alt,u),end)>remaining)lo=u;else hi=u}
    b=line(b,alt,hi)
   }
   pts[j]=b
  }
 }
}
function strikePoint(p,yaw,length,side=-1,y=.114){
 return [p[0]+sin(yaw)*length+side*.142*cos(yaw),y,p[1]+cos(yaw)*length-side*.142*sin(yaw)]
}
function gate(row,id,time,kind,yaw,side=-1){
 if(!row.paths[id])throw Error('Missing participant '+id+' in '+row.index);
 const pos=knot(row,id,time),h=height(id);
 let point=strikePoint(pos,yaw,kind==='drive'?.676:kind==='trap'?.47:kind==='block'?.545:.615,side);
 if(kind==='volley')point=[pos[0]+sin(yaw)*.79-.142*cos(yaw),.63,pos[1]+cos(yaw)*.79+.142*sin(yaw)];
 if(kind==='throw')point=[pos[0]+sin(yaw)*.207,1.982*h,pos[1]+cos(yaw)*.207];
 if(kind==='head'||kind==='chest'||kind==='glove'){
  const f=kind==='head'?.338:kind==='glove'?.526:.13*h+.112;
  point=[pos[0]+sin(yaw)*f,kind==='head'?1.846*h:kind==='glove'?.938:1.174*h,pos[1]+cos(yaw)*f]
 }
 const n={time,point,id,kind,yaw,side,event:row.index};
 row.touches.push(n);
 return n
}
function mapTime(row,u){return row.start+row.span*u}
function atBall(row,q){
 const a=row.a,i=clamp(Math.round(q*size),0,size);
 return i===size?ball(a.ball,a.height):ball(a.samples[i].ball,a.samples[i].ball[2])
}
// Every directional change has either a real touch or an identified dead
// ball. A deflection ends at a body anchor, never at a free grid waypoint.
function contacts(row,prev){
 const a=row.a,{start,span,stop,goal,miss,pass,shot,carrier:id,run,race,block,save,header,prep}=row;
 let startBall=prev?.final||atBall(row,0);
 const on=id=>id&&!!row.paths[id];
 const nodes=row.nodes=[];
 const node=(time,point,arc=0,drag=0,k='flight')=>nodes.push({time,point,arc,drag,k});
 const contact=(p,when,what,face,arc=0,drag=0,side=-1)=>{
  const g=gate(row,p,when,what,face,side);node(when,g.point,arc,drag,what);nodes.at(-1).contact=g;
  return g
 };
 const out=ball(row.pos,goal?clamp(a.height,.114,2.24):row.grounded?.114:a.height);
 const direct=id=>aim(row.paths[id][0],row.target,home(id));
 row.touches=[];
 if(row.hard&&!prep)startBall=atBall(row,0);
 node(start,startBall,0,0,'start');
 if(prep){
  const q=atBall(row,1);
  // A held ball belongs to the moving keeper, not the previous restart spot.
  if(keeper(id)&&on(id)&&q[1]>.4){
   row.inHand=true;
   const hand=point=>[point[0]+sin(home(id))*.526,.938,point[1]];
   nodes[0].point=hand(row.paths[id][0]);
   for(let k=1;k<=size;k++)node(mapTime(row,k/size),hand(row.paths[id][k]),0,0,'held')
  }else{nodes[0].point=q;node(stop,q)}
 }else if(run){
  // Push once per stride and let the ball roll independently. Direction
  // changes happen on a push, not by attaching the ball to the root.
  let gap=0,steps=[0],path=row.paths[id];
  for(let j=1;j<size-1;j++){
   gap+=d(path[j-1],path[j]);
   const angle=abs(wrap(aim(path[j],path[j+1])-aim(path[j-1],path[j])));
   if(gap>1.81||angle>.41&&gap>1.08){steps.push(j);gap=0}
  }
  const initial=prev?.a.next===id&&prev?.run;
  const front=initial?0:min(.13,span*.27);
  for(const k of steps){
   const time=k===0?start+front:mapTime(row,k/size);
   if(time<nodes.at(-1).time+.09||time>stop-.092)continue;
   const yaw=aim(path[k],path[min(k+3,size)],home(id));
   contact(id,time,'drive',yaw,.018,.19);
  }
  const loser=a.next&&a.next!==id&&on(a.next);
  const receiver=loser?a.next:id;
  const face=loser?aim(row.paths[receiver][size],path[size],home(receiver)):aim(path[18],path[size],direct(id));
  if(a.next)contact(receiver,stop,loser?'trap':'drive',face,.025,.18);
  else if(a.outcome==='loose'||a.stoppage){
   const when=stop-min(.16,.28*span);
   while(nodes.length>1&&nodes.at(-1).time>when-.06){nodes.pop();row.touches.pop()}
   contact(id,when,'drive',aim(knot(row,id,when),flat(out),direct(id)),.025,.16);
   node(stop,out,.025,.24,'spill');row.spill=when
  }else contact(id,stop,'drive',face,.025,.18);
  // If an abrupt turn would drag a controlled ball across the corner,
  // keep it on the run with a real intermediate touch. Never add one
  // after release or after a successful tackle.
  for(let round=0;round<3;round++){
   let fix=null;
   for(let j=1;j<nodes.length;j++){
    const first=nodes[j-1],last=nodes[j];
    if(last.k==='spill'||last.time-first.time<.18)continue;
    for(let k=1;k<5;k++){
     const t=mix(first.time,last.time,k/5);
     if(t-first.time<.08||last.time-t<.08)continue;
     const p=knot(row,id,t),gap=d(p,flat(trajectory(row,t)));
     if(gap>1.74&&(!fix||gap>fix.gap))fix={gap,j,t,p}
    }
   }
   if(!fix)break;
   const yaw=aim(fix.p,knot(row,id,fix.t+.15),direct(id));
   const touch=gate(row,id,fix.t,'drive',yaw);
   nodes.splice(fix.j,0,{time:fix.t,point:touch.point,arc:.018,drag:.1,k:'drive'});
   row.touches.sort((a,b)=>a.time-b.time)
  }
 }else if(race){
  // A settled loose ball stays put until a challenger reaches it.
  if(on(a.next)){
   const id=a.next,face=row.pickupYaw;
   const last=gate(row,id,stop,'trap',face);
   const travel=distance(startBall,last.point);
   if(travel<.96)node(stop-min(.19,span*.48),startBall);
   node(stop,last.point,0,.08,'trap')
  }else node(stop,out);
 }else if(row.strike){
  const kick=mapTime(row,row.delay/(row.flight+row.delay+row.tail));
  row.kick=kick;
  const end=on(a.next)?row.paths[a.next][size]:row.pos;
  const axis=row.setYaw??aim(knot(row,id,kick),block||save?row.target:end,home(id));
  const throwing=a.restart==='throw_in'||startBall[1]>1.92&&!header&&pass;
  const release=contact(id,kick,header?'head':a.mode==='volley'?'volley':throwing?'throw':'kick',axis,header?.09:0,.02);
  if(row.setYaw!=null&&release.kind==='kick'){
   // Static restart. The plant leg must adjust to the ball instead of
   // the ball sliding along the ground to meet the shoe.
   const drift=distance(release.point,startBall);
   row.setDrift=drift;
   release.point.splice(0,3,...startBall)
  }
  const target=block||save;
  let apex=a.curve?.reduce((v,p)=>max(v,p[2]),0)||0;
  if(!Number.isFinite(apex))apex=0;
  const lift=min(shot?.64:6.2,max(0,apex-(shot?.46:.23)));
  if(target&&on(target)){
   const when=row.second?mapTime(row,(row.delay+row.flight)/(row.delay+row.flight+row.tail)):stop;
   const body=knot(row,target,when);
   const kind=save?'glove':(a.impactZ||0)>.78?'chest':'block';
   const face=aim(body,flat(release.point),home(target));
   const hand=contact(target,when,kind,face,kind==='glove'?min(.15,lift):lift,.045);
   row.impact=when;
   // A parry follows the keeper's existing lateral run. A standing catch
   // stays at chest level. Shift the glove target as well as the pose.
   if(save&&!a.caught){
    const old=row.paths[target][0];
    const lateral=(body[0]-old[0])*cos(face)-(body[1]-old[1])*sin(face);
    if(abs(lateral)>.63){
     hand.lean=Math.sign(lateral);
     hand.point[0]=body[0]+sin(face)*.384+hand.lean*cos(face)*.494;
     hand.point[2]=body[1]+cos(face)*.384-hand.lean*sin(face)*.494;
     hand.point[1]=.94
    }
   }
   if(row.second){
    if(on(a.next)&&!goal){
     contact(a.next,stop,'trap',aim(end,flat(hand.point),home(a.next)),.24,.21)
    }else node(stop,out,.31,.21);
   }
  }else if(goal)node(stop,out,lift,.036);
  else if(on(a.next)){
   const foe=a.next>100!==id>100;
   const late=pass&&a.pickup?.id===a.next&&a.pickup.time>a.impact+.04;
   let facing=aim(end,flat(release.point),home(a.next));
   const read=a.look;
   if(!foe&&read?.id===a.next&&!keeper(a.next)){
    const exit=aim(end,read.target,home(a.next));
    // Receive half-open. Under pressure keep the near shoulder to the ball.
    const angle=wrap(exit-facing);
    facing+=clamp(angle*(read.pressure?.29:.55),-1.49,1.49);
   }
   const trap=contact(a.next,stop,keeper(a.next)&&foe?'glove':row.arrivalKind||'trap',row.arrivalFace??facing,lift,.092);
   if(late){
    // A player chasing a pass after it has come down must finish the run.
    // Preserve the end of flight and the time spent chasing separately.
    const ratio=clamp((a.impact-(a.release||0))/max(.01,a.pickup.time-(a.release||0)),.38,.94);
    const landing=mix(kick,stop,ratio);
    // Preserve a short run-out to a late pickup. The old version
     // reused the foot itself as an earlier, second landing anchor.
     const runout=min(1.7,1.8*(stop-landing),.14*d(flat(release.point),flat(trap.point)));
     const point=line(trap.point,release.point,runout/max(.001,d(flat(release.point),flat(trap.point))));
     point[1]=.114;
    nodes.at(-1).arc=0;nodes.at(-1).drag=.13;
    nodes.splice(nodes.length-1,0,{time:landing,point,arc:lift,drag:.09,k:'landing'})
   }
  }else node(stop,out,lift,.08)
 }else{
  // A defender's header can redirect the ball. A missed aerial is not a kick.
  if(['aerial_defended','aerial_redirected'].includes(a.outcome)&&on(a.aerialWinner)){
   const win=a.aerialWinner,meet=start+span*.42;
   contact(win,meet,(a.impactZ||0)>1.38?'head':'chest',aim(knot(row,win,meet),flat(startBall),home(win)),.07,.03);
  }
  if(on(a.next))contact(a.next,stop,'trap',aim(row.paths[a.next][size],flat(startBall),home(a.next)),.14,.12);
  else node(stop,out,.13,.09)
 }
 if(goal){
  const sign=row.xg?1:-1;
  if(nodes.at(-1).time<stop-.0001)node(stop,out);
  const impact=nodes.at(-1).point;
  node(stop+.15,[row.xg+sign*2.09,max(.112,impact[1]-.12),impact[2]],.02,.23,'net');
  node(stop+.65,[row.xg+sign*1.46,.112,impact[2]],.09,.3,'drop')
 }
 row.final=nodes.at(-1).point
}

// Catch-up is paid for in seconds, never by raising player speed. The
// piecewise clock is shared by all bodies and by the ball including rebounds.
function timeMap(row,base,turns){
 const original=row.start,rawEnd=row.end,span=row.span;
 const intervals=[{at:original,t:base}];
 let clock=base;
 for(let j=1;j<row.nodes.length;j++){
  const n=row.nodes[j],last=row.nodes[j-1],a=last.point,b=n.point;
  const dx=distance(a,b),v=n.k==='drive'?10.5:n.k==='kick'||n.k==='head'?row.header?19:10.8:row.shot?29.5:row.pass?23:15;
  const need=(dx*(1+n.drag)+PI*n.arc)/v;
  const hit=n.contact||row.touches.find(h=>h.point===n.point),prior=hit&&turns[hit.id];
  const turn=prior?prior.time+abs(wrap(hit.yaw-prior.yaw))/8.68-clock:0;
  const actual=max(.001,n.time-last.time,need,turn);
  clock+=actual;
  if(hit)turns[hit.id]={time:clock,yaw:hit.yaw};
  intervals.push({at:n.time,t:clock})
 }
 const end=intervals.at(-1);
 if(rawEnd>end.at+.00001)intervals.push({at:rawEnd,t:clock+rawEnd-end.at});
 const toClock=t=>{
  const k=locate(intervals,t,'at'),a=intervals[k],b=intervals[k+1];
  return b?mix(a.t,b.t,clamp((t-a.at)/max(.000001,b.at-a.at))):a.t
 };
 row.original=original;row.baseSpan=span;row.map=intervals;
 for(const n of [...row.nodes,...row.touches])n.time=toClock(n.time);
 if(row.spill)row.spill=toClock(row.spill);row.kick=toClock(row.kick??original);
 row.stop=toClock(original+span);row.end=toClock(rawEnd);row.start=base;
 row.span=row.stop-row.start;row.impact=toClock(row.impact??original+span)
}
function progress(c,t){
 const k=locate(c.map,t,'t'),a=c.map[k],b=c.map[k+1];
 const raw=b?mix(a.at,b.at,clamp((t-a.t)/max(.00001,b.t-a.t))):a.at;
 return clamp((raw-c.original)/c.baseSpan)
}
// Resolve a flight between two actual contacts, not two file sections.
// Both adjacent actions keep their own poses but query the same flight.
function linkFlight(a,b){
 if(!a||b.hard||a.goal||a.prep||b.prep||a.a.stoppage)return;
 const aerial=a.a.outcome==='aerial_pending'&&(b.header||b.miss||b.a.mode==='volley');
 const cycle=a.run&&b.run&&a.carrier===b.carrier&&a.a.next===b.carrier&&a.a.outcome==='kept';
 if(!cycle&&!aerial)return;
 const last=a.nodes.at(-1),from=a.nodes.at(-2),to=b.nodes[1];
 if(!to||!from||cycle&&(last.k!=='drive'||from.k!=='drive'||to.k!=='drive'))return;
 const dt=to.time-from.time;
 if(dt<.08||cycle&&dt>.83)return;
 const dist=distance(from.point,to.point);
 if(cycle){
  if(dist/dt>10||dist>4.35)return;
  const first=aim(flat(from.point),flat(last.point)),second=aim(flat(last.point),flat(to.point));
  if(abs(wrap(first-second))>.86)return;
 }
 const arc=cycle?0:clamp(1.22625*dt*dt,.15,max(.35,min(5.6,last.arc+1.2)));
 const drag=cycle?min(.12,.38*dt*dt/max(.1,dist)):.05;
 const link={t0:from.time,t1:to.time,from:from.point,to:to.point,arc,drag};
 const evaluate=t=>between(link,t);
 if(cycle){
  // Leave a genuine extra touch in place if removing it would cause
  // excessive separation or take the ball through the runner.
  for(let k=1;k<12;k++){
   const t=mix(link.t0,link.t1,k/12),e=t<a.stop?a:b;
   const gap=d(xy(e,progress(e,t),e.carrier),flat(evaluate(t)));
   if(gap>1.43||gap<.30)return;
  }
  a.touches=a.touches.filter(q=>q.point!==last.point);
  last.k='rolling';delete last.contact
 }
 a.outFlight=b.inFlight=link;
 b.nodes[0].point=a.final=last.point=evaluate(a.stop);
}
function between(h,t){
 const u=clamp((t-h.t0)/(h.t1-h.t0)),v=line(h.from,h.to,u+h.drag*u*(1-u));
 v[1]+=4*h.arc*u*(1-u);return v
}
function trajectory(c,t){
 if(c.inFlight&&t<=c.inFlight.t1)return between(c.inFlight,t);
 if(c.outFlight&&t>=c.outFlight.t0)return between(c.outFlight,t);
 const k=locate(c.nodes,t,'time'),a=c.nodes[k],b=c.nodes[k+1];
 if(!b)return a.point.slice();
 const dt=b.time-a.time,u=clamp((t-a.time)/dt);
 const rolling=a.point[1]<=.12&&b.point[1]<=.12&&(c.run||b.k==='kick'||c.pass&&b.arc<.035);
 const drag=rolling?min(.31,.38*dt*dt/max(.02,distance(a.point,b.point))):b.drag,w=u+drag*u*(1-u);
 const v=line(a.point,b.point,w);
 if(!rolling)v[1]+=4*b.arc*u*(1-u);
 return v
}
function preparePoses(rows){
 const last={},pulses={};
 for(const c of rows){
  for(const hit of c.touches)(pulses[hit.id]??=[]).push(hit);
  c.bones={};
  for(const n of c.ids){
   const data=c.bones[n]={dist:[],yaw:[]},path=c.paths[n];
   let phase=last[n]?.dist??n*.137,face=last[n]?.yaw??home(n);
   for(let j=0;j<=size;j++){
    const a=path[max(0,j-2)],b=path[min(size,j+2)];
    if(j){
     const ds=d(path[j],path[j-1]);
     // Use local travel time. A pause for a turn elsewhere in this action
     // must not shorten this stride or cause a burst of high cadence.
     const at=x=>{const u=c.original+c.baseSpan*x/size,l=locate(c.map,u,'at'),a=c.map[l],b=c.map[l+1];return b?mix(a.t,b.t,clamp((u-a.at)/(b.at-a.at))):a.t};
     const dt=max(.00001,at(j)-at(j-1));
     phase+=ds/mix(1.40,3.93,clamp(ds/dt/6.8));
    }
    const local=c.original+c.baseSpan*j/size;
    const at=locate(c.map,local,'at'),u=c.map[at],v=c.map[at+1];
    const t=v?mix(u.t,v.t,clamp((local-u.at)/max(.000001,v.at-u.at))):u.t;
    const inPlay=flat(trajectory(c,t));
    const to=keeper(n)?home(n):d(a,b)>.12?aim(a,b,face):aim(path[j],inPlay,face);
    const yaw=c.hard&&j===0?to:face+clamp(wrap(to-face),-5.8*c.span/size,5.8*c.span/size);
    face=yaw;
    data.dist.push(phase);data.yaw.push(yaw)
   }
   last[n]={dist:phase,yaw:face}
  }
 }
 return pulses
}
// Precompute a support point for every stride, independent of camera,
// playback rate and seeking order. The contact stays fixed in world space.
function plantTable(rows){
 let anchors={};
 for(const c of rows){
  if(c.hard)anchors={};
  for(const id of c.ids){
   if(keeper(id))continue;
   const {dist,yaw}=c.bones[id];
   const map=anchors[id]??={};
   c.bones[id].plants=map;
   for(let j=1;j<=size;j++){
    const a=c.paths[id][j-1],b=c.paths[id][j],ds=dist[j]-dist[j-1];
    if(ds<.00001)continue;
    const run=clamp(d(a,b)*size/c.span/6.8),mid=(.58-.35*run)/2;
    for(const side of [-1,1]){
     const offset=side>0?.5:0,k=floor(dist[j]+offset),target=k-offset+mid;
     for(let m=0;m<=1;m++){
      const key=2*(k-m)+offset*2;
      const w=clamp((target-m-dist[j-1])/ds),score=abs(dist[j-1]+ds*w-target+m);
      if(score>.3||map[key]&&map[key].score<=score)continue;
      const face=mix(yaw[j-1],yaw[j],w);
      map[key]={x:mix(a[0],b[0],w)+side*.107*cos(face),z:mix(a[1],b[1],w)-side*.107*sin(face),face,score}
     }
    }
   }
  }
 }
}
function plant(g,x,z,yaw,speed,phase,side){
 if(!g||speed<.6)return null;
 const offset=side>0?.5:0,k=floor(phase+offset),u=phase+offset-k,support=.58-.35*clamp(speed/6.8);
 const a=g[2*k+2*offset];
 if(!a||u>support+.028)return null;
 const weight=smooth((speed-.6)/.62)*smooth(u/.031)*smooth((support+.012-u)/.043);
 const dx=a.x-x,dz=a.z-z;
 return {x:clamp(dx*cos(yaw)-dz*sin(yaw),-.27,.27),z:clamp(dx*sin(yaw)+dz*cos(yaw),-.48,.48),weight,turn:clamp(wrap(a.face-yaw),-.42,.42)}
}

// Inject physical contact bearings in the heading track. Allocate enough
// turning time between two mandatory contacts and bound every intermediate
// rotation in both directions. Interpolating this track avoids the nearest
// touch switching the player's facing by 180 degrees in a single frame.
function bindHeadings(rows){
 let tracks={},groups=[];
 for(const c of rows){
  if(c.hard)tracks={};
  for(const n of c.ids){
   if(!tracks[n]){tracks[n]=[];groups.push(tracks[n])}
   const b=c.bones[n],list=b.track=tracks[n];
   for(let j=0;j<=size;j++){
    const at=c.original+c.baseSpan*j/size,idx=locate(c.map,at,'at'),a=c.map[idx],next=c.map[idx+1];
    const time=next?mix(a.t,next.t,clamp((at-a.at)/(next.at-a.at))):a.t;
    if(list.length&&list.at(-1).time>=time-.00001)continue;
    list.push({time,yaw:b.yaw[j]})
   }
  }
  for(const h of c.touches)tracks[h.id].push({time:h.time,yaw:h.yaw,fixed:true});
 }
 for(const list of groups){
  list.sort((a,b)=>a.time-b.time);
  // Solve each interval between mandatory bearings in one unwrapped
  // angular coordinate. The player must not take a long route across
  // the +/-pi cut just because an intermediate idle glance faces away.
  const fixed=list.map((p,k)=>p.fixed?k:-1).filter(k=>k>=0);
  const start=fixed[0]??0;
  for(let j=start-1;j>=0;j--){
   const a=list[j+1],q=list[j],maxTurn=max(0,a.time-q.time)*8.75;
   q.yaw=a.yaw+clamp(wrap(q.yaw-a.yaw),-maxTurn,maxTurn)
  }
  let left=start;
  for(const right of [...fixed.slice(1),list.length]){
   const a=list[left],b=list[right],finish=b?a.yaw+wrap(b.yaw-a.yaw):0;
   for(let j=left+1;j<=min(right,list.length-1);j++){
    const p=list[j-1],q=list[j],m=max(0,q.time-p.time)*8.75;
    const candidate=p.yaw+wrap(q.yaw-p.yaw);
    if(!b){q.yaw=clamp(candidate,p.yaw-m,p.yaw+m);continue}
    const remain=max(0,b.time-q.time)*8.75;
    const frac=clamp((q.time-a.time)/max(.000001,b.time-a.time));
    const desired=mix(mix(a.yaw,finish,frac),candidate,smooth((b.time-a.time-.45)/.55));
    q.yaw=clamp(desired,max(p.yaw-m,finish-remain),min(p.yaw+m,finish+remain))
   }
   left=right
  }
 }
}
function directionAt(list,t){
 const j=locate(list,t,'time'),p=list[j],q=list[j+1];
 return q?mix(p.yaw,q.yaw,clamp((t-p.time)/max(.000001,q.time-p.time))):p.yaw
}

function nearTouch(list,t){
 if(!list?.length)return null;
 const j=locate(list,t,'time'),left=list[j],right=list[j+1];
 const h=right&&abs(t-right.time)<abs(t-left.time)?right:left;
 return abs(t-h.time)<.51?h:null
}
function pose(c,u,id,t,q,h,inPlay){
 const points=c.paths[id],data=c.bones[id],k=u*size,j=min(size-1,floor(k)),w=k-j;
 const x=mix(points[j][0],points[j+1][0],w),z=mix(points[j][1],points[j+1][1],w);
 const left=xy(c,progress(c,max(c.start,t-.07)),id),right=xy(c,progress(c,min(c.stop,t+.07)),id);
 const speed=t>c.stop?0:d(left,right)/max(.07,min(c.stop,t+.07)-max(c.start,t-.07));
 let yaw=directionAt(data.track,t),phase=mix(data.dist[j],data.dist[j+1],w);
 const power=clamp(speed/6.8),keeperHere=keeper(id);
 let hit=null,trap=null,block=null,dribble=0,hold=c.inHand&&id===c.carrier?1:0,punch=0,throwing=0;
 if(h){
  const dt=t-h.time,s=abs(dt),isDrive=h.kind==='drive';
  const ease=smooth((isDrive?.215-s:.39-s)/(isDrive?.19:.315));

  if(isDrive){
   dribble=ease;

  }
  if(h.kind==='kick'||h.kind==='head'||h.kind==='volley')hit={...h,power:c.shot?1:.66,header:h.kind==='head'};
  if(h.kind==='trap')trap=h;
  if(h.kind==='block'||h.kind==='chest')block={...h,limb:h.kind==='chest'?'chest':'foot'};
  if(h.kind==='throw')throwing=ease;
  if(h.kind==='glove'){if(c.a.caught)hold=ease;else punch=ease}
 }
 const lean=h?.lean||0;
 const diveSign=lean||((c.pos[1]-z)*Math.sign(sin(home(id)))<=0?1:-1);
 const meet=c.saveWindow||c.stop;
 const dive=lean?.66*smooth((t-h.time+.32)/.32)*(1-smooth((t-h.time-.05)/.44)):
  c.goal&&id===c.a.keepers[1-c.a.side]?smooth((t-meet+.38)/.45)*(1-smooth((t-meet-.5)/.83)):0;
 const cheer=c.goal&&id===c.carrier&&c.a.scoreAfter[c.a.side]>c.a.score[c.a.side]?smooth((t-c.stop-.08)/.58):0;
 const ready=keeperHere&&!hit&&!trap?clamp((24-d([x,z],inPlay))/14)*(1-dive):0;
 const look=clamp(wrap(aim([x,z],inPlay,yaw)-yaw),-.92,.92)*(1-cheer);
 const bank=power*clamp(wrap(data.yaw[min(size,j+1)]-data.yaw[max(0,j-1)])*.4,-1,1);
 const leftPlant=plant(data.plants,x,z,yaw,speed,phase,-1),rightPlant=plant(data.plants,x,z,yaw,speed,phase,1);
 return {x,z,speed,yaw,phase,lockDrive:true,leftPlant,rightPlant,hit,trap,block,hold,punch,throwing,saveX:lean*.494,saveY:lean?.94:.938,saveZ:lean?.384:.526,dribble,ready,dive,diveSign,recovery:smooth((t-c.stop)/.7),cheer,celebrationTime:max(0,t-c.stop),scorer:id===c.carrier,look,bank,brake:0,backstep:keeperHere&&speed>.1?clamp((left[0]-right[0])*sin(home(id))*3):0,energy:c.a.stamina[id]??100}
}
export function createLive(data){
 const rows=routes(data),names={},markers=[],touches=[];
 let previous=null;
 for(const [j,c] of rows.entries()){
  c.grounded=rows[j+1]?.race;
  Object.assign(names,c.a.squad);anchorRuns(c,previous);strideRuns(c,previous,rows[j+1]);velocityControl(c);spaceRuns(c);
  contacts(c,previous);
  previous=c
 }
 let duration=0,turns={};
 for(const c of rows){
  if(c.hard)turns={};timeMap(c,duration,turns);duration=c.end;
  if(c.goal&&c.strike){
   const who=c.a.keepers[1-c.a.side];let best=Infinity;
   if(c.paths[who])for(let j=0;j<=32;j++){
    const t=mix(c.kick,c.stop,j/32),gap=d(xy(c,progress(c,t),who),flat(trajectory(c,t)));
    if(gap<best){best=gap;c.saveWindow=max(c.kick+.16,t)}
   }
  }
  if(c.shot&&!c.miss||c.goal)markers.push({time:c.kick,finish:c.stop,actor:c.carrier,goal:c.goal,index:c.index})
 }
 for(let j=1;j<rows.length;j++)linkFlight(rows[j-1],rows[j]);
 for(const c of rows)touches.push(...c.touches);
 const bins={};
 for(const c of rows){const r=c.a.round;const b=bins[r]??={first:c.start};b.last=c.end}
 const pulses=preparePoses(rows);bindHeadings(rows);plantTable(rows);
 function sample(time){
  const t=clamp(time,0,duration),c=rows[locate(rows,t,'start')],u=progress(c,t);
  const a=c.a,b=trajectory(c,t),inPlay=flat(b),p={};
  for(const id of c.ids)p[id]=pose(c,u,id,t,b,nearTouch(pulses[id],t),inPlay);
  const scored=c.goal&&t>=c.stop;
  const r=a.round,clock=bins[r],seconds=clamp((r-1+(t-clock.first)/max(.001,clock.last-clock.first))*67.5,0,5400);
  const current=c.touches.findLast(h=>h.time<=t+.03)?.id||c.carrier;
  const focus=p[current]?current:c.ids[0];
  const message=scored?'进球':c.block&&t>=c.impact?'封堵':c.save&&t>=c.impact?a.caught?'门将抱住':'门将扑出':label(a);
  return {p,ball:b,focus,score:scored||t>=c.stop?a.scoreAfter:a.score,seconds:t>=duration?5400:seconds,label:message,goal:scored,index:c.index,time:t,poseTime:t}
 }
 return {sample,duration,names,markers,touches,events:rows,ids:Object.keys(names).map(Number)}
}
