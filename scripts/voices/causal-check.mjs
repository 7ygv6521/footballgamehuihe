import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync('src/game/competition/director-events.js','utf8');
const {collect,repay,incident,settleIncident,proposals,obstacles,compatible,room,payoff,propose}=Function(source.replaceAll('export ','')+';return {collect,repay,incident,settleIncident,proposals,obstacles,compatible,room,payoff,propose}')();
const players=['a','b','c','d'];
const staff=['boss','assistant','chair','fan','doctor'];
const F={y:1,team:0,coach:'boss',assistant:'assistant',chair:'chair',fan:'fan',doctor:'doctor',seed:7,
 squad:Object.fromEntries(players.map(i=>[i,[0,3,20]])),jobs:{assistant:'助教',chair:'董事长',fan:'球迷代表',doctor:'医生'},
 people:Object.fromEntries([...players,...staff].map(i=>[i,{name:i,aim:0,firm:0,care:0,duty:0,direct:0}])),
 acts:[],rel:()=>0,names:{},clubs:['A','B']};
const book={games:[{}],people:{},draft:[],inYear:{}};
for(const a of players){book.people[a]={apps:[true],dry:13,matches:13};book.inYear[a]={matches:1}}
const m={us:players.map(a=>[a,0,0]),g:[0,0],them:[],op:1};
const seen=new Set();
for(let i=0;i<200;i++){
 const b=structuredClone(book),C=room(b,F,i),ev=incident(C,m,'object');
 if(ev.plan.mode==='customs'){
   const snap=JSON.stringify(ev.plan);
   for(const date of [8,16,29]){
    const o={...JSON.parse(snap),id:1,policy:'proof'};
    const v=settleIncident(room(structuredClone(b),F,date),o,m);
    assert(v.path.includes(o.item.movedBy===o.z?'labeler':'owner'));
    seen.add(o.item.movedBy===o.z);
   }
 }
 const t=propose(room(structuredClone(book),F,i),m);
 assert(t);assert(!t.lines.some(s=>JSON.stringify(s).includes('理发')));
 const p=proposals.find(p=>p.id===t.title);
 assert(p.facts.includes(t.audit.fact));
 assert(compatible(p,obstacles.find(r=>r.id===t.audit.mode)));
}
assert.equal(seen.size,2);
const plan={a:'a',z:'assistant',official:'assistant',policy:'play',mode:'pledge',predicate:'score',action:'进球才开张'};
for(const [us,end] of [[[],'absent'],[[['a',1,0]],'accepted'],[[['a',0,0]],'refused']]){
 assert.equal(payoff(room(structuredClone(book),F,2),plan,{...m,us}).path.at(-1),end);
}
console.log('PASS hidden past, prerequisites, absent/scored/missed');

{
 const b=structuredClone(book),C=room(b,{...F,y:2},23);
 C.D.log.push({type:'favor',creditor:'a',debtor:'b',what:'帮忙',y:1});
 const e=collect(C,m);
 assert(e.plan.job.length===5);
 for(const opt of e.choices){
 const after=repay(room(structuredClone(b),{...F,y:2},28),{...structuredClone(e.plan),policy:opt.code,id:2});
 assert(after.text&&!after.text.includes('undefined'));
 }
}
