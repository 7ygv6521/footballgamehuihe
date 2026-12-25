import {decode as upgrade} from '../../src/game/competition/save.js';
import {resolveChapter as settleNew,blocked as busyNew,response as chooseNew} from '../../src/game/competition/life-game.js';
import {popup as viewNew} from '../../src/game/competition/life-view.js';
import {advanceDate as advanceNew} from '../../src/game/competition/calendar.js';
import {recordResult as enterNew} from '../../src/game/competition/season.js';
function checkUpgrade(original){
 const e=original.life.stage;
 if(!e||e.follow||!['favor','network','private'].includes(e.family))return;
 const substitution=['favor','network'].includes(e.family);
 if(!substitution&&!e.issue?.newFavor&&!e.issue?.oldFavor&&!e.issue?.flags?.clear&&e.issue?.variant!=='return')return;
 const counts=JSON.stringify(original.world.bonds);
 const c=upgrade(JSON.stringify(original));
 assert.equal(JSON.stringify(c.world.bonds),counts);assert.equal(JSON.stringify(c.life.history),JSON.stringify(original.life.history));
 assert(!c.life.homeLife?.bonds&&!c.life.book.stagecraft.log.some(v=>v.type==='favor'));
 const html=viewNew(c);
 assert(html.includes('chapter/'+e.id+'/0')&&!html.includes('人情'),html.slice(-500));
 if(substitution)assert(html.includes('代班'));
 for(let j=0;j<Math.max(1,c.life.stage.choices.length);j++){
  const v=upgrade(JSON.stringify(c));settleNew(v,e.id,j);
  assert(!v.life.stage&&v.life.history.at(-1).id===e.id);
  assert(!v.life.homeLife?.bonds);
  const saved=upgrade(JSON.stringify(v));
  if(substitution){
    assert(saved.life.book.pending.id===e.id);
    assert.equal(saved.life.book.pending.policy,j?'request':'keep');
    complete(saved,e.id);
    add('oldScreen/'+e.family);
  }else add('oldScreen/private');
 }
}
function complete(v,id){
 for(let i=0;i<4&&!v.life.history[id-1].follow;i++){
  while(busyNew(v)){
   const l=v.life;
   if(l.note)l.note=null;
   else if(l.stage)settleNew(v,l.stage.follow||l.stage.id,0);
   else chooseNew(v,l.queue[0].id,0);
  }
  const w=currentWeek(v);assert(w);
  let spins=0;
  while(!advanceNew(v,table(v))){
   assert(busyNew(v)&&++spins<80);
   const l=v.life;
   if(l.note)l.note=null;
   else if(l.stage)settleNew(v,l.stage.follow||l.stage.id,0);
   else chooseNew(v,l.queue[0].id,0);
  }
  for(const f of w.games.filter(f=>f.away!=null&&!f.result))assert(enterNew(v,f.id,replay(w,f)));
 }
 assert(v.life.history[id-1].follow&&!v.life.history[id-1].follow.includes('人情'));
 assert(!v.life.homeLife?.bonds&&!v.life.book.stagecraft.log.some(t=>t.type==='favor'));
}
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {performance} from 'node:perf_hooks';
import {createSeason,currentWeek,recordResult,table,CLUBS,cupWinner} from '../../old-src/game/competition/season.js';
import {advanceDate,answer,waiting,ban} from '../../old-src/game/competition/calendar.js';
import {seeded,member} from '../../old-src/game/competition/world.js';
import {roster,rating,years,skills,group,grades,bond,link,hash,friends,clamp,wage,retiring} from '../../old-src/game/competition/talent.js';
import {simulate} from '../../old-src/game/competition/simulate.js';
import {decode} from '../../old-src/game/competition/save.js';
import {popup,lifeLog,alertBar} from '../../old-src/game/competition/life-view.js';
import {checkHome} from '../../old-src/game/competition/private-life.js';
import {change,dayLife,afterMatch,prepareLife,closeLife,createLife,reviewLife} from '../../old-src/game/competition/life.js';
import {matchDay} from '../../old-src/game/competition/calendar.js';
import {timetable,available,reserve} from '../../old-src/game/competition/routine.js';
const examples=[],yearsLog=[],domestic=[],savedTitles=new Set();
let alternateTests=0,changedEnd=0,decisionMs=0;
const checkInputs=(cond,msg)=>assert(cond,msg);
const stats={};const memory=new Map(),shapes=new Set();const add=k=>stats[k]=(stats[k]||0)+1;
let L=createLife();
const choose=e=>{
 const R=seeded(hash('choice/'+e.id+'/'+e.year+'/'+e.a)),j=R();
 return j<.42?0:j<.76?1:2;
};
const seed=Number(process.env.WORLD)||631217, pickR=seeded(180507), seasonR=seeded(seed);
const pick=(a,r)=>a[Math.floor(r()*a.length)];
const sample=JSON.parse(fs.readFileSync('trials/continuous.json')).s;
const library=sample.weeks.flatMap(w=>w.games.filter(f=>f.result));
assert.equal(library.length,99);
const ids=[],events=[],decisions=[],players={},signals=[],ms=[],league=[],trace=[];
const begin=performance.now();
const get=p=>players[p.id]??={id:p.id,name:p.name,career:[],attempts:{},club:-1,mem:[],miss:0};
const sum=a=>a.reduce((x,y)=>x+y,0);
const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];
const cooldown={},items=[],dialogSeen=new Set();let repeatedLines=0,totalLines=0;let s,year,r,slot,allMatches=0,full=0,engine=0,banned=0,checked=0;
const rng=(...x)=>seeded(hash([seed,year,r,...x].join('|')));
const team=c=>s.world.clubs[c],person=id=>s.world.people[id];
function lineup(c,w,source,f,fixture){
 const R=rng('remap',c,w.kind,w.round),used=new Set(),nums=team(c).shirts.slice(0,18).map((_,i)=>i+1).filter(n=>!ban(s,w.kind,c,n));
 const skill=new Map(nums.map(n=>{
  const p=member(s,c,n),h=get(p),last=h.last?.slice(-3)||[];
  const score=rating(p)+(R()-.5)*25-2*sum(last.map(x=>x.g))+(L.people[p.id]?.chance?8:0)-(L.people[p.id]?.rest?10:0)-(L.people[p.id]?.out===fixture?1000:0);
  return [n,score];
 }));
 const out={},cards={};
 const rows=source.lineups[f].slice().sort((a,b)=>Number(group(sample.world.people[b[0]])===0)-Number(group(sample.world.people[a[0]])===0));
 const first=new Set();
 for(const [uid,goals,assists] of rows){
  const role=group(sample.world.people[uid]),pool=nums.filter(n=>!used.has(n)&&((n===1||n===16)===(role===0)));
  if(!pool.length)continue;
  const score=n=>skill.get(n)+(group(member(s,c,n))===role?18:0);
  const n=pool.sort((a,b)=>score(b)-score(a))[0];used.add(n);
  out[n]=[goals,assists];
  const srcNo=sample.world.clubs[f].shirts.indexOf(uid)+1;
  const card=source.result.cards?.[f]?.[srcNo];if(card)cards[n]=card;
 }
 assert(used.size>=11&&used.size<=16);
 return [out,cards];
}
function replay(w,f){
 const pool=library.filter(g=>w.kind==='league'||g.result.home!==g.result.away||g.result.penaltyWinner!=null);
 const seedGame=pick(pool,rng(w.kind,w.round,f.id));
 const [ah,ch]=lineup(f.home,w,seedGame,seedGame.home,f.id),[aa,ca]=lineup(f.away,w,seedGame,seedGame.away,f.id);
 const {home,away,penaltyWinner}=seedGame.result;
 const row={home,away,cards:{[f.home]:ch,[f.away]:ca},appearances:{[f.home]:ah,[f.away]:aa}};
 for(const [off,n] of [[ah,home],[aa,away]])assert.equal(sum(Object.values(off).map(x=>x[0])),n);
 if(home===away&&w.kind==='cup')row.penaltyWinner=penaltyWinner===seedGame.home?f.home:f.away;
 trace.push([year,f.id,seedGame.id]);return row;
}

