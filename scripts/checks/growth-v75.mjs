import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createSeason,currentWeek,table,recordResult,CLUBS} from '../../src/game/competition/season.js';
import {advanceDate,waiting,answer,banById,syncMatchday} from '../../src/game/competition/calendar.js';
import {blocked,resolveChapter,response} from '../../src/game/competition/life-game.js';
import {seeded,validateWorld,isKeeper} from '../../src/game/competition/world.js';
import {validateDirector,validateSeason} from '../../src/game/competition/validate.js';
import {decode,verify} from '../../src/game/competition/save.js';
import {office} from '../../src/game/competition/office.js';
import {configureFixture} from '../../src/game/competition/fixture.js';
import {marketOpen,preview} from '../../src/game/competition/deals.js';
import {setFocusTraining,years,rating} from '../../src/game/competition/talent.js';
import {
 maxSeasonBreaks,seasonBreaksUsed,playerXp,previewLiveCohesion,
 cohesionToFamiliarity,toggleShortlist,MAX_SHORTLIST,defaultOutForTarget,computeLifecycle,
} from '../../src/game/competition/progression.js';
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
function playWeek(s,w,forceMyStarters=null,myGoals=2,oppGoals=1,scorerUid=null){
 for(const f of w.games.filter(g=>g.away!==null&&!g.result)){
  const result={home:f.home===s.club?myGoals:f.away===s.club?oppGoals:1,away:f.away===s.club?myGoals:f.home===s.club?oppGoals:0,appearances:{},cards:{}};
  if(w.kind==='cup'&&result.home===result.away)result.penaltyWinner=f.home;
  for(const c of [f.home,f.away]){
   const t=s.world.clubs[c];
   const avail=t.shirts.filter(uid=>!banById(s,w.kind,uid));
   const gk=avail.find(uid=>isKeeper(s.world.people[uid]))||s.cover.find(x=>x.c===c&&isKeeper(s.world.people[x.uid]))?.uid;
   let out=avail.filter(uid=>!isKeeper(s.world.people[uid]));
   if(c===s.club&&forceMyStarters?.length){
    const pref=forceMyStarters.filter(uid=>out.includes(uid));
    out=[...pref,...out.filter(uid=>!pref.includes(uid))];
   }
   const xi=[gk,...out.slice(0,10)];
   result.appearances[c]=Object.fromEntries(xi.map(uid=>[uid,[0,0]]));
   if(c===s.club&&scorerUid&&result.appearances[c][scorerUid]){
    result.appearances[c][scorerUid][0]+=Math.min(2,myGoals);
   }
  }
  assert(recordResult(s,f.id,result),'recordResult failed for '+f.id);
 }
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

// TEST 1: Deterministic XP bar, <=21 / ★重点培养 double breakthrough cap, regular single cap, cross-season carryover
{
 let s=createSeason(0,seeded(202601),null,{coach:'林教练',seed:202601,mode:'tiered'});
 drainDialogs(s);
 const t=s.world.clubs[0];
 const outfield=t.shirts.map(id=>s.world.people[id]).filter(p=>!isKeeper(p));
 const youth=outfield.find(p=>years(s,p)<=computeLifecycle(p).growthEnd)||outfield[0];
 const regular=outfield.find(p=>p.id!==youth.id&&years(s,p)>computeLifecycle(p).growthEnd&&years(s,p)<=29);
 assert(youth&&regular,'need youth and regular test players');
 // Guarantee youth is in growth phase (or focus train) and regular is post-growth not focused
 if(years(s,youth)>computeLifecycle(youth).growthEnd)assert.equal(setFocusTraining(s,youth.id).ok,true);
 assert.equal(maxSeasonBreaks(s,youth,0),2,'youth/focused allows 2 breakthroughs');
 assert.equal(maxSeasonBreaks(s,regular,0),1,'regular non-focused allows 1 breakthrough');

 // Give both xp=96 and play Round 1 with both starting
 const keepStart=outfield.find(p=>p.id!==youth.id&&p.id!==regular.id);
 keepStart.xp=41;
 youth.xp=99;regular.xp=99;
 const sumBeforeY=youth.attributes.reduce((a,b)=>a+b,0)+(youth.special!=null?10:0);
 const sumBeforeR=regular.attributes.reduce((a,b)=>a+b,0)+(regular.special!=null?10:0);
 advanceToMatchday(s);
 let w=currentWeek(s);
 const myF=w.games.find(g=>g.home===0||g.away===0);
 syncMatchday(s,w);
 const forced=[youth.id,regular.id,keepStart.id];
 s.matchday.starters=[s.matchday.starters[0],...forced,...s.matchday.starters.slice(1).filter(id=>!forced.includes(id))].slice(0,11);
 playWeek(s,w,forced,2,1,youth.id);
 drainDialogs(s);
 assert.equal(seasonBreaksUsed(s,youth),1,'youth breaks through #1');
 assert.equal(seasonBreaksUsed(s,regular),1,'regular breaks through #1');
 assert(youth.attributes.reduce((a,b)=>a+b,0)+(youth.special!=null?10:0)>sumBeforeY,'youth gained attr or special');
 assert(regular.attributes.reduce((a,b)=>a+b,0)+(regular.special!=null?10:0)>sumBeforeR,'regular gained attr or special');
 assert.equal(playerXp(regular),0,'regular capped at 1 -> xp reset to 0');
 assert(s.growthAlerts.length>=2,'growthAlerts populated on 100% breakthrough');
 assert(office(s,'home',1,t.shirts[0],{swapPick:''}).includes('breakthrough-banner'),'office shows breakthrough banner');

 // Round 2: force youth & regular to xp=99 -> only youth can break #2!
 youth.xp=99;regular.xp=99;
 s.growthAlerts=[];
 advanceToMatchday(s);
 w=currentWeek(s);
 playWeek(s,w,forced,3,0,youth.id);
 drainDialogs(s);
 assert.equal(seasonBreaksUsed(s,youth),2,'youth breaks through #2');
 assert.equal(seasonBreaksUsed(s,regular),1,'regular blocked after 1 breakthrough');
 assert.equal(playerXp(youth),0,'youth capped at 2 -> xp reset to 0');

 // Round 3: force youth to xp=99 -> blocked at 2!
 youth.xp=99;
 advanceToMatchday(s);
 w=currentWeek(s);
 playWeek(s,w,forced,2,0,youth.id);
 drainDialogs(s);
 assert.equal(seasonBreaksUsed(s,youth),2,'youth capped at 2 breakthroughs per season');

 // Verify carryover XP into Season 2
 const carryId=keepStart.id;
 s.world.contracts[carryId].until=s.season+2;
 while(currentWeek(s)){
  advanceToMatchday(s);w=currentWeek(s);playWeek(s,w,forced,1,1);drainDialogs(s);
 }
 s.world.people[carryId].xp=67;
 const carryBefore=playerXp(s.world.people[carryId]);
 assert.equal(carryBefore,67,'carryBefore must be 67');
 verify(s);decode(JSON.stringify(s));
 const s2=createSeason(0,seeded(202601+7381),s);
 drainDialogs(s2);
 assert(s2.world.clubs[0].shirts.includes(carryId),'carryover player remains in squad');
 assert.equal(playerXp(s2.world.people[carryId]),67,'unspent XP must carry over across seasons');
 console.log('TEST_1_XP_CAPS_CARRYOVER_OK',{youthBreaks:2,regularBreaks:1,carryBefore,carryAfter:s2.world.people[carryId]?.xp});
}

// TEST 2: Team Cohesion -> match engine familiarity (-2..+2)
{
 const s=createSeason(0,seeded(42),null,{coach:'林教练',seed:42,mode:'tiered'});
 drainDialogs(s);advanceToMatchday(s);
 const w=currentWeek(s);
 const f=w.games.find(g=>g.home===0||g.away===0);
 const t=s.world.clubs[0];

 // Check familiarity mapping inside headless createGame for low/mid/high cohesion
 const testCases=[[20,-2],[58,0],[90,2]];
 for(const [cohVal,expectedFam] of testCases){
  t.cohesion=cohVal;
  t.lastFormation=s.plan.formation;
  t.lastStarters=[...s.plan.starters];
  syncMatchday(s,w);
  const game=makeHeadlessGame();
  configureFixture(game,s,w,f);
  assert.equal(game.v446Coaching().familiarity[0],expectedFam,`cohesion ${cohVal} must map to familiarity ${expectedFam}`);
  assert.equal(game.state.careerCohesion[0].fam,expectedFam);
 }

 // Check War Room live rotation + formation change penalty preview
 t.cohesion=72;
 const bench=t.shirts.filter(uid=>!s.plan.starters.includes(uid)&&!isKeeper(s.world.people[uid]));
 const rotXI=[s.plan.starters[0],...bench.slice(0,4),...s.plan.starters.slice(5)];
 const pvStable=previewLiveCohesion(s,0,s.plan.formation,s.plan.starters);
 const pvRot=previewLiveCohesion(s,0,(s.plan.formation+1)%PLAYER_LEN(),rotXI);
 assert.equal(pvStable.effective,72);
 assert(pvRot.effective<pvStable.effective,'formation+rotation must reduce live preview cohesion');
 assert.equal(pvRot.formPenalty,8);
 assert.equal(pvRot.rotPenalty,6);
 assert(office(s,'home',1,t.shirts[0],{swapPick:''}).includes('cohesion-strip'),'War Room renders cohesion strip');

 // Check post-match cohesion increases when keeping lineup+formation
 t.cohesion=58;
 syncMatchday(s,w);
 playWeek(s,w,null,2,0);
 drainDialogs(s);
 assert(t.cohesion>58,'stable winning match increases cohesion');
 assert(s.lastGrowth?.cohesion?.delta>0,'lastGrowth tracks positive cohesion delta');
 assert(s.lastGrowth?.top?.length>0&&s.lastGrowth.top.length<=3,'lastGrowth tracks top 3 XP gainers');
 const homeHtml=office(s,'home',1,t.shirts[0],{swapPick:''});
 assert(homeHtml.includes('growth-digest'),'office home shows growth digest');
 assert(homeHtml.includes('阵容磨合：'),'digest includes cohesion delta');

 // Wholesale rotation + formation change drops cohesion
 const beforeDrop=t.cohesion;
 advanceToMatchday(s);
 const w2=currentWeek(s);
 s.matchday={key:w2.kind+'-'+w2.round,formation:(s.plan.formation+2)%8,order:'attack',lane:'balanced',starters:rotXI};
 playWeek(s,w2,bench.slice(0,4),0,1);
 drainDialogs(s);
 assert(t.cohesion<beforeDrop,'wholesale rotation + formation change drops cohesion');
 console.log('TEST_2_COHESION_FAMILIARITY_OK',{mapped:testCases,pvStable:pvStable.effective,pvRot:pvRot.effective,afterStable:beforeDrop,afterRot:t.cohesion});
}

function PLAYER_LEN(){return 8;}

// TEST 3: Shortlist persistence, cap=12, closed-window 3-gate preview, open-window alert, reputation wording
{
 const s=createSeason(0,seeded(771122),null,{coach:'林教练',seed:771122,mode:'tiered'});
 drainDialogs(s);
 assert(marketOpen(s),'pre-season market open');
 const ownId=s.world.clubs[0].shirts[0];
 assert.equal(toggleShortlist(s,ownId).ok,false,'cannot shortlist own player');
 const youthId=s.world.clubs[0].youth[0];
 assert.equal(toggleShortlist(s,youthId).ok,false,'cannot shortlist youth player');
 const rivals=s.world.clubs.slice(1).flatMap(t=>t.shirts).filter(id=>!isKeeper(s.world.people[id]));
 for(let i=0;i<MAX_SHORTLIST;i++)assert.equal(toggleShortlist(s,rivals[i]).added,true);
 assert.equal(toggleShortlist(s,rivals[MAX_SHORTLIST]).ok,false,'cap at 12');
 assert.equal(s.shortlist.length,12);
 // Toggle one off
 assert.equal(toggleShortlist(s,rivals[11]).added,false);
 assert.equal(s.shortlist.length,11);
 validateDirector(s);decode(JSON.stringify(s));
 assert(office(s,'home',1,ownId,{filter:0,pos:-1,uid:'',out:'',swapPick:''}).includes('market-alert'),'open-window alert renders with shortlist');

 // Advance past round 1 so window closes
 advanceToMatchday(s);
 assert(!marketOpen(s),'window closes after advancing to round 1');
 const targetId=s.shortlist[0];
 const outId=defaultOutForTarget(s,targetId);
 const closedBlock=preview(s,'buy',targetId,0,outId);
 assert(closedBlock.reason.includes('转会'),'closed window blocks actual submit');
 const closedEst=preview(s,'buy',targetId,0,outId,{ignoreWindow:true});
 assert(closedEst.boardChance!=null&&closedEst.playerChance!=null,'ignoreWindow returns 3-gate preview while closed');
 const mHtml=office(s,'market',1,ownId,{filter:4,pos:-1,uid:targetId,out:outId,swapPick:''});
 assert(mHtml.includes('我的引援目标')&&mHtml.includes('关窗期亦可提前预估')&&mHtml.includes('一口价签约（待开窗）'),'marketView renders shortlist filter and closed-window one-price preview');

 // Reputation wording check in agenda-engine.js
 const agSrc=fs.readFileSync('src/game/competition/agenda-engine.js','utf8');
 assert(agSrc.includes('口碑·锐气 +1'),'reputation wording 口碑·锐气 +1 present');
 assert(agSrc.includes('口碑·稳重 +1'),'reputation wording 口碑·稳重 +1 present');
 assert(agSrc.includes('口碑·守信 +1'),'reputation wording 口碑·守信 +1 present');
 assert(agSrc.includes('口碑·铁腕 +1'),'reputation wording 口碑·铁腕 +1 present');
 assert(!agSrc.includes('（交情 -1，锐气 +1）'),'bare 锐气 +1 removed');

 // Zero HTML angle brackets in saved fields
 verify(s);decode(JSON.stringify(s));
 console.log('TEST_3_SHORTLIST_PREVIEW_WORDING_OK',{shortlist:s.shortlist.length,boardPct:Math.round(closedEst.boardChance*100),sellerPct:closedEst.sellerChance==null?null:Math.round(closedEst.sellerChance*100),playerPct:Math.round(closedEst.playerChance*100)});
}

console.log('GROWTH_V75_ALL_PASSED');
