import assert from 'node:assert/strict';
import fs from 'node:fs';
import {performance} from 'node:perf_hooks';
import {createSeason,currentWeek,recordResult,table,CLUBS,cupWinner} from '../../src/game/competition/season.js';
import {advanceDate,answer,waiting,ban} from '../../src/game/competition/calendar.js';
import {seeded,member} from '../../src/game/competition/world.js';
import {roster,rating,years,skills,group,grades,bond,link,hash,friends,clamp,wage,retiring} from '../../src/game/competition/talent.js';
import {simulate} from '../../src/game/competition/simulate.js';
import {decode} from '../../src/game/competition/save.js';
import {writeStories} from './words.mjs';
const seed=631217, pickR=seeded(180507), seasonR=seeded(seed);
const pick=(a,r)=>a[Math.floor(r()*a.length)];
const sample=JSON.parse(fs.readFileSync('trials/continuous.json')).s;
const library=sample.weeks.flatMap(w=>w.games.filter(f=>f.result));
assert.equal(library.length,99);
const ids=[],events=[],decisions=[],players={},stats=[],signals=[],ms=[],league=[],trace=[];
const begin=performance.now();
const get=p=>players[p.id]??={id:p.id,name:p.name,career:[],attempts:{},club:-1,mem:[],miss:0};
const sum=a=>a.reduce((x,y)=>x+y,0);
const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];
let s,year,r,slot,allMatches=0,full=0,engine=0,banned=0,checked=0;
const rng=(...x)=>seeded(hash([seed,year,r,...x].join('|')));
const team=c=>s.world.clubs[c],person=id=>s.world.people[id];
function lineup(c,w,source,f){
 const R=rng('remap',c,w.kind,w.round),used=new Set(),nums=team(c).shirts.slice(0,16).map((_,i)=>i+1).filter(n=>!ban(s,w.kind,c,n));
 const skill=new Map(nums.map(n=>{
  const p=member(s,c,n),h=get(p),last=h.last?.slice(-3)||[];
  const score=rating(p)+(R()-.5)*25-2*sum(last.map(x=>x.g))+(h.pending?.offer==='promise'?12:0);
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
 const [ah,ch]=lineup(f.home,w,seedGame,seedGame.home),[aa,ca]=lineup(f.away,w,seedGame,seedGame.away);
 const {home,away,penaltyWinner}=seedGame.result;
 const row={home,away,cards:{[f.home]:ch,[f.away]:ca},appearances:{[f.home]:ah,[f.away]:aa}};
 for(const [off,n] of [[ah,home],[aa,away]])assert.equal(sum(Object.values(off).map(x=>x[0])),n);
 if(home===away&&w.kind==='cup')row.penaltyWinner=penaltyWinner===seedGame.home?f.home:f.away;
 trace.push([year,f.id,seedGame.id]);return row;
}
function initYear(){
 const total=s.world.clubs.flatMap(t=>roster(s,t.id));
 assert.equal(total.length,180);
 if(year===1)for(let i=0;i<4;i++)ids.push(pick(total.filter(p=>group(p)===i),pickR).id);
 if(year===3){
  const rookies=s.draft.picks.filter(x=>!x.extra);
  if(rookies.length)ids.push(pick(rookies,pickR).id);
 }
 for(const t of s.world.clubs){
  t.nTalk=0;t.lastKind={};t.wins=[];
  for(const p of roster(s,t.id)){
   const a=get(p);
   if(a.club!==t.id||a.year!==year-1){a.last=[];a.pending=null;a.miss=0;a.oldFriend=null;a.lastBreak=null}
   a.year=year;a.club=t.id;a.gone=null;
   const marker={year,club:t.name,age:years(s,p),pos:p.primaryPos,skill:rating(p),played:0,goals:0,assists:0,miss:0};
   a.career.push(marker);a.now=marker;
  }
 }
 for(const a of Object.values(players)){
  if(a.year!==year){a.pending=null;continue}
  const gone=a.buddies?.find(id=>!team(a.club).shirts.includes(id));
  if(gone&&a.career.at(-2)?.club===a.now.club&&a.career.at(-2)?.year===year-1)a.gone=gone;
 }
}
const counts={};
function event(c,p,h,k,more={}){
 const e={uid:p.id,who:p.name,club:CLUBS[c],c,year,r,kind:k,age:years(s,p),...more};
 events.push(e);h.mem.push(events.length-1);counts[k]=(counts[k]||0)+1;return e;
}
function finishTalk(c,p,h){
 const q=h.pending;if(!q||q.due!==r)return;
 const n=h.now.played-q.base;
 const ok=q.offer==='promise'&&n>0;
 const change=q.offer==='promise'?ok?9:-14:q.offer==='support'?5:-3;
 const t=team(c),boss=t.boss;
 const before=bond(s,p.id,boss);
 const name=q.offer==='promise'?ok?'兑现':'失约':q.offer==='support'?'支持':'婉拒';
 link(s,p.id,boss,change,name+' · '+q.topic);
 const e=event(c,p,h,name,{origin:q.eid,topic:q.topic,elapsed:r-q.start,games:n,delta:[before,bond(s,p.id,boss)]});
 if(name==='失约'){
  h.lastBreak={year,r,boss};
  for(const friend of friends(s,p.id,c)){
   if(q.ally===friend.id&&rng('witness',p.id)()<.7){
    link(s,boss,friend.id,-4,'参与沟通的朋友获知失约');
    event(c,friend,get(friend),'质疑',{peer:p.name,origin:q.eid});break;
   }
  }
 }
 if(name==='兑现')h.lastBreak=null;
 if(q.topic==='续约'&&q.offer==='support'){
  const contract=s.world.contracts[p.id];contract.until=Math.max(contract.until,year+1);
  e.until=contract.until;
 }
 if(q.topic==='收入'&&q.offer==='support'){
  const contract=s.world.contracts[p.id],raise=Math.min(6,Math.floor((t.budget-t.spent)/18));
  if(raise>0){t.spent+=raise*18;
    if(c===s.club)s.requests.push({id:p.id,action:'raise',points:0,amount:raise*18,ok:true,day:s.day,title:'调薪',detail:'董事会同意球员调薪'});
    contract.wageK+=raise;e.raise=raise}
 }
 h.pending=null;h.until=slot+4;
}
function assess(c,p,h,info){
 const t=team(c),k=p.id,B=bond(s,k,t.boss),M=p.attributes[9],D=p.preferences.xObey||0,age=years(s,p);
 const recent=h.last.slice(-5),n=recent.length,played=sum(recent.map(x=>x.g)),goals=sum(recent.map(x=>x.goal)),assist=sum(recent.map(x=>x.a));
 const peers=info.all.filter(x=>group(x)===group(p)).sort((a,b)=>rating(b)-rating(a));
 const index=peers.indexOf(p);
 const rank=index/Math.max(peers.length-1,1);
 const expect=clamp(.89-rank*.59-(age<=20?.14:0)+Math.min(.18,.08*(goals+assist))+.04*(h.now.played>9),.12,.96);
 const R=rng(c,k,'react'),contract=s.world.contracts[k];
 const options=[];
 function want(topic,intensity,detail={}){
  if(intensity<.23||slot-(h.attempts[topic]??-99)<13)return;
  if(h.lastTopic===topic&&slot-h.lastAt<23)return;
  options.push({topic,intensity:clamp(intensity,0,1),...detail});
 }
 const broken=h.lastBreak?.boss===t.boss&&year-h.lastBreak.year<=1;
 if(n===5&&played<4&&expect-played/n>.18)want('出场',.22+expect-played/n+.04*h.miss+.12*broken,{played,goals,assist,expected:Math.round(expect*100),broken});
 if(age<=22&&r>=4&&h.now.played<=Math.floor(r*.4))want('发展',.37+.05*h.miss+.06*(goals+assist),{played:h.now.played});
 if(p.aim>=3&&r>=8&&info.pos>=6&&h.now.played>=5)want('争冠',.37+.06*(info.pos-5)+.04*(p.aim-3),{pos:info.pos});
 if(p.aim<=1&&r>=4&&h.now.played>=4&&wage(s,p)<info.pay*.81)want('收入',.36+.34*(1-wage(s,p)/info.pay),{played:h.now.played});
 if(r>=6&&contract.until===year&&!retiring(s,p))want('续约',.23+.033*(r-5)+.08*(age>=30),{term:year});
 if(h.gone&&r<=5)want('友情',.72,{peer:players[h.gone].name});
 if(h.miss>=2&&year-contract.since>=3&&h.now.played>=3)want('尊重',.46+.035*h.miss,{miss:h.miss,tenure:year-contract.since});
 if(!options.length)return;
 const best=options.sort((a,b)=>b.intensity-a.intensity)[0];
 if(R()>best.intensity*.55)return;
 const close=friends(s,k,c).sort((a,b)=>bond(s,b.id,k)-bond(s,a.id,k));
 let via,route='直接';
 const buddy=close[0];
 if(buddy&&R()<.51+(50-B)/150){
  const conflict=group(buddy)===group(p)&&['出场','发展'].includes(best.topic);
  const help=clamp(.18+(bond(s,k,buddy.id)-50)*.012+(bond(s,buddy.id,t.boss)-50)*.004-(conflict?.28:0),.12,.88);
  via=buddy.id;
  if(R()>help){
   event(c,p,h,conflict?'回避':'倾诉',{...best,listener:buddy.name});
   h.until=slot+3;h.attempts[best.topic]=slot;return;
  }
  route='代言';
 }
 if(route==='直接'&&R()<.16+D*.03+M*.013-best.intensity*.18){
  h.until=slot+2;return;
 }
 return {p,h,via,route,...best,priority:best.intensity+R()*.23-(slot-(t.lastKind[best.topic]??-10)<3?.30:0)};
}
function tick(match,rows){
 const t0=performance.now();
 for(const t of s.world.clubs){
  const c=t.id,all=roster(s,c),info={all,pos:rows.findIndex(x=>x.club===c)+1,pay:median(all.map(p=>wage(s,p)))};
  const proposals=[];
  for(const p of all){
   const h=get(p);
   finishTalk(c,p,h);
   if(h.pending||h.until>slot||r>=18||h.skip||t.nTalk>=15)continue;
   const item=assess(c,p,h,info);if(item)proposals.push(item);
  }
  signals.push(proposals.length);
  if(!proposals.length)continue;
  const top=proposals.sort((a,b)=>b.priority-a.priority)[0];
  if(top.priority<.48)continue;
  const {h,p,via,route,topic}=top;
  t.nTalk++;t.lastKind[topic]=slot;
  const {p:drop,h:drop2,...detail}=top;
  const e=event(c,p,h,'交涉',{...detail,listener:via?person(via).name:null,relation:bond(s,p.id,t.boss)});
  const chance=rng('manager',p.id)();
  const agree=chance<.48+(rating(p)-63)*.009+(e.relation-50)*.005;
  const offer=agree?['出场','发展','尊重'].includes(topic)?'promise':'support':'decline';
  e.offer=offer;
  if(via)link(s,p.id,via,4,'受托沟通 · '+topic);
  const wait=Math.min(18-r,3);
  h.pending={eid:events.length-1,start:r,topic,offer,due:r+wait,base:h.now.played,ally:via};
  e.wait=wait;h.attempts[topic]=slot;h.lastTopic=topic;h.lastAt=slot;
 }
 ms.push(performance.now()-t0);
}
function observe(w,f,c){
 const pre=performance.now(),line=f.lineups[c],t=team(c);
 for(const p of roster(s,c)){
  const h=get(p),row=line.find(a=>a[0]===p.id);
  if(row){
   const [,g,a]=row;
   h.now.played++;h.now.goals+=g;h.now.assists+=a;
   if(!h.first){h.first=true;event(c,p,h,'初登场',{opponent:CLUBS[f.home===c?f.away:f.home],cup:w.kind==='cup'})}
   if(g&&!h.scored){h.scored=true;event(c,p,h,'首球',{goals:g,cup:w.kind==='cup'})}
   if(g>=3&&h.hat!==year){h.hat=year;event(c,p,h,'帽子戏法',{goals:g,cup:w.kind==='cup'})}
  }
  if(!h.skip)h.last.push({g:row?1:0,goal:row?.[1]||0,a:row?.[2]||0});
  else {banned++;assert(!row)}
  if(h.last.length>5)h.last.shift();
  if(!h.skip)h.miss=row?0:h.miss+1;
  checked++;
 }
 stats.push(performance.now()-pre);
}
let saveSample=[];
for(year=1;year<=10;year++){
 r=0;
 s=createSeason(0,seasonR,s||null,{worldId:'voices',seed,mode:'random'});
 while(waiting(s)){const m=waiting(s);assert.equal(m.story,'draft');assert(answer(s,m.id,m.choices[0][0]))}
 initYear();
 let count=0;
 while(currentWeek(s)){
  const w=currentWeek(s);assert(advanceDate(s,table(s)));
  if(w.kind==='league'){r=w.round;slot=(year-1)*18+r}
  for(const f of w.games.filter(g=>g.away!==null)){
   for(const c of [f.home,f.away])for(const [i,p] of roster(s,c).entries())get(p).skip=!!ban(s,w.kind,c,i+1);
   const actual=!process.env.FAST&&w.kind==='league'&&r===1&&[f.home,f.away].includes(0);
   let result;
   if(actual){
    const a=performance.now();Math.random=rng('live');result=simulate(s,w,f);engine+=performance.now()-a;full++;
   }else result=replay(w,f);
   assert(recordResult(s,f.id,result));
   for(const c of [f.home,f.away])observe(w,f,c);
   count++;allMatches++;
  }
  if(w.kind==='league')tick(w,table(s));
 }
 assert.equal(count,99);
 for(const t of s.world.clubs){
  decisions.push(t.nTalk);
  for(const p of roster(s,t.id)){
   const h=get(p);
   h.now.end=rating(p);h.now.trophy=table(s)[0].club===t.id?'联赛冠军':'';
   if(cupWinner(s)===t.id)h.now.trophy+='杯赛冠军';
   h.buddies=friends(s,p.id,t.id).map(f=>f.id);
   assert(!h.pending);
  }
 }
 league.push({year,champion:CLUBS[table(s)[0].club],cup:CLUBS[cupWinner(s)],talks:team(0).nTalk});
 s=decode(JSON.stringify(s));
 console.log('YEAR',year,events.length,Math.round(performance.now()-begin));
}
const before=performance.now();
const result=writeStories({players,events,ids,league,seed});
const time=performance.now()-before;
const measure=a=>({total:sum(a),median:median(a),p95:a.slice().sort((a,b)=>a-b)[Math.floor(.95*a.length)],max:Math.max(...a)});
const report={seed,ids,allMatches,full,engine,checked,banned,elapsed:performance.now()-begin,events:events.length,counts,round:measure(ms),observations:measure(stats),narration:time,decisions:league.map(t=>t.talks),mean:sum(decisions)/100,...result};
console.log('METRICS',JSON.stringify(report));
fs.mkdirSync('results',{recursive:true});
fs.writeFileSync('results/trace.json',JSON.stringify({report,events,players,league,trace}));
for(const id of ids){
 const p=players[id];
 console.log('SAMPLE',JSON.stringify([id,p.name,p.career]));
 for(const i of p.mem)console.log('VOICE',JSON.stringify([id,events[i].year,events[i].r,events[i].kind,events[i].topic,events[i].text,events[i].offer]));
}
