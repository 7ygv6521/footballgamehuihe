import assert from 'node:assert/strict';
import {createSeason,table} from '../../src/game/competition/season.js';
import {advanceDate,waiting,answer} from '../../src/game/competition/calendar.js';
import {blocked,resolveChapter,response,plans,validateLife,ensureLife} from '../../src/game/competition/life-game.js';
import {ensureStaffEntities,tryOpenLifecycleEvent} from '../../src/game/competition/agenda-engine.js';
import {seeded,isKeeper} from '../../src/game/competition/world.js';
import {validateDirector,validateSeason} from '../../src/game/competition/validate.js';
import {decode,verify} from '../../src/game/competition/save.js';
import {years,setFocusTraining,skills,hash} from '../../src/game/competition/talent.js';
import {
  computeLifecycle,isInGrowthPhase,maxSeasonBreaks,agedResistChance,
  applyDeterministicBreakthrough,calcOffseasonDecline,playerXp,seasonBreaksUsed,
} from '../../src/game/competition/progression.js';

function drainDialogs(s){
  let guard=250;
  while(waiting(s)||blocked(s)){
    assert(--guard>0,'dialog drain loop');
    if(waiting(s)){const e=waiting(s);assert(answer(s,e.id,e.choices[0][0]));continue;}
    if(s.life.note){s.life.note=null;continue;}
    if(s.life.stage){const e=s.life.stage;resolveChapter(s,e.follow||e.id,0);continue;}
    response(s,s.life.queue[0].id,0);
  }
}

// TEST 1: Archetype separation (GK > Technical MID > Speedster FWD) & genetic variance
{
  const makeArch=(id,primaryPos,attrs,obey)=>({
    id,primaryPos,attributes:attrs,preferences:{xObey:obey},
  });
  const stats=(base)=>{
    const gs=[],ds=[],rs=[];
    for(let seed=0;seed<1000;seed+=20){
      const lc=computeLifecycle({...base,lcSeed:seed});
      gs.push(lc.growthEnd);ds.push(lc.declineStart);rs.push(lc.retireAt);
    }
    const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
    const spread=a=>Math.max(...a)-Math.min(...a);
    return {avgG:avg(gs),avgD:avg(ds),avgR:avg(rs),spG:spread(gs),spD:spread(ds),spR:spread(rs)};
  };
  const gk=stats(makeArch('arch-gk','门将',[5,4,6,7,7,4,3,4,7,8,6,9],1));
  const techMid=stats(makeArch('arch-mid','中前卫',[6,6,8,9,9,7,6,7,8,9,6,2],2));
  const speedFwd=stats(makeArch('arch-fwd','边锋',[9,9,7,5,5,9,7,4,6,6,5,2],0));

  assert(gk.avgD>=techMid.avgD+2.0,`expected GK decline > TechMID +2: ${gk.avgD} vs ${techMid.avgD}`);
  assert(techMid.avgD>=speedFwd.avgD+2.0,`expected TechMID decline > SpeedFWD +2: ${techMid.avgD} vs ${speedFwd.avgD}`);
  assert(gk.avgR>=speedFwd.avgR+3.0,`expected GK retire > SpeedFWD +3: ${gk.avgR} vs ${speedFwd.avgR}`);
  assert(gk.spD>=2&&techMid.spD>=2&&speedFwd.spD>=2,`expected genetic decline spread >= 2, got ${gk.spD}/${techMid.spD}/${speedFwd.spD}`);
  assert(gk.spG>=2&&techMid.spG>=2&&speedFwd.spG>=2,`expected genetic growth spread >= 2, got ${gk.spG}/${techMid.spG}/${speedFwd.spG}`);
  console.log('TEST1_ARCHETYPES_OK',JSON.stringify({gk,techMid,speedFwd}));
}

