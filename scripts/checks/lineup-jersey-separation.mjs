import assert from 'node:assert/strict';
import {createSeason,recordResult,currentWeek,table} from '../../src/game/competition/season.js';
import {advanceDate,waiting,answer,banById,availableEnergyById} from '../../src/game/competition/calendar.js';
import {decode} from '../../src/game/competition/save.js';
import {seeded,isKeeper,shirtOf,setShirtNumber} from '../../src/game/competition/world.js';
import {toggleDraftWatch,targets} from '../../src/game/competition/director.js';
import {blocked,resolveChapter,response} from '../../src/game/competition/life-game.js';
import {configureFixture,fixtureResult} from '../../src/game/competition/fixture.js';
import {simulate} from '../../src/game/competition/simulate.js';
import {createGame} from '../../src/game/runtime.js';
import {combinationSkills} from '../../src/game/config/combination-skills.js';
import {hasOffballRunSkill,hasDefensiveBurstSkill} from '../../src/game/config/offball-running.js';

function makeHeadlessGame(){
 const noop=()=>{};
 const node={style:{},remove:noop,appendChild:noop,append:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
 return createGame({
  headless:true,Math,crypto:globalThis.crypto,
  document:{createElement:()=>({...node}),getElementById:()=>({...node})},
  window:{},innerWidth:1920,innerHeight:1080,addEventListener:noop,
  Image:class{},Audio:class{play(){return Promise.resolve()}},
  requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},
  records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop,
 });
}
function drainDialogs(s){
 let guard=200;
 while(waiting(s)||blocked(s)){
  assert(--guard>0,'dialog drain loop');
  if(waiting(s)){const e=waiting(s);assert(answer(s,e.id,e.choices[0][0]));continue}
  if(s.life.note){s.life.note=null;continue}
  if(s.life.stage){const e=s.life.stage;resolveChapter(s,e.follow||e.id,0);continue}
  response(s,s.life.queue[0].id,0);
 }
}
function advanceToMatchday(s){
 let guard=80;
 while(!advanceDate(s,table(s))){assert(--guard>0);drainDialogs(s)}
}

