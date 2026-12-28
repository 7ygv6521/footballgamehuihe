import assert from 'node:assert/strict';
const _mem=new Map();
globalThis.localStorage??={getItem:k=>_mem.get(k)??null,setItem:(k,v)=>_mem.set(k,String(v)),removeItem:k=>_mem.delete(k),clear:()=>_mem.clear()};
import {createSeason,table,MIGRATED_SAVE,migrateCareerSave} from '../../src/game/competition/season.js';
import {advanceDate,waiting,answer} from '../../src/game/competition/calendar.js';
import {blocked,resolveChapter,response} from '../../src/game/competition/life-game.js';
import {seeded} from '../../src/game/competition/world.js';
import {decode,verify} from '../../src/game/competition/save.js';
import {office,NAV_GROUPS} from '../../src/game/competition/office.js';

function drainDialogs(s){
 let guard=200;
 while(waiting(s)||blocked(s)){
  assert(--guard>0,'dialog drain loop');
  if(waiting(s)){const e=waiting(s);assert(answer(s,e.id,e.choices[0][0]));continue}
  if(s.life.note){s.life.note=null;continue}
  if(s.life.stage){resolveChapter(s,s.life.stage.follow||s.life.stage.id,0);continue}
  response(s,s.life.queue[0].id,0);
 }
}
const baseState=()=>({filter:0,pos:-1,uid:'',out:'',newsClub:-1,newsKind:'all',lineupMode:'auto',youthClub:-1,draftFilter:0,jianghuTab:'all',swapPick:''});
const extractNav=html=>{
 const m=html.match(/<nav class="main-nav">([\s\S]*?)<\/nav>/);
 assert(m,'missing <nav class="main-nav">');
 return [...m[1].matchAll(/<button[^>]*data-do="([^"]+)"[^>]*class="([^"]*)"[^>]*>([\s\S]*?)<\/button>/g)].map(x=>({do:x[1],cls:x[2],text:x[3].replace(/<[^>]+>/g,'').trim()}));
};

// TEST 1: Exactly 6 main nav buttons + compact bottom-left save entry + exhibition link
{
 const s=createSeason(0,seeded(20260760),null,{coach:'林教练',seed:20260760,mode:'tiered'});
 drainDialogs(s);
 assert.equal(NAV_GROUPS.length,6,'NAV_GROUPS must have exactly 6 groups');
 const html=office(s,'home',1,s.world.clubs[0].shirts[0],baseState());
 const btns=extractNav(html);
 assert.equal(btns.length,6,`expected 6 main nav buttons, got ${btns.length}`);
 for(const exp of ['办公室','阵容与战术','转会与俱乐部','赛程与榜单','足坛江湖','收件箱']){
  assert(btns.some(b=>b.text.startsWith(exp)),`missing main nav label ${exp}: ${JSON.stringify(btns)}`);
 }
 assert(html.includes('class="aside-save"')&&html.includes('data-do="go/save"'),'missing compact aside-save button');
 assert(html.includes('href="./index.html"')&&html.includes('友谊赛 ↗'),'missing exhibition link');
 assert(btns.find(b=>b.do==='go/home').cls.includes('chosen'),'home should be chosen');
 console.log('TEST1_SIX_NAV_OK',btns.map(b=>b.do).join(','));
}

// TEST 2: All 13 leaf routes render cleanly with correct parent .chosen and .sub-tab.active
{
 const s=createSeason(0,seeded(20260761),null,{coach:'林教练',seed:20260761,mode:'tiered'});
 drainDialogs(s);
 while(!advanceDate(s,table(s)))drainDialogs(s);
 const allRoutes=['home','team','tactics','market','board','draft','calendar','league','boss','news','mail','journal','save'];
 const parentOf={
  home:'home',team:'team',tactics:'team',
  market:'market',board:'market',draft:'market',
  calendar:'calendar',league:'calendar',
  boss:'boss',news:'boss',
  mail:'mail',journal:'mail',
  save:null,
 };
 for(const route of allRoutes){
  const html=office(s,route,2,s.world.clubs[0].shirts[0],baseState());
  assert(!/\bNaN\b/.test(html),`NaN leaked on route ${route}`);
  assert(!/>undefined</.test(html),`undefined leaked on route ${route}`);
  const btns=extractNav(html);
  const chosen=btns.filter(b=>b.cls.includes('chosen'));
  if(parentOf[route]){
   assert.equal(chosen.length,1,`route ${route} should highlight exactly 1 parent`);
   assert.equal(chosen[0].do,'go/'+parentOf[route],`route ${route} highlighted wrong parent`);
  }else{
   assert.equal(chosen.length,0,'save route should not highlight main nav');
   assert(html.includes('aside-save chosen'),'save button should be highlighted');
  }
  const grp=NAV_GROUPS.find(g=>g.key===parentOf[route]);
  if(grp&&grp.subs.length>1){
   assert(html.includes(`data-do="go/${route}" class="sub-tab active"`),`route ${route} should mark sub-tab active`);
  }
 }
 // Unknown route falls back cleanly to home
 const fb=office(s,'nonexistent',1,s.world.clubs[0].shirts[0],baseState());
 assert(extractNav(fb).find(b=>b.do==='go/home').cls.includes('chosen'),'unknown route falls back to home');
 console.log('TEST2_ALL_13_ROUTES_OK');
}

