import assert from 'node:assert/strict';
import {createSeason,recordResult,currentWeek,table,allTables,setClubDuty,migrateCareerSave} from '../../src/game/competition/season.js';
import {advanceDate,answer,waiting,banById,availableEnergyById,syncMatchday,matchDay} from '../../src/game/competition/calendar.js';
import {seeded,isKeeper,shirtOf} from '../../src/game/competition/world.js';
import {rating,hash,setFocusTraining,bond} from '../../src/game/competition/talent.js';
import {validateSeason} from '../../src/game/competition/validate.js';
import {configureFixture} from '../../src/game/competition/fixture.js';
import {response,resolveChapter,blocked} from '../../src/game/competition/life-game.js';
import {fastSimulateMatch} from '../../src/game/competition/pyramid.js';
import {selectXIForFormation} from '../../src/game/competition/club-personas.js';
import {office} from '../../src/game/competition/office.js';
import {board,inspectPlayer} from '../../src/game/competition/studio.js';
import {applyDeterministicBreakthrough,previewLiveCohesion} from '../../src/game/competition/progression.js';
import {
 ACE_SKILLS,ACE_SKILL_IDS,isValidAceSkill,playerAceSkill,
 aceShotBonus,acePassBonus,aceDefenseBonus,migrateLegacySpecial,
} from '../../src/game/ace-skills.js';
import {
 MAX_INJURY_ROUNDS,MAX_CLUB_INJURIES,calcInjuryChance,doctorStats,
 fitnessStats,clubInjuries,isInjured,tickAndSettleWeekInjuries,preMatchRisk,
} from '../../src/game/competition/injuries.js';
import {tryTriggerShotSpecial,tryTriggerSaveSpecial,resetSpecialMoves} from '../../src/game/special-moves.js';
import {SPECIAL_TRIGGER_POLICY} from '../../src/game/config/special-moves.default.js';
import {createGame} from '../../src/game/runtime.js';

function drainDecisions(s){
 let guard=0;
 while(guard++<120){
  if(s.ceremonies?.length)s.ceremonies=[];
  if(blocked(s)){
   const L=s.life;
   if(L.note){L.note=null;continue;}
   if(L.stage){resolveChapter(s,L.stage.id,0);continue;}
   if(L.queue?.length){response(s,L.queue[0].id,0);continue;}
   break;
  }
  const m=waiting(s);
  if(m){answer(s,m.id,m.choices[0][0]);continue;}
  break;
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
  performance:globalThis.performance,requestAnimationFrame:noop,
  formRandom:seeded(999),
 });
}

