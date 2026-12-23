import assert from 'node:assert/strict';
import {createSeason} from '../src/game/competition/season.js';
import {countMatchStatistics} from '../src/game/match-statistics.js';
import {createGame} from '../src/game/runtime.js';
import {configureFixture,fixtureResult} from '../src/game/competition/fixture.js';

const rng=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const up=[0,5,5,7,8,10,15,20,25,32.5,40],down=[0,70,65,55,45,35,28,21,15,10,5];
function play(index,step){
 const random=rng(124809+index*5119);
 globalThis.trialStep=step/100;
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

 const goals=[],events={},snap={},reactions={},errors=new Map();
 const ps=()=>game.teams.flat();
 const snapshot=k=>snap[k]=ps().map(p=>[p.side,p.mental,p.formTier]);
 function change(p,kind,pUp,pDown){
   if(!p||!p.num||p.sentOff)return;
   const roll=random()*100;
   const effectiveUp=p.formTier===1&&kind!=='scorer'?pUp*.25:pUp;
   const delta=roll<effectiveUp?1:roll>=pUp&&roll<pUp+pDown?-1:0;
   const last=p.formTier;p.formTier=Math.max(-2,Math.min(2,last+delta));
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
 function observe(e,scored){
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
 game.startMatch();
 let ht=false;
 for(let i=0;i<3500 && game.state.phase!=='end';i++){
   if(game.state.phase==='halftime'){snapshot('h');ht=true;errors.clear();game.resumeSecondHalf();continue}
   if(game.state.phase==='tactics')game.advanceRound();
   if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
   const e=game.state.event;
   if(!e)continue;
   const round=game.state.round,score=[...game.state.score];
   if(round>=68&&!snap.l)snapshot('l');
   e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();
   const scored=game.state.score.findIndex((v,j)=>v>score[j]);
   if(scored>=0)goals.push([round,scored]);
   if(!e.v434Preparation&&!e.v513FormationReset&&!e.v445Static&&e.type!=='preparation')observe(e,scored);
 }
 assert(ht&&snap.l&&game.state.phase==='end');
 const history=game.state.actionHistory,all=countMatchStatistics(history).totals;
 const late=countMatchStatistics(history.filter(e=>e.round>=68)).totals;
 assert.equal(all.goals,goals.length);
 assert.equal(late.goals,goals.filter(([r])=>r>=68).length);
 snapshot('z');
 const summarise=k=>snap[k].map(([s,m,t])=>s*1000+m*10+t+2);
 return {index,step,goals,stats:[all.shots,late.shots,all.fouls,all.yellowCards,all.redCards,all.tackleDuels,all.tacklesWon,all.passAttempts,all.passesCompleted,game.state.subsUsed[1]],events,reactions,h:summarise('h'),l:summarise('l'),z:summarise('z')};
}
const shard=+process.argv[2],part=+process.argv[3];
for(let j=0;j<3;j++){
 const i=shard*6+part*3+j;
 for(const step of [6]){
   const row=play(i,step);
   console.log('FORMROW '+JSON.stringify(row));
   await new Promise(r=>setImmediate(r));
 }
}
