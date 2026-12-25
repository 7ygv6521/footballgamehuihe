import {volunteers,interest} from '../../src/game/competition/story-agency.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {performance} from 'node:perf_hooks';
import {createSeason,currentWeek,recordResult,table,CLUBS,cupWinner} from '../../src/game/competition/season.js';
import {advanceDate,answer,waiting,ban} from '../../src/game/competition/calendar.js';
import {seeded,member} from '../../src/game/competition/world.js';
import {roster,rating,years,skills,group,grades,bond,link,hash,friends,clamp,wage,retiring} from '../../src/game/competition/talent.js';
import {simulate} from '../../src/game/competition/simulate.js';
import {decode} from '../../src/game/competition/save.js';
import {popup,lifeLog,alertBar} from '../../src/game/competition/life-view.js';
import {produce,disputeClass} from '../../src/game/competition/director-events.js';
import {checkHome,finishGesture} from '../../src/game/competition/private-life.js';
import {change,dayLife,afterMatch,prepareLife,closeLife,createLife,reviewLife} from '../../src/game/competition/life.js';
import {matchDay} from '../../src/game/competition/calendar.js';
import {timetable,available,reserve} from '../../src/game/competition/routine.js';
const samples={};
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

import {blocked,resolveChapter,response} from '../../src/game/competition/life-game.js';
let cmp=0,alternate=0,effectsDiff=0,changed=0,longest=0,original=0;let specials=0,follow=0,normal=0,msLife=0,dialog=0,choices=0,seq=[],seen=new Set();
function handle(){
 while(blocked(s)){
  const u=s.life;
  if(u.note){u.note=null;continue}
  if(u.stage){
   const e=u.stage;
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
     const o=e.issue,h=u.homeLife;
     assert(!h.bonds&&!o.oldFavor&&!o.newFavor);
     const check=(v,k)=>{assert(!v,JSON.stringify([k,seed,e.year,e.day,e.lines]))};
     check(e.audit.kind==='car'&&o.channel==='damage'&&!h.people[e.b].car,'noCar');
     check(o.channel==='echo/park'&&(!h.people[e.a]?.car||!h.people[e.b]?.car),'missingCar');
     check(o.channel==='seat'&&e.lines.join('').includes('开车')&&[e.a,e.b].some(i=>years(s,person(i))<18),'underage');
     check(o.channel==='late'&&e.audit.kind==='party'&&e.choices.length&&o.loss.includes('关机'),'partyGame');
     check(o.channel==='echo/raise'&&u.history[o.parent-1]?.audit.kind!=='reunion','unrelatedBill');
     check(o.channel==='echo/goBetween'&&e.issue.third&&[e.a,e.b].includes(e.issue.third),'ownMediator');
     check(e.lines.some(x=>/两人.*一件.*两床|一件。不过现在.*两床/.test(x)),'luggage');
     check(e.audit.route==='moved'&&!s.weeks.flatMap(w=>w.games).find(g=>g.id===timetable(s,s.club,e.day).before?.id)?.lineups?.[timetable(s,s.club,e.day).before.op]?.some(t=>t[0]===e.b),'formerBench');
     if(o.parent){
       const prev=u.history[o.parent-1],recent=u.recent?.rows||[],played=i=>recent.find(r=>r[0]===i);
       const days=(e.year-prev.year)*130+e.day-prev.day;
       const deadline=({morning:45,frame:60,twoCircles:120,secondTake:100,goBetween:45,dog:95,blur:80,moved:Infinity,balance:Infinity,clearBalance:Infinity})[e.audit.route]??150;
       assert(days>=15&&days<=deadline,JSON.stringify([e.audit.route,seed,prev.year,prev.day,e.year,e.day,days,deadline]));add('timely');
       if(o.channel==='echo/secondTake'){
         assert(prev.outcome==='video'&&played(e.a)?.[1]&&played(e.b)&&u.recent.d>prev.followDay||prev.year<year&&prev.outcome==='video'&&played(e.a)?.[1]&&played(e.b));
       }
       if(o.channel==='echo/unpacked')assert(year===prev.year+1&&s.world.contracts[e.a].until>prev.year);
       if(o.channel==='echo/frame')assert(timetable(s,s.club,e.day).before.away&&played(e.a)&&played(e.b));
       if(o.channel==='echo/morning')assert(u.H[e.a].streak>=3);
       if(o.channel==='echo/twoCircles')assert(played(e.a)?.[1]&&played(o.third)?.[1]&&o.third===prev.issue.third);
       if(prev.audit.kind==='场外')add('newsRecall');
     }
     const state=JSON.stringify(s);
     if(!e.choices.length)samples.quiet??=JSON.parse(state);
     if(o.channel==='echo/raise')assert(h.people[e.a].rise&&h.people[e.a].at===year);
     if(o.parent){assert(e.recall.includes(u.history[o.parent-1].title));add("invariants/recall")}
     if(o.channel==='echo/clearBalance')assert.equal(h.people[e.a].unpaid,o.flags.original);
     const a=decode(state),b=JSON.parse(state);
     const t=performance.now();
     resolveChapter(a,e.id,0);resolveChapter(b,e.id,0);
     assert.deepEqual(a.life.homeLife,b.life.homeLife);
     assert.throws(()=>resolveChapter(a,e.id,0));
     if(o.match){
       const c=decode(state);resolveChapter(c,e.id,1);
       for(const alt of [a,c]){
        assert.equal(alt.life.homeLife.promise,e.id);
        const fixture=s.weeks.flatMap(w=>w.games).find(f=>f.id===e.audit.fixture);
        for(const row of [[],[[e.a,0,0]],[[e.a,1,0]]]){
         const save=decode(JSON.stringify(alt));
         finishGesture(save,{...fixture,lineups:{[s.club]:row}},e.day+1,change);
         const event=save.life.history.at(-1);
         assert(event.follow&&event.followFixture===fixture.id);
         assert.equal(event.follow.includes('没有出场'),!row.length);
         assert.equal(event.follow.includes('没进球'),row.length===1&&!row[0][1]);
         assert.equal(event.follow.includes('球迷会'),!!event.j);
         finishGesture(save,fixture,e.day+2,change);
         assert.equal(save.life.homeLife.reports.filter(id=>id===e.id).length,1);
         add('goalBranch');
        }
       }
     }else if(e.choices.length){
       const c=decode(state);resolveChapter(c,e.id,1);
       assert.equal(a.life.homeLife.pending.at(-1).policy,'personal');
       assert.equal(c.life.homeLife.pending.at(-1).policy,'club');
       for(const v of [a,b,c]){assert(popup(v).includes(v.life.history.at(-1).answer));v.life.note=null}
       a.life=decode(JSON.stringify(a)).life;
       add("confirm");
       for(const v of [a,b,c]){
         for(let day=e.day+1;day<=e.day+5;day++)checkHome(v,day,change);
         const note=v.life.history.at(-1);
         assert.equal(decode(JSON.stringify(v)).life.history.at(-1).follow,note.follow);
         const before=JSON.stringify(v.life.homeLife);
         checkHome(v,e.day+6,change);assert.equal(JSON.stringify(v.life.homeLife),before);
         assert(note.follow&&alertBar(v).includes('ackPrivate/'+e.id));
         const role=note.j===1?o.handles:e.a;
         assert(note.follow.startsWith(v.life.people[role].name));
         assert(!note.follow.includes('回复了。'),'missing action '+o.channel);
         assert(alertBar(v).includes(note.answer));
         if(o.channel==='boast'&&!note.j)assert(!note.follow.includes('球迷会'));
         if(note.j!==1&&o.channel==='post')assert(!note.follow.includes('球迷会'));
         if(o.channel==='late'&&e.audit.kind==='party')assert(!note.follow.includes('关机'));
         assert(note.followDay>=e.day+2&&note.followDay<=e.day+5);
       }
       if(!samples.choice){samples.choice=JSON.parse(state);samples.report=structuredClone(a)}
       add('reportUI');
       assert.deepEqual(a.life.history.at(-1),b.life.history.at(-1));
       assert.equal(a.life.history.at(-1).followDay,c.life.history.at(-1).followDay);
       assert.notEqual(a.life.history.at(-1).follow,c.life.history.at(-1).follow);
       add('policyReceipt');
       if(a.life.history.at(-1).outcome!==c.life.history.at(-1).outcome)changedEnd++;
       alternateTests++;
     }
     decisionMs+=performance.now()-t;
    }
    if(e.audit?.autonomous){assert(!e.choices.length&&!e.plan&&!e.later);add('selfResolved')}
   if(e.family==='social'){
     const html=popup(s);
     assert(html.includes('chapter/'+e.id+'/0')&&html.includes(e.title));
     const again=decode(JSON.stringify(s));assert.equal(html,popup(again));
     const outcome=[];
     if(e.social.visitor){
        const f=s.weeks.flatMap(w=>w.games).find(x=>x.id===e.social.match);
        assert(f&&f.lineups[s.club].some(v=>v[0]===e.a));
        const op=f.home===s.club?f.away:f.home;
        assert(f.lineups[op].some(v=>v[0]===e.b));
        assert(e.social.formerYear<year&&u.clubRecord[e.b]?.y===e.social.formerYear);
     }
     for(let i=0;i<Math.max(e.choices.length,1);i++){
       const x=decode(JSON.stringify(s));resolveChapter(x,e.id,i);
       const h=x.life.history.at(-1);
       assert.equal(h.id,e.id);assert.deepEqual(x.plan,s.plan);
       if(h.social.swap){
         const pairs=x.life.lodging.pairs;
         assert.equal(new Set(pairs.flat()).size,pairs.length*2);
         assert.deepEqual(pairs.flat().sort(),u.lodging.pairs.flat().sort());
         if(!i&&h.social.accepted){
           assert(pairs.some(p=>p.includes(h.a)&&p.includes(h.social.c)));
           assert(pairs.some(p=>p.includes(h.b)&&p.includes(h.social.d)));
           assert.equal(x.life.roommates[h.a],h.social.c);
         }else assert.deepEqual(pairs,u.lodging.pairs);
       }
       if(h.social.request){
         const src=x.life.history[h.social.source-1];assert.equal(src.usage.length,6);
         assert(src.usage.slice(-2).every(t=>!t.played));
         assert.equal(!!x.life.people[h.a].release,h.decision==='release');
       }
       if(h.social.absent){
         const src=x.life.history[h.social.source-1];
         assert.equal(src.outcome,'unresolved');assert.equal(src.b,h.social.absent);
         assert(h.b!==src.b&&!h.actors.includes(src.b));
       }
       assert(lifeLog(x).includes(h.title));assert.deepEqual(decode(JSON.stringify(x)).life.history.at(-1),JSON.parse(JSON.stringify(h)));
       outcome.push(JSON.stringify([x.life.roommates,h.effects,h.decision]));
     }
     if(outcome.length>1)add('socialOutcomes/'+new Set(outcome).size);
   }
   const was=JSON.stringify(s.plan);
   resolveChapter(s,e.follow||e.id,e.choices?.length?+(rng(e.key)()<.5):0);
   assert.equal(JSON.stringify(s.plan),was);
   continue;
  }
  const e=u.queue[0];
  if(e.actions){
   assert(e.choices.filter(v=>v.includes('复查')).length<=1);
   if(e.k==='机会'){
    assert(!e.actions[0]||!e.actions[1]);
    if(e.story.angle==='weeks')assert(!e.actions[1]);
   }
   if(e.actions.includes('rest:watch'))assert(!e.actions.includes('rest:delegate'));
   if(e.k==='闪光')assert(!e.actions[0]);
   assert.equal(e.choices.length,3);assert.equal(new Set(e.choices).size,3);
   const key='variants/'+e.k;
   if(e.support){
    const {source,route}=e.support;
    const old=u.history[source-1];
    assert(old&&source<e.id&&e.year-old.year<=3&&e.c===old.c);
    const replay=history=>volunteers({...u,history},e.c,e.year,e.k,e.a,[{id:e.b}],(a,b)=>Math.max(-2,Math.min(2,Math.round((bond(s,a,b)-50)/20))));
    assert.equal(replay(u.history)?.source,source);
    // Keep indices stable and remove only the causal event.
    const removed=u.history.slice();removed[source-1]={id:source};
    const other=replay(removed);
    assert(other?.source!==source);
    add('withdraw/'+(other?'changed':'silent'));add('cause/'+route);
   }
   if(e.stake){
    const replay=H=>interest({...u,H},e.c,e.year,e.k,e.a,[{id:e.b}],
     (a,b)=>Math.max(-2,Math.min(2,Math.round((bond(s,a,b)-50)/20))),
     (a,b)=>group(person(a))===group(person(b)));
    const h=u.H[e.b],before=replay(u.H);
    assert.equal(before?.type,e.stake.type);
    const changed={...h};
    switch(before.type){
     case 'share':case 'compete':case 'replace':changed.last=h.last.map(r=>({...r,g:before.type==='replace'}));break;
     case 'reverse':changed.now={...h.now,played:0};break;
     case 'swap':changed.prevGoals=0;break;
     case 'duo':changed.dry=0;break;
    }
    assert(replay({...u.H,[e.b]:changed})?.type!==before.type);
    add('stake/'+before.type);
   }
   if(e.stake||e.support||(stats[key]||0)<4){
    const seen=new Set();
    for(let j=0;j<3;j++){
     const test=structuredClone(s);
     response(test,e.id,j);
     const done=test.life.history.at(-1);
     assert(done.answer===e.choices[j]&&done.result&&(!e.actions[j]||e.actions[j]===done.policy));
     assert.deepEqual(test.plan,s.plan);
     const person=test.life.people[e.a];
     // Compare persistent outcomes without title, dialog, or selected option.
     seen.add(JSON.stringify([test.world.contracts[e.a],person.chance,person.rest,person.scars,person.gear,done.effects,done.left,done.assistReview,done.review,done.track,test.life.calls]));
    }
    if(e.support||e.stake)add('paths/'+seen.size);
    add(key);add('branchCount/'+seen.size);if(seen.size===1)add('equivalent/'+e.k);
   }
  }
  response(s,e.id,choose(e));normal++;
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
   if((process.env.REAL||process.env.GITHUB_ACTIONS&&seed%10===7)&&year===1&&w.kind==='league'&&w.round===1&&[f.home,f.away].includes(seed%10)){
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
 assert(!s.life.homeLife?.promise&&!s.life.homeLife?.bonds);
 assert(!s.life.book.stagecraft.log.some(row=>row.type==='favor'));
 const h=s.life.history.filter(e=>e.year===year);
 for(const e of h){
  if(e.issue?.parent&&e.audit.route==='original'){
   const first=s.life.history[e.issue.parent-1];assert(first.outcome==='unresolved'&&first.story.resolution.verified===false);
  }
  if(e.awayWedding){assert.equal(new Set(e.choices).size,3);add('awayWedding/'+e.j)}
  if(e.options?.some(v=>v.code==='reopen')){
    assert(e.lines.join('').includes('上回选的'));
    add('reopen/'+e.audit.mode);
   }
   if(e.k==='低谷'||e.k==='闪光')assert(e.story.match&&e.story.angle);
  assert(!/：“[^”]*“/.test(e.lines.join('')),JSON.stringify(e.lines));
 }
 const archive=lifeLog(s);
 for(const e of h.filter(x=>x.family==='private')){
   assert(archive.includes(e.title));
   if(e.follow)assert(archive.includes(e.follow));
   if(e.recall)assert(archive.includes(e.recall));
   add('logUI');
 }
 assert(h.length>=20,JSON.stringify([seed,year,h.length,h.map(e=>e.family||e.k)]));
 assert(h.filter(v=>v.story?.tone==='温情').length<=1);
 assert(h.filter(v=>v.issue?.basis).length<=1);
 for(const e of h){
   if(e.story?.match){
     let game=s.weeks.flatMap(w=>w.games).find(g=>g.id===e.story.match);
     let row=game.lineups[s.club].find(r=>r[0]===e.a);assert(row);
     if(e.k==='低谷')assert(!row[1]&&e.story.dry>=5);
     if(e.k==='闪光')assert(row[1]>0);
     add('evidence/'+e.k);
   }
   if(e.story?.tone==='温情')add('warm');
   if(e.issue?.basis){
    const f=e.issue.basis;
    assert(e.story.resolution.by===(e.j?e.issue.handles:e.a));
    if(f.type==='screen')assert(!e.follow.includes('还没公布')&&!e.lines.join('').includes('截出前十一行'));
    if(f.consent)assert(!e.follow.includes('发出了未经剪辑'));
    if(e.outcome==='unresolved')assert(e.effects.length===0);
   }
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
   const prior=s.life.history.filter(t=>t.id<e.id&&t.c===e.c);
   if(k==='object'){
    const cause=disputeClass(e.audit.mode);assert(cause);
    assert(!prior.some(v=>v.family==='object'&&v.year>e.year-10&&disputeClass(v.audit.mode)===cause));
    add('dispute/'+cause);
   }
   if(e.thread){
    const v=s.life.history[e.thread.id-1];
    assert(v&&v.a===e.a&&v.b===e.b&&v.year===e.year&&v.aimLog.day<e.day);
    assert(!prior.some(t=>t.thread?.id===v.id||t.origin===v.id));
    assert(!prior.some(t=>t.thread?.reason===e.thread.reason&&e.year-t.year<10));
    if(e.scout)assert(e.follow);
    add('intent/'+e.thread.reason);
   }
   if(e.aimLog){
    const g=e.aimLog;assert(g.status&&g.note&&archive.includes(g.label));
    assert(g.checks.length<=g.span&&new Set(g.checks.map(r=>r.id)).size===g.checks.length);
    for(const r of g.checks){
     const fixture=s.weeks.flatMap(w=>w.games).find(f=>f.id===r.id);
     const row=fixture.lineups[e.c].find(p=>p[0]===e.a);
     assert(r.day>e.day&&!!row===r.played);
     assert.equal(r.hit,!!row&&(g.type==='place'||row[1]>0||g.type==='involve'&&row[2]>0));
    }
    assert.equal(g.status==='met',g.checks.filter(r=>r.hit).length>=g.target);
    add('aim/'+g.type+'/'+g.status);
   }
   if(e.terms){assert(e.prev&&e.lines.join('').includes(s.life.history[e.prev-1].title));add('terms/'+e.terms.scope)}
   if(e.agreed){assert(e.j===0&&e.agreed===e.terms.scope&&!e.escalation.failed);add('accepted/'+e.agreed)}
   for(const old of prior.filter(t=>t.agreed&&[e.a,e.b].includes(t.a)&&[e.a,e.b].includes(t.b))){
    assert.notEqual(old.agreed,({object:'property',forecast:'prediction',采访:'quote'})[k]);
   }
   if(e.stake||e.support)assert(!prior.some(t=>e.year-t.year<10&&(e.stake&&e.stake.type===t.stake?.type||e.support&&e.support.route===t.support?.route)));
   if(e.k==='转会'){
    const previous=s.life.history[e.prev-1];
    assert(previous.fight||(previous.escalation?.failed&&previous.escalation.pair<0&&previous.escalation.reason));
    assert(!h.some(t=>t.id<e.id&&t.k==='转会'&&t.a===e.a));add('transferCause');
   }
   if(e.origin){
    const earlier=s.life.history[e.origin-1];
    assert(earlier.id<e.id&&earlier.year===e.year&&earlier.a===e.a&&earlier.b===e.b);
    const g=s.weeks.flatMap(w=>w.games).find(t=>t.id===q.before?.id);
    assert(q.before.day===e.audit.fixtureDay&&g.lineups[s.club].some(v=>v[0]===e.a));
    assert(!h.some(v=>v.id<e.id&&v.origin===e.origin));add('thread/'+e.key);
   }
   if(e.keepsake){
    const source=s.life.history[e.keepsake-1];
    assert(source.a===e.a&&source.k==='闪光'&&source.j===0&&source.result.includes(e.item));
    add('keepsake');
   }
   if(e.issue?.channel==='late'&&e.audit?.kind==='stream'&&/做饭|闯关|推理|钓鱼/.test(e.issue.item)){
    assert(!e.lines.join('').includes('你输不算'));add('coop');
   }
   if(e.k==='采访'){
    assert(e.lines.join('').includes(e.clip.cut)&&e.lines.join('').includes(e.clip.rest));add('cutContext');
   }
   if(e.family==='visit'&&e.audit.mode==='cover')assert(['生日派对','抢人大战','社区评委','直播拍卖'].includes(e.title));
   if(e.key?.startsWith('moment/chat-')){
    const g=s.weeks.flatMap(w=>w.games).find(t=>t.id===q.before?.id);
    const row=g?.lineups?.[s.club]?.find(t=>t[0]===e.a);
    assert(row&&e.day-q.before.day<=5);
    if(['caption','angle','dad','mute','album'].includes(e.key.slice(12)))assert(row[e.key.endsWith('caption')?2:1]>0);
    add('recentGame');
   }
   assert(!['favor','network'].includes(k));
   const words=JSON.stringify([e.title,e.recall,e.lines,e.choices,e.result,e.follow]);
   assert(!/人情账|人情|欠了他|替亲戚看店|合伙开店|两清了|转手.*欠/.test(words),words);
   assert(!/undefined|NaN|\[object Object\]/.test(words),words);
   assert(e.story?.source,JSON.stringify([e.k,e.key]));
   assert(!/我也想你|视频里多了两个人|你把战术板推开了|她要看你|我发之前我把/.test(words));
   if(e.issue?.basis){
    const f=e.issue.basis;assert(e.lines.join('').includes(f.proof)&&e.lines.join('').includes(f.record));
    assert(e.story.resolution&&e.choices.length===2&&e.follow);
    for(const [i,person] of e.effects.map(v=>[v.a,v.b]))assert(person===e.story.resolution.by&&e.outcome==='settled');
    if(e.outcome==='settled')assert(e.story.resolution.verified!==false);
    add('basis/'+f.type);
   }
   if(k==='private'){
     assert(!/找两人核对了原图.*找不到原图|：““/.test(words),words);
     assert(!e.follow||!e.follow.includes('没有出场。')||e.issue.match==='gesture');
   }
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
    assert(!shapes.has(shape),shape);shapes.add(shape);
    if(e.issue.parent){const old=s.life.history[e.issue.parent-1];assert(old.id<e.id&&old.a===e.a&&old.b===e.b);add('past');if(old.year<e.year)add('pastYear')}
    if(e.issue.third){assert(e.a!==e.issue.third&&e.b!==e.issue.third&&e.actors.includes(e.issue.third));add('third')}
    if(road)assert(!e.issue.third);
    if(e.issue.variant&&!e.issue.parent&&e.issue.variant!=='aside')add('joint');
    if(e.issue.guest&&e.issue.role)assert.equal(s.life.homeLife.people[e.a][e.issue.role].name,e.issue.guest);
    if(e.choices.length){
      if(e.issue.match){
        const w=s.weeks.find(w=>w.games.some(g=>g.id===e.followFixture));
        assert(w&&e.followFixture===e.audit.fixture&&e.followDay===matchDay(w));
        const row=w.games.find(g=>g.id===e.followFixture).lineups[s.club].find(row=>row[0]===e.a);
        assert.equal(e.follow.includes('没有出场'),!row);
        assert.equal(e.follow.includes('没进球'),!!row&&!row[1]);
        if(e.outcome==='onPitch')assert(row?.[1]>0);
        add('gesture');add('goal/'+(!row?'unused':!row[1]?'blank':e.outcome));
      }else assert(e.follow&&e.followDay>=e.day+2&&e.followDay<=e.day+5);
      assert(e.actors.includes(e.coach));add('decision/'+e.outcome);
    }else assert(!e.actors.includes(e.coach));
    for(const x of e.effects)assert(Math.abs(x.was)<=2&&Math.abs(x.now)<=2&&x.a!==x.b);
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
   if(k==='visit')assert(e.booking);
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
   examples.push({year,social:e.social,decision:e.decision,consider:e.consider,usage:e.usage,thread:e.thread,aimLog:e.aimLog,agreement:e.agreed,terms:e.terms?.scope,origin:e.origin,support:e.support,stake:e.stake,row:e.row,channel:e.issue?.channel,branch:e.policy,actions:e.options?.map(v=>v.code)||e.actions,parent:e.prev||e.issue?.parent,mode:e.audit?.mode,d:e.day,id:e.id,kind:k,route:e.audit?.route||e.key||e.k,period:q.kind,title:e.title,recall:e.recall||e.contextText,lines:e.lines,choices:e.choices,choice:e.choices.length?e.answer:undefined,result:e.choices.length?e.result:undefined,follow:e.follow,followDay:e.followDay,cast:e.actors.map(id=>L.people[id]?.name),effects:e.effects.map(v=>[L.people[v.a]?.name,L.people[v.b]?.name,v.was,v.now]),facts:e.story});
 }
 yearsLog.push([h.length,h.filter(e=>!e.prev).length,h.filter(e=>e.choices.length>0).length,h.filter(e=>e.follow).length,h.filter(e=>e.family==='private').length,h.filter(e=>e.family==='private'&&e.choices.length).length]);
 const roots=s.life.history.filter(e=>e.year===year&&!e.prev);
 frame.busy=s.life.history.filter(e=>e.year===year&&e.choices?.length).map(e=>e.day);
 frame.roots=roots.length;

 if(year===1)legacyTest(s);
 s=decode(JSON.stringify(s));
}
function legacyTest(input){
 const v=structuredClone(input),l=v.life,t=team(s.club),[a,b]=t.shirts;
 const old={type:'favor',debtor:b,creditor:a,y:1};
 l.book.stagecraft.log.push(old,{type:'rival',loser:a,winner:b,y:1});
 l.homeLife.bonds=[{from:b,to:a,id:1,y:1}];
 const s2=decode(JSON.stringify(v)),u=s2.life;
 assert(!u.homeLife.bonds&&u.book.stagecraft.log.every(x=>x.type!=='favor'));
 assert(u.book.stagecraft.log.some(x=>x.type==='rival'));
 assert.deepEqual(u.history,JSON.parse(JSON.stringify(l.history)));assert.deepEqual(s2.world.bonds,JSON.parse(JSON.stringify(v.world.bonds)));
 const squad=Object.fromEntries(t.shirts.map(i=>[i,[s.club,group(person(i)),years(s,person(i))]]));
 const F={team:s.club,y:1,people:u.people,squad,coach:t.boss,seed,assistant:t.staff[0].id,chair:'board'+s.club,fan:'fans'+s.club,doctor:t.staff[3].id,rel:()=>0};
 for(const family of ['network','favor']){
   const id=u.history.length;
   const saved=structuredClone(s2);
   saved.life.stage={id:id+1,a,b,family,k:'手记',title:'人情账',day:117,year:1,coach:t.boss,actors:[a,b,t.boss],options:[],choices:[],effects:[],plan:{a,z:b,job:['球迷活动'],mode:'proxy',reminder:'还人情'}};
   const copy=decode(JSON.stringify(saved));
   assert(!popup(copy).includes('人情')&&popup(copy).includes('代班'));
   resolveChapter(copy,id+1,1);
   assert.equal(copy.life.book.pending.policy,'request');
   assert(!JSON.stringify(copy.life.history.at(-1)).includes('还人情'));
   const again=decode(JSON.stringify(copy));
   assert.equal(again.life.book.pending.policy,'request');
   const shifted=produce(again.life.book,F,{date:117},'test','test');
   assert(shifted.text&&!shifted.text.includes('人情'));add('legacyChoice');
   u.book.pending={id,a,z:b,family,policy:'keep'};
   const result=produce(u.book,F,{date:117},'test','test');
   assert.equal(result.follow,id);assert(!u.book.pending);
   assert.equal(result.effects.length,0);add('legacy');
 }
}

if((process.env.GITHUB_ACTIONS&&seed%10===7||process.env.CAREER_BROWSER)&&samples.report)import('./private-browser.mjs').then(mod=>mod.browserProbe(samples));
// Year-end rows are snapshots. Reconcile decisions whose effects arrived next season.
for(const v of examples){
 const e=s.life.history[v.id-1];
 if(!e?.reviewYear)continue;
 assert(e.reviewYear>e.year&&e.follow);
 v.follow=e.follow;v.reviewYear=e.reviewYear;add('review/'+(e.destination===e.c?'stay':e.destination==null?'out':'move'));
}
console.log("RESULT",JSON.stringify({seed,allMatches,msLife,full,stats,yearsLog,cmp,alternate,alternateTests,changedEnd,decisionMs,size:JSON.stringify(s).length}));
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(examples,null,2));
for(const e of examples)console.log('READ',seed,JSON.stringify(e));
