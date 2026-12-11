import {createGame} from './src/game/runtime.js';
import {playbackCheckpoint} from './src/game/presentation/continuous-preplan.js';
import {restore} from './src/game/routines/snapshot.js';
import {PITCH_CW,PITCH_CH} from './src/game/config/pitch.default.js';
const mode = 'balanced',
  seed = Number(process.argv[2]);
let randomState = 13579246;
const noop = () => {};
const math = Object.create(Math);
math.random = () => (randomState = (randomState * 1664525 + 1013904223) >>> 0) / 4294967296;
Math.random = math.random;
const node = {
  style: {},
  remove: noop,
  appendChild: noop,
  append: noop,
  replaceChildren: noop,
  addEventListener: noop,
  getContext: () => ({}),
  setAttribute: noop,
};
const host = {
  headless: true,
  Math: math,
  crypto: globalThis.crypto,
  document: { createElement: () => ({ ...node }), getElementById: () => ({ ...node }) },
  window: {},
  innerWidth: 1920,
  innerHeight: 1080,
  addEventListener: noop,
  Image: class {},
  Audio: class {
    play() {
      return Promise.resolve();
    }
  },
  requestAnimationFrame: noop,
  performance: { now: () => 0 },
  location: { search: '' },
  records: { update: noop, archive: noop, newMatch: noop },
  setTimeout: noop,
  clearTimeout: noop,
};

