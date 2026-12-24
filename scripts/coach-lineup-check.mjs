import assert from 'node:assert/strict';
import {observe,summarize,channel} from '../src/game/coach/observe.js';
import {inspect,recommend,profile} from '../src/game/coach/policy.js';
import {fit,assignRoles,substitution} from '../src/game/coach/squad.js';
import {createStaff} from '../src/game/coach/staff.js';
import {PLAYER_DATA} from '../src/game/data/player-data.js';
import {createGame} from '../src/game/runtime.js';
import {playbackCheckpoint,compactPlaybackHistory,preplanNextAction,playbackSignature} from '../src/game/presentation/continuous-preplan.js';
import {createSeason} from '../src/game/competition/season.js';
import {configureFixture,fixtureResult} from '../src/game/competition/fixture.js';
function build(){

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



return game;
}

import {selectXI,liveShape} from '../src/game/coach/selection.js';
import {matchDay} from '../src/game/competition/season.js';
const presets=PLAYER_DATA.formations;
let seed=713265;
Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const actors=g=>g.teams[1].map(p=>[p.num,p.role,p.formationSlot]);
function fixture(level,round,ban,energy){
 const g=build(),s=createSeason(2),w=s.weeks.find(x=>x.kind==='league'&&x.round===round);
 const f=w.games.find(x=>x.home===s.club||x.away===s.club);
 const rival=f.home===s.club?f.away:f.home;
 s.energy={};
 for(const num of ban)s.discipline['league/'+rival+'/'+num]={ban:1,yellow:0};
 for(const [num,value] of Object.entries(energy))s.energy[rival+'/'+num]={value:value-30,day:matchDay(w)-4};
 configureFixture(g,s,w,f);
 const starters=g.teams[0].map(q=>q.num),st=g.state;
 st.coachProfiles[1]={level,style:5};
 g.startMatch();
 assert.deepEqual(starters,g.teams[0].map(q=>q.num));
 assert.deepEqual(st.subsUsed,[0,0]);
 const all=[...g.teams[1],...g.benches[1]];
 assert.equal(all.length,16-ban.length);
 assert.equal(new Set(all.map(q=>q.num)).size,all.length);
 assert(all.every(q=>!ban.includes(q.num)));
 assert.equal(g.teams[1].length,11);
 assert.equal(new Set(actors(g).map(a=>a[2])).size,11);
 assert(g.teams[1].every(q=>!q.onBench));
 assert(g.benches[1].every(q=>q.onBench));
 assert.equal(g.teams[1].filter(q=>q.role.includes('门将')).length,1);
 assert.equal(st.touchline.plans[0],null);
 assert.deepEqual(st.aiTacticalPlan.lineup.bench,g.benches[1].map(q=>q.num));
 return g;
}
for(const level of [0,1,2]){
 const tired=fixture(level,7,[],{10:48});
 assert(tired.benches[1].some(q=>q.num===10),'tired forward '+level+JSON.stringify(actors(tired)));
 const banned=fixture(level,7,[1,3,10],{9:63});
 assert.equal(banned.teams[1][0].num,16);
 const low=fixture(level,7,[12,13,14,15],{9:48,10:42});
 assert(low.teams[1].some(q=>q.num===10));
}
{
 const g=build(),field=g.teams[1],bench=g.benches[1];
 const view={time:75,diff:-1,t:{shots:0,close:0},opp:{close:0},defenders:4};
 const plan={level:1,formation:0,formations:[]};
 const change=(p,v={},team=field)=>liveShape({...plan,...p},{...view,...v},team,presets);
 assert.equal(change({}).index,1);
 assert.equal(change({level:0}),undefined);
 assert.equal(change({},{diff:0}),undefined);
 assert.equal(change({},{time:55}),undefined);
 assert.equal(change({},{t:{shots:3,close:0}}),undefined);
 assert.equal(change({},{},field.slice(1)),undefined);
 assert.equal(change({},{t:{shots:1,close:1}}),undefined);
 const five=field.map((p,i)=>({...p,primaryPos:presets[5].roles[i],formationSlot:i}));
 assert.equal(change({},{time:82,diff:1,under:true},five).index,5);
 assert.equal(change({level:2},{time:82,diff:-2}).index,7);
 assert.equal(change({level:2},{time:67,under:true}).index,6);
 assert.equal(change({level:2,formations:[{time:68,dead:'corner'}]}),undefined);
 assert.equal(change({level:1,formations:[{time:55,dead:'corner'}]}),undefined);
 const snap=JSON.stringify([field,bench]);
 for(let i=0;i<10;i++)for(const level of [0,1,2]){
  const xi=selectXI(field,bench,presets[i],level,{soon:true,aggressive:true,fast:true});
  assert.equal(new Set(xi).size,11);assert(xi[0].role.includes('门将'));
  assert(xi.slice(1).every(q=>!q.role.includes('门将')));
 }
 assert.equal(JSON.stringify([field,bench]),snap);
}
// With otherwise equal attackers, matchup and next week's load can each
// change the choice without touching raw attributes or using match outcomes.
{
 const g=build(),t=g.teams[1],nine=t[9];
 const reserve={...nine,num:12,onBench:true,shooting:8,running:10};
 Object.assign(nine,{shooting:8,running:6});
 const pick=ctx=>selectXI(t,[reserve],presets[0],2,ctx);
 assert(pick({}).includes(nine));assert(pick({aggressive:true}).includes(reserve));
 Object.assign(reserve,{running:6});
 nine.currentStamina=83;
 assert(pick({soon:true}).includes(reserve));
 assert(pick({soon:true,important:true}).includes(nine));
 const season=createSeason(1);
 const league=season.weeks.find(w=>w.kind==='league'&&w.round===6);
 const cup=season.weeks.find(w=>w.kind==='cup'&&w.round===1);
 const f=league.games.find(f=>f.home!==1&&f.away!==1);
 cup.games=[{home:f.home,away:1}];
 const trial=build();configureFixture(trial,season,league,f);
 assert(trial.state.selectionCalendar[0].soon);
 assert(!trial.state.selectionCalendar[1].soon);
}
// The real engine opens a restart only after reviewing the new roles.
{
 const g=fixture(1,7,[],{}),s=g.state;
 assert.equal(s.rules.ballState,'dead');
 s.round=68;s.score=[1,0];s.subsUsed[1]=5;
 const xy=()=>g.teams[1].map(p=>[p.num,p.x,p.y]);
 const before=xy();
 g.chooseAutoAction(s.nextSide);
 assert.equal(s.aiTacticalPlan.formation,1);
 assert.equal(s.aiTacticalPlan.formations.filter(f=>f.dead).length,1);
 assert.deepEqual(xy(),before);
 assert.equal(s.subsUsed[1],5);
 assert.equal(new Set(actors(g).map(a=>a[2])).size,11);
}
console.log('LINEUP PASS');