// ── TEST 1: 8 Realistic Ace Skills (rarity, non-owner isolation, 10-rating ceiling break, breakthrough) ──
{
 assert.equal(ACE_SKILL_IDS.length,8,'must have exactly 8 realistic ace skills');
 assert.equal(SPECIAL_TRIGGER_POLICY.mode,'official','default special trigger policy must be official restrained mode');

 const s=createSeason(0,seeded(101),null,{coach:'林教练',seed:101,mode:'tiered'});
 drainDecisions(s);

 const rates=[0,1,2].map(d=>{
  const clubs=s.world.clubs.filter(t=>t.div===d);
  let total=0,aces=0;
  for(const t of clubs){
   for(const uid of t.shirts){
    const p=s.world.people[uid];
    total++;
    assert(p.aceSkill===null||isValidAceSkill(p.aceSkill),'valid aceSkill or null');
    if(p.aceSkill)aces++;
   }
  }
  return aces/total;
 });
 assert(rates[0]>rates[1]&&rates[1]>rates[2],'ace skill rarity must follow Div0 > Div1 > Div2');

 // Non-owner #9 must NEVER trigger S01; owner #5 WITH long_shot DOES trigger S01 outside box
 const st={round:12,actionHistory:[]};
 resetSpecialMoves(st);
 const noAce9={side:0,num:9,displayName:'无绝活九号',currentStamina:90,aceSkill:null};
 const evNo={type:'shoot',side:0,actor:noAce9,start:{x:90,y:40},result:{},trace:{}};
 assert.equal(tryTriggerShotSpecial(evNo,{state:st,playerPoint:()=>evNo.start,isGoalkeeper:()=>false,randomFor:()=>0.01}),null,'shirt #9 without long_shot must never trigger S01');

 const ace5={side:0,num:5,displayName:'重炮五号',currentStamina:90,aceSkill:'long_shot'};
 const evYes={type:'shoot',side:0,actor:ace5,start:{x:92,y:40},result:{},trace:{}};
 const fired=tryTriggerShotSpecial(evYes,{state:st,playerPoint:()=>evYes.start,isGoalkeeper:()=>false,randomFor:()=>0.10});
 assert(fired&&evYes.specialMoves?.[0]?.name==='远射重炮','long_shot owner must trigger 远射重炮 regardless of shirt number');

 // Same half second trigger blocked by official perHalfPerPlayer=1 cap
 const evYes2={type:'shoot',side:0,actor:ace5,start:{x:92,y:40},result:{},trace:{}};
 assert.equal(tryTriggerShotSpecial(evYes2,{state:st,playerPoint:()=>evYes2.start,isGoalkeeper:()=>false,randomFor:()=>0.01}),null,'perHalfPerPlayer cap must prevent spam');

 // Keeper save special requires miracle_save
 const gkNo={side:1,num:1,displayName:'普通门将',currentStamina:90,aceSkill:null};
 const evSave={type:'shoot',side:0,actor:ace5,result:{onTarget:true,positionShotModel:{goalGivenOnTarget:0.5}},trace:{}};
 assert.equal(tryTriggerSaveSpecial(evSave,gkNo,{state:st,isGoalkeeper:()=>true,randomFor:()=>0.01}),null,'keeper without miracle_save must never trigger S09');
 const gkYes={side:1,num:1,displayName:'神扑门将',currentStamina:90,aceSkill:'miracle_save'};
 const saved=tryTriggerSaveSpecial(evSave,gkYes,{state:st,isGoalkeeper:()=>true,randomFor:()=>0.05});
 assert(saved&&saved.name==='门线神扑','miracle_save keeper must trigger 门线神扑');

 // Ceiling break on 10-shooting striker & all 8 combat modifiers
 const maxStriker={attributes:[10,10,10,10,10,10,10,10,10,10,10,1],aceSkill:'poacher'};
 const poachBonus=aceShotBonus(maxStriker,{type:'shoot',result:{}},{depth:10,inBox:true});
 assert(poachBonus&&poachBonus.ceilingBonus>1&&poachBonus.beatKeeperPoints>0,'poacher must break 10-shooting ceiling inside box');
 assert(aceShotBonus({aceSkill:'set_piece'},{type:'shoot',result:{restart:{kind:'penalty'}}},{depth:11,inBox:true})?.beatKeeperPoints>=10,'set_piece penalty bonus');
 assert(aceShotBonus({aceSkill:'aerial_king'},{type:'shoot',result:{aerial:{mode:'header'}}},{depth:9,inBox:true})?.onTargetPoints>=8,'aerial_king header bonus');
 assert(acePassBonus({aceSkill:'through_pass'},{type:'pass',side:0,start:{x:50,y:40},target:{x:65,y:40},result:{mode:'space'}})?.ceilingBonus>1,'through_pass bonus');
 assert(acePassBonus({aceSkill:'whipped_cross'},{type:'pass',side:0,start:{x:85,y:8},target:{x:104,y:40},tacticalIntent:'cross',result:{loft:true}})?.ceilingBonus>1,'whipped_cross bonus');
 assert(aceDefenseBonus({aceSkill:'iron_wall'},'block')?.ceilingBonus>1,'iron_wall block bonus');
 assert(aceDefenseBonus({aceSkill:'iron_wall'},'tackle')?.scoreMultiplier>1,'iron_wall tackle bonus');

 // Breakthrough ace learning works & focus training boosts chance
 let learnedCount=0;
 const t0=s.world.clubs[0];
 const noAceId=t0.shirts.find(uid=>!s.world.people[uid].aceSkill);
 if(noAceId){
  setFocusTraining(s,noAceId);
  for(let k=0;k<25;k++){
   const pClone=structuredClone(s.world.people[noAceId]);
   pClone.id='test-learn-'+k;pClone.breakYear=0;pClone.breakCount=0;pClone.aceSkill=null;
   s.world.people[pClone.id]=pClone;
   s.focusTraining[pClone.id]={apps:5,events:0,types:[]};
   const r=applyDeterministicBreakthrough(s,pClone,0,'测试突破');
   if(r.ok&&pClone.aceSkill)learnedCount++;
   delete s.world.people[pClone.id];delete s.focusTraining[pClone.id];
  }
  assert(learnedCount>=6,'focus training breakthrough should teach ace skills reliably, got '+learnedCount);
 }
 console.log('TEST_1_ACE_SKILLS_OK',{rates:rates.map(r=>Number(r.toFixed(3))),focusLearnedOf25:learnedCount});
}