let trial=null,cpAtStart,routineAtStart;
const shadow=createGame({...host,tailRate:()=>(trial?.mode==='fast'||trial?.mode==='both')&&trial.step>trial.start?1.5:1,
tailPose:(g,e)=>trial?.pose(g,e)}),game=createGame({...host,tailObserve:frame});
game.applyFormation(0);game.startMatch();randomState=seed;
const dt=1/30, id=p=>p.side+'-'+p.num, pt=p=>[p.x,p.y], dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]), cell=p=>Math.floor(p[0]/PITCH_CW)+','+Math.floor(p[1]/PITCH_CH);
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const picks=['SUPPORT','SUPPORT_WIDE','FORWARD_RUN'],rows=[];
let eligible=0,previous,fs=[],players,owner,k,earlyReject=0;
function frame(g,e,done){
 if(e!==previous){
  previous=e;fs=[];owner=e.v437Collection?.owner||e.gridPickup?.owner||e.motion?.owner;
  if(!owner||e.v434Preparation||e.v513FormationReset||e.v445Static||e.result?.restart||e.rules?.verdict||['goal','wide','high','out'].includes(e.result?.outcome))return;
  players=g.teams.flat();k=players.indexOf(owner);eligible++;
  cpAtStart=playbackCheckpoint(g);routineAtStart=g.exportRoutineRuntime();
 }
 if(!owner||k<0||e.v434Preparation||e.v513FormationReset||e.v445Static||e.result?.restart||e.rules?.verdict||['goal','wide','high','out'].includes(e.result?.outcome))return;
 fs.push({t:e.elapsed,b:[g.state.ball.x,g.state.ball.y,g.state.ballZ||0],p:players.map(pt)});
 if(done)analyse(g,e);
}
function analyse(g,e){
 const last=fs.length-1;
 if(last<9)return;
 const end=fs[last];
 const touch=Math.max(e.impactTime||0,e.v437Collection?.touchAt||0,e.gridPickup?.time||0,
  e.v437Rebound?.end||0,...(e.trace.reachability||[]).filter(r=>r.eligible).map(r=>r.contactTime||0));
 // A stationary ball must be at its confirmed owner's feet. Find the final continuous stretch,
 // never a pause in the middle of the old ball trajectory.
 let start=last,consecutive=0,longest=0;
 for(let i=last;i>0;i--){
  let f=fs[i],o=fs[i-1];
  if(o.t<touch||f.b[2]>.12||Math.abs(f.b[2]-o.b[2])>.02||dist(f.b,o.b)>.02||dist(f.b,end.b)>.14||dist(f.p[k],o.p[k])>.02||dist(f.p[k],end.p[k])>.14||dist(f.p[k],f.b)>3.5)break;
  const moving=f.p.filter((p,j)=>dist(p,o.p[j])>.02).length;
  if(moving>3)break;
  consecutive=moving?consecutive+1:0;longest=Math.max(longest,consecutive);
  start=i-1;
 }
 if(longest<8)return;
 while(start<last&&!fs[start+1].p.some((p,j)=>dist(p,fs[start].p[j])>.02))start++;
 const n=last-start;
 if(n<8)return;
 const moves=e.trace.movements||[],turnover=owner.side!==e.side;
 const row={round:g.state.round,slot:e.actionSlot,type:e.type,outcome:e.result.outcome,n,fast:Math.ceil(n/1.5),stop:n,stopCount:0,waitCause:[],brakeReject:0,checks:[],speedJump:0};
 const stop=new Map(),flags=[];
 function at(idx,j){const lo=Math.floor(idx),hi=Math.min(last,lo+1);return mix(fs[lo].p[j],fs[hi].p[j],idx-lo)}
 const brake=5;
 for(let j=0;j<players.length;j++){
   const p=players[j],m= moves.find(x=>x.playerId===id(p)&&x.ordinaryOffBall)||moves.find(x=>x.playerId===id(p));
   if(!fs.slice(start+1).some((f,i)=>dist(f.p[j],fs[start+i].p[j])>.02))continue;
   const designated=(p===e.result.receiver||p===e.result.intendedReceiver||p===e.decision?.selected?.receiver||p===e.intendedReceiver);
   const attack=turnover&&p.side===e.side&&p!==owner&&(picks.includes(m?.duty)||designated);
   row.waitCause.push([id(p),m?.duty||'other',attack]);
   if(!attack)continue;
   const point=at(start+brake/2,j);
   if(dist(point,end.p[j])<.12)continue;
   // Ease out for five frames on the approved trajectory. Leave continuing runners untouched.
   stop.set(j,point);
 }
 if(stop.size){
   const proposed=end.p.map((p,j)=>stop.get(j)||p);
   if(new Set(proposed.map(cell)).size!==proposed.length){row.brakeReject=1;stop.clear()}
 }
 if(stop.size){
   let cut=last;
   while(cut>start+brake&&fs[cut-1].p.every((p,j)=>stop.has(j)||dist(p,end.p[j])<=.045))cut--;
   row.stop=cut-start;row.stopCount=stop.size;
   for(const j of stop.keys()){
    let prev=fs[start].p[j],prevSpeed=start?dist(prev,fs[start-1].p[j])/dt:0;
    for(let u=1;u<=brake;u++){const pos=at(start+u-u*u/(2*brake),j),speed=dist(pos,prev)/dt;row.speedJump=Math.max(row.speedJump,(speed-prevSpeed));prev=pos;prevSpeed=speed}
   }
 }

 // Replay all three variants through the engine clock from the same pre-tail snapshot.
 const saved=randomState,terminal=players.map(p=>[p.tx,p.ty]);
 try{
 function play(mode){
   randomState=saved;restore(shadow,cpAtStart);shadow.importRoutineRuntime(routineAtStart);
   const s=shadow.state,ev=s.event,byId=new Map(shadow.teams.flat().map(p=>[id(p),p]));
   let instant=false,checkFrame=null,preDiff=0;
   trial={mode,start,step:0,pose(g,event){
     if(event!==ev)return;
     const i=this.step;
     if(i<=start)for(const [j,p] of players.entries())preDiff=Math.max(preDiff,dist(pt(byId.get(id(p))),fs[i].p[j]));
     if((mode==='stop'||mode==='both')&&i>start&&stop.size){
      const u=Math.min(brake,i-start),cursor=start+u-u*u/(2*brake);
      for(const j of stop.keys()){
       const p=byId.get(id(players[j])),xy=at(cursor,j);
       [p.x,p.y]=xy;
       if(p.motionSample)p.motionSample.point={x:p.x,y:p.y};
      }
      if(i>=start+brake && (mode==='stop'?i>=start+row.stop:event.elapsed>=fs[start+row.stop].t-.00001)){
       // At the early commit, persist the stopped roots as well as any old legal running handoff.
       for(const [j,p] of players.entries()){
        const q=byId.get(id(p)),xy=stop.get(j)||terminal[j];
        q.tx=xy[0];q.ty=xy[1];
       }
       event.elapsed=event.duration;
      }
     }
     if(event.elapsed>=event.duration)checkFrame=shadow.teams.flat().map(p=>[id(p),p.x,p.y,p.tx,p.ty]);
   }};
   while(s.event===ev&&trial.step<fs.length+100){trial.step++;shadow.update(dt)}
   if(s.event===ev)throw Error('unclosed replay');
   const steps=trial.step, commitOwner=s.carrier?id(s.carrier):null;
   if(s.phase==='tactics')shadow.advanceRound();
   if(!s.event&&s.phase==='autoWait')shadow.chooseAutoAction(s.nextSide);
   const nxt=s.event,expected=terminal.map((v,j)=>(mode==='stop'||mode==='both')&&stop.has(j)?stop.get(j):v);
   let mismatch=0,changedMismatch=0,nextContest=0;
   const starts=[];
   for(const [j,p] of players.entries()){
    const q=byId.get(id(p)),n=nxt?.initialPositions?.get(q);
    if(!n)continue;
    starts.push(pt(n));const gap=dist(expected[j],pt(n));
    mismatch=Math.max(mismatch,gap);
    if(stop.has(j)){changedMismatch=Math.max(changedMismatch,gap);if(nxt.result?.intercepter===q)nextContest++}
   }
   return {frames:steps-start,preDiff,commitOwner,next:!!nxt,score:s.score.join(':'),
     unique:new Set(starts.map(cell)).size===starts.length,mismatch,changedMismatch,nextContest,
     checkFrame:checkFrame?Math.max(...checkFrame.map(([,x,y,tx,ty])=>Math.hypot(x-tx,y-ty))):null};
 }
 const base=play('base'),fast=play('fast'),stopped=play('stop');
 row.engine={base,fast,stopped,both:play('both')};
 }finally{trial=null;randomState=saved}
 rows.push(row)
}
for(let frames=0;frames<160000&&game.state.phase!=='end';frames++){
 if(game.state.phase==='halftime')game.resumeSecondHalf();
 game.update(dt);
}
if(game.state.phase!=='end')throw Error('incomplete season fixture');
console.log('TAIL_TRIAL '+JSON.stringify({seed,eligible,rows}));
