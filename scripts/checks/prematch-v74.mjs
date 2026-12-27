import assert from 'node:assert/strict';
import {createSeason,currentWeek,table,CLUBS} from '../../src/game/competition/season.js';
import {advanceDate,waiting,answer,banById,syncMatchday} from '../../src/game/competition/calendar.js';
import {blocked,resolveChapter,response} from '../../src/game/competition/life-game.js';
import {seeded,validateWorld,isKeeper,shirtOf} from '../../src/game/competition/world.js';
import {validateDirector} from '../../src/game/competition/validate.js';
import {verify} from '../../src/game/competition/save.js';
import {office,lobby,identity} from '../../src/game/competition/office.js';
import {squadTop11Avg,clubDisplayMeta} from '../../src/game/competition/club-personas.js';
import {predictOpponentSetup,configureFixture} from '../../src/game/competition/fixture.js';
import {PLAYER_DATA} from '../../src/game/data/player-data.js';
import {createGame} from '../../src/game/runtime.js';

function drainDialogs(s){
 let guard=250;
 while(waiting(s)||blocked(s)){
  assert(--guard>0,'dialog drain loop');
  if(waiting(s)){const e=waiting(s);assert(answer(s,e.id,e.choices[0][0]));continue}
  if(s.life.note){s.life.note=null;continue}
  if(s.life.stage){const e=s.life.stage;resolveChapter(s,e.follow||e.id,0);continue}
  response(s,s.life.queue[0].id,0);
 }
}
function advanceToMatchday(s){
 let guard=100;
 while(!advanceDate(s,table(s))){assert(--guard>0,'advance loop');drainDialogs(s)}
}
function makeHeadlessGame(){
 const noop=()=>{};
 const node={style:{},remove:noop,appendChild:noop,append:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
 return createGame({
  headless:true,disableRoutines:true,Math,crypto:globalThis.crypto,
  document:{createElement:()=>({...node}),getElementById:()=>({...node})},
  window:{},innerWidth:1920,innerHeight:1080,addEventListener:noop,
  Image:class{},Audio:class{play(){return Promise.resolve()}},
  requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},
  records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop,
 });
}

// TEST 1: tiered (default), random, and classic modes validity & 3-tier spread + budget hierarchy
{
 const sTier=createSeason(0,seeded(42),null,{coach:'林教练',seed:42}); // default mode must be 'tiered'
 assert.equal(sTier.world.mode,'tiered','default world mode must be tiered');
 drainDialogs(sTier);
 validateWorld(sTier);validateDirector(sTier);verify(sTier);

 const avg=c=>squadTop11Avg(sTier,c);
 const baseBud=c=>{const t=sTier.world.clubs[c];return t.pool-(t.sponsorEarned||0)-t.wageBill;};
 const giants=[0,2].map(avg);
 const contenders=[1,4,5,8].map(avg);
 const stubborn=[3,6,7].map(avg);
 const underdog=avg(9);
 assert(Math.min(...giants)>Math.max(...contenders),'giants > contenders rating');
 assert(Math.min(...contenders)>Math.max(...stubborn),'contenders > stubborn rating');
 assert(Math.min(...stubborn)>underdog,'stubborn > underdog rating');
 assert(baseBud(0)>baseBud(7)&&baseBud(7)>baseBud(9),'giant budget > stubborn budget > underdog budget');
 assert(baseBud(2)>baseBud(3)&&baseBud(8)>baseBud(6),'budget hierarchy holds across tiers');

 const sRand=createSeason(0,seeded(888),null,{coach:'林教练',seed:888,mode:'random'});
 drainDialogs(sRand);validateWorld(sRand);validateDirector(sRand);verify(sRand);
 assert.equal(sRand.world.mode,'random');

 const sClassic=createSeason(0,seeded(999),null,{coach:'林教练',seed:999,mode:'classic'});
 drainDialogs(sClassic);validateWorld(sClassic);validateDirector(sClassic);verify(sClassic);
 assert.equal(sClassic.world.mode,'classic');
 console.log('TEST_1_TIERS_BUDGETS_MODES_OK',{giants,contenders,stubborn,underdog,baseBuds:[baseBud(0),baseBud(2),baseBud(8),baseBud(7),baseBud(9)]});
}

// TEST 2: All 10 AI clubs kick off in their exact preferredFormation matching predictOpponentSetup
{
 const s=createSeason(0,seeded(42),null,{coach:'林教练',seed:42,mode:'tiered'});
 drainDialogs(s);advanceToMatchday(s);
 const w=currentWeek(s);
 const aiS={...s,club:99};
 const forms=[];
 for(let c=0;c<10;c++){
  const f={id:'ai-check-'+c,home:c,away:(c+1)%10};
  const pred=predictOpponentSetup(aiS,w,c);
  const game=makeHeadlessGame();
  configureFixture(game,aiS,w,f);
  game.startMatch();
  const actual=game.state.touchline.plans[0].formation;
  assert.equal(actual,pred.formationIndex,`AI club ${c} kickoff formation mismatch`);
  forms.push(CLUBS[c]+':'+PLAYER_DATA.formations[actual].name);
 }
 console.log('TEST_2_ALL_10_AI_FORMATIONS_OK',forms.join(' | '));
}