// TEST 2: Floating growth-phase double cap & post-growth tech/mental breakthrough preference
{
  const s=createSeason(0,seeded(20260751),null,{coach:'林教练',seed:20260751,mode:'tiered'});
  drainDialogs(s);
  const t=s.world.clubs[0];
  const outfield=t.shirts.map(id=>s.world.people[id]).filter(p=>!isKeeper(p));
  const techP=outfield[0],spdP=outfield[1];
  techP.primaryPos='中前卫';
  techP.attributes=[6,6,8,9,9,7,6,7,8,9,6,2];
  techP.preferences={...techP.preferences,xObey:2};
  techP.lcSeed=860; // high genetic growth
  techP.born=(2025+s.season-24)+'-01-01';
  const lcTech=computeLifecycle(techP);
  assert(lcTech.growthEnd>=24,`tech player growthEnd should reach >=24, got ${lcTech.growthEnd}`);
  assert.equal(isInGrowthPhase(s,techP),true);
  assert.equal(maxSeasonBreaks(s,techP,0),2,'24yo tech player in growth phase should have cap 2');

  spdP.primaryPos='边锋';
  spdP.attributes=[9,9,5,5,5,9,6,4,5,5,5,2];
  spdP.preferences={...spdP.preferences,xObey:-1};
  spdP.lcSeed=10; // early genetic cap
  spdP.born=(2025+s.season-22)+'-01-01';
  const lcSpd=computeLifecycle(spdP);
  assert(lcSpd.growthEnd<22,`speedster growthEnd should be <22, got ${lcSpd.growthEnd}`);
  assert.equal(isInGrowthPhase(s,spdP),false);
  assert.equal(maxSeasonBreaks(s,spdP,0),1,'22yo speedster post-growth should have cap 1');

  // Verify post-growth breakthroughs pick tech/mental/special, never pure physical [0,1,2,8]
  const physSet=new Set([0,1,2,8]);
  let purePhysPicked=0;
  for(let k=0;k<40;k++){
    const clone=structuredClone(s);
    const p=clone.world.people[spdP.id];
    p.attributes=[5,5,5,5,5,5,5,5,5,5,5,2];
    p.aceSkill='poacher'; // block random ace unlock so we strictly check attribute choice
    p.breakYear=0;p.breakCount=0;
    clone.season=2+k; // strictly past growthEnd (22) even after uniform 5-attr reset
    const before=p.attributes.slice();
    const res=applyDeterministicBreakthrough(clone,p,0,'post-growth-test-'+k);
    assert.equal(res.ok,true);
    const changed=p.attributes.findIndex((v,i)=>v>before[i]);
    if(physSet.has(changed))purePhysPicked++;
  }
  assert.equal(purePhysPicked,0,`post-growth breakthroughs should never hit pure physical, got ${purePhysPicked}`);
  console.log('TEST2_GROWTH_PHASE_OK',JSON.stringify({lcTech:lcTech.growthEnd,lcSpd:lcSpd.growthEnd}));
}

// TEST 3: Physical-only decline & Doctor + Fitness Coach shielding & shieldYear
{
  const s=createSeason(0,seeded(20260752),null,{coach:'林教练',seed:20260752,mode:'tiered'});
  drainDialogs(s);
  const t=s.world.clubs[0];
  const vet=t.shirts.map(id=>s.world.people[id]).find(p=>!isKeeper(p));
  vet.primaryPos='中前卫';
  vet.attributes=[7,7,7,8,8,7,7,7,7,7,6,2];
  vet.preferences={...vet.preferences,xObey:0};
  const lc=computeLifecycle(vet);
  vet.born=(2025+s.season-(lc.declineStart+2))+'-01-01';
  const techSet=new Set([3,4,5,6,7,9,10,11]);

  let lowCount=0,highCount=0;
  for(let i=0;i<200;i++){
    t.staff[3].level=2;delete t.staff[3].trait;
    t.staff[4].level=2;
    const dLow=calcOffseasonDecline(s,vet,0,seeded(hash('dec/'+i)));
    for(const j of dLow)assert(!techSet.has(j),`tech/mental attr ${skills[j]} must never decline`);
    lowCount+=dLow.length;

    t.staff[3].level=9;t.staff[3].trait='oldguard';
    t.staff[4].level=9;
    const dHigh=calcOffseasonDecline(s,vet,0,seeded(hash('dec/'+i)));
    for(const j of dHigh)assert(!techSet.has(j),`tech/mental attr ${skills[j]} must never decline`);
    highCount+=dHigh.length;
  }
  assert(highCount>0&&highCount<lowCount,`high-level Doctor+Fitness should reduce decline (non-zero): ${highCount} vs ${lowCount}`);

  vet.lc={shieldYear:s.season};
  assert.deepEqual(calcOffseasonDecline(s,vet,0,seeded(1)),[],'shieldYear must prevent decline');
  console.log('TEST3_DECLINE_SHIELD_OK',JSON.stringify({lowCount,highCount}));
}

