import {createSeason} from '../src/game/competition/season.js';
import {createGame} from '../src/game/runtime.js';
import {configureFixture,fixtureResult} from '../src/game/competition/fixture.js';
import assert from 'node:assert/strict';
const rng=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
// Reserve blocks from 240 onward. Cycle styles independently of club parity.
const styleKey=index=>index<240?index%6:(index+Math.floor(index/6))%6;
function play(index,level,trial){
 const seeds=[124809+index*5119,172377+index*1151];
 Math.random=rng(2753221+index*16381);
 const club=index%10,s=createSeason(club),w=s.weeks.find(x=>x.kind==='league'&&x.round===1+Math.floor(index/10)%6*3);
 const f=w.games.find(x=>x.home===club||x.away===club);
 s.plan.formation=(index%10+Math.floor(index/10)*3)%10;
 s.plan.order=['attack','possession','counter','wing','defend'][(Math.floor(index/10)+club)%5];

const noop=()=>{};
const node = {
  style: {},
  remove: noop,
  appendChild: noop,
  append: noop,
  replaceChildren: noop,
  addEventListener: noop,
  getContext: () => ({}),
  setAttribute: noop,
};
const game = createGame({
  headless: true,formRandom:()=>seeds.shift()/4294967296,
  Math,
  crypto: globalThis.crypto,
  document: { createElement: () => ({ ...node }), getElementById: () => ({ ...node }) },
  window: {},
  innerWidth: 1920,
  innerHeight: 1080,
  addEventListener: noop,
  Image: class {},
  Audio: class {
    play() {
      return Promise.resolve();
    }
  },
  requestAnimationFrame: noop,
  performance: { now: () => 0 },
  location: { search: '' },
  records: { update: noop, archive: noop, newMatch: noop },
  setTimeout: noop,
  clearTimeout: noop,
});


// Repeatable pressure tests. The current game still computes actual recovery.
const rival=f.home===club?f.away:f.home,scenario=Math.floor(index/18)%3;
if(scenario){
 const day=(w.round-1)*7-4;
 s.energy={};
 for(let num=2;num<=11;num++)s.energy[rival+'/'+num]={day,value:28+(num*7+index*11)%40};
 if(scenario===2)s.discipline['league/'+rival+'/'+(2+index%10)]={ban:1,yellow:0};
}
if(trial==='prestige')s.manager.prestige=100;
if(trial==='motivation')s.manager.motivation=100;
const ids=configureFixture(game,s,w,f);

 if(level!=='old')game.state.coachProfiles[1]={level:+level,style:styleKey(index)};
 const st=game.state,original=game.teams[1].map(p=>p.num);
 const energy=Object.fromEntries([...game.teams[1],...game.benches[1]].map(p=>[p.num,p.currentStamina]));
 game.startMatch();
 assert.equal(st.managerTraits[0].prestige,s.manager.prestige);
 assert.equal(st.managerTraits[0].motivation,s.manager.motivation);
 assert.equal(st.managerTraits[1],null);
 const oldBench=game.benches[1].map(p=>p.num);
 assert.equal(st.subsUsed[1],0);
 const all=[...game.teams[1],...game.benches[1]];
 assert.equal(new Set(all.map(p=>p.num)).size,all.length);
 assert.equal(game.teams[1].length,11);
 assert(all.every(p=>energy[p.num]===p.currentStamina));
 assert.equal(game.teams[1].filter(p=>p.role.includes('门将')).length,1);
 const xi=game.teams[1].map(p=>[p.num,p.role,p.shooting,p.running,p.passing,p.dribbling,p.formTier]);
 const before=game.teams[0].map(p=>p.num);
 let ht,shots=[0,0],goals=[],late=[0,0],order=st.coachOrders[1],bad=0;
 for(let i=0;i<3500 && st.phase!=='end';i++){
  if(st.phase==='halftime'){ht=[...st.score];game.resumeSecondHalf();continue}
  if(st.phase==='tactics')game.advanceRound();
  if(!st.event)game.chooseAutoAction(st.nextSide);
  const e=st.event,score=[...st.score],n=st.actionHistory.length,r=st.round;
  if(e){e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent()}
  for(let a of st.actionHistory.slice(n))for(let b of a.eventFacts||[])if(b.key==='shots'){shots[b.side]+=b.count;if(r>=68)late[b.side]+=b.count}
  st.score.forEach((v,j)=>{if(v>score[j])goals.push([r,j])});
  if(e)for(const team of game.teams){
   assert.equal(team.length,new Set(team.map(p=>p.num)).size);
   for(let p of team)assert(Number.isFinite(p.x+p.y+p.currentStamina));
  }
 }
 assert(game.teams[0].every(p=>before.includes(p.num)));
 assert.equal(st.coachOrders[0],s.plan.order);
 assert.equal(st.focusLane[0],s.plan.lane);
 assert.equal(st.formationIndex,s.plan.formation);
 assert.equal(st.phase,'end');assert(ht);assert(st.subsUsed[1]<=5);assert.equal(st.subsUsed[0],0);
 let result=fixtureResult(game,ids,w,f);
 const plan=st.aiTacticalPlan||{},history=plan.history||[];
 if(level!=='old'){
   assert(plan.reviews>0);
   assert.equal(plan.out.length,st.subsUsed[1]);
   assert.equal(new Set(plan.out).size,plan.out.length);
   assert(!game.teams[1].some(p=>plan.out.includes(p.num)));
   assert.equal(order,plan.opening);
   assert.equal(plan.level,+level);
   assert.equal(plan.style,styleKey(index));
   assert.equal(plan.reviews,plan.notes.length);
   assert.equal(st.touchline.plans[0],null);
   const live=plan.formations.filter(f=>f.dead);
   assert(plan.formations.every(f=>f.round===1||f.round===41||f.dead&&f.round>41&&f.round<=80));
   assert(live.length<=+level);
   for(const event of live){
    assert(event.time>=58&&event.time<89);
    assert(event.index!==event.from);
    assert.equal(event.duties.length,11);assert.equal(new Set(event.duties.map(m=>m[0])).size,11);
    assert(event.duties.every(([,energy,fit])=>energy>=0&&fit>=2));
    assert(event.diff<0?event.close===0&&event.shots[0]<3:event.diff>0&&event.index===5);
   }
   if(plan.lineup){
    assert.deepEqual([...plan.lineup.starters].sort(),xi.map(a=>a[0]).sort());
    assert.deepEqual(plan.lineup.bench,oldBench);
    assert.equal(plan.lineup.changes.length,xi.filter(p=>!original.includes(p[0])).length);
   }
   assert(!live.some((x,i)=>i&&x.round-live[i-1].round<12));
   assert.equal(new Set([...xi.map(p=>p[0]),...oldBench]).size,Object.keys(energy).length);
   assert(plan.subs.every(s=>s.round>=41&&s.round<=80));
   assert(plan.subs.every(sub=>sub.fit>=3));
   assert(plan.subs.every(sub=>oldBench.includes(sub.in)));
   assert(plan.subs.every(sub=>sub.dead));
   for(const sub of plan.subs.filter(x=>x.target)){
    assert(plan.flanks.some(f=>f.no===sub.target&&f.side===sub.lane&&f.open&&f.option===sub.in&&f.round===sub.round));
    assert(sub.fit>=3);
   }
   assert.equal(new Set(game.teams[1].map(p=>p.formationSlot)).size,game.teams[1].length);
 }
 const chances=[],episodes=[],facts={};
 for(const a of st.actionHistory)for(const f of a.eventFacts||[]){if(!['fouls','yellowCards','redCards','passAttempts','passSuccess','carries','shotsOnTarget'].includes(f.key))continue;
 const t=facts[f.key]??=[0,0];t[f.side]+=f.count;
 }
 for(const a of st.actionHistory){
  if(a.side!==1||!a.start||!['shoot','carry','pass'].includes(a.action))continue;
  if(a.eventFacts?.some(f=>f.key==='shots'&&f.count>0))
   chances.push([a.round,Math.round(a.start.x*10)/10,Math.round(a.start.y*10)/10,a.actorProfile.number,a.coachOrder,a.result.outcome,a.rules?.restart?.kind??null]);
 }
 const phases={},changes=history.filter(a=>a.before.order!==a.after.order);
 for(let a of st.actionHistory){
  if(!['pass','carry','shoot'].includes(a.action))continue;
  const p=phases[a.coachOrder]??=[0,0,0,0];
  if(a.side===1){p[0]++;p[1]+=a.start?.x<=38.69?1:0;p[2]+=a.eventFacts?.some(f=>f.key==='shots'&&f.count)?1:0}
 }
 const reversals=changes.filter((a,i)=>i&&a.after.order===changes[i-1].before.order&&a.round-changes[i-1].round<13&&!goals.some(([r])=>r>=changes[i-1].round&&r<a.round)).length;
 const atHalf=st.actionHistory.filter(a=>a.round>=41&&a.round<68&&a.side===1).some(a=>a.eventFacts?.some(f=>f.key==='shots'&&f.count));
 const deadEnds=plan.notes?.filter(q=>q.high[0]>=4&&!q.shots[0]).length;
 assert.equal(chances.length,shots[1]);return {scenario,original,energy,lineup:plan.lineup,xi,facts,notes:plan.notes.map(q=>[q.round,q.order,q.lane,q.shots,q.why]),style:styleKey(index),chances,flanks:plan.flanks,phases,reversals,atHalf,deadEnds,index,level,ht,ft:st.score,goals,shots,late,order,sub:st.subsUsed[1],red:st.rules?.sentOff?.length||0,
   forms:plan.formations,teamSettings:[s.plan.order,s.plan.formation],issues:plan.notes?.filter(n=>n.reason==='最后阶段'),reviews:plan.reviews,form:plan.formation,subs:plan.subs,h:history.map(a=>[a.round,a.before.order,a.after.order,a.before.lane,a.after.lane,a.reason])};
}

const [offset,step,list]=process.argv.slice(2);
const keys=list.split(',').map(Number);
for(let i=+offset;i<keys.length;i+=+step){
 for(const trial of ['neutral','prestige','motivation']){
  const k=keys[i],{index,level,ht,ft,shots,sub,red,late}=play(Math.floor(k/10),String(k%10),trial);
  console.log('COACH_RESULT '+JSON.stringify({index,level,ht,ft,shots,sub,red,late,trial}));
  await new Promise(r=>setImmediate(r));
 }
}
