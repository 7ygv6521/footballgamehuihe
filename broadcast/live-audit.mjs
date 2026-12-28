// Inspect both engine events and actual world-space samples, including seams.
export function audit(c,full){
 const stats={liveSeconds:Math.round(c.duration)},alerts=[],maxima={};
 const count=(k,n=1)=>stats[k]=(stats[k]||0)+n;
 const high=(k,v)=>stats[k]=Math.max(stats[k]||0,Number(v.toFixed(3)));
 const issue=(k,e,...args)=>{count(k);if(!maxima[k]&&k==='longSet')console.log('CHECK set',full.seed,e.index,e.a.type,e.nodes.slice(0,2),e.paths[e.carrier][0],e.a.previous[e.carrier],e.a.restart);
 if(!maxima[k]){alerts.push([k,e.index,...args]);maxima[k]=true}};
 const flat=(v,p)=>Math.hypot(v.x-p[0],v.z-p[2]);
 const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
 let last=null,prior=null;
 for(const e of c.events){
  const a=e.a,ids=e.ids;
  if(e.outFlight){
   count(e.run?'throughPush':'throughAir');
   const t=e.stop,h=.001;
   const p=c.sample(t-h).ball,q=c.sample(t).ball,r=c.sample(t+h).ball;
   const j=Math.hypot(...p.map((v,k)=>(v+r[k]-2*q[k])/h));
   high('maxFreeImpulse',j);if(j>.1)issue('freeImpulse',e,j);
  }
  if(e.setDrift!=null){
    count("stillStart");high("maxPlantGap",e.setDrift);
    if(e.setDrift>.12)issue("plantGap",e,e.setDrift);
    if(length(e.nodes[0].point,e.nodes[1].point)>.00001)issue('falseStart',e);
  }
  if(e.goal&&!(Math.abs(e.nodes.find(n=>Math.abs(n.time-e.stop)<.00001)?.point[0]-e.xg)<.06))issue('badNet',e,a.outcome);
  if(a.outcome==='blocked'&&!e.touches.some(t=>t.id===a.first&&['block','chest'].includes(t.kind)))issue('noBlock',e);
  if(['aerial_defended','aerial_redirected'].includes(a.outcome)&&!e.touches.some(t=>t.id===a.aerialWinner&&['head','chest'].includes(t.kind)))issue('noRedirect',e);
  if(a.outcome==='saved'&&!e.touches.some(t=>t.kind==='glove'))issue('noSave',e);
  if(e.pass&&a.next&&!e.touches.some(t=>t.id===a.next))issue('noRec',e,a.outcome,a.next);
  if(e.race&&a.next){
   count('pickups');const drift=length(e.nodes[0].point,e.nodes.at(-1).point);if(drift>.02)issue('raceSlip',e,a.outcome,drift,prior?.a.outcome);
   high('maxRaceDrift',drift);if(drift>.8)issue('movingPickup',e,+drift.toFixed(2),a.outcome)
  }
  if(e.strike&&!e.header&&a.mode!=='volley'){
   const gap=length(e.nodes[0].point,e.nodes[1].point);
   high('maxSet',gap);if(gap>1.6)issue('longSet',e,a.outcome,+gap.toFixed(1),prior?.a.outcome,prior?.a.next,a.actor)
  }
  if(e.hard||e.prep)last=null;
  if(e.prep){prior=e;continue}
  for(const t of e.touches){
   count('anchors');
   const frame=c.sample(Math.max(e.start,t.time-.00001)),v=frame.p[t.id];
   if(v){
    const dy=Math.abs(Math.atan2(Math.sin(t.yaw-v.yaw),Math.cos(t.yaw-v.yaw)));
    if(dy>.002)issue('wrongFacing',e,t.id,t.kind,dy);
   }
   if(!v||flat(v,t.point)>(t.kind==='volley'?.82:.76)||length(frame.ball,t.point)>.001)issue('badAnchor',e,t.kind,t.id);
  }
  for(let k=0;k<e.ids.length;k++)for(let h=0;h<k;h++){
   const A=e.paths[e.ids[k]],B=e.paths[e.ids[h]];
   for(let j=1;j<A.length;j++){
    const x=A[j-1][0]-B[j-1][0],z=A[j-1][1]-B[j-1][1],dx=A[j][0]-B[j][0]-x,dz=A[j][1]-B[j][1]-z;
    const u=Math.max(0,Math.min(1,-(x*dx+z*dz)/(dx*dx+dz*dz+.00000001)));
    if((x+dx*u)**2+(z+dz*u)**2<.3*.3){issue('crossing',e,e.ids[k],e.ids[h],j,a.outcome);break}
   }
  }
  const steps=Math.ceil((e.end-e.start)*18);
  let clash=false;
  for(let j=0;j<=steps;j++){
   const time=j===steps?e.end-.00001:e.start+(e.end-e.start)*j/steps;
   const frame=c.sample(time),{ball,p}=frame;
   count('frames');
   if(!ball.every(Number.isFinite)||!p[frame.focus]||!Number.isFinite(frame.seconds))throw Error('nonfinite ball/clock or missing focus at '+e.index);
   if(last){
    const dt=time-last.time,s=length(last.ball,ball)/dt;
    high('maxBall',s);if(s>36)issue('ballJump',e,j,+s.toFixed(1),prior?.a.outcome,a.outcome);
   }
   let close=false;
   for(let k=0;k<ids.length;k++){
    const id=ids[k],v=p[id],b=last?.p[id];
    if(![v.x,v.z,v.yaw,v.phase,v.speed].every(Number.isFinite))throw Error('nonfinite player at '+e.index+' #'+id);
    if(b){
     const s=Math.hypot(b.x-v.x,b.z-v.z)/(time-last.time);
     const yaw=Math.abs(Math.atan2(Math.sin(v.yaw-b.yaw),Math.cos(v.yaw-b.yaw)))/(time-last.time);
     high('maxTurn',yaw);
     if(yaw>8.8)issue('turnJump',e,id,j,yaw);
     if(Math.abs(v.phase-b.phase)>.18)issue('strideJump',e,id,j,v.phase-b.phase);
     high('maxPlayer',s);if(s>9.51)issue('bodyJump',e,id,j,+s.toFixed(2),a.outcome)
    }
    for(let h=0;h<k;h++){
     const o=p[ids[h]];
     if((v.x-o.x)**2+(v.z-o.z)**2<.30**2){close=true;if(!clash){issue('clash',e,id,ids[h],j,a.outcome);clash=true}}
    }
   }
   if(close)count('overlapFrames');
   if(e.run&&time<(e.spill||e.stop)-.02){
    const gap=flat(p[a.actor],ball);high('maxLead',gap);
    if(gap>2.35){count('far_'+a.outcome);issue('farCarryFrame',e,a.outcome,j,+gap.toFixed(2),a.actor,a.next)}
   }
   last=frame
  }
  prior=e
 }
 if(c.sample(c.duration).score.join('-')!==full.score.join('-'))throw Error('wrong final score');
 return {stats,alerts}
}