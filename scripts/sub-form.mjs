import assert from 'node:assert/strict';
import {createSeason} from '../src/game/competition/season.js';
import {countMatchStatistics} from '../src/game/match-statistics.js';
import {createGame} from '../src/game/runtime.js';
import {configureFixture,fixtureResult} from '../src/game/competition/fixture.js';


// Independent stream for the new event. No advances of play or form RNG.
function balance(entry,m,t,diff,count){
 // Percentage points. Score and group size adjust how strongly the team reacts.
 if(entry)return [8+m,18-m];
 const strength=(diff>0?.65:diff===0?.8:diff===-1?1:diff===-2?.9:.8)*[0,1,1.15,1.25,1.35,1.35][count];
 const up=(3.2+.10*(m-6)-.30*t)*strength;
 const down=(3-.10*(m-6)+.30*t)*strength;
 return [t===2?0:up,t===-2?0:down];
}
const times=[27,32,0,27,23]; // same V5.65 timers from the halftime boundary
function applyWindow(g,old,index,step){
 const rand=rng((Math.imul(index+1,2654435761)^0x9237cc1a)>>>0);
 const diff=g.state.score[1]-g.state.score[0];
 const subs=g.state.subsUsed[1];
 const compact=[];
 for(const p of g.teams[1]){
  if(p.sentOff)continue;
  const entry=!old.has(p.num),m=p.mental,t=p.formTier;
  const [up,down]=balance(entry,m,t,diff,subs);
  const prob=rand()*100;
  const d=prob<up?1:prob<up+down?-1:0;
  const after=Math.min(2,Math.max(-2,t+d));
  if(after!==t){
   p.formTier=after;
   p.formUntil=after===0?0:40+times[after+2];
   p.formReason=entry?'替补登场':'换人反应';
  }
  compact.push([p.num,+entry,m,t,after-t]);
 }
 assert.equal(compact.filter(r=>r[1]).length,subs,'entrant mismatch');
 assert.equal(g.state.subsUsed[0],0);
 return compact;
}
const rng=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const original=Math.random;
function play(index,step){
 const seeds=[124809+index*5119,172377+index*1151];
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
  headless: true,formRandom:()=>seeds.shift()/4294967296,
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


 const ps=()=>game.teams.flat(),goals=[],snap={};
 const snapshot=k=>snap[k]=ps().map(p=>p.side*1000+p.mental*10+p.formTier+2);
 game.startMatch();
 const old=new Set(game.teams[1].map(p=>p.num));
 let ht=false,win,scoreH;
 for(let i=0;i<3500&&game.state.phase!=='end';i++){
   if(game.state.phase==='halftime'){snapshot('h');ht=true;scoreH=[...game.state.score];
     win=game.state.subsUsed[1]?applyWindow(game,old,index,step):[];
     snapshot('post');game.resumeSecondHalf();continue}
   if(game.state.phase==='tactics')game.advanceRound();
   if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
   const e=game.state.event;
   if(!e)continue;
   const round=game.state.round,score=[...game.state.score];
   if(round>=68&&!snap.l)snapshot('l');
   e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();
   const scored=game.state.score.findIndex((v,j)=>v>score[j]);
   if(scored>=0)goals.push([round,scored]);
 }
 assert(ht&&snap.l&&game.state.phase==='end');
 assert.equal(game.state.matchForm.lastTick,80);

 snapshot('z');Math.random=original;
 const history=game.state.actionHistory,all=countMatchStatistics(history).totals;
 const late=countMatchStatistics(history.filter(e=>e.round>=68)).totals;
 return {index,step,scoreH,win,goals,stats:[all.shots,late.shots,all.fouls,all.yellowCards,all.redCards,all.tackleDuels,all.tacklesWon,all.passAttempts,all.passesCompleted,game.state.subsUsed[1]],...snap};
}


const ids=[6,23,24,33,36,39,40,52,56,61,63,66,67,68,71,73,80,81,90,96,97,98,101,106,113,120,121,126,133,138,141,153,156,165,176,186,189,193,197,199,200,208,210,214,217,219,223,224,230,234,240,241,253,256,264,268,269,273,281,282,283,295,296,299,309,318,320,331,332,343,352,353,361,366,371,377,379,380,385,397,402,403,408,409,412,414,415,421,430,431,443,447,463,468,473,476,478,479];
const shard=Number(process.argv[2]),part=Number(process.argv[3]);
for(let j=shard*2+part;j<ids.length;j+=40){
 const r=play(ids[j],3);
 assert(r.win.length&&r.stats[9]);
 console.log('FORMROW '+JSON.stringify(r));
 await new Promise(r=>setImmediate(r));
}
