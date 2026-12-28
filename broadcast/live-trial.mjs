import {readFileSync} from 'node:fs';
import {tempo} from './tempo.mjs';
import {play} from './full-match.mjs';
import {writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const initial=[205,101,108,106,104,210,107,207,201,202,206,103,102,105,211,244];
const idx=+process.env.GROUP*4+Number(process.argv[2]),seed=process.env.PASS?.startsWith('normal')?600+idx:initial[idx]??(300+idx);
const enabled=process.env.LIVE==='yes';
const stage=process.env.PASS||'';
const j=idx%50,variant=Math.floor(j/10);
const fixture=/^(varied|normal)/.test(stage)?{formation:j%10,order:['attack','possession','wing','counter','defend'][variant],
 lane:['balanced','left','center','right'][(j+variant+(stage.startsWith("normal")&&idx>=50?2:0))%4],delta:stage.startsWith("normal")?0:idx<50?1:-1}:undefined;
const start=performance.now();
const full=play(seed,true,enabled,fixture),ms=Math.round(performance.now()-start);
const {events,score}=full;
assert.equal(full.round,80);assert.equal(full.phase,'end');assert.equal(full.halves,1);
const hash=createHash('sha256').update(JSON.stringify(events.map(a=>[a.round,a.type,a.actor,a.next,a.ball,a.end,a.scoreAfter]))).digest('hex').slice(0,18);
if(['R1','R2'].includes(process.env.PASS?.slice(0,2))){
 const prev=JSON.parse(readFileSync('broadcast/open-play-evidence.json','utf8')).tests.o12.perSeed.find(r=>r.seed===seed);
 assert.equal(hash,prev.hash,'presentation must not change match');
}
if(stage.startsWith('classic')){
 const base=JSON.parse(readFileSync('broadcast/open-play-evidence.json','utf8')).tests.baseo12.perSeed;
 assert.equal(hash,base.find(a=>a.seed===seed).hash,'classic match changed');
}
if(/^R7/.test(stage)){
 const before=JSON.parse(readFileSync('broadcast/paired-seven.json','utf8'));
 assert.equal(hash,before[seed],'optimization changed match '+seed);
}
if(/^normalB|^variedB/.test(stage)){
 const baseline=JSON.parse(readFileSync('broadcast/matrix-seven.json','utf8'));
 assert.equal(hash,baseline[stage.startsWith('varied')?'varied':'normal'][seed],'match changed at '+seed);
}
const q={seed,fixture,hash,score:score.join('-'),ms,events:events.length,goals:score[0]+score[1]};
const add=(k,n=1)=>q[k]=(q[k]||0)+n;
const d=(p,b)=>Math.hypot(p[0]-b[0],p[1]-b[1]);
const same=(n,m)=>n>100===m>100;
let worst=[],touch=[],order=[],over=[];
for(const [i,a] of events.entries()){
 if(i)assert.deepEqual(a.score,events[i-1].scoreAfter);
 if(enabled&&i&&events[i-1].outcome==='loose'&&!events[i-1].next&&
    events[i-1].phase!=='halftime'&&!events[i-1].stoppage&&!a.restart&&a.type!=='preparation'){
   assert.equal(a.type,'scramble','Unclaimed ball skipped the chase at '+seed+' '+i);
   add('checkedLoose');
 }
 for(const f of a.samples)assert.ok([...Object.values(f.players),f.ball].flat().every(Number.isFinite));
 add(a.type);
 if(a.usedLook){
   assert.equal(a.actor,a.usedLook,'receiver planning belongs to another player');
   assert.equal(events[i-1]?.next,a.actor,'uncontrolled ball cannot trigger a prepared play');
   assert.equal(events[i-1]?.look?.id,a.actor,'expired plan');
 }
 if(a.type==='carry'&&!a.restart&&!(a.probes?.prepared>=0))add("missingShape");
 if(a.look){
  add('read');
  const b=events[i+1];
  if(a.next===a.look.id&&b?.actor===a.look.id&&!a.stoppage){
    add('controlledRead');
    if(b.usedLook)add("usedPlan");else {add(a.heldRead?"droppedAtSlot":"notSettled");add("replace_"+b.type+"_"+b.ordinary);if(seed===205)console.log("CONTACT planning",i,a.phase,b.type,b.desc,b.entered,b.ordinary,b.restart,b.actor,b.usedLook,a.heldRead)}
    if(a.look.action!==b.type)add("newDecision")
  }else add("discard")
 }
 if(a.outcome==='aerial_missed'&&a.aerialCount===0)add('emptyAir');
 if(a.outcome==='loose')add('lost_'+a.type);
 if(a.handoff===false)add('airToGround');
 if(a.handoff===true)add('airReady');
 if(a.leadShort)add('shortened');
 if(a.landingRuns)add('approachAfterLanding');
 if(a.type==='scramble'&&!a.next){add('unclaimed_'+a.raceDrop);console.log('CONTACT unclaimed',seed,i,a.raceDrop,a.outcome,a.reset,events[i+1]?.type,events[i+1]?.outcome)}
 if(a.diag){add('loose_'+a.diag[0]);add('loose_'+a.diag[1]);if(a.diag[2]>1.05)add('loose_gap')}
 if(a.type==='pass'&&a.pitch&&a.pitch.gap>1)add('missGate');
 if(a.outcome)add('result_'+a.outcome);
 if(a.type==='shoot'&&a.actual!==false){
   add('attempts');
   let p=a.previous[a.actor],dx=a.side?p[0]:105-p[0];
   if(dx<25&&Math.abs(p[1]-34)<18&&!Object.entries(a.previous).some(([n,x])=>!same(+n,a.actor)&&n%100!==1&&(a.side?x[0]:105-x[0])<dx&&Math.abs(x[1]-p[1])<6))add('oneOnOne')
 }
 if(a.type==='pass'&&a.next&&same(a.actor,a.next))add('passTeam');
 if(a.reboundTest){
   const b=a.reboundTest;
   assert.ok(!b.priorPickup&&!b.lostRuns,'poked ball interrupted a planned defensive run at '+i);
   if(b.owner){
     assert.ok(b.root&&b.from&&d(b.root,b.target)<=.902&&d(b.from,b.target)<=.91,'poked ball credited out of reach at '+i);
   }
 }
 if(a.type==='carry'){
   const s=a.previous[a.actor],v=a.end[a.actor],g=(s[0]-v[0])*(a.side?1:-1);
   const ids=Object.keys(a.previous).map(Number).filter(n=>!same(n,a.actor)&&n%100!==1).sort((j,k)=>d(a.previous[j],s)-d(a.previous[k],s));
   let j=ids[0];
   if(j&&g>=4&&d(a.previous[j],s)<8){
    add('danger');
    const close=ids.filter(n=>d(a.previous[n],s)<8);
    if(close.some(n=>d(a.previous[n],a.end[n])<.25))add('idle');
    if(d(a.previous[j],a.end[j])<.25){
     add('idleNearest');add('near_'+a.duties[j]);
     if(Math.max(...a.samples.map(f=>d(f.players[j],a.previous[j])))<.25){
      if(stage==='diagnose')console.log('HOLD',seed,i,JSON.stringify([a.duties[j],a.stillCause?.[j],a.outcome,a.duration,a.previous[j],a.previous[a.actor],a.end[a.actor]]));
      add('frozen_'+a.duties[j]);add('frozen');if(a.stillCause)add('cause_'+a.stillCause[j]);
     }
    }
    if(d(a.end[j],v)>d(a.previous[j],s)+5&&Math.abs(a.end[j][1]-34)>Math.abs(a.previous[j][1]-34)+3)add('away');
    if(seed===205)order.push([i,j,a.previous[j],a.end[j],s,v]);
   }
 }
 if(a.outcome==='blocked'&&a.first){
   const n=a.first,x=Math.min(24,24*a.impact/a.duration),j=Math.floor(x),A=a.samples[j]?.players[n]||a.end[n],B=a.samples[j+1]?.players[n]||a.end[n];
   const gap=d(A.map((v,k)=>v+(B[k]-v)*(x-j)),a.impactPoint);
   if(gap>1.45)add('sampleFarBlock');
   const exact=a.exactContact?.[n]?d(a.exactContact[n],a.impactPoint):gap;
   if(exact>1.45)add('farBlock');
   if(gap>1.45||exact>1.45)console.log('CONTACT block',seed,i,gap,exact,a.first,a.pitch?.player,a.pitch?.gap,a.impact,a.duration,JSON.stringify([a.impactPoint,A,B,a.exactContact?.[n]]));
   touch.push([i,n,+gap.toFixed(2),a.impactPoint,a.change?.block?.gap]);
 }
 if(a.type==='pass'&&a.outcome==='intercept'&&a.first&&a.impactPoint){
   const p=a.pickup,at=p?.time??a.impact,owner=p?.id||a.first;
   const x=Math.min(24,24*at/a.duration),j=Math.floor(x),A=a.samples[j]?.players[owner]||a.end[owner],B=a.samples[j+1]?.players[owner]||a.end[owner],body=A.map((v,k)=>v+(B[k]-v)*(x-j));
   const gap=d(p?a.exactPickup?.[owner]||body:a.exactContact?.[owner]||body,p?.point||a.impactPoint);
   if(p)add('groundIntercept');
   if(gap>2)console.log('CONTACT',seed,i,'intercept',gap,a.pitch?.gap,at,a.duration,owner,a.pitch?.player,a.blockedBy,p?.cause,JSON.stringify([body,p?.point,a.end[owner]]));
   if(gap>2)add('farIntercept')
 }
 if(a.change?.moves)add('shift',a.change.moves);
 if(a.probes)for(const [k,n] of Object.entries(a.probes))if(Number.isFinite(n))add('probe_'+k,n)
}
// Player-seconds, not action counts: long and short passes contribute
// in proportion to live time. Exclude restarts, the ball carrier and keepers.
if(enabled){
 for(const a of events){
  if(a.restart||a.reset||a.stoppage||!['pass','carry'].includes(a.type))continue;
  const ids=Object.keys(a.previous).map(Number).filter(id=>id%100!==1);
  const attack=ids.filter(id=>same(id,a.actor)),defend=ids.filter(id=>!same(id,a.actor));
  const dx=a.side?-1:1,goal=a.side?0:105;
  for(let j=0;j<24;j+=3){
   const points=a.samples[j].players,dt=a.duration/8;
   const x=points[a.actor];
   for(const id of attack){
    if(id===a.actor||id===a.next)continue;
    const p=points[id];
    if(Math.abs(p[0]-goal)>16.5||Math.abs(p[1]-34)>20.16)continue;
    add('boxSeconds',dt);
    if(!defend.some(n=>d(points[n],p)<3))add('openBox',dt);
   }
   if(a.type==='carry'&&dx*(x[0]-52.5)>0){
    add('advanced',dt);
    if(!defend.some(n=>d(points[n],x)<4.5))add('freeCarry',dt);
    const edges=attack.filter(n=>n!==a.actor&&Math.min(points[n][1],68-points[n][1])<68*2/13);
    if(edges.some(n=>dx*(points[n][0]-x[0])>=-14&&d(points[n],x)<=35))add('widthInReach',dt)
   }
  }
 }
 for(const k of ['openBox','boxSeconds','advanced','freeCarry','widthInReach'])q[k]=Math.round(100*(q[k]||0))/100;
}
if(seed===205||seed===101||seed===108){
 console.log('EXAMPLE',seed,JSON.stringify({order,touch,info:events.slice(0,3).map(a=>[a.type,a.outcome,a.active,a.change,a.roles?.slice(0,3)])}).slice(0,2300));
}
if(process.env.STAGE==='live'){
 const {createLive}=await import('./live-motion.js');
 const {audit}=await import('./live-audit.mjs');
 const c=createLive(full);const report=audit(c,full);
 if(/^R7/.test(stage)&&seed===108){
   const run=c.events.find(w=>w.index===197);
   assert.equal(run.a.actor,9);
   const path=run.paths[9],end=path.at(-1);
   for(let i=18;i<24;i++)assert.ok(d(path[i+1],end)<=d(path[i],end)+.001,'late backstep on the short controlled run');
   console.log('PASS carry seam',seed,run.index,JSON.stringify(path.slice(-4)));
 }
 const {out,facts}=tempo(c);
 Object.assign(q,report.stats,out);
 for(const w of c.events){
  const a=w.a;
  for(const h of a.contactTape||[]){
   if(h.kind==='release'||h.id%100===1||!w.pass||!w.arrivalKind||h.id!==a.next)continue;
   const t=w.touches.find(t=>t.id===h.id&&t.kind===w.arrivalKind);
   assert.ok(t,'missing receipt at '+w.index);
   const delta=d(h.point,[t.point[0],t.point[2]]);
   add('boundPass');add('targetCM',Math.round(100*delta));
   if(delta>.1)add('offsetPass');
   q.maxTargetCM=Math.max(q.maxTargetCM||0,Math.round(100*delta));
   if(delta>.32)console.log('ANCHOR LIMIT',seed,w.index,h.id,delta,h.point,t.point);
  }
  if(!w.prep&&!w.hard&&!a.stoppage&&!w.goal&&!a.restart&&!a.reset&&w.span>=.75){
   const involved=new Set([a.actor,a.first,a.receiver,a.touch,a.next,a.blockedBy,a.aerialWinner,a.claimed,...(a.chasers||[]),...a.keepers,...w.touches.map(n=>n.id)]);
   const mid=c.sample(w.start+w.span*.5);
   for(const id of w.ids){
    if(involved.has(id))continue;
    const raw=a.samples.map(s=>s.players[id]),end=a.end[id];
    if(d(raw[0],end)<1.5||d(w.paths[id][0],raw[0])>.1||d(w.paths[id][24],end)>.1)continue;
    add('motionChecks');
    if(raw.slice(12).some(p=>d(p,end)>.05))continue;
    const p=mid.p[id],error=d([p.x,p.z],end);
    add('early');if(error>1)add('late');
    if(raw.slice(1,13).every((p,i)=>24*d(p,raw[i])/w.span<=9.45)){
     add('feasible');if(error>1)add('lateFeasible');
    }
    if(seed===108&&w.index===231&&id===110)q.alanGap=+error.toFixed(3);
   }
  }
  if(!w.hard&&!w.a.restart&&!w.prep){
    let still=0,eligible=0,near=0,active=0,teams=new Set();
    for(const id of w.ids){
      if(id%100===1||w.touches.some(t=>id===t.id)||id===w.carrier||id===w.a.next)continue;
      const p=w.paths[id],max=Math.max(...p.map(v=>d(v,p[0]))),dist=d(w.a.previous[id],w.a.samples[0].ball);
      eligible++;
      if(max<.25)still++;else {active++;if(!w.a.active.some(r=>r[0]===id))teams.add(id>100?1:0)}
      if(max<.25&&dist<10)near++;
      if(max<.25&&w.span>=1.5)add('holdLong');
    }
    add('spotAll',eligible);add('spotHeld',still);add('spotNear',near);
    if(w.race){
      if(teams.size<2||still>=16)console.log('CHECK short',seed,w.index,w.span,still,teams.size,w.a.next);
      if(w.span>=.55&&teams.size<2) console.log("TRACE RACE",seed,w.index,JSON.stringify([w.a.duration,w.span,w.a.active,w.a.chasers,w.ids.map(n=>[n,+Math.max(...w.paths[n].map(v=>d(v,w.paths[n][0]))).toFixed(2)])]));
      if(still>=16&&w.span>=.55){
       add('longFreeze');
       console.log('SPOT',seed,w.index,w.span,JSON.stringify([w.a.duration,w.a.chasers,w.a.probes,w.a.start,w.a.chasers.map(id=>[w.a.previous[id],w.a.end[id]])]))
      }
      add('seenRace');if(teams.size===2)add('bothReact');
      if(w.span>=.55){add('longRace');if(teams.size===2)add('bothLong');}
      add('spotRace',eligible);add('spotWaiting',still);if(still>=16)add('spotTeam');}
  }
  if(w.deferred)add('independent',w.deferred);
  if(w.pass&&w.a.outcome==='complete'&&w.baseSpan>w.active+.21)add('extraPassTime');
 }
 if(idx<4){
  const options={};for(const [i,e] of c.events.entries()){
   const b=c.events[i+1];if(!b||e.hard||b.hard)continue;
   const put=k=>options[k]??=[+Math.max(0,e.start-.7).toFixed(1),e.index,e.a.actor,e.a.next,e.a.outcome];
   if(e.outFlight&&e.run)put("stride");
   if(e.outFlight&&!e.run)put("air");
   if(e.a.look&&e.a.next&&b.a.usedLook&&b.pass&&b.kick-e.end<.3)put("read");
   if(e.a.probes?.timed&&e.a.outcome==="tackled")put("duel");
   if(e.goal)put("goal");
   if(e.race)put("race");
  }
  console.log('CONTACT demo',idx+1,JSON.stringify(options))
 }
 if(facts.length&&idx<4)console.log("TEMPO",seed,JSON.stringify(facts));
 if(report.alerts.length)console.log('ALERT',seed,JSON.stringify(report.alerts.slice(0,8)));
 if(report.alerts.length){
  process.exitCode=1;
  for(const issue of report.alerts.slice(0,4)){
    const k=c.events.findIndex(e=>e.index===issue[1]);
    for(const e of c.events.slice(Math.max(0,k-1),k+1)){
      const ids=issue[0]==='crossing'||issue[0]==='clash'?issue.slice(2,4):[e.a.actor,e.a.next];
      const details=ids.map(id=>[id,e.a.previous[id],e.a.end[id],e.paths[id]?.map(p=>p.map(x=>+x.toFixed(3)))]);
      console.log('DIAG7',seed,issue[0],JSON.stringify([e.index,e.a.type,e.a.outcome,e.span,e.a.duration,e.carrier,e.a.next,e.a.receiver,e.a.first,e.a.chasers,e.a.start,e.nodes.map(a=>[a.time,a.point]),details]).slice(0,2900))
    }
  }
 }
}
console.log('GAME '+JSON.stringify(q));
if(process.env.STAGE==='live'){
 for(const flag of ['unclaimed_post','unclaimed_control','unclaimed_noWinner','missGate','farBlock','farIntercept','missingShape'])assert.ok(!q[flag],flag+' in '+seed);
 assert.ok(q.pickups===q.scramble,'loose-ball ownership');
}
if(process.env.EXPORT==='1'){
 writeFileSync(idx?'match-'+(idx+1)+'.json':'match.json',JSON.stringify(full,(k,v)=>['reboundTest','stillCause','exactContact','exactPickup','duties','entered','ordinary','active','roles','probes','path','desc','change','after'].includes(k)?undefined:v))
}