// TEST 4: agedResistChance monotonicity + all 3 lifecycle events + decode/validate
{
  const c2=agedResistChance(32,30,4);
  const c3=agedResistChance(33,30,4);
  const c4=agedResistChance(34,30,4);
  assert(c2>c3&&c3>c4,`agedResistChance must decay: ${c2} > ${c3} > ${c4}`);
  assert(c2<=0.42&&c4>=0.05,`agedResistChance bounds violated: ${c2}, ${c4}`);

  // 4A: lifecycle:growth -> push_growth, steady_base, polish_iq
  for(const [idx,code] of ['push_growth','steady_base','polish_iq'].entries()){
    const s=createSeason(0,seeded(20260753),null,{coach:'林教练',seed:20260753,mode:'tiered'});
    drainDialogs(s);
    const L=ensureLife(s);
    const staff=ensureStaffEntities(s,L);
    const p=s.world.clubs[0].shirts.map(id=>s.world.people[id]).find(x=>!isKeeper(x));
    p.born=(2025+s.season-19)+'-01-01';
    p.xp=40;
    L.usedTopicsYear={};L.usedTopicsYear['lc:decline']=true;
    const ev=tryOpenLifecycleEvent(L,s,26,staff,true);
    assert.equal(ev?.arc,'lifecycle:growth');
    assert.equal(ev.choiceCodes[idx],code);
    response(s,ev.id,idx);
    assert.equal(p.lc?.gEv,1);
    assert(p.lc?.tag&&!/[<>]/.test(p.lc.tag));
    validateDirector(s);validateSeason(s);validateLife(s);
    decode(JSON.stringify(s));
  }

  // 4B: lifecycle:early_decline -> medical_shield, retool_brain, push_full
  for(const [idx,code] of ['medical_shield','retool_brain','push_full'].entries()){
    const s=createSeason(0,seeded(20260754),null,{coach:'林教练',seed:20260754,mode:'tiered'});
    drainDialogs(s);
    const L=ensureLife(s);
    const staff=ensureStaffEntities(s,L);
    const p=s.world.clubs[0].shirts.map(id=>s.world.people[id]).find(x=>!isKeeper(x));
    // Ensure nobody is aged >= declineStart + 2
    for(const uid of s.world.clubs[0].shirts){
      const pl=s.world.people[uid];
      pl.born=(2025+s.season-25)+'-01-01';
    }
    p.attributes[0]=7;p.attributes[9]=6;
    const lc=computeLifecycle(p);
    p.born=(2025+s.season-lc.declineStart)+'-01-01';
    const paceBefore=p.attributes[0];
    const techBefore=[p.attributes[3],p.attributes[4],p.attributes[9]].reduce((a,b)=>a+b,0);
    L.usedTopicsYear={};
    const ev=tryOpenLifecycleEvent(L,s,2,staff,true);
    assert.equal(ev?.arc,'lifecycle:early_decline');
    assert.equal(ev.choiceCodes[idx],code);
    response(s,ev.id,idx);
    assert.equal(p.lc?.dEv,1);
    if(code==='medical_shield'){
      assert.equal(p.lc.shieldYear,s.season+1);
      const outEntry=plans(s).find(x=>x.out&&x.a===p.id);
      assert(outEntry?.message?.includes('科学减负轮休'),`expected rest outReason, got ${outEntry?.message}`);
    }else if(code==='retool_brain'){
      assert.equal(p.attributes[0],paceBefore-1);
      assert([p.attributes[3],p.attributes[4],p.attributes[9]].reduce((a,b)=>a+b,0)>techBefore);
      assert.equal(p.lc.dBonus,1);
    }else{
      assert.equal(p.lc.riskYear,s.season+1);
    }
    validateDirector(s);validateSeason(s);validateLife(s);
    decode(JSON.stringify(s));
  }

  // 4C: lifecycle:aged_twilight -> fight_time, mentor_youth, gentle_twilight
  for(const [idx,code] of ['fight_time','mentor_youth','gentle_twilight'].entries()){
    const s=createSeason(0,seeded(20260755),null,{coach:'林教练',seed:20260755,mode:'tiered'});
    drainDialogs(s);
    const L=ensureLife(s);
    const staff=ensureStaffEntities(s,L);
    const squad=s.world.clubs[0].shirts.map(id=>s.world.people[id]);
    const p=squad.find(x=>!isKeeper(x));
    const kid=squad.find(x=>x.id!==p.id&&!isKeeper(x));
    for(const pl of squad)pl.born=(2025+s.season-25)+'-01-01';
    kid.born=(2025+s.season-18)+'-01-01';kid.xp=20;
    p.attributes[9]=7;
    const lc=computeLifecycle(p);
    p.born=(2025+s.season-(lc.declineStart+2))+'-01-01';
    const repKindBefore=L.rep?.kind||0;
    L.usedTopicsYear={};
    const ev=tryOpenLifecycleEvent(L,s,2,staff,true);
    assert.equal(ev?.arc,'lifecycle:aged_twilight');
    assert.equal(ev.choiceCodes[idx],code);
    response(s,ev.id,idx);
    assert.equal(p.lc?.aEv,1);
    if(code==='fight_time'){
      assert(p.lc.halfShieldYear===s.season+1||p.lc.riskYear===s.season+1);
    }else if(code==='mentor_youth'){
      assert(playerXp(kid)>=55||seasonBreaksUsed(s,kid)>=1,`kid should receive +35% XP or break`);
      assert.equal(L.rep.kind,repKindBefore+1);
    }else{
      assert.equal(p.attributes[9],8);
      assert.equal(p.lc.rBonus,1);
    }
    validateDirector(s);validateSeason(s);validateLife(s);
    decode(JSON.stringify(s));
  }
  console.log('TEST4_LIFECYCLE_EVENTS_OK',JSON.stringify({c2,c3,c4}));
}

console.log('LIFECYCLE_V751_ALL_PASSED');
