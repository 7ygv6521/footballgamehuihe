import {bond,random} from './talent.js';
import {isKeeper,matchEntityById,shirtOf} from './world.js';
import {appearances,matchReport} from './reports.js';
import {profile,preferences as styleOrders,levels,styles} from '../coach/policy.js';
import {PLAYER_DATA} from '../data/player-data.js';
import {selectXIForFormation} from './club-personas.js';
import {detectMatchStakes} from './stakes.js';
import {clubPlayer} from './roster.js';
export {clubPlayer};
import {initialiseAttributes} from '../ability-engine.js';
import {banById,availableEnergyById,matchDay} from './calendar.js';
import {plans} from './life-game.js';
import {applyPreMatchContext,shiftPlayerForm} from '../mental-form.js';
import {playerAceSkill,resolveClubDuties} from '../ace-skills.js';
import {isInjured} from './injuries.js';

function recentStreak(s,club){
 const past=[];
 for(const w of s.weeks||[]){
  for(const f of w.games||[]){
   if(!f.result||f.away===null||![f.home,f.away].includes(club))continue;
   const gf=f.home===club?f.result.home:f.result.away;
   const ga=f.home===club?f.result.away:f.result.home;
   past.push(gf>ga?'W':gf<ga?'L':'D');
  }
 }
 const last3=past.slice(-3);
 if(last3.length<3)return 'normal';
 if(last3.every(x=>x==='W'))return 'winning_streak';
 if(last3.every(x=>x==='L'))return 'losing_streak';
 return 'normal';
}
function playedForClub(s,uid,clubId){
 const p=s.world.people[uid];
 if(p?.formerClubs?.includes(clubId))return true;
 if(s.stats?.[uid]?.teams?.[clubId])return true;
 return (s.history||[]).some(h=>(h.stats||[]).some(r=>r[0]===uid&&r[1]===clubId));
}

