import assert from 'node:assert/strict';
import fs from 'node:fs';
import {performance} from 'node:perf_hooks';
import {createSeason,currentWeek,recordResult,table,CLUBS,cupWinner} from '../../src/game/competition/season.js';
import {advanceDate,answer,waiting,ban} from '../../src/game/competition/calendar.js';
import {seeded,member} from '../../src/game/competition/world.js';
import {roster,rating,years,skills,group,grades,bond,link,hash,friends,clamp,wage,retiring} from '../../src/game/competition/talent.js';
import {simulate} from '../../src/game/competition/simulate.js';
import {decode} from '../../src/game/competition/save.js';
import {dayLife,afterMatch,prepareLife,closeLife,createLife,reviewLife} from '../../src/game/competition/life.js';
import {matchDay} from '../../src/game/competition/calendar.js';
import {summary} from './inspect.mjs';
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
const ids=[],events=[],decisions=[],players={},stats=[],signals=[],ms=[],league=[],trace=[];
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
   if(e.follow)follow++;
   else{
    if(e.paras.some(v=>typeof v!=='string'))dialog++;
    if(e.choices.length)choices++;
    specials++;
    seen.add(e.key);
    assert(!/undefined|NaN|\[object Object\]/.test(JSON.stringify(e)));
   }
   const was=JSON.stringify(s.plan);
   resolveChapter(s,e.follow||e.id,e.choices?.length?+(rng(e.key)()<.5):0);
   assert.equal(JSON.stringify(s.plan),was);
   continue;
  }
  const e=u.queue[0];response(s,e.id,choose(e));normal++;
 }
}
for(year=1;year<=10;year++){
 s=createSeason(seed%10,seasonR,s||null,{worldId:'full',seed,mode:'random'});
 while(waiting(s)){const m=waiting(s);assert.equal(m.story,'draft');assert(answer(s,m.id,m.choices[0][0]))}
 while(currentWeek(s)){
  const w=currentWeek(s);if(w.kind==='league')r=w.round;
  while(!advanceDate(s,table(s))){assert(blocked(s));handle()}
  L=s.life;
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
 const arcs=s.life.history.filter(v=>v.k==='手记'&&v.year===year);
 for(const e of arcs)assert(!e.later||e.follow);
 seq.push(arcs.map(e=>e.key));
 console.log("ARC",seed,year,seq.at(-1).join(','));
 const roots=s.life.history.filter(v=>v.year===year&&!v.prev);
 const majors=roots.filter(v=>v.later),briefs=roots.filter(v=>v.family==='short');
 console.log("AUDIT",JSON.stringify({year,seed,club:s.club,n:roots.length,arcs:majors.length,short:briefs.length,kinds:roots.map(v=>v.k),chains:majors.map(e=>[e.family,e.outcome?.length,e.j,e.actors.length,e.effects.length,e.options.map(x=>x.code),e.audit?.fact]),stories:roots.filter(v=>v.family).map(e=>[e.family,e.audit.mode,e.audit.shape,e.title,e.outcome,e.audit.fact]),warm:briefs.filter(e=>e.audit.mode==='warm').length,decisions:roots.filter(e=>e.choices.length).length}));
 assert(roots.length>=22&&roots.length<=30);assert(!s.life.book.pending);assert(majors.length>=6&&majors.length<=7);
 for(const e of majors){
 const r=e.audit;
 const core=e.family==='forecast'?e.family+'/'+r.mode:e.family==='network'?'cover-duty':e.family+'/'+r.mode;
 const item=e.family==='forecast'?e.title:e.family==='request'?r.action:e.title;
 assert(year-(cooldown[core]??-99)>=3,core);
 cooldown[core]=year;
 assert(!items.includes(item),item);items.push(item);
 if(e.family==='request')assert(r.action&&r.motive&&r.fact);
 for(const v of e.paras.filter(q=>q?.text)){
  totalLines++;if(dialogSeen.has(v.text))repeatedLines++;
  dialogSeen.add(v.text);
 }
 
 
 const quotes=e.paras.filter(v=>typeof v!=='string').map(v=>v.text);
 assert.equal(new Set(quotes).size,quotes.length);
}
 assert(majors.every(v=>v.follow&&v.outcome?.length&&v.actors.length>=3));
 assert(new Set(roots.filter(v=>v.family).map(v=>v.title)).size===roots.filter(v=>v.family).length);
 for(const v of roots.filter(v=>v.family)){
  assert(v.actors.every(i=>s.life.people[i]));
  assert(!v.effects.some(e=>Math.abs(e.now)>2));
  if(v.later&&year<=10)console.log("SAMPLE",JSON.stringify([v.title,v.contextText,v.lines,v.answer,v.result,v.follow]));
 }
 assert(briefs.filter(e=>e.audit.mode==='warm').length<=1);
 assert(!/undefined|NaN|\[object Object\]/.test(JSON.stringify(roots)));

 longest=Math.max(longest,JSON.stringify(s).length);s=decode(JSON.stringify(s));
}
console.log('PASS',JSON.stringify({seed,totalLines,repeatedLines,cmp,alternate,effectsDiff,changed,longest,specials,follow,dialog,choices,normal,full,allMatches,msLife,elapsed:performance.now()-begin}));

for(const e of s.life.history){
 const name=i=>s.life.people[i]?.name||s.world.people[i]?.name||i;
 console.log('SCENE',JSON.stringify({club:s.world.clubs[s.club].name,year:e.year,day:e.day,id:e.id,prev:e.prev,family:e.family,kind:e.k,title:e.title,ctx:e.contextText,lines:e.lines,choices:e.choices,answer:e.answer,result:e.result,fixture:e.fixture,follow:e.follow,when:e.followDay,fx:e.effects.map(v=>[name(v.a),name(v.b),v.was,v.now]),actors:e.actors.map(name),audit:e.audit}));
}
