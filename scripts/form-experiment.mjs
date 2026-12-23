import {inGridPenaltyArea as box} from '../src/game/pitch-zones.js';
import assert from 'node:assert/strict';
import {createSeason} from '../src/game/competition/season.js';
import {countMatchStatistics} from '../src/game/match-statistics.js';
import {createGame} from '../src/game/runtime.js';
import {configureFixture,fixtureResult} from '../src/game/competition/fixture.js';

const rng=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const up=[0,5,5,7,8,10,15,20,25,32.5,40],down=[0,70,65,55,45,35,28,21,15,10,5];
function play(index,step){
 const random=rng(124809+index*5119);
 globalThis.trialStep=.06;
 Math.random=rng(2753221+index*16381);
 const club=index%10,s=createSeason(club),w=s.weeks.find(x=>x.kind==='league'&&x.round===1+Math.floor(index/10)%6*3);
 const f=w.games.find(x=>x.home===club||x.away===club);
 s.plan.formation=(index%10+Math.floor(index/10)*3)%10;
 const noop=()=>{};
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
const game = createGame({
  headless: true,
  Math,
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
});


const ids=configureFixture(game,s,w,f);

 const roster=[[7,4,8,6,7,7,9,6,4,8,7,8,4,7,9,6],[8,7,7,6,4,9,8,7,7,7,4,6,7,3,8,6],[8,5,9,6,5,10,8,7,7,8,4,8,8,8,9,6],[6,6,8,5,6,7,6,6,3,7,6,5,3,2,8,6],[7,4,9,6,7,8,7,6,4,7,7,7,4,7,10,6],[9,7,8,6,5,9,8,7,7,9,4,7,8,4,8,7],[7,4,7,5,4,6,8,6,6,7,3,7,7,6,7,5],[7,7,8,6,7,7,8,7,4,7,7,6,4,3,9,6],[7,5,9,6,7,8,9,7,4,8,7,8,4,8,8,6],[7,6,7,5,4,8,6,6,6,7,3,5,7,2,7,6]];
 const slot=p=>p.role.includes('门将')?0:/后卫|中卫|翼卫/.test(p.role)?1:p.role.includes('锋')?3:2;
 const roles=Array.from({length:4},()=>[0,0,0,0,0,0,0,0,0]);
 for(const p of [...game.teams.flat(),...game.benches.flat()])p.mental=roster[ids[p.side]][p.num-1];
 const goals=[],events={},snap={},reactions={},errors=new Map();
 const ps=()=>game.teams.flat();
 const snapshot=k=>snap[k]=ps().map(p=>[p.side,p.mental,p.formTier]);
 function change(p,kind,pUp,pDown){
   if(!p||!p.num||p.sentOff)return;
   const roll=(['openLane','last','line','pair','clear','cross','headClear','error'].includes(kind)?extra:random)()*100;
   const effectiveUp=p.formTier===1&&kind!=='scorer'?pUp*.25:pUp;
   const delta=roll<effectiveUp?1:roll>=pUp&&roll<pUp+pDown?-1:0;
   const last=p.formTier;p.formTier=Math.max(-2,Math.min(2,last+delta));
   const rr=roles[slot(p)];rr[5]++;rr[7+p.formTier-last]++;
   const a=events[kind]??=[0,0,0];a[1+p.formTier-last]++;
   if(kind==='concede'){
    const b=reactions[p.mental]??=[0,0,0];b[1+delta]++;
   }
 }
 function fail(p){
   if(!p)return;
   const n=(errors.get(p)||0)+1;errors.set(p,n%2);
   if(n===2)change(p,'repeated',up[p.mental]*.3,down[p.mental]*.85);
 }
 function win(p){
   if(!p)return;
   errors.set(p,0);
   change(p,'duel',16+p.mental,0);
 }
 function old(e,scored){
   if(!step)return;
   const r=e.result,a=e.actor,o=r.outcome;
   if(scored>=0){
     for(const p of ps()){
       const m=p.mental;
       if(p.side!==scored){
          if(full&&err===p&&e.type==='shoot'&&a.side===scored)change(p,'error',0,Math.min(95,40+down[m]));
          else change(p,'concede',up[m],down[m]);
       }
       else if(p===a)change(p,'scorer',100,0);
       else change(p,'mate',25+m,0);
     }
     return;
   }
   if(e.rules?.verdict&&!(e.type==='shoot'&&['high','wide','saved'].includes(o)&&e.rules.verdict.kind==='out'))return;
   if(e.type==='shoot'){
     if(o==='saved')change(game.teams[1-e.side].find(p=>p.role.includes('门将')),'save',34,0);
     if(['high','wide'].includes(o))fail(a);
   }
   if(e.type==='pass'&&o==='intercept'){fail(a);win(r.intercepter)}
   if(e.type==='carry'||e.type==='duel'||e.type==='tackle'){
     const carrier=e.contact?.carrier||r.carrier||r.opponent||a;
     const def=e.contact?.challenger||r.challenger;
     if(o==='won'||o==='tackled'){win(r.turnoverPlayer||def);fail(carrier)}
     else if(o==='beaten'||(o==='kept'&&r.contactOccurred&&def)){win(carrier);fail(def)}
   }
 }
 let feed=null;
 const audit={},cnt=k=>audit[k]=(audit[k]||0)+1;
 const dis=(p,s)=>p?Math.hypot((s===0?116.052631578947-p.x:p.x)/5.52631579,(p.y-40.18181818)/6.18181818):999;
 function inspect(e){
    const t=e.v437TackleResult,c=e.contact,r=e.result,v=e.rules?.verdict;
    const cancelled=['foul','offside','second_touch'].includes(v?.kind);
    if(e.type==='pass'&&r.tacticalIntent==='cross')cnt('cross');
    if(e.type==='pass'&&(r.clearanceKind||r.outletIntent==='clearance')&&box(e.side,e.start))cnt('boxClear');
    if(!c||!r.contactOccurred||cancelled)return;
    const carrier=c.carrier,side=carrier.side,who=c.challenger.side;
    const at=t?.point||r.contactPoint||c.point,owner=e.gridPickup?.owner||e.motion.owner;
    const initial=dis(e.initialPositions.get(carrier),side)<=4,near=dis(at,side)<=4;
    const ok=t?.winner?.side===who||e.trace.tackleOutcome?.success&&e.trace.tackleOutcome.winner===game.nameOf?.(c.challenger)||owner?.side===who;
    const old=initial&&!v&&['carry','duel','tackle'].includes(e.type)&&['won','tackled'].includes(r.outcome);
    if(old)cnt('old');
    if(!ok)return;
    cnt('won');if(t?.winner)cnt('t');if(!t?.winner)cnt('other');if(t?.branch==='rebound')cnt('allpoke');
    if(initial)cnt('atStart');
    if(near){cnt('atTouch');if(t?.branch==='rebound')cnt('poke');if(initial)cnt('both');if(old)cnt('kept');else cnt('missed');if(!initial)cnt('fromFar');if(v)cnt('ruled');if(!t?.winner)cnt('otherNear');}
    if(box(who,at))cnt('box');if(box(who,at)&&!near)cnt('boxOnly');
    if(dis(at,side)<=6)cnt('six');
 }

 // Chance severity inferred from actual field geometry, independent of final score.
 const runs=new Map(),extra=rng(172377+index*1151);
 let error=null,seq=0;
 const keeper=p=>p?.role?.includes('门将');
 const homeDepth=(side,q)=>(side===0?q.x:116.052631578947-q.x)/5.52631579;
 function shotStop(e){
   const t=e.v437TackleResult,p=t?.winner,q=t?.point;
   if(!p||!q||keeper(p)||dis(q,1-p.side)>7)return '';
   const depth=homeDepth(p.side,q);
   if(depth<.1)return '';
   let deeper=0,cover=0;
   for(const other of game.teams[p.side]){
     if(other===p||keeper(other)||other.sentOff)continue;
     const b=game.samplePlayerMotion(e,other,Math.min(e.duration,e.impactTime??e.duration)).point;
     const dx=homeDepth(p.side,b);
     if(dx<0||dx>depth+.15)continue;
     deeper++;
     const y=40.18181818+(q.y-40.18181818)*Math.min(1,dx/depth);
     if(Math.abs(b.y-y)<=1.35*6.18181818)cover++;
   }
   const central=Math.abs(q.y-40.18181818)<2.3*6.18181818;
   if(!cover&&central)return 'openLane';
   if(!deeper)return 'last';
   return '';
 }
 function observe(e,scored,tag){
   seq++;
   const err=error;error=null;
   const full=step>=15;
   const clock=game.state.round;
   const claimed=new Set();
   function reward(p,k,prob,q){
     if(!p||p.sentOff||keeper(p)||claimed.has(p))return;
     claimed.add(p);
     const own=q&&homeDepth(p.side,q)<=10.5;
     const pair=full&&own&&runs.has(p)&&clock-runs.get(p)<=12;
     if(own){if(pair)runs.delete(p);else runs.set(p,clock)}
     if(pair&&!k){k='pair';prob=48}
     if(k){if(pair)cnt('pairCovered');good(p,k,prob)}
   }

   if(step===11)return old(e,scored);
   const r=e.result,a=e.actor,o=r.outcome;
   const dist=(p,side)=>p?Math.hypot((side===0?116.052631578947-p.x:p.x)/5.52631579,(p.y-40.18181818)/6.18181818):100;
   const attack=1,defence=1;
   function good(p,kind,chance){if(!p)return;errors.set(p,0);change(p,kind,chance,0)}
   function bad(p,kind,k){if(!p)return;change(p,kind,up[p.mental]*k*.4,down[p.mental]*k)}
   if(scored>=0){
    for(const p of ps()){
      const m=p.mental;
      if(p.side!==scored)change(p,'concede',up[m],down[m]);
      else if(p===a)good(p,'scorer',p.formTier===1?55:100);
      else if(p===feed?.passer&&a===feed?.receiver&&p.side===scored)good(p,'assist',40*attack);
      else change(p,'mate',6,0);
    }
    runs.clear();feed=null;return;
   }
   if(full&&e.type==='pass'&&!['foul','offside','second_touch'].includes(e.rules?.verdict?.kind)&&!r.restart&&box(e.side,e.start)&&(r.clearanceKind||r.outletIntent==='clearance')){
     const dest=r.impactPoint||r.landing||e.end, out=e.rules?.verdict?.kind==='out'&&e.rules?.verdict?.restart==='throw_in';
     if(out||(dest&&!box(e.side,dest)&&homeDepth(e.side,dest)>5&&!e.rules?.verdict))reward(a,'clear',38,e.start);
   }
   if(e.rules?.verdict&&!(e.type==='shoot'&&['high','wide','saved'].includes(o)&&e.rules.verdict.kind==='out')){feed=null;return}
   if(e.type==='shoot'){
     const close=dist(e.initialPositions.get(a),e.side)<=3.5||r.restart?.kind==='penalty';
     if(close&&o==='saved')good(game.teams[1-e.side].find(p=>p.role.includes('门将')),'save',16*defence);
     if(o==='blocked'&&r.blocker){
       const line=full&&r.onTarget&&r.impactPoint&&homeDepth(r.blocker.side,r.impactPoint)<=1&&Math.abs(r.impactPoint.y-40.18181818)<6.18181818;
       reward(r.blocker,line?'line':close?'block':'',line?95:50,r.impactPoint);
     }
     if(full&&o==='aerial_defended'&&box(1-e.side,r.aerial?.contactPoint)&&r.landing&&!box(1-e.side,r.landing)){
       const winner=game.teams[1-e.side].find(p=>(p.side===0?'我方':'对手')+p.num+'号'+p.role===r.aerialAttempt?.winner);
       reward(winner,'headClear',44,r.aerial.contactPoint);
     }
     if(close&&['high','wide','saved'].includes(o))bad(a,'miss',1.1);
     feed=null;return;
   }
   if(e.type==='pass'){
     feed=o==='complete'?{passer:a,receiver:r.winner||r.receiver}:null;
     if(o==='intercept'&&r.intercepter){
       const pos=r.impactPoint||e.initialPositions.get(r.intercepter);
       const cross=full&&r.tacticalIntent==='cross'&&(box(1-e.side,pos)||box(1-e.side,e.target));
       if(keeper(r.intercepter)){if(dist(pos,e.side)<=4)good(r.intercepter,'intercept',38)}
       else reward(r.intercepter,cross?'cross':dist(pos,e.side)<=4?'intercept':'',cross?55:38,pos);
       if(dist(pos,1-e.side)<=4){bad(a,'giveaway',1);if(full&&game.state.carrier?.side!==e.side)error=a}
     }else if(full&&r.tacticalIntent==='cross'&&r.passInterceptDeflected&&e.v444LongPassBlocker&&r.landing&&!box(1-e.side,r.landing)&&box(1-e.side,r.impactPoint)){
       reward(e.v444LongPassBlocker,'cross',55,r.impactPoint)
     }
     return;
   }
   if(['carry','duel','tackle'].includes(e.type)){
     const carrier=e.contact?.carrier||r.carrier||r.opponent||a,def=e.contact?.challenger||r.challenger;
     if(!carrier)return;
     if(feed?.receiver!==carrier||o==='won'||o==='tackled'||o==='loose')feed=null;
     const t=e.v437TackleResult;
     const point=t?.point||r.contactPoint||e.contact?.point;
     const near=dist(point,carrier.side)<=4;
     if(r.contactOccurred&&t?.winner&&t.winner.side!==carrier.side){
       feed=null;
       if(full&&tag)reward(t.winner,tag,tag==='openLane'?85:75,point);
       else if(keeper(t.winner)){if(near)good(t.winner,'stop',48)}
       else reward(t.winner,near?'stop':'',48,point);
       if(dist(e.initialPositions.get(carrier),carrier.side)<=4&&['won','tackled'].includes(o))bad(carrier,'lost',.8);
       if(full&&box(carrier.side,point)&&t.branch==='control'&&game.state.carrier?.side===t.winner.side)error=carrier;
     }else if(o==='beaten'||(o==='kept'&&r.contactOccurred&&def)){
       runs.delete(def);
       if(dist(e.initialPositions.get(carrier),carrier.side)<=4){good(carrier,'beat',28*attack);bad(def,'beaten',.8)}
     }
   }else feed=null;
 }
 game.startMatch();
 let ht=false;
 for(let i=0;i<3500 && game.state.phase!=='end';i++){
   if(game.state.phase==='halftime'){error=null;runs.clear();feed=null;snapshot('h');ht=true;errors.clear();game.resumeSecondHalf();continue}
   if(game.state.phase==='tactics')game.advanceRound();
   if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
   const e=game.state.event;
   if(!e)continue;
   const round=game.state.round,score=[...game.state.score];
   if(round>=68&&!snap.l)snapshot('l');
   const tag=step>=15&&e.v437TackleResult?shotStop(e):"";e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();inspect(e);
   const scored=game.state.score.findIndex((v,j)=>v>score[j]);
   if(scored>=0)goals.push([round,scored]);
   if(!e.v434Preparation&&!e.v513FormationReset&&!e.v445Static&&e.type!=='preparation')observe(e,scored,tag);
 }
 assert(ht&&snap.l&&game.state.phase==='end');
 const history=game.state.actionHistory,all=countMatchStatistics(history).totals;
 const late=countMatchStatistics(history.filter(e=>e.round>=68)).totals;
 assert.equal(all.goals,goals.length);
 assert.equal(late.goals,goals.filter(([r])=>r>=68).length);
 snapshot('z');for(const p of ps())roles[slot(p)][2+p.formTier]++;
 const summarise=k=>snap[k].map(([s,m,t])=>s*1000+m*10+t+2);
 return {index,step,audit,goals,stats:[all.shots,late.shots,all.fouls,all.yellowCards,all.redCards,all.tackleDuels,all.tacklesWon,all.passAttempts,all.passesCompleted,game.state.subsUsed[1]],events,roles,reactions,h:summarise('h'),l:summarise('l'),z:summarise('z')};
}
const shard=+process.argv[2],part=+process.argv[3];
for(let j=0;j<3;j++){
 const i=shard*6+part*3+j;
 for(const step of [14,15]){
   const row=play(i,step);
   console.log('FORMROW '+JSON.stringify(row));
   await new Promise(r=>setImmediate(r));
 }
}