// TEST 3: Lobby club cards, Same-Page Matchday War Room, zero dropdowns, zero prescriptive words in ALL 10 opponents' intel
{
 const lobbyHtml=lobby(1);
 assert(lobbyHtml.includes('<option value="tiered">'),'lobby includes tiered default option');
 for(const c of [0,7,9]){
  const cardHtml=identity(c,'tiered',42);
  assert(cardHtml.includes(CLUBS[c])&&cardHtml.includes('tier-pill')&&cardHtml.includes('长板：')&&cardHtml.includes('短板：'),'rich club card for '+CLUBS[c]);
 }

 const s=createSeason(0,seeded(730809),null,{coach:'林教练',seed:730809,mode:'tiered'});
 drainDialogs(s);advanceToMatchday(s);
 const w=currentWeek(s);
 const bannedPrescriptive=/建议|推荐|适合|契合|应该|不妨|克制|宜采用/;
 for(let opp=1;opp<10;opp++){
  // Swap fixture opponent to check all 9 opponents in War Room UI
  const f=w.games.find(g=>g.home===0||g.away===0);
  const origHome=f.home,origAway=f.away;
  f.home=0;f.away=opp;
  const html=office(s,'home',1,s.world.clubs[0].shirts[0],{swapPick:''});
  assert(html.includes('warroom-grid')&&html.includes('opp-mini-pitch')&&html.includes('tactic-board')&&html.includes('bench-grid')&&html.includes('data-do="play"'),'warroom rendered vs '+CLUBS[opp]);
  assert(!html.includes('data-pick="starter/'),'no starter dropdowns in warroom');
  assert(html.includes('办公室 · 战前备战'),'warroom header title active');
  const intelStart=html.indexOf('class="warroom-intel"');
  const intelEnd=html.indexOf('class="warroom-tactics"');
  assert(intelStart>0&&intelEnd>intelStart,'intel column delimited');
  const intelText=html.slice(intelStart,intelEnd).replace(/<[^>]+>/g,' ');
  assert(!bannedPrescriptive.test(intelText),'prescriptive word leaked vs '+CLUBS[opp]+': '+intelText.match(bannedPrescriptive)?.[0]);
  f.home=origHome;f.away=origAway;
 }
 const tacHtml=office(s,'tactics',1,s.world.clubs[0].shirts[0],{lineupMode:'plan',swapPick:''});
 assert(tacHtml.includes('tactic-board')&&tacHtml.includes('bench-grid')&&!tacHtml.includes('data-pick="starter/'),'tactics page reuses click-to-swap board');
 console.log('TEST_3_WARROOM_ZERO_PRESCRIPTIVE_OK');
}

// TEST 4: Click-to-swap rules & jersey preservation & engine kickoff sync
{
 const s=createSeason(0,seeded(730809),null,{coach:'林教练',seed:730809,mode:'tiered'});
 drainDialogs(s);advanceToMatchday(s);
 const w=currentWeek(s);
 const t=s.world.clubs[0];
 syncMatchday(s,w);
 const md=s.matchday;
 const origStar1=md.starters[1],origStar2=md.starters[2];
 const num1=shirtOf(s,0,origStar1),num2=shirtOf(s,0,origStar2);
 // Starter <-> Starter swap
 md.starters[1]=origStar2;md.starters[2]=origStar1;
 assert.equal(shirtOf(s,0,origStar1),num1,'shirt unchanged after slot swap');
 assert.equal(shirtOf(s,0,origStar2),num2,'shirt unchanged after slot swap');

 // Bench <-> Starter swap (non-GK)
 const benchOut=t.shirts.find(uid=>!md.starters.includes(uid)&&!isKeeper(s.world.people[uid])&&!banById(s,w.kind,uid));
 assert(benchOut,'bench outfielder found');
 const benchNum=shirtOf(s,0,benchOut);
 md.starters[9]=benchOut;
 assert.equal(shirtOf(s,0,benchOut),benchNum,'bench player keeps jersey number when starting');
 verify(s);

 // Engine reflects the exact swapped starter and chosen formation
 const f=w.games.find(g=>g.home===0||g.away===0);
 const game=makeHeadlessGame();
 configureFixture(game,s,w,f);
 game.startMatch();
 assert.equal(game.state.formationIndex,md.formation,'engine kickoff uses matchday formation');
 assert(game.teams[0].some(p=>p.entityId===benchOut),'swapped player is on the pitch at kickoff');
 console.log('TEST_4_SWAP_KICKOFF_SYNC_OK',{formation:PLAYER_DATA.formations[md.formation].name,swappedIn:s.world.people[benchOut].name});
}

console.log('PREMATCH_V74_ALL_PASSED');
