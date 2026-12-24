import fs from 'node:fs';
import assert from 'node:assert/strict';
const {events,players,league,report}=JSON.parse(fs.readFileSync('results/trace.json'));
const hist={},issues={},todo=[],samples=[],talk=events.filter(e=>e.kind==='交涉');
function add(k,e){issues[k]=(issues[k]||0)+1;if(issues[k]<=2)samples.push([k,e.year,e.r,e.text])}
for(const [i,e] of events.entries()){
 const a=players[e.uid],seas=a.career.find(x=>x.year===e.year);
 assert(seas&&e.club===seas.club);
 const history=hist[e.uid]??=[];
 if(e.kind==='交涉'){
  const previous=history.filter(q=>q.kind==='交涉');
  if(e.topic==='争冠'&&e.r>=15&&e.pos>=9)add('倒数两名末四轮谈争冠',e);
  if(e.topic==='争冠'&&league[e.year-1].champion!==e.club&&e.r>=17&&e.pos===10)add('第17轮垫底谈争冠',e);
  if(e.topic==='发展'&&e.played>0&&e.age>22)add('成长年龄冲突',e);
  if(e.topic==='出场'&&e.played>seas.played)add('近五场数字超过当季出场（含跨季窗口）',e);
  if(e.topic==='友情'){
   assert(!Object.values(players).some(p=>p.name===e.peer&&p.career.some(x=>x.year===e.year&&x.club===e.club)),'friend still in team');
  }
  if(e.route==='代言')add('好友出面',e);
  if(e.broken)add('旧失约触发',e);
  const prev=history.filter(q=>q.kind==='失约'&&q.club===e.club).at(-1);
  if(prev&&prev.year===e.year&&!e.broken)add('同季失约后再次交涉但未用失约记忆',e);
  if(previous.some(q=>q.year===e.year&&q.topic===e.topic))add('同年同人同题',e);
  if(previous.some(q=>q.topic===e.topic&&q.year===e.year-1&&q.club===e.club))add('同队相邻赛季同人同题',e);
  if(e.topic==='出场'&&e.played===0&&/争回来/.test(e.text)&&!history.some(q=>q.kind==='初登场'))add('没有上场记录却说争回来',e);
 }
 if(e.kind==='婉拒'&&e.topic==='续约'&&e.year<10&&a.career.some(x=>x.year===e.year+1&&x.club===e.club))add('没答应续约但下季仍在',e);
 if(e.kind==='失约'&&events[e.origin].wait===1)add('一轮承诺落空',e);
 if(e.kind==='失约'&&events[e.origin].wait===2)add('两轮承诺落空',e);
 if(e.kind==='失约'||e.kind==='兑现'){
  const q=events[e.origin];assert.equal(q.uid,e.uid);
  if(q.wait===1)add('一轮承诺',e);
  if(q.wait===2)add('两轮承诺',e);
 }
 history.push(e);
}
let same=0;
for(const e of events.filter(e=>e.kind==='交涉'&&e.c===0)){
 const prior=todo.find(q=>q.topic===e.topic&&q.uid===e.uid);
 if(prior)same++;
 todo.push(e);
}
const allPeople=Object.values(players);
const moves=allPeople.filter(p=>p.career.some((x,i)=>i>0&&x.club!==p.career[i-1].club)).length;
const appearances=allPeople.filter(p=>p.career.some(c=>c.played>0));
const stars=allPeople.filter(p=>p.career.some(x=>x.goals>=7&&x.club));
const sub=stars.filter(p=>!p.mem.some(i=>events[i].kind==='交涉'));
const freq=events.filter(e=>e.c===0&&['失约','兑现','婉拒','支持'].includes(e.kind));
const uniq=new Set(freq.map(e=>e.text.replaceAll(e.who,'某').replace(/[0-9.]+/g,'N')));
const summary={issues,same,moves,appear:appearances.length,stars:stars.length,noTalk:sub.length,feedback:[freq.length,freq.length-uniq.size],league};
console.log('AUDIT',JSON.stringify(summary));
for(const x of samples)console.log('CASE',JSON.stringify(x));
for(const id of report.ids)console.log('CAREER',JSON.stringify([id,players[id].career.map(q=>[q.year,q.club,q.played,q.goals,q.assists])]));