// ── TEST 2: Zero Cohesion Penalty + Set-Piece Takers & Captain Duties ──
{
 const s=createSeason(0,seeded(202),null,{coach:'林教练',seed:202,mode:'tiered'});
 drainDecisions(s);
 advanceDate(s);
 drainDecisions(s);
 const w=currentWeek(s);
 const f=w.games.find(g=>g.home===0||g.away===0);
 assert(w&&f,'matchday ready');

 // Change formation + rotate 5 starters -> ZERO cohesion penalty!
 const t=s.world.clubs[0];
 const benchOut=t.shirts.filter(uid=>!s.plan.starters.includes(uid)&&!isKeeper(s.world.people[uid]));
 const rotXI=[s.plan.starters[0],...benchOut.slice(0,5),...s.plan.starters.slice(6)];
 const pv=previewLiveCohesion(s,0,(s.plan.formation+3)%8,rotXI);
 assert.equal(pv.rotPenalty,0,'rotation penalty must be 0');
 assert.equal(pv.formPenalty,0,'formation change penalty must be 0');
 assert.equal(pv.fam,1,'neutral familiarity must always be 1');

 // Pick explicit set-piece takers and captain
 const penUid=s.matchday.starters[9];
 const fkUid=s.matchday.starters[7];
 const corUid=s.matchday.starters[6];
 const capUid=s.matchday.starters[3];
 const oldCap=s.plan.duties.captain;
 // Make old captain a bonded veteran to test locker-room reaction
 if(oldCap&&oldCap!==capUid){
  s.world.people[oldCap].born='1996-01-01';
  s.world.bonds[[s.world.managerId,oldCap].sort().join('/')]=70;
 }
 const rPen=setClubDuty(s,'penalty',penUid);
 const rFk=setClubDuty(s,'freeKick',fkUid);
 const rCor=setClubDuty(s,'corner',corUid);
 const rCap=setClubDuty(s,'captain',capUid);
 assert(rPen.ok&&rFk.ok&&rCor.ok&&rCap.ok,'setClubDuty must succeed');
 if(oldCap&&oldCap!==capUid){
  assert.equal(bond(s,s.world.managerId,oldCap),66,'stripping bonded veteran captain lowers bond by 4');
 }

 const game=makeHeadlessGame();
 configureFixture(game,s,w,f);
 assert.equal(game.v446Coaching().familiarity[0],1,'engine familiarity must be constant 1');
 assert.equal(game.state.setPieceTakers[0].penalty,penUid,'engine must receive designated penalty taker');
 assert.equal(game.state.setPieceTakers[0].freeKick,fkUid,'engine must receive designated free-kick taker');
 assert.equal(game.state.setPieceTakers[0].corner,corUid,'engine must receive designated corner taker');
 assert(game.teams[0].some(p=>p.entityId===capUid&&p.isCaptain),'engine must mark designated captain on pitch');

 // War Room HTML check: has duties-strip, has NO cohesion-strip
 const warHtml=office(s,'home',1,t.shirts[0],{swapPick:''});
 assert(warHtml.includes('duties-strip'),'War Room must render compact duties-strip');
 assert(!warHtml.includes('cohesion-strip'),'War Room must NOT render removed cohesion-strip');
 console.log('TEST_2_FREE_TACTICS_DUTIES_OK',{pen:penUid,fk:fkUid,cor:corUid,cap:capUid});
}

