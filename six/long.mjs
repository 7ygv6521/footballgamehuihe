import {match,tick} from './rules.mjs';
import {gap,DT,len} from './world.mjs';
import {createHash} from 'node:crypto';
const scans={tight:0,tightPress:0,atTrap:0,fastReturn:0,stalled:0,line:0,wideEntry:0,entries:0,boxShot:0,repeatShot:0,middle:0,shootRange:0,sprint:0,backward:0,nearby:0,late:0,drift:0,fakeShot:0,nearFrame:0};
let recent=-100,prevDepth=-1,atPress=100,prevShooter=0;
const trace=[];
const index=+process.env.OFFSET*+process.env.SIZE+Number(process.argv[2]);
const seed=721+index;
const shapes=[index%10,(index*3+3+Math.floor(index/10))%10];
const delta=index>=60?index%2?1:-1:0;
const w=match(seed,{shapes,delta}),start=performance.now();
let stale=0,at=0,last=-1,maxLead=0,maxJump=0,maxRun=0,closed=0,open=0,wide=0,inside=0,stuck=0;
const b=w.ball;
let hold=0,freeze=0,maxFreeze=0,still=0,maxStill=0,maxHold=0,totalRunners=0;
let previousCarrier=null,previousPhase=null;
const fail=why=>{console.log('FAULT6',JSON.stringify({why,seed,t:w.t,phase:w.phase,own:w.own?.id,pos:w.own?[w.own.x,w.own.z,w.own.tx,w.own.tz,w.own.pending]:null,b,job:w.own?.job,flight:w.flight?.type,last:w.last?.id,events:w.log.slice(-4)}));throw Error(why+' '+seed)};
while(w.phase!=='end'){
 const x=b.x,z=b.z,y=b.y,phase=w.phase,prevOwn=w.own,cursor=w.log.length;tick(w);
 for(let j=cursor;j<w.log.length;j++){
  const e=w.log[j],o=w.by[e.id];
  if(!o)continue;
  const ownDir=(o.s?-1:1)*w.orientation,D=ownDir>0?e.x:105-e.x;
  if(e.type==='shot'){
    if(D>88.5)scans.boxShot++;
    if(w.t-recent<3.2&&prevShooter===o.s)scans.repeatShot++;
    scans.shootRange+=Math.hypot(105-D,e.z-34);
    if(trace.length<12)trace.push([+e.t.toFixed(2),o.id,'shot',Math.round(D),Math.round(e.z),...w.log.slice(Math.max(0,j-18),j).filter(a=>['pass','offside','shot','save','slide','tackle','intercept','recover','setup'].includes(a.type)).slice(-4).map(a=>a.type+a.id)]);
    prevShooter=o.s;recent=w.t
  }
  if(e.type==='trap'||e.type==='pass'&&!e.restart){
   let actor,near=1e3;
   for(const q of w.teams[1-o.s])if(!q.out&&gap(o,q)<near){near=gap(o,q);actor=q}
   if(e.type==='trap')atPress=near;
   else if(near<1){
    scans.tight++;if(actor?.job==='press')scans.tightPress++;
    if(atPress<1)scans.atTrap++;
    if(atPress>=2.5)scans.late++
   }
  }
 }
 if(w.own&&w.phase==='open'){
   const p=w.own,D=(p.s?-1:1)*w.orientation>0?b.x:105-b.x;
   if(prevDepth>0&&prevDepth<70&&D>=70){scans.entries++;if(Math.abs(b.z-34)>17)scans.wideEntry++}
   prevDepth=D;
   if(p.pending&&w.t>p.pending.at+.1)scans.stalled+=.02
 }
 if(w.n>270000+(w.extra||0)||!Number.isFinite(b.x+b.z+b.y))fail("bad clock or ball");
 if(w.phase!=='open'||w.log.length!==last){at=w.t;last=w.log.length}
 stale=Math.max(stale,w.t-at);
 if(w.t-at>10)fail("no contact");
 if(w.cut!==w.t&&phase==='open'){
  const step=Math.hypot(b.x-x,b.z-z,b.y-y);maxJump=Math.max(maxJump,step);
  if(step>.84)fail("point discontinuity")
 }
 if(w.phase!=='open')hold=freeze=still=0;
 if(w.n%10===0&&w.phase==='open'){
  let runners=0;
  for(const p of w.players)if(!p.out){
   if(len(p.vx,p.vz)>.55)runners++;
   if(!Number.isFinite(p.x+p.z+p.vx+p.vz))fail("player");
   maxRun=Math.max(maxRun,len(p.vx,p.vz))
  }
  totalRunners+=runners;
  freeze=runners===0&&len(b.vx,b.vz)<.1?freeze+.2:0;
  maxFreeze=Math.max(freeze,maxFreeze);
  still=!w.own&&len(b.vx,b.vz)<.14?still+.2:0;
  maxStill=Math.max(maxStill,still);
  if(w.own){
   if(w.own!==previousCarrier)hold=0;previousCarrier=w.own;
   maxLead=Math.max(maxLead,gap(w.own,b));if(maxLead>1.65)fail('lead');
   if(Math.abs(b.z-34)>20)wide++;inside++;
   if(gap(w.own,b)<.85&&len(b.vx,b.vz)<.18)hold+=.2;else hold=0;
   maxHold=Math.max(maxHold,hold);if(hold>3.4)stuck++;if(hold>5.8||freeze>1.5)fail('static possession');
  }else hold=0;
  open++
 }
}
if(w.n!==270000+(w.extra||0)||w.stats.half!==1||w.stats.end!==1||w.stats.goal!==undefined&&w.stats.goal!==w.score[0]+w.score[1])fail('full time');
const field=w.players.filter(p=>!p.out&&p.i);
const energy=field.reduce((v,p)=>v+p.energy,0)/field.length;
const km=field.reduce((v,p)=>v+p.distance,0)/field.length/1000;
const dead=field.filter(p=>p.energy<.03).length;
const passes=w.log.filter(e=>e.type==='pass');
let early=0,ownGoals=0,prev=-1;
for(const e of w.log){
 if(e.type==='pass')prev=e.t;
 if(e.type==='intercept'&&e.t-prev<.05)early++;
 if(e.type==='goal'&&e.ownGoal)ownGoals++;
}
const attempts=w.log.filter(a=>a.type==='shot');
if(index===0)console.log('ANATOMY',JSON.stringify(attempts.slice(0,14).map(e=>{
 const before=w.log.filter(q=>q.t<e.t&&['pass','catch','complete','intercept','won','deflect','shot','setup','save'].includes(q.type)).slice(-4);
 return [Math.round(e.t),e.id,Math.round(e.x),Math.round(e.z),before.map(q=>q.type+q.id)]
})));
let old=null,escapeAt=0,same=0,quick=0,veryQuick=0,under=0,bwd=0,side=0,distance=0,oneTwo=0,pair=null,runs=0,short=0,goesWide=0,off=0,missing=0,windLost=0,pressLost=0,overshoot=0,dribbleLost=0,raceLost=0;
let retainedTouch=null;
for (let i=0;i<w.log.length;i++){
 const e=w.log[i];
 if(e.type==='loose'){
  const next=w.log.slice(i+1,i+12).find(x=>x.type==='trap'||x.type==='setup');
  if(next?.id===e.id&&next.t-e.t<=1)same++;
  if(e.job==='windup')windLost++;if(e.challenged)pressLost++;if(e.lead>1.63)overshoot++;
  if(e.job==='drive')dribbleLost++;
  if(e.job==='pursue')raceLost++;
 }
 if(e.type==='trap'){old=e;retainedTouch=e}
 if(e.type==='setup'){old=null;pair=null}
 if(e.type==='pass'&&!e.restart){
  if(old?.id===e.id&&e.t-old.t<1)quick++;
  if(old?.id===e.id&&e.t-old.t<.55)veryQuick++;
  if(pair&&pair.to===e.id&&e.to===pair.id&&e.t-pair.t<2.5)oneTwo++;
  pair=e;
  const end=w.log.slice(i+1,i+14).find(x=>x.type==='trap'||x.type==='setup'||x.type==='deflect'||x.type==='header'||x.type==='nod'||x.type==='catch');
  if(!end||end.type==='setup')continue;
  const l=gap(e,end);distance+=l;runs++;
  if(l<6)short++;
  if(Math.abs(end.z-34)>17)goesWide++;
  if((end.x-e.x)*(e.id>100?-1:1)*(e.t<2700?1:-1)<-2)bwd++;
  if(Math.abs(end.x-e.x)<Math.abs(end.z-e.z)*.6)side++;
 }
}
if(index===0||index===3)console.log('TRACE15 '+JSON.stringify(trace));
const hash=createHash('sha256').update(JSON.stringify(w.log)).digest('hex').slice(0,16);
console.log("SIM6 "+JSON.stringify({seed,shapes,delta,hash,early,ownGoals,energy,km,dead,score:w.score,ms:Math.round(performance.now()-start),stale,maxLead,maxJump,maxRun,wide,inside,open,stuck,...w.stats,...scans,same,quick,veryQuick,oneTwo,bwd,side,short,goesWide,windLost,pressLost,overshoot,dribbleLost,raceLost,travel:distance/Math.max(1,runs),runners:totalRunners/open,maxHold,maxStill,maxFreeze}));
