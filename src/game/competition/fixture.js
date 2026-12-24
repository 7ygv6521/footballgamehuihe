import {bond,random} from './talent.js';
import {matchEntity} from './world.js';
import {appearances,matchReport} from './reports.js';
import {profile} from '../coach/policy.js';
import {clubPlayer} from './roster.js';
export {clubPlayer};
import {initialiseAttributes} from '../ability-engine.js';
import {ban,availableEnergy,matchDay} from './season.js';

const keeper=n=>n===1||n===16;
export function eligibleXI(s,kind,club,preferred){
  const available=Array.from({length:16},(_,i)=>i+1).filter(n=>!ban(s,kind,club,n));
  const picked=[];
  for(let slot=0;slot<11;slot++){
    const choices=available.filter(n=>!picked.includes(n));
    const pick=choices.find(n=>n===preferred[slot]&&keeper(n)===(slot===0))
      ??choices.find(n=>keeper(n)===(slot===0)&&!preferred.includes(n))
      ??choices.find(n=>keeper(n)===(slot===0))??choices[0];
    if(pick!=null)picked.push(pick);
  }
  return picked;
}
export function configureFixture(game,s,w,match){
  const ids=match.away===s.club?[match.away,match.home]:[match.home,match.away];
  game.state.managerTraits=ids.map(id=>id===s.club&&s.manager?
    {prestige:s.manager.prestige}:null);
  game.state.coachProfiles=ids.map(id=>id===s.club?null:{...(s.world.people[s.world.clubs[id].boss].profile??profile(id))});
  game.state.selectionCalendar=ids.map(club=>{
    const soon=s.weeks.some(next=>matchDay(next)>matchDay(w)&&matchDay(next)-matchDay(w)<=4&&
      next.games.some(f=>f.away!==null&&(f.home===club||f.away===club)));
    return {soon,important:w.kind==='cup'||w.round>=17};
  });
  ids.forEach((club,side)=>{
    const pool=[...game.teams[side],...game.benches[side]];
    for(const p of pool){
      const entity=matchEntity(s,club,p.num);
      p.portrait=[...entity.portrait];
      p.halfTalk={relation:bond(s,s.world.clubs[club].boss,entity.id),draw:random(s,'talk/'+match.id+'/'+entity.id)()};
      initialiseAttributes(p,p.num-1,side,entity);
      p.currentStamina=p.kickoffStamina=availableEnergy(s,w,club,p.num);
      p.preferences={...entity.preferences};p.displayName=entity.name;
    }
    const original=pool.slice(0,11);
    const anchors=original.map(({hx,hy,role,positionInstruction})=>({hx,hy,role,positionInstruction}));
    const numbers=eligibleXI(s,w.kind,club,club===s.club?s.plan.starters:original.map(p=>p.num));
    const field=numbers.map((n,slot)=>{
      const p=pool.find(v=>v.num===n),a=anchors[slot];
      Object.assign(p,a,{formationSlot:slot,x:a.hx,tx:a.hx,y:a.hy,ty:a.hy,onBench:false});
      return p;
    });
    const bench=pool.filter(p=>!numbers.includes(p.num)&&!ban(s,w.kind,club,p.num));
    bench.forEach(p=>{p.onBench=true;p.role=keeper(p.num)?'替补门将':p.primaryPos});
    game.teams[side].splice(0,game.teams[side].length,...field);
    game.benches[side].splice(0,game.benches[side].length,...bench);
  });
  game.setPossession(game.teams[0].at(-1));
  if(ids[0]===s.club){
    game.applyFormation(s.plan.formation);
    game.state.coachOrders[0]=s.plan.order;game.state.focusLane[0]=s.plan.lane;
  }
  return ids;
}
export function planFrom(game,s,w){
  // Read the lineup in formation-slot order.
  const slots=[...s.plan.starters];
  for(const p of game.teams[0]){
    const i=p.formationSlot??game.teams[0].indexOf(p);
    slots[i]=p.num;
  }
  return {formation:game.state.formationIndex,starters:slots,order:game.state.coachOrders[0],lane:game.state.focusLane[0]};
}
function shootout(game,ids,random){
  const teams=game.teams.map(t=>[...t].sort((a,b)=>b.shooting-a.shooting));
  const score=[0,0];
  for(let i=0;;i++){
    for(let side=0;side<2;side++){
      const kicker=teams[side][i%teams[side].length];
      const gk=teams[1-side].find(p=>p.role.includes('门将'))||teams[1-side][0];
      if(random()<Math.min(.91,Math.max(.52,.74+.022*(kicker.shooting-gk.goalkeeping))))score[side]++;
      if(i<5 && (score[0]>score[1]+(5-i-side)||score[1]>score[0]+(4-i)))return {score,winner:ids[score[0]>score[1]?0:1]};
    }
    if(i>=4&&score[0]!==score[1])return {score,winner:ids[score[0]>score[1]?0:1]};
  }
}
export function fixtureResult(game,ids,w,f,random=Math.random){
  if(game.state.phase!=='end')throw Error('比赛尚未结束');
  const home=ids.indexOf(f.home),away=1-home,cards={},energy={};
  for(const [side,id] of ids.entries()){
    cards[id]={};energy[id]={};
    for(const p of [...game.teams[side],...game.benches[side]])energy[id][p.num]=p.currentStamina;
    for(const p of [...game.teams[side],...game.benches[side]])if(p.yellowCards)cards[id][p.num]='yellow';
    for(const p of game.state.rules?.sentOff||[]){
      if(p.side!==side)continue;
      energy[id][p.number??p.num]=p.currentStamina;
      const yc=p.discipline?.yellowCards||0;
      cards[id][p.number??p.num]=p.reason==='两黄变红'||yc>=2?'secondYellow':yc===1?'yellowAndRed':'red';
    }
  }
  const score=game.state.score;
  // Maximum regulation deficit, oriented to the fixture rather than the screen.
  let homeDeficit=0,awayDeficit=0;
  for(const {scoreAfter:q} of game.state.actionHistory||[]){
    if(!q)continue;
    homeDeficit=Math.max(homeDeficit,q[away]-q[home]);
    awayDeficit=Math.max(awayDeficit,q[home]-q[away]);
  }
  const r={report:matchReport(game,ids,f),appearances:appearances(game,ids),home:score[home],away:score[away],homeDeficit,awayDeficit,cards,energy};
  if(w.kind==='cup'&&r.home===r.away){const p=shootout(game,ids,random);r.penaltyWinner=p.winner;r.penalties=[p.score[home],p.score[away]]}
  return r;
}