// ── TEST 3: Controlled-Risk Injuries, Doctor/Fitness Stats, Hard Caps & Dual-GK Youth Cover ──
{
 const s=createSeason(0,seeded(303),null,{coach:'林教练',seed:303,mode:'tiered'});
 drainDecisions(s);
 const t=s.world.clubs[0];
 const sampleP=s.world.people[s.plan.starters[5]];
 const sampleGk=s.world.people[s.plan.starters[0]];

 // Risk ladder check
 t.staff[3].level=1;t.staff[3].trait=null;
 const cFresh=calcInjuryChance(s,0,sampleP,80);
 const cTired=calcInjuryChance(s,0,sampleP,52);
 const cRed=calcInjuryChance(s,0,sampleP,35);
 const cGkRed=calcInjuryChance(s,0,sampleGk,35);
 assert(cFresh<0.01,'fresh player injury rate < 1%');
 assert(cTired>0.03&&cTired<0.09,'tired player injury rate ~4-7%');
 assert(cRed>0.12&&cRed<0.28,'redline player injury rate ~14-22%');
 assert(cGkRed<cRed*0.65,'keeper injury rate halved');

 // Doctor Lv 8 real reduction
 t.staff[3].level=8;t.staff[3].trait='academy';
 const docHigh=doctorStats(t);
 assert.equal(docHigh.reductionPct,35,'Lv8 academy doctor hits max 35% reduction');
 const cRedDoc=calcInjuryChance(s,0,sampleP,35);
 assert(cRedDoc<cRed*0.72,'high doctor visibly cuts redline injury chance');

 // Fitness coach Lv 8 vs Lv 1 stamina recovery on 3-day midweek cup turnaround
 s.energy={[sampleP.id]:{day:0,value:55}};
 t.staff[4].level=1;t.staff[4].trait=null;
 const recLow=availableEnergyById(s,{kind:'cup',round:0,afterRound:1},sampleP.id);
 t.staff[4].level=8;t.staff[4].trait='academy';
 const recHigh=availableEnergyById(s,{kind:'cup',round:0,afterRound:1},sampleP.id);
 assert(recHigh>recLow+4,'Lv8 fitness coach recovers noticeably more stamina on congested midweek turnaround');
 assert.equal(preMatchRisk(58).level,'high');
 assert.equal(preMatchRisk(70).level,'warn');
 assert.equal(preMatchRisk(82).level,'safe');

 // Dual-GK injury -> advanceDate auto-recruits emergency youth GK cover cleanly!
 const bothGks=t.shirts.filter(uid=>isKeeper(s.world.people[uid]));
 assert.equal(bothGks.length,2);
 s.injuries[bothGks[0]]={rounds:2,total:2,name:'手指扭伤',kind:'light',sinceDay:0,club:0,healedEarly:false};
 s.injuries[bothGks[1]]={rounds:3,total:3,name:'肩部拉伤',kind:'mild',sinceDay:0,club:0,healedEarly:false};
 assert(banById(s,'league',bothGks[0])===2&&isInjured(s,bothGks[1]),'injured GKs must be unavailable');
 advanceDate(s);
 drainDecisions(s);
 const gkCovers=(s.cover||[]).filter(x=>x.c===0&&isKeeper(s.world.people[x.uid]));
 assert(gkCovers.length>=1,'dual-GK injury must auto-trigger emergency youth GK cover');

 // Boardroom renders real Doctor & Fitness stats
 const bHtml=board(s);
 assert(bHtml.includes('全队受伤率')&&bHtml.includes('赛间日均回血'),'Boardroom must display real doctor & fitness stats');
 // Player inspect displays injury banner
 const pHtml=inspectPlayer(s,bothGks[0]);
 assert(pHtml.includes('inj-banner')&&pHtml.includes('伤停中'),'Player card must show active injury banner');
 console.log('TEST_3_INJURIES_DOCTOR_OK',{cFresh:Number(cFresh.toFixed(4)),cTired:Number(cTired.toFixed(4)),cRed:Number(cRed.toFixed(4)),cRedDoc:Number(cRedDoc.toFixed(4)),recLow,recHigh,gkCovers:gkCovers.length});
}