// 1. Classic SeaPort (club 0): 17 replaces tired #9 Han Rui, both keep numbers, 7-man bench, auto-restore next round
{
 const s=createSeason(0,seeded(730809),null,{coach:'林教练',seed:730809,mode:'classic'});
 drainDialogs(s);
 const t=s.world.clubs[0];
 assert.equal(t.shirts.length,18);
 assert.equal(t.youth.length,5);
 assert.equal(s.world.clubs.flatMap(c=>c.youth).length,s.world.clubs.length*5,'5-player youth squad per club across pyramid');
 for(const c of s.world.clubs){
  assert.equal(c.youth.filter(id=>isKeeper(s.world.people[id])).length,1,'each club has 1 youth GK');
  assert.equal(c.youth.filter(id=>!isKeeper(s.world.people[id])).length,4,'each club has 4 youth outfielders');
 }

 advanceToMatchday(s);
 const w1=currentWeek(s);
 const f1=w1.games.find(g=>g.home===0||g.away===0);
 const uid9='H09';
 const uid17=t.shirts[16];
 const uid18=t.shirts[17];
 assert.equal(shirtOf(s,0,uid9),9);
 assert.equal(shirtOf(s,0,uid17),17);
 assert.equal(shirtOf(s,0,uid18),18);
 assert(s.plan.starters.includes(uid9),'H09 is in habitual starters');
 const slot9=s.plan.starters.indexOf(uid9);

 // Make #9 tired, put #17 into matchday starter slot 8 without touching s.plan or jersey numbers
 s.energy={...(s.energy||{}),[uid9]:{day:s.day,value:42}};
 s.matchday.starters[slot9]=uid17;
 assert.equal(shirtOf(s,0,uid9),9,'#9 keeps shirt 9');
 assert.equal(shirtOf(s,0,uid17),17,'#17 keeps shirt 17');
 assert.equal(s.plan.starters[slot9],uid9,'habitual plan unchanged');

 // Configure match and inspect engine objects: 11 starters + 7 bench, personal skills follow identity
 const game=makeHeadlessGame();
 const ids=configureFixture(game,s,w1,f1);
 assert(Array.isArray(game.state.teamNames)&&game.state.teamNames.length===2&&game.state.teamNames[0]===s.world.clubs[s.club].name&&game.state.teamNames[1]&&game.state.teamNames[1]!==game.state.teamNames[0],'teamNames populated with real club names');
 assert.equal(game.teams[0].length,11);
 assert.equal(game.benches[0].length,7,'all 7 remaining players are on bench');
 const p17=game.teams[0].find(p=>p.entityId===uid17);
 const p9=game.benches[0].find(p=>p.entityId===uid9);
 const p18=game.benches[0].find(p=>p.entityId===uid18);
 assert(p17&&p17.num===17,'17 starts wearing #17');
 assert(p9&&p9.num===9,'9 is on bench wearing #9');
 assert(p18&&p18.num===18,'18 is on bench wearing #18');
 assert.deepEqual(combinationSkills(p9),['receive_finish','dribble_follow'],'H09 keeps personal combo skills');
 assert.equal(hasOffballRunSkill(p9),true,'H09 keeps personal offball run skill');
 assert.equal(Math.round(p9.currentStamina),42,'H09 carries tired stamina 42');
 assert.equal(Math.round(p17.currentStamina),100,'17 carries fresh stamina 100');

 // Play first half, sub #18 on at halftime, also verify 5-sub cap
 game.startMatch();
 for(let i=0;i<2000&&game.state.phase!=='halftime'&&game.state.phase!=='end';i++){
  if(game.state.phase==='tactics')game.advanceRound();
  if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
  const e=game.state.event;
  if(e){e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent()}
 }
 assert.equal(game.state.phase,'halftime','reached halftime');
 const idx18=game.benches[0].findIndex(p=>p.entityId===uid18);
 assert(idx18>=0,'#18 on bench at halftime');
 assert(game.teamCommands.exchange({kind:'bench',index:idx18},{kind:'field',index:1}),'subbed #18 onto pitch');
 assert.equal(game.state.subsUsed[0],1);
 // Test 5-sub limit (do 4 more subs -> 5 total, 6th must fail)
 let subs=1;
 for(let fieldSlot=2;fieldSlot<=6&&subs<5;fieldSlot++){
  const bi=game.benches[0].findIndex(p=>!p.role.includes('门将')&&p.entityId!==uid9&&p.entityId!==uid18);
  if(bi>=0&&game.teamCommands.exchange({kind:'bench',index:bi},{kind:'field',index:fieldSlot}))subs++;
 }
 assert.equal(game.state.subsUsed[0],5,'reached 5 subs');
 const extraBench=game.benches[0].findIndex(p=>!p.role.includes('门将'));
 assert.equal(game.teamCommands.exchange({kind:'bench',index:extraBench},{kind:'field',index:7}),false,'6th sub rejected');
 game.resumeSecondHalf();
 for(let i=0;i<2500&&game.state.phase!=='end';i++){
  if(game.state.phase==='tactics')game.advanceRound();
  if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
  const e=game.state.event;
  if(e){e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent()}
 }
 assert.equal(game.state.phase,'end');
 const res1=fixtureResult(game,ids,w1,f1);
 assert(res1.appearances[0][uid17],'#17 recorded in appearances by UID');
 assert.equal(res1.appearances[0][uid17][2],17,'#17 recorded with matchday shirt 17');
 assert(res1.appearances[0][uid18],'#18 sub recorded in appearances by UID');
 assert.equal(res1.appearances[0][uid18][2],18,'#18 recorded with matchday shirt 18');
 assert(!res1.appearances[0][uid9],'unused bench #9 not counted as appeared');

 assert(recordResult(s,f1.id,res1));
 for(const other of w1.games.filter(g=>g.id!==f1.id&&g.away!==null)){
  assert(recordResult(s,other.id,simulate(s,w1,other)));
 }
 drainDialogs(s);
 assert.equal(s.stats[uid17].games,1,'#17 stats credited');
 assert.equal(s.stats[uid18].games,1,'#18 stats credited');
 assert.equal(s.stats[uid9]?.games||0,0,'#9 unused not credited');
 assert(s.energy[uid17].value<100,'#17 stamina updated after playing');

 // 2. Next round auto-restores habitual lineup (#9 back in starters, #17 back on bench)
 advanceToMatchday(s);
 assert.equal(s.matchday.starters[slot9],uid9,'Round 2 auto-restores habitual starter H09');
 assert(!s.matchday.starters.includes(uid17),'Round 2 returns #17 to bench');
 assert.equal(shirtOf(s,0,uid9),9);
 assert.equal(shirtOf(s,0,uid17),17);

 // 3. Free 1-99 jersey number editing + permanent skills + historical report preserves matchday shirt
 assert(setShirtNumber(s,0,uid9,77),'change H09 to #77');
 assert(setShirtNumber(s,0,uid17,9),'change #17 to #9');
 assert(setShirtNumber(s,0,'H01',99),'change GK H01 to #99');
 assert.equal(shirtOf(s,0,uid9),77);
 assert.equal(shirtOf(s,0,uid17),9);
 assert.equal(shirtOf(s,0,'H01'),99);
 // Historical round 1 lineup still records uid17 as shirt 17!
 const r1Row17=f1.lineups[0].find(r=>r[0]===uid17);
 assert.equal(r1Row17[3],17,'historical lineup preserves shirt 17 after changing to 9');
 // Engine still gives H09 (now #77) his personal skills and NOT #9 uid17
 const w2=currentWeek(s),f2=w2.games.find(g=>g.home===0||g.away===0);
 const g2=makeHeadlessGame();
 configureFixture(g2,s,w2,f2);
 const p77=g2.teams[0].find(p=>p.entityId===uid9);
 const p99=g2.teams[0].find(p=>p.entityId==='H01');
 assert.equal(p77.num,77,'H09 plays wearing #77');
 assert.deepEqual(combinationSkills(p77),['receive_finish','dribble_follow'],'H09 keeps skills at #77');
 assert.equal(hasOffballRunSkill(p77),true,'H09 keeps offballRun at #77');
 assert.equal(p99.num,99,'GK H01 plays wearing #99');
 assert(p99.role.includes('门将'),'GK H01 is goalkeeper at #99');
 // Save round-trip verification
 const reloaded=decode(JSON.stringify(s));
 assert.equal(shirtOf(reloaded,0,uid9),77);
 assert.equal(shirtOf(reloaded,0,'H01'),99);
 console.log('TEST_1_TO_3_OK');
}

