import {profile} from '../coach/policy.js';
import {PLAYER_ENTITIES} from '../data/player-entities.js';
import {initialiseAttributes} from '../ability-engine.js';
import {ban,availableEnergy,matchDay} from './season.js';

// Fixed profiles for the eight generated squads, keyed by permanent entity ID.
const mentalById=new Map([
  [8,5,9,6,5,10,8,7,7,8,4,8,8,8,9,6],
  [6,6,8,5,6,7,6,6,3,7,6,5,3,2,8,6],
  [7,4,9,6,7,8,7,6,4,7,7,7,4,7,10,6],
  [9,7,8,6,5,9,8,7,7,9,4,7,8,4,8,7],
  [7,4,7,5,4,6,8,6,6,7,3,7,7,6,7,5],
  [7,7,8,6,7,7,8,7,4,7,7,6,4,3,9,6],
  [7,5,9,6,7,8,9,7,4,8,7,8,4,8,8,6],
  [7,6,7,5,4,8,6,6,6,7,3,5,7,2,7,6]
].flatMap((team,i)=>team.map((m,j)=>['club-'+(i+2)+'-'+(j+1),m])));
const surnames='陈林吴许叶周唐徐陆姚沈蔡方赵梁郑';
const given=['嘉宁','景行','一帆','远航','明川','思齐','立言','知远','云舟','天朗','清扬','星野','奕辰','亦飞','松涛','南山'];
export function clubPlayer(club,num){
  const src=PLAYER_ENTITIES[(club+Math.floor(club/2)*(num%2))%2][num-1];
  if(club<2)return src;
  const attributes=src.attributes.map((v,i)=>Math.min(10,Math.max(1,v+(club*7+num*3+i*5+Math.floor(i*num/3))%3-1)));
  const entityId='club-'+club+'-'+num;
  attributes[9]=mentalById.get(entityId)??attributes[9];
  const summary=src.archetypeLabel+'，精神'+attributes[9]+'。';
  return {...src,entityId,summary,name:surnames[(num-1+club)%16]+given[(num-1+club*3)%16],attributes};
}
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
  game.state.coachProfiles=ids.map(id=>id===s.club?null:profile(id));
  game.state.selectionCalendar=ids.map(club=>{
    const soon=s.weeks.some(next=>matchDay(next)>matchDay(w)&&matchDay(next)-matchDay(w)<=4&&
      next.games.some(f=>f.away!==null&&(f.home===club||f.away===club)));
    return {soon,important:w.kind==='cup'||w.round>=17};
  });
  ids.forEach((club,side)=>{
    const pool=[...game.teams[side],...game.benches[side]];
    for(const p of pool){
      const entity=clubPlayer(club,p.num);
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
    bench.forEach(p=>{p.onBench=true;p.role=keeper(p.num)?'替补门将':clubPlayer(club,p.num).primaryPos});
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
  const r={home:score[home],away:score[away],cards,energy};
  if(w.kind==='cup'&&r.home===r.away){const p=shootout(game,ids,random);r.penaltyWinner=p.winner;r.penalties=[p.score[home],p.score[away]]}
  return r;
}
