import assert from 'node:assert/strict';
import {createSeason} from '../src/game/competition/season.js';
import {countMatchStatistics} from '../src/game/match-statistics.js';
import {createGame} from '../src/game/runtime.js';
import {configureFixture,fixtureResult} from '../src/game/competition/fixture.js';

import {formDelta,response,settleForm,startForm} from '../src/game/match-form.js';
import {clubPlayer} from '../src/game/competition/fixture.js';
import {playbackCheckpoint,playbackSignature} from '../src/game/presentation/continuous-preplan.js';
import {restore} from '../src/game/routines/snapshot.js';
import {copyForPlaybackTransfer,unpackPlaybackTransfer} from '../src/game/presentation/continuous-transfer.js';
const roster=[[7,4,8,6,7,7,9,6,4,8,7,8,4,7,9,6],[8,7,7,6,4,9,8,7,7,7,4,6,7,3,8,6],[8,5,9,6,5,10,8,7,7,8,4,8,8,8,9,6],[6,6,8,5,6,7,6,6,3,7,6,5,3,2,8,6],[7,4,9,6,7,8,7,6,4,7,7,7,4,7,10,6],[9,7,8,6,5,9,8,7,7,9,4,7,8,4,8,7],[7,4,7,5,4,6,8,6,6,7,3,7,7,6,7,5],[7,7,8,6,7,7,8,7,4,7,7,6,4,3,9,6],[7,5,9,6,7,8,9,7,4,8,7,8,4,8,8,6],[7,6,7,5,4,8,6,6,6,7,3,5,7,2,7,6]];
for(let c=0;c<10;c++)for(let n=1;n<=16;n++)assert.equal(clubPlayer(c,n).attributes[9],roster[c][n-1]);
for(let m=1;m<=10;m++){
 const {rise,drop}=response(m,true,true);
 assert(rise>0&&drop>0&&rise+drop<100);
 assert.equal(response(m,false,true).rise,rise/4);
 assert.equal(response(m,false,false).rise,0);
 assert.equal(formDelta(0,'concede',rise,drop,0),1);
 assert.equal(formDelta(1,'concede',rise,drop,rise*.8),0);
}
assert.deepEqual(response(1,true,true),{rise:.2,drop:70});
assert.deepEqual(response(10,true,true),{rise:28,drop:5});
const players=[-2,-1,1,2].map((formTier,num)=>({formTier,num:num+1,mental:5}));
const mock={teams:[players,[]],state:{event:{v513FormationReset:true},round:1,score:[0,0]}};
startForm(mock.state,mock.teams,()=>.1);
assert.deepEqual(players.map(p=>p.formUntil),[27,32,27,23]);
for(let i=1;i<=60;i++)settleForm(mock,()=>mock.state.round++);
assert.deepEqual(players.map(p=>p.formTier),[0,0,0,0]);
const rng=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const original=Math.random;
function play(index){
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
 for(const p of [...ps(),...game.benches.flat()])assert.equal(p.mental,roster[ids[p.side]][p.num-1]);
 game.startMatch();
 let ht=false,transfers=0;
 for(let i=0;i<3500&&game.state.phase!=='end';i++){
   if(game.state.phase==='halftime'){snapshot('h');ht=true;game.resumeSecondHalf();continue}
   if(game.state.phase==='tactics')game.advanceRound();
   if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
   const e=game.state.event;
   if(!e)continue;
   const round=game.state.round,score=[...game.state.score];
   if(round>=68&&!snap.l)snapshot('l');
   if(index===30&&round>=16&&transfers===0){
     const sig=playbackSignature(game);
     const cp=playbackCheckpoint(game,copyForPlaybackTransfer);
     cp.graph=unpackPlaybackTransfer(structuredClone(cp.graph));
     restore(game,cp);assert.equal(playbackSignature(game),sig);transfers++;continue;
   }
   e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();
   const scored=game.state.score.findIndex((v,j)=>v>score[j]);
   if(scored>=0)goals.push([round,scored]);
 }
 assert(ht&&snap.l&&game.state.phase==='end');
 assert.equal(game.state.matchForm.lastTick,80);
 if(index===30)assert.equal(transfers,1);
 snapshot('z');Math.random=original;
 const history=game.state.actionHistory,all=countMatchStatistics(history).totals;
 const late=countMatchStatistics(history.filter(e=>e.round>=68)).totals;
 return {index,goals,stats:[all.shots,late.shots,all.fouls,all.yellowCards,all.redCards,all.tackleDuels,all.tacklesWon,all.passAttempts,all.passesCompleted,game.state.subsUsed[1]],...snap};
}
import {reference} from './form-reference.mjs';
const start=Number(process.argv[2]??0),count=Number(process.argv[3]??1);
for(let i=start;i<start+count;i++){
 const result=play(i);
 const {index,goals,stats,h,l,z,shocks}=reference(i);
 console.log('FORMROW '+JSON.stringify({...result,step:29,shocks}));
 assert.deepEqual(result,{index,goals,stats,h,l,z},'Match '+i+' differs from external event observer');
 console.log('Verified',i);
 await new Promise(r=>setImmediate(r));
}