// 4. Both GKs banned + 10 senior outfielders banned -> youth squad emergency cover (club 5 + league 50 fallback)
{
 const s=createSeason(0,seeded(8801),null,{coach:'林教练',seed:8801,mode:'classic'});
 drainDialogs(s);
 const t=s.world.clubs[0];
 const gks=t.shirts.filter(id=>isKeeper(s.world.people[id]));
 const outs=t.shirts.filter(id=>!isKeeper(s.world.people[id]));
 for(const id of gks)s.discipline['league/'+id]={yellow:0,ban:1};
 for(const id of outs.slice(0,11))s.discipline['league/'+id]={yellow:0,ban:1}; // only 5 outfielders available -> needs 5 youth outfielders (4 own + 1 league fallback) + 1 own youth GK = 6 covers!
 const numbersBefore=JSON.stringify(t.numbers);
 advanceToMatchday(s);
 const w=currentWeek(s);
 const f=w.games.find(g=>g.home===0||g.away===0);
 const covers=s.cover.filter(x=>x.c===0);
 assert.equal(covers.length,6,'borrowed 1 GK + 5 outfielders from youth squad');
 assert.equal(covers.filter(x=>x.fromClub===0).length,5,'all 5 own youth players borrowed first');
 assert.equal(covers.filter(x=>isKeeper(s.world.people[x.uid])).length,1,'1 youth GK borrowed');
 assert.equal(JSON.stringify(t.numbers),numbersBefore,'senior jersey numbers untouched by youth cover');
 const allNums=new Set([...Object.values(t.numbers),...covers.map(x=>x.num)]);
 assert.equal(allNums.size,18+covers.length,'cover temporary numbers do not collide with senior numbers');
 // Play full real match with emergency youth players!
 const res=simulate(s,w,f);
 assert(recordResult(s,f.id,res));
 for(const other of w.games.filter(g=>g.id!==f.id&&g.away!==null)){
  assert(recordResult(s,other.id,simulate(s,w,other)));
 }
 drainDialogs(s);
 assert.equal(s.cover.length,0,'youth players returned after round');
 for(const id of gks)assert.equal(banById(s,'league',id),0,'senior GK bans decremented after serving');
 assert.equal(t.youth.length,5,'club youth squad intact');
 console.log('TEST_4_YOUTH_COVER_OK');
}

 // 5. Off-season 50 youth players per division graduate directly into Season 2 50-player draft pool with watch list & emergency caps
 {
  let s=createSeason(0,seeded(9922),null,{coach:'林教练',seed:9922,mode:'random'});
  drainDialogs(s);
  const season1YouthAll=s.world.clubs.flatMap(t=>t.youth);
  assert.equal(season1YouthAll.length,s.world.clubs.length*5);
  for(const t of s.world.clubs)for(const yid of t.youth)assert.equal(s.world.people[yid].originYouthClub,t.id,'youth originYouthClub matches club');
  // Watch 3 youth players (including club 0's own youth)
  const watch1=s.world.clubs[0].youth[1],watch2=s.world.clubs[0].youth[2],watch3=s.world.clubs[0].youth[0];
  assert(toggleDraftWatch(s,watch1)&&toggleDraftWatch(s,watch2)&&toggleDraftWatch(s,watch3));
  assert.equal(s.draftWatch.length,3);
  // Simulate an emergency appearance stat on watch3 (club 0 youth GK)
  s.stats[watch3]={games:1,goals:0,assists:1,teams:{0:{games:1,goals:0,assists:1,no:81}}};
  // Force at least 1 outfield contract expiry on club 0 so club 0 picks in Season 2 draft
  const c0Out=s.world.clubs[0].shirts.find(id=>!isKeeper(s.world.people[id]));
  s.world.contracts[c0Out].leaveAtEnd=true;
  // Fast-finish Season 1
  while(currentWeek(s)){
   const w=currentWeek(s);
   advanceToMatchday(s);
   for(const f of w.games.filter(g=>g.away!==null)){
    const r={home:1,away:0,appearances:{},cards:{}};
    for(const c of [f.home,f.away]){
     const pool=s.world.clubs[c].shirts.filter(id=>!banById(s,w.kind,id));
     const gk=pool.find(id=>isKeeper(s.world.people[id]))||s.cover.find(x=>x.c===c&&isKeeper(s.world.people[x.uid]))?.uid;
     const out=[...pool.filter(id=>!isKeeper(s.world.people[id])),...s.cover.filter(x=>x.c===c&&!isKeeper(s.world.people[x.uid])).map(x=>x.uid)].slice(0,10);
     r.appearances[c]=Object.fromEntries([gk,...out].map(uid=>[uid,[0,0,shirtOf(s,c,uid)]]));
    }
    assert(recordResult(s,f.id,r));
   }
   drainDialogs(s);
  }
  const s2=createSeason(0,seeded(9922+7381),s);
  assert.equal(s2.draft.entrants.length,50);
  const s2MyDiv=s2.world.clubs[0].div;
  const expectedS1DivYouth=s.world.clubs.filter(t=>(s2.world.clubs[t.id].div)===s2MyDiv).flatMap(t=>t.youth);
  assert.deepEqual([...s2.draft.entrants].sort(),[...expectedS1DivYouth].sort(),'Season 1 division 50 youth players became Season 2 50 draft entrants');
  assert.deepEqual([...s2.draftWatch].sort(),[watch1,watch2,watch3].sort(),'watched youth carried over to Season 2 draft');
  assert.equal(s2.world.people[watch3].youthCaps?.games,1,'emergency youthCaps carried over into Season 2 draft');
  assert.equal(s2.world.people[watch3].youthCaps?.assists,1,'emergency youthCaps assists preserved');
  if(s2.draft.active&&s2.draft.queue[0]?.c===0&&!s2.draft.queue[0].keeper){
   const opts=targets(s2);
   const watchedInPool=[watch1,watch2].filter(id=>opts.includes(id));
   if(watchedInPool.length)assert(watchedInPool.includes(opts[0]),'watched draft prospects sort to top for user pick');
  }
  const season2Youth=s2.world.clubs.flatMap(t=>t.youth);
  assert.equal(season2Youth.length,s2.world.clubs.length*5);
  assert.equal(season2Youth.filter(id=>season1YouthAll.includes(id)).length,0,'fresh youth players generated for Season 2');
  drainDialogs(s2);
  assert.equal(s2.draftWatch.length,0,'old season watch entries cleared after draft completes');
  decode(JSON.stringify(s2));
  console.log('TEST_5_YOUTH_TO_DRAFT_OK');
 }

// 6. Same-seed determinism check (no swap -> identical simulation outcome)
{
 const runMatch=()=>{
  const s=createSeason(0,seeded(4242),null,{coach:'林教练',seed:4242,mode:'classic'});
  drainDialogs(s);
  advanceToMatchday(s);
  const w=currentWeek(s),f=w.games.find(g=>g.home===0||g.away===0);
  // Seeded Math.random for exact match determinism check
  const origRandom=Math.random;
  Math.random=seeded(123456);
  try{return simulate(s,w,f)}finally{Math.random=origRandom}
 };
 const a=runMatch(),b=runMatch();
 assert.deepEqual({home:a.home,away:a.away,counts:a.report.counts,goals:a.report.goals},{home:b.home,away:b.away,counts:b.report.counts,goals:b.report.goals},'same-seed match deterministic');
 console.log('TEST_6_SAME_SEED_OK',JSON.stringify({score:[a.home,a.away],counts:a.report.counts}));
}
console.log('ALL_SEPARATION_CHECKS_PASSED');
