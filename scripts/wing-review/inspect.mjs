import {PITCH_CH as H,PITCH_CW as W} from '../../src/game/config/pitch.default.js';
import {geometryLine} from '../../src/game/decision-model.js';
import {passRangeForRating} from '../../src/game/outlet-policy.js';
const col=p=>Math.floor(p.x/W),row=p=>Math.floor(p.y/H),lane=p=>row(p)<4?0:row(p)>=9?2:1;
const gap=(a,b)=>Math.max(Math.abs(col(a)-col(b)),Math.abs(row(a)-row(b)));
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const point=p=>({x:p.x,y:p.y});
export function isCase(e){
 const r=e.result||{},sel=e.decision?.selected||{};
 return e.side===0&&e.type==='pass'&&e.start.x>=14*W&&lane(e.start)!==1&&!r.restart&&!e.v434Preparation&&!e.v513FormationReset&&!r.clearanceKind&&!sel.clearanceKind&&r.outletIntent!=='clearance'&&sel.outletIntent!=='clearance';
}
export function inspect(e,game,seed,step){
 const d=e.decision||{},sel=d.selected||{},r=e.result,start=e.start,s=d.scene;
 const cross=sel.tacticalIntent==='cross'||r.tacticalIntent==='cross'||sel.deliveryKind==='cross';
 const end=sel.target||r.requestedTarget||e.target;
 const out={seed,step,round:game.state.round,actor:e.actor.num,role:e.actor.role,start:point(start),end:point(end),cross,inward:lane(end)===1,chosenSide:lane(end)===lane(start),outcome:r.outcome};
 if(!s||!s.players)return {...out,unknown:true};
 const actor=s.players.find(p=>p.id===s.actorId),op=s.players.filter(p=>p.side===1),mates=s.players.filter(p=>p.side===0&&p.id!==s.actorId&&!p.keeper);
 const off=Math.max(actor.x,op.map(p=>p.x).sort((a,b)=>b-a)[1],10.5*W)+.01;
 const range=passRangeForRating(actor.passing,{keeper:actor.keeper}),side=lane(start);
 const options=(d.candidates||[]).filter(c=>c.type==='pass'&&!c.clearanceKind&&c.receiverId);
 const chosen=(d.candidates||[]).find(c=>c.id===sel.candidateId);
 const probs=d.choiceTrace?.categories?.find(c=>c.category==='pass')?.options||[];
 const prob=c=>probs.find(q=>q.id===c?.id)?.probability??null;
 const mini=c=>c&&({id:c.id,receiver:c.receiverId,score:c.score,prob:prob(c),type:c.mode,target:point(c.target),delivery:c.tacticalIntent||c.deliveryKind||null,base:c.breakdown?.utilityBeforeContext,context:c.breakdown?.contextAdjustment});
 const atSide=mates.filter(p=>lane(p)===side);
 function checks(t,k){
  return lane(t)===side&&gap(actor,t)<=k&&dist(actor,t)>=2&&dist(actor,t)<=range+.01&&
   !op.some(o=>gap(o,t)<=1)&&!geometryLine(actor,t,op,2).length;
 }
 function shortList(k){
  const feet=atSide.filter(p=>gap(actor,p)<=k&&p.x<=off&&checks(p,k));
  const legal=options.filter(c=>!c.loft&&checks(c.target,k)&&mates.some(p=>p.id===c.receiverId&&p.x<=off&&
    (c.mode==='feet'||c.mode==='space'&&gap(p,c.target)<=2)));
  return {feet,legal};
 }
 const {feet,legal}=shortList(3);
 const near=atSide.filter(p=>gap(actor,p)<=3);
 const choices=legal.sort((a,b)=>b.score-a.score);
 const identified=feet.filter(p=>options.some(c=>c.receiverId===p.id&&c.mode==='feet'&&!c.loft&&dist(p,c.target)<.5));
 const nearest=atSide.slice().sort((a,b)=>dist(actor,a)-dist(actor,b))[0];
 const alternative=choices.find(c=>c.id!==sel.candidateId);
 const back=near.filter(p=>p.x<actor.x-W*.45).map(p=>p.id);
 const sample=(p,t)=>game.samplePlayerMotion(e,p,t)?.point;
 const overtakes=[];
 for(const p of game.teams[0]){
  const id='0-'+p.num,before=s.players.find(z=>z.id===id);if(!before||before.id===s.actorId||before.x>=actor.x||lane(before)!==side)continue;
  const release=sample(p,e.releaseTime),finish=sample(p,e.duration);
  if(finish&&finish.x>actor.x+W*.45&&lane(finish)===side)overtakes.push({id,role:p.role,byRelease:!!release&&release.x>actor.x+W*.45,from:point(before),to:point(finish)});
 }
 return {...out,unknown:false,chosen:mini(chosen),receiver:chosen?.receiverId??null,near:near.length,back:back.length,feet:feet.map(p=>p.id),
  missing:feet.filter(p=>!identified.includes(p)).map(p=>p.id),eligible:choices.length,safeIds:choices.map(c=>c.id),selectedSafe:legal.some(c=>c.id===sel.candidateId),
  best:mini(alternative),bestAny:mini(choices[0]),safe2:shortList(2).legal.length,safe4:shortList(4).legal.length,
  visible:nearest&&{id:nearest.id,role:nearest.role,...point(nearest),gap:gap(actor,nearest),marked:op.some(o=>gap(o,nearest)<=1)},
  frontSupport:near.filter(p=>p.x>actor.x+W*.45).length,players:s.players.map(p=>({id:p.id,role:p.role,...point(p)})),overtakes,
  nCandidates:options.length,sumProb:legal.reduce((n,c)=>n+(prob(c)||0),0),overridden:!!d.choiceTrace&&d.choiceTrace.baseCandidateId!==sel.candidateId};
}