import {blocked,resolveChapter,response} from '../../old-src/game/competition/life-game.js';
let cmp=0,alternate=0,effectsDiff=0,changed=0,longest=0,original=0;let specials=0,follow=0,normal=0,msLife=0,dialog=0,choices=0,seq=[],seen=new Set();
function handle(){
 while(blocked(s)){
  const u=s.life;
  if(u.note){u.note=null;continue}
  if(u.stage){
   const e=u.stage;checkUpgrade(s);
   if(e.audit?.mode==='squad'&&e.period==='客场报到'){
     assert(u.lodging.pairs.some(pair=>pair.includes(e.a)&&pair.includes(e.b)));
     assert.equal(e.day,u.lodging.d);
     add('roomConfirmed');
    }
    if(e.follow)follow++;
   else{
    if(e.paras.some(v=>typeof v!=='string'))dialog++;
    if(e.choices.length)choices++;
    specials++;
    seen.add(e.key);
    assert(!/undefined|NaN|\[object Object\]/.test(JSON.stringify(e)));
   }
   if(e.family==='private'){if(e.audit.road)assert(u.lodging.pairs.some(pair=>pair.includes(e.a)&&pair.includes(e.b)));
     const html=popup(s);
     assert(html.includes(e.title)&&html.includes('chapter/'+e.id+'/0'));
     assert(!/undefined|NaN|\[object Object\]/.test(html));
     if(e.choices.length)assert(html.includes('chapter/'+e.id+'/1'));
     add('ui');
     const state=JSON.stringify(s);
     const a=domestic.length%13===0?decode(state):JSON.parse(state),b=JSON.parse(state);
     const t=performance.now();
     resolveChapter(a,e.id,0);resolveChapter(b,e.id,0);
     assert.deepEqual(a.life.homeLife,b.life.homeLife);
     if(e.choices.length){
       const c=JSON.parse(state);resolveChapter(c,e.id,1);
       for(const v of [a,b,c]){
         for(let day=e.day+1;day<=e.day+5;day++)checkHome(v,day,change);
         const note=v.life.history.at(-1);
         assert(note.follow&&alertBar(v).includes('ackPrivate/'+e.id));
         assert(note.followDay>=e.day+2&&note.followDay<=e.day+5);
       }
       add('reportUI');
       assert.deepEqual(a.life.history.at(-1),b.life.history.at(-1));
       assert.equal(a.life.history.at(-1).followDay,c.life.history.at(-1).followDay);
       if(a.life.history.at(-1).outcome!==c.life.history.at(-1).outcome)changedEnd++;
       alternateTests++;
     }
     decisionMs+=performance.now()-t;
    }
    const was=JSON.stringify(s.plan);
   resolveChapter(s,e.follow||e.id,e.choices?.length?+(rng(e.key)()<.5):0);
   assert.equal(JSON.stringify(s.plan),was);
   if(!e.follow&&['favor','network'].includes(e.family)){
    const migrated=upgrade(JSON.stringify(s));complete(migrated,e.id);add('pending/'+e.family);
   }
   continue;
  }
  const e=u.queue[0];response(s,e.id,choose(e));normal++;
 }
}
function startFrame(){
 const c=s.club,t=team(c),b=t.boss,aid=t.staff[0].id,doc=t.staff[3].id,fan='fans'+c,chair='board'+c;
 const all=[...t.shirts,b,aid,doc,fan,chair];
 const people=Object.fromEntries(all.map(i=>{
  const {name,firm,direct,care,aim,duty,hobby}=s.life.people[i];
  return [i,{name,firm,direct,care,aim,duty,hobby,pos:t.shirts.includes(i)?group(person(i)):-1}];
 }));
 const ties=[];
 for(const [j,a] of all.entries())for(const z of all.slice(j+1)){
   const val=Math.max(-2,Math.min(2,Math.round((bond(s,a,z)-50)/20)));
   if(val)ties.push([a,z,val]);
 }
 return {seed,year,club:t.name,players:t.shirts.slice(),boss:b,aid,doc,fan,chair,people,ties,fixtures:[]};
}
for(year=1;year<=10;year++){
 s=createSeason(seed%10,seasonR,s||null,{worldId:'full',seed,mode:'random'});
 while(waiting(s)){const m=waiting(s);assert.equal(m.story,'draft');assert(answer(s,m.id,m.choices[0][0]))}
 let frame;
 while(currentWeek(s)){
  const w=currentWeek(s);if(w.kind==='league')r=w.round;
  while(!advanceDate(s,table(s))){assert(blocked(s));handle()}
  L=s.life;frame??=startFrame();
  for(const f of w.games.filter(f=>f.away!=null)){
   let result;
   if(process.env.REAL&&year===1&&w.kind==='league'&&w.round===1&&[f.home,f.away].includes(seed%10)){
    Math.random=rng('live');result=simulate(s,w,f);full++;
   }else result=replay(w,f);
   let branch;
   if(s.life.book?.pending&&w.games.filter(g=>g.away!==null&&!g.result).length===1){
     branch=structuredClone(s);
     const o=branch.life.book.pending,v=branch.life.history[o.id-1];
     o.policy=v.options[1-v.j].code;
   }
   const start=performance.now();
   assert(recordResult(s,f.id,result));allMatches++;
   msLife+=performance.now()-start;
   if([f.home,f.away].includes(s.club)){
     const home=f.home===s.club;
     frame.fixtures.push({d:matchDay(w),kind:w.kind,r:w.round,op:team(home?f.away:f.home).name,
       gf:home?result.home:result.away,ga:home?result.away:result.home,us:f.lineups[s.club],pen:result.penaltyWinner===s.club});
   }
   if(branch&&s.life.stage?.follow){
    assert(recordResult(branch,f.id,structuredClone(result)));
    const orig=s.life.stage,alt=branch.life.stage;
    assert.equal(orig.follow,alt.follow);
    cmp++;alternate+=+(orig.text!==alt.text);
    if(orig.text===alt.text)console.log('SAME',orig.path.slice(0,2).join('/'),alt.path.slice(0,2).join('/'));
    const v=s.life.history[orig.follow-1],z=branch.life.history[orig.follow-1];
    effectsDiff+=+(JSON.stringify(v.effects)!==JSON.stringify(z.effects));
    changed+=+(v.effects.length>0);
    assert.equal(JSON.stringify(branch.plan),JSON.stringify(s.plan));
   }
  }
  handle();
 }
 assert(!s.life.book.open);assert.equal(allMatches,99*year);

 assert(!s.life.homeLife?.pending?.length);
 const h=s.life.history.filter(e=>e.year===year);
 const archive=lifeLog(s);
 for(const e of h.filter(x=>x.family==='private')){
   assert(archive.includes(e.title));
   if(e.follow)assert(archive.includes(e.follow));
   if(e.recall)assert(archive.includes(e.recall));
   add('logUI');
 }
 const counts={};
 const occupied=new Set();
 function hold(d,id){
  assert(!occupied.has([d,id].join('/')),'duplicate '+id+' '+d);
  occupied.add([d,id].join('/'));
 }
 for(let day=0;day<=118;day++){
  const q=timetable(s,s.club,day);
  add('day/'+q.kind);if(q.tight&&!q.today){add('tight');assert(!q.free)}
 }
 for(const e of h){
   const q=timetable(s,s.club,e.day);
   const k=e.family||e.k;
   if(k==='private'){
    const {kind,road,age,physical,channel}=e.audit;
    assert(!q.today&&q.kind!=='赛前准备');
    assert(e.a!==e.b&&e.actors.includes(e.b));
    if(physical)assert(q.free&&age>=18);if(road)assert(!physical);
    if(road)assert(q.road&&!physical);
    assert(!savedTitles.has(e.key));savedTitles.add(e.key);
    assert(!e.lines.join('').match(/undefined|NaN|object Object/));
    add('kind/'+kind);add('case/'+channel);add('at/'+q.kind);
    if(e.recall)add('recall');
    const shape=kind+'/'+e.audit.route;add('route/'+shape);
    if(shapes.has(shape))add('shapeRepeat');shapes.add(shape);
    if(e.issue.parent){const old=s.life.history[e.issue.parent-1];assert(old.id<e.id&&old.a===e.a&&old.b===e.b);add('past');if(old.year<e.year)add('pastYear')}if(e.issue.oldFavor)add('oldFavor');
    if(e.issue.third){assert(e.actors.includes(e.issue.third));add('third')}
    if(road)assert(!e.issue.third);
    if(e.issue.variant&&!e.issue.parent&&e.issue.variant!=='aside')add('joint');
    if((e.issue.variant==='return'||e.issue.oldFavor)&&e.issue.oldFavor)assert(e.issue.oldFavor<e.id);
    if(e.issue.guest&&e.issue.role)assert.equal(s.life.homeLife.people[e.a][e.issue.role].name,e.issue.guest);
    if(e.choices.length){
      assert(e.follow&&e.followDay>=e.day+2&&e.followDay<=e.day+5);
      assert(e.actors.includes(e.coach));add('decision/'+e.outcome);
    }else assert(!e.actors.includes(e.coach));
    if(e.effects.length)add('privateChanges');
    domestic.push({year,day:e.day,players:[e.a,e.b],route:e.audit.route,title:e.title,code:e.key,period:e.period,recall:e.recall,lines:e.lines,options:e.choices,selection:e.j,result:e.result,follow:e.follow,effects:e.effects});
   }
   add('story/'+k);add('period/'+q.kind);
   assert.equal(e.period,q.kind);if(e.booking||['兴趣','公益','聚餐','家事'].includes(e.k))add('offDaysUsed');
   if(e.k!=='手记')assert(!q.today,'matchday request '+e.k+' '+e.day);
   if(e.booking){
    assert(timetable(s,s.club,e.booking.d).free);
    for(const a of e.booking.ids)hold(e.booking.d,a);
   }
   if(['visit','network','favor'].includes(k))assert(e.booking);
   if(['兴趣','公益','聚餐'].includes(k)){
     assert(q.free);hold(e.day,e.a);hold(e.day,e.b);
   }
   if(k==='家事'){
     assert(timetable(s,s.club,e.day+1).free);
     if(e.j===0){hold(e.day+1,e.a);hold(e.day+1,e.b)}
   }
   if(k==='短'||k==='short'){
     assert(!q.today&&q.kind!=='赛前准备');
     assert(q.training||q.free||e.audit.mode==='squad');
     if(q.free){hold(e.day,e.a);if(e.b)hold(e.day,e.b)}
     add('beat/'+e.audit.mode);
     if(e.audit.mode==='squad'){
      add('key/'+e.key);
      if(['moment/roomVideo','moment/finishing','moment/recovery','moment/reserve'].includes(e.key)){
       const first=s.weeks.find(w=>matchDay(w)>e.day&&w.games.some(g=>g.away!=null&&[g.home,g.away].includes(s.club)));
       const next=first.games.find(g=>g.away!=null&&[g.home,g.away].includes(s.club));
       assert.equal(e.followFixture,next.id);
       assert.equal(e.followDay,matchDay(first));assert(e.follow);
       add('matchCheck');
      }
     }
     if(memory.has(e.title))add('repeatShort');if(e.k==='手记'&&/合伙|经营|替亲戚看|替球迷商店值|推销/.test(e.lines.join('')))add('commercialMention');
     memory.set(e.title,year);
   }
   if(e.place?.includes('酒店'))assert(q.road);
   if(e.k==='婚礼'&&e.leave)assert(!s.weeks.flatMap(w=>w.games).find(g=>g.id===e.fixture.id).lineups[s.club].some(v=>v[0]===e.a));
   if(e.k==='手记'&&e.later)assert(e.follow);
   if(e.lines.some(l=>typeof l==='string'&&/undefined|NaN|\[object Object\]/.test(l)))throw Error(e.title);
   examples.push({year,d:e.day,kind:q.kind,title:e.title,lines:e.lines,choice:e.answer,result:e.result,follow:e.follow,booking:e.booking,effects:e.effects});
 }
 yearsLog.push([h.length,h.filter(e=>!e.prev).length,h.filter(e=>e.choices.length>0).length,h.filter(e=>e.follow).length,h.filter(e=>e.family==='private').length,h.filter(e=>e.family==='private'&&e.choices.length).length]);
 const roots=s.life.history.filter(e=>e.year===year&&!e.prev);
 frame.busy=s.life.history.filter(e=>e.year===year&&e.choices?.length).map(e=>e.day);
 frame.roots=roots.length;

 s=decode(JSON.stringify(s));
}

console.log("RESULT",JSON.stringify({seed,stats,yearsLog,cmp,alternate,alternateTests,changedEnd,decisionMs,size:JSON.stringify(s).length}));
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(examples,null,2));