function squadPool(s,club){
 const t=s.world.clubs[club];
 const seniors=t.shirts.map(uid=>({uid,num:shirtOf(s,club,uid),keeper:isKeeper(s.world.people[uid]),cover:false}));
 const covers=(s.cover||[]).filter(x=>x.c===club).map(x=>({uid:x.uid,num:x.num,keeper:isKeeper(s.world.people[x.uid]),cover:true}));
 return [...seniors,...covers];
}
export function eligibleXI(s,kind,club,preferred){
 const pool=squadPool(s,club).filter(x=>!banById(s,kind,x.uid));
 const picked=[];
 for(let slot=0;slot<11;slot++){
  const choices=pool.filter(x=>!picked.includes(x.uid));
  const wantGk=slot===0;
  const pick=choices.find(x=>x.uid===preferred[slot]&&x.keeper===wantGk)
   ??choices.find(x=>x.keeper===wantGk&&!preferred.includes(x.uid))
   ??choices.find(x=>x.keeper===wantGk)
   ??choices[0];
  if(pick!=null)picked.push(pick.uid);
 }
 return picked;
}
function aiPreferredXI(s,w,club){
 const t=s.world.clubs[club],people=s.world.people;
 const bossProfile=people[t.boss]?.profile??profile(club);
 const formIdx=Number.isInteger(bossProfile?.preferredFormation)?bossProfile.preferredFormation:(t.persona?.formation??0);
 const base=s.world.mode==='classic'
  ?[...t.shirts.filter(uid=>isKeeper(people[uid])).slice(0,1),...t.shirts.filter(uid=>!isKeeper(people[uid])).slice(0,10)]
  :selectXIForFormation(s.world,club,formIdx,{banned:uid=>banById(s,w.kind,uid),energyOf:uid=>availableEnergyById(s,w,uid),respectFatigue:false});
 const starters=eligibleXI(s,w.kind,club,base);
 const pool=squadPool(s,club).filter(x=>!banById(s,w.kind,x.uid)&&!x.keeper);
 const energy=uid=>availableEnergyById(s,w,uid);
 const score=uid=>people[uid].attributes.reduce((a,b)=>a+b,0)+energy(uid)*.4;
 const threshold=t.operations==='push'?45:55;
 const tiredIdx=starters.slice(1).map((uid,i)=>({uid,slot:i+1,e:energy(uid)})).filter(x=>x.e<threshold).sort((a,b)=>a.e-b.e)[0];
 if(tiredIdx){
  const fresh=pool.filter(x=>!starters.includes(x.uid)&&energy(x.uid)>85).sort((a,b)=>score(b.uid)-score(a.uid))[0];
  if(fresh&&score(fresh.uid)>score(tiredIdx.uid))starters[tiredIdx.slot]=fresh.uid;
 }
 return starters;
}
export function predictOpponentSetup(s,w,club){
 const t=s.world.clubs[club],people=s.world.people;
 const coach=people[t.boss];
 const prof=coach?.profile??profile(club);
 const formationIndex=Number.isInteger(prof?.preferredFormation)?prof.preferredFormation:(t.persona?.formation??0);
 const preset=PLAYER_DATA.formations[formationIndex]||PLAYER_DATA.formations[0];
 const order=styleOrders[prof?.style]||'attack';
 const starters=w?aiPreferredXI(s,w,club):selectXIForFormation(s.world,club,formationIndex);
 const bannedIds=w?t.shirts.filter(uid=>banById(s,w.kind,uid)&&!isInjured(s,uid)):[];
 const injuredIds=w?t.shirts.filter(uid=>isInjured(s,uid)):[];
 const outIds=w?t.shirts.filter(uid=>s.life?.people?.[uid]?.out):[];
 const rolePlayers=starters.map((uid,slot)=>({
  slot,uid,num:shirtOf(s,club,uid),player:people[uid],
  role:preset.roles[slot],cell:preset.cells[slot],
  energy:w?Math.round(availableEnergyById(s,w,uid)):100,
 }));
 const lowEnergyStarters=rolePlayers.filter(x=>x.energy<=82);
 return {
  club,team:t,coach,profile:prof,formationIndex,formationName:preset.name,
  order,starters,rolePlayers,bannedIds,injuredIds,outIds,lowEnergyStarters,
 };
}
export function configureFixture(game,s,w,match){
 const ids=match.away===s.club?[match.away,match.home]:[match.home,match.away];
 game.state.teamNames=ids.map(id=>s.world.clubs[id]?.name||'');
 game.state.managerTraits=ids.map(id=>id===s.club&&s.manager?
  {prestige:s.manager.prestige}:null);
 game.state.coachProfiles=ids.map(id=>id===s.club?null:{...(s.world.people[s.world.clubs[id].boss].profile??profile(id))});
 game.state.selectionCalendar=ids.map(club=>{
  const soon=s.weeks.some(next=>matchDay(next)>matchDay(w)&&matchDay(next)-matchDay(w)<=4&&
   next.games.some(f=>f.away!==null&&(f.home===club||f.away===club)));
  return {soon,important:w.kind==='cup'||w.round>=17};
 });
 const matchRoster=[{},{}];
 const setPieceTakers=[null,null];
 const captains=[null,null];
 const humanLineup=s.matchday?.key===w.kind+'-'+w.round?s.matchday:s.plan;
 ids.forEach((club,side)=>{
  const anchors=game.teams[side].slice(0,11).map(({hx,hy,role,positionInstruction})=>({hx,hy,role,positionInstruction}));
  const poolEntries=squadPool(s,club).filter(x=>!banById(s,w.kind,x.uid));
  const entryById=new Map(poolEntries.map(x=>[x.uid,x]));
  const starterIds=club===s.club
   ?eligibleXI(s,w.kind,club,humanLineup.starters)
   :aiPreferredXI(s,w,club);
  const benchIds=poolEntries.map(x=>x.uid).filter(uid=>!starterIds.includes(uid));
  const duties=resolveClubDuties(s,club,starterIds,club===s.club?(humanLineup.duties||s.plan?.duties):null);
  setPieceTakers[side]={penalty:duties.penalty,freeKick:duties.freeKick,corner:duties.corner};
  captains[side]=duties.captain;
  const baseObjects=[...game.teams[side],...game.benches[side]];
  while(baseObjects.length<starterIds.length+benchIds.length){
   baseObjects.push(game.createBenchSlot(side,baseObjects.length-11));
  }
  const setupPlayer=(p,uid,slot)=>{
   const entry=entryById.get(uid);
   const entity=matchEntityById(s,club,uid,entry.num);
   p.side=side;
   p.num=entry.num;
   p.entityId=uid;
   p.isCover=entry.cover;
   p.aceSkill=playerAceSkill(entity);
   p.isCaptain=uid===duties.captain;
   p.portrait=[...entity.portrait];
   p.halfTalk={relation:bond(s,s.world.clubs[club].boss,entity.id),draw:random(s,'talk/'+match.id+'/'+entity.id)()};
   initialiseAttributes(p,Math.max(0,(entry.num-1)%16),side,entity);
   p.combinationSkills=[...(entity.skills?.combination||[])];
   p.offballRunSkill=Boolean(entity.skills?.offballRun);
   p.defensiveBurstSkill=Boolean(entity.skills?.defensiveBurst);
   p.fixedSceneSkills=[...(entity.skills?.scene||[])];
   p.spectacleSkills=[...(entity.skills?.scene||[])];
   p.currentStamina=p.kickoffStamina=availableEnergyById(s,w,uid);
   p.preferences={...entity.preferences};
   p.displayName=entity.name;
   matchRoster[side][entry.num]=uid;
   if(slot!=null){
    const a=anchors[slot];
    Object.assign(p,a,{formationSlot:slot,x:a.hx,tx:a.hx,y:a.hy,ty:a.hy,onBench:false});
   }else{
    p.onBench=true;
    p.role=entry.keeper?'替补门将':entity.primaryPos;
    p.x=0;p.y=0;p.tx=0;p.ty=0;
   }
   return p;
  };
  const field=starterIds.map((uid,slot)=>setupPlayer(baseObjects[slot],uid,slot));
  const bench=benchIds.map((uid,i)=>setupPlayer(baseObjects[11+i],uid,null));
  game.teams[side].splice(0,game.teams[side].length,...field);
  game.benches[side].splice(0,game.benches[side].length,...bench);
  // V8.2: Zero cohesion/tactical-familiarity penalty — free tactics & rotation!
  if(typeof game.v446QueueCoaching==='function'){
   game.v446QueueCoaching(side,{familiarity:1});
   game.v446Coaching().familiarity[side]=1;
   if(game.state.pendingTeamCoaching)game.state.pendingTeamCoaching[side]=null;
   game.state.coachSlot=null;
  }
 });
 game.state.setPieceTakers=setPieceTakers;
 game.state.captains=captains;
 game.state.matchRoster=matchRoster;
 game.setPossession(game.teams[0].at(-1));
 if(ids[0]===s.club){
  game.applyFormation(humanLineup.formation);
  game.state.coachOrders[0]=humanLineup.order;game.state.focusLane[0]=humanLineup.lane;
  const oppProf=game.state.coachProfiles?.[1];
  if(oppProf){
   game.state.coachOrders[1]=styleOrders[oppProf.style]||'counter';
   game.state.preMatchAiPreview={label:levels[oppProf.level]+'·'+styles[oppProf.style],formation:oppProf.preferredFormation??0};
  }
 }
 if([match.home,match.away].includes(s.club)){
  const activePlans=plans(s);
  const pressBacked=(s.inbox||[]).some(m=>m.answer&&m.day!=null&&(s.day||0)-m.day<=6&&/press|力挺|回应|发布/.test(String(m.story||m.kind||m.title||'')));
  ids.forEach((club,side)=>{
   const oppClub=ids[1-side];
   const allPlayers=[...game.teams[side],...game.benches[side]];
   const streak=recentStreak(s,club);
   const rng=random(s,'ctx/'+match.id+'/'+club);
   applyPreMatchContext(allPlayers,streak,rng);
   for(const p of allPlayers){
    const uid=p.entityId;
    if(!uid)continue;
    const isStarter=!p.onBench;
    const cctx={};
    if(playedForClub(s,uid,oppClub)){
     cctx.formerClub=true;
     if((p.mental??5)>=5&&rng()<0.68)shiftPlayerForm(p,1,'反戈旧主战意');
    }
    if(club===s.club){
     const pPlan=activePlans.find(q=>q.a===uid&&!q.out);
     if(pPlan){
      if(pPlan.tag.includes('队医轮休')){
       cctx.promise='rest';
      }else if(isStarter){
       cctx.promise='active';
       if(rng()<0.72)shiftPlayerForm(p,1,'兑现承诺首发');
      }else if(pPlan.final&&pPlan.tag.includes('出场承诺')){
       cctx.promise='benched_final';
       if(rng()<0.60)shiftPlayerForm(p,-1,'承诺未获首发');
      }
     }
     if(s.focusTraining?.[uid]){
      cctx.focus=true;
      if(bond(s,s.world.managerId,uid)>=60&&(p.formTier||0)===0&&rng()<0.45){
       shiftPlayerForm(p,1,'重点培养信任');
      }
     }
     if(pressBacked&&isStarter){
      cctx.pressBacked=true;
      if((p.formTier||0)===0&&rng()<0.35)shiftPlayerForm(p,1,'主帅赛前力挺');
     }
    }
    p.careerContext=cctx;
   }
  });
  game.state.matchStakes=detectMatchStakes(s,w,match);
 }
 return ids;
}
export function planFrom(game,s,w){
 // Read the matchday lineup in formation-slot order using permanent player IDs.
 const fallback=(s.matchday?.key===w?.kind+'-'+w?.round?s.matchday.starters:s.plan.starters);
 const slots=[...fallback];
 for(const p of game.teams[0]){
  const i=p.formationSlot??game.teams[0].indexOf(p);
  slots[i]=p.entityId;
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
 const rosterMap=game.state.matchRoster||[{},{}];
 for(const [side,id] of ids.entries()){
  cards[id]={};energy[id]={};
  for(const p of [...game.teams[side],...game.benches[side]]){
   const uid=p.entityId||rosterMap[side][p.num];
   if(!uid)continue;
   energy[id][uid]=p.currentStamina;
   if(p.yellowCards)cards[id][uid]='yellow';
  }
  for(const p of game.state.rules?.sentOff||[]){
   if(p.side!==side)continue;
   const num=p.number??p.num;
   const uid=p.entityId||rosterMap[side][num];
   if(!uid)continue;
   energy[id][uid]=p.currentStamina;
   const yc=p.discipline?.yellowCards||0;
   cards[id][uid]=p.reason==='两黄变红'||yc>=2?'secondYellow':yc===1?'yellowAndRed':'red';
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
