import assert from 'node:assert/strict';
import {createSeason} from '../src/game/competition/season.js';
import {countMatchStatistics} from '../src/game/match-statistics.js';
import {createGame} from '../src/game/runtime.js';
import {configureFixture,fixtureResult} from '../src/game/competition/fixture.js';


// Independent stream for the new event. No advances of play or form RNG.
const enterUp=[0,5,7,9,12,15,18,22,26,32,40];
const enterDown=[0,30,25,20,15,12,9,6,4,2,1];
const lift=[[10,8,2,1,0],[20,15,4,2,0],[35,25,8,3,0],[30,20,6,2,0],[20,15,4,1,0]];
const times=[27,32,0,27,23]; // same V5.65 timers from the halftime boundary
function applyWindow(g,old,index,step){
 const rand=rng((Math.imul(index+1,2654435761)^0x9237cc1a)>>>0);
 const diff=g.state.score[1]-g.state.score[0];
 const subs=g.state.subsUsed[1],row=lift[diff>0?0:diff===0?1:diff===-1?2:diff===-2?3:4];
 const compact=[];
 for(const p of g.teams[1]){
  if(p.sentOff)continue;
  const entry=!old.has(p.num),m=p.mental,t=p.formTier;
  const modifier=[.7,.85,1,1.15,1.30][Math.floor((m-1)/2)];
  const size=[0,1,1.15,1.25,1.35,1.35][subs]||0;
  const base=entry?enterUp[m]:row[t+2]*modifier*size;
  const up=step===0?0:entry?base:base*step/2;
  const down=step&&entry?enterDown[m]:0;
  const prob=rand()*100;
  const d=prob<up?1:prob<up+down?-1:0;
  const after=Math.min(2,Math.max(-2,t+d));
  if(after!==t){
   p.formTier=after;
   p.formUntil=after===0?0:40+times[after+2];
   p.formReason=entry?'替补登场':'换人鼓舞';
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

// Unchanged matches have no extra event. Keep one result for those openings.
const shard=Number(process.argv[2]),part=Number(process.argv[3]);
for(let j=0;j<12;j++){
 const index=shard*24+part*12+j;
 const a=play(index,0);
 console.log('FORMROW '+JSON.stringify(a));
 if(a.stats[9]){
  const half=play(index,1),full=play(index,2);
  for(const v of [half,full]){
   assert.deepEqual(v.h,a.h);
   assert.deepEqual(v.scoreH,a.scoreH);
   assert.deepEqual(v.win.map(p=>p.slice(0,4)),a.win.map(p=>p.slice(0,4)));
   assert.deepEqual(v.goals.filter(g=>g[0]<=40),a.goals.filter(g=>g[0]<=40));
   if(!v.win.some(p=>p[4]))for(const k of ['goals','l','z','stats'])assert.deepEqual(v[k],a[k]);
   console.log('FORMROW '+JSON.stringify(v));
  }
  for(let i=0;i<half.win.length;i++){
   const p=half.win[i],q=full.win[i];
   if(p[1])assert.equal(p[4],q[4]);else assert(q[4]>=p[4]&&p[4]>=0);
  }
  if(JSON.stringify(half.win)===JSON.stringify(full.win))for(const k of ['goals','l','z','stats'])assert.deepEqual(half[k],full[k]);
 }
 await new Promise(r=>setImmediate(r));
}