// TEST 3: Draft lock collapses <nav> to 新秀大会 while keeping compact save entry
{
 const s=createSeason(0,seeded(20260762),null,{coach:'林教练',seed:20260762,mode:'tiered'});
 assert.equal(s.draft.active,true,'fresh career starts in draft');
 const html=office(s,'home',1,s.world.clubs[0].shirts[0],baseState());
 const btns=extractNav(html);
 assert.equal(btns.length,1);
 assert.equal(btns[0].do,'go/draft');
 assert(html.includes('class="aside-save"')&&html.includes('data-do="go/save"'),'save remains accessible during draft');
 assert(!html.includes('class="sub-tabs"'),'sub-tabs hidden during draft');
 console.log('TEST3_DRAFT_LOCK_OK');
}

// TEST 4: Legacy V6.9-era stripped save migrates cleanly via decode/verify, sets MIGRATED_SAVE, renders all 13 routes
{
 const s=createSeason(0,seeded(20260763),null,{coach:'林教练',seed:20260763,mode:'tiered'});
 drainDialogs(s);
 const stripped=JSON.parse(JSON.stringify(s));
 delete stripped.shortlist;
 delete stripped.growthAlerts;
 delete stripped.focusTraining;
 delete stripped.buzz;
 delete stripped.buzzSeq;
 delete stripped.ceremonies;
 delete stripped.lastGrowth;
 delete stripped.world.figuresSeeded;
 delete stripped.world.pundits;
 delete stripped.world.staffPool;
 delete stripped.world.coachPool;
 for(const t of stripped.world.clubs){
  delete t.cohesion;delete t.lastFormation;delete t.lastStarters;
  delete t.fanHeat;delete t.boardFactor;delete t.pool;delete t.wageBill;
  delete t.records;delete t.legends;
 }
 for(const p of Object.values(stripped.world.people)){
  if(p?.job==='player'){delete p.xp;delete p.lcSeed;delete p.lc;}
 }
 const migrated=decode(JSON.stringify(stripped));
 assert.equal(migrated[MIGRATED_SAVE],true,'decode/verify must flag MIGRATED_SAVE on legacy V6.9 save');
 assert(Array.isArray(migrated.world.pundits)&&migrated.world.pundits.length>0);
 assert(Array.isArray(migrated.world.staffPool)&&migrated.world.staffPool.length>0);
 assert.equal(migrated.world.clubs[0].cohesion,58);
 for(const route of ['home','team','tactics','market','board','draft','calendar','league','boss','news','mail','journal','save']){
  const html=office(migrated,route,1,migrated.world.clubs[0].shirts[0],baseState());
  assert(!/\bNaN\b/.test(html),`NaN after migration on ${route}`);
 }
 // Re-encode must NOT contain MIGRATED_SAVE symbol and re-migration must be idempotent (false)
 const re=decode(JSON.stringify(migrated));
 assert.equal(re[MIGRATED_SAVE],undefined,'already-migrated save must not re-flag MIGRATED_SAVE');
 assert.equal(migrateCareerSave(re),false,'second migration must be no-op');
 console.log('TEST4_LEGACY_MIGRATION_OK');
}

// TEST 5: Early V6.7 pre-separation save throws specific friendly Chinese message
{
 const s=createSeason(0,seeded(20260764),null,{coach:'林教练',seed:20260764,mode:'classic'});
 const preSep=JSON.parse(JSON.stringify(s));
 delete preSep.world.clubs[0].numbers;
 assert.throws(()=>verify(preSep),/早期 V6\.7 存档/);
 console.log('TEST5_EARLY_V67_GUARD_OK');
}

console.log('SHELL_V76_ALL_PASSED');
