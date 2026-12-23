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
   const roll=random()*100;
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
       if(p.side!==scored)change(p,'concede',up[m],down[m]);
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
 function observe(e,scored){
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
    feed=null;return;
   }
   if(e.rules?.verdict&&!(e.type==='shoot'&&['high','wide','saved'].includes(o)&&e.rules.verdict.kind==='out')){feed=null;return}
   if(e.type==='shoot'){
     const close=dist(e.initialPositions.get(a),e.side)<=3.5||r.restart?.kind==='penalty';
     if(close&&o==='saved')good(game.teams[1-e.side].find(p=>p.role.includes('门将')),'save',16*defence);
     if(close&&o==='blocked')good(r.blocker,'block',50*defence);
     if(close&&['high','wide','saved'].includes(o))bad(a,'miss',1.1);
     feed=null;return;
   }
   if(e.type==='pass'){
     feed=o==='complete'?{passer:a,receiver:r.winner||r.receiver}:null;
     if(o==='intercept'&&r.intercepter){
       const pos=r.impactPoint||e.initialPositions.get(r.intercepter);
       if(dist(pos,e.side)<=4)good(r.intercepter,'intercept',38*defence);
       if(dist(pos,1-e.side)<=4)bad(a,'giveaway',1);
     }
     return;
   }
   if(['carry','duel','tackle'].includes(e.type)){
     const carrier=e.contact?.carrier||r.carrier||r.opponent||a,def=e.contact?.challenger||r.challenger;
     if(!carrier)return;
     if(feed?.receiver!==carrier||o==='won'||o==='tackled'||o==='loose')feed=null;
     const near=dist(e.initialPositions.get(carrier),carrier.side)<=4;
     if(!near)return;
     if(o==='won'||o==='tackled'){
       good(r.turnoverPlayer||def,'stop',48*defence);bad(carrier,'lost',.8);
     }else if(o==='beaten'||(o==='kept'&&r.contactOccurred&&def)){
       good(carrier,'beat',28*attack);bad(def,'beaten',.8);
     }
   }else feed=null;
 }
 game.startMatch();
 let ht=false;
 for(let i=0;i<3500 && game.state.phase!=='end';i++){
   if(game.state.phase==='halftime'){feed=null;snapshot('h');ht=true;errors.clear();game.resumeSecondHalf();continue}
   if(game.state.phase==='tactics')game.advanceRound();
   if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
   const e=game.state.event;
   if(!e)continue;
   const round=game.state.round,score=[...game.state.score];
   if(round>=68&&!snap.l)snapshot('l');
   e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();inspect(e);
   const scored=game.state.score.findIndex((v,j)=>v>score[j]);
   if(scored>=0)goals.push([round,scored]);
   if(!e.v434Preparation&&!e.v513FormationReset&&!e.v445Static&&e.type!=='preparation')observe(e,scored);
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
 for(const step of [13]){
   const row=play(i,step);
   console.log('FORMROW '+JSON.stringify(row));
   await new Promise(r=>setImmediate(r));
 }
}