// ── TEST 4: Legacy Migration & 50-Season 30-Club Full Stress Test ──
{
 let s=createSeason(20,seeded(404),null,{coach:'草根主帅',seed:404,mode:'tiered'});
 drainDecisions(s);

 // Test lossless migration of legacy special values (3,4,5,6,7,8,10,11)
 const legacySamples=[3,4,5,6,7,8,10,11];
 legacySamples.forEach((sp,i)=>{
  const uid=s.world.clubs[0].shirts[i];
  const p=s.world.people[uid];
  delete p.aceSkill;
  p.special=sp;
 });
 delete s.injuries;
 delete s.plan.duties;
 migrateCareerSave(s);
 legacySamples.forEach((sp,i)=>{
  const uid=s.world.clubs[0].shirts[i];
  assert(isValidAceSkill(s.world.people[uid].aceSkill),'legacy special '+sp+' must migrate to valid aceSkill');
 });
 assert(s.injuries&&s.plan.duties,'migration must restore injuries and duties');
 validateSeason(s);

 // 50-Season 30-Club Stress Test with full injury rolls & ace skills
 let totalInjuriesSeen=0,maxRoundsSeen=0,maxClubSimultaneous=0,totalAcesSeason50=0;
 let maxBytes=0;
 for(let yr=1;yr<=50;yr++){
  let wGuard=0;
  while(currentWeek(s)&&wGuard++<400){
   drainDecisions(s);
   const w=currentWeek(s);
   if(!w)break;
   if(s.prepared!==w.kind+'-'+w.round){
    advanceDate(s,table(s));
    drainDecisions(s);
    continue;
   }
   for(const f of w.games){
    if(f.away===null||f.result)continue;
    const res=fastSimulateMatch(s,w,f,{
     selectXIForFormation,isKeeper,shirtOf,banById,availableEnergyById,rating,seeded,hash,
    });
    recordResult(s,f.id,res);
   }
   drainDecisions(s);
   // Check hard caps every week!
   for(const rec of Object.values(s.injuries||{})){
    totalInjuriesSeen++;
    if(rec.rounds>maxRoundsSeen)maxRoundsSeen=rec.rounds;
    assert(rec.rounds>=1&&rec.rounds<=MAX_INJURY_ROUNDS,'injury duration <= 6');
   }
   for(let cid=0;cid<30;cid++){
    const cnt=clubInjuries(s,cid).length;
    if(cnt>maxClubSimultaneous)maxClubSimultaneous=cnt;
    assert(cnt<=MAX_CLUB_INJURIES,'club simultaneous injuries <= 3');
   }
  }
  drainDecisions(s);
  validateSeason(s);
  const bytes=Buffer.byteLength(JSON.stringify(s));
  if(bytes>maxBytes)maxBytes=bytes;
  if(yr===50){
   for(const t of s.world.clubs){
    for(const uid of t.shirts)if(s.world.people[uid]?.aceSkill)totalAcesSeason50++;
   }
  }
  if(yr<50){
   s=createSeason(s.club,seeded(404+yr*13),s);
   drainDecisions(s);
  }
 }
 assert(totalInjuriesSeen>100,'50 seasons x 30 clubs must generate realistic injuries');
 assert(maxRoundsSeen<=MAX_INJURY_ROUNDS,'max injury rounds <= 6');
 assert(maxClubSimultaneous<=MAX_CLUB_INJURIES,'max simultaneous per club <= 3');
 assert(maxBytes<4.5*1024*1024,'50-season save size must remain under 4.5MB');
 console.log('TEST_4_STRESS_50S_OK',{
  seasons:50,totalInjuryTicks:totalInjuriesSeen,maxRoundsSeen,maxClubSimultaneous,
  totalAcesSeason50,aceShareSeason50:Number((totalAcesSeason50/540).toFixed(3)),
  maxSaveKB:Math.round(maxBytes/1024),
 });
}
console.log('V82_SKILLS_INJURIES_ALL_PASSED');
