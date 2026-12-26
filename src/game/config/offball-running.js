// V5.2 trial roster. Attacking run skill: one independent off-ball run per
// player and scoring round without spending an additional shared active slot.
export const RUN_SKILL_NUMBERS=Object.freeze([7,9,10]);
export const hasOffballRunSkill=player=>typeof player?.offballRunSkill==='boolean'?player.offballRunSkill:RUN_SKILL_NUMBERS.includes(player?.num);
export const DEFENSIVE_RUN_SLOTS=2;
export const DEFENSIVE_BURST_NUMBERS=Object.freeze([2,3]);
export const hasDefensiveBurstSkill=player=>typeof player?.defensiveBurstSkill==='boolean'?player.defensiveBurstSkill:DEFENSIVE_BURST_NUMBERS.includes(player?.num);

export function paidRunAvailable({completedSlots,slotsPerRound,comboPlanned=false,aerialPlanned=false,deadBall=false}){
 return !comboPlanned&&!aerialPlanned&&!deadBall&&completedSlots+2<=slotsPerRound;
}

const RUN_PRIORITY={FORWARD_RUN:8,SUPPORT:7,SUPPORT_WIDE:7,COUNTER:7,APPROACH:7,CUT_LANE:6,MARK:5,COVER:5,REST_DEFENCE:4,SHAPE:1};
const best=rows=>rows.sort((a,b)=>(RUN_PRIORITY[b.kind]||2)-(RUN_PRIORITY[a.kind]||2)||b.targetGap-a.targetGap||a.id.localeCompare(b.id))[0]?.id||null;
export const choosePaidRunner=(candidates,attackSide)=>best(candidates.filter(c=>c.side===attackSide&&c.mayMove&&!c.hasSkill));
export const chooseSkilledRunners=candidates=>[0,1].map(side=>best(candidates.filter(c=>c.side===side&&c.mayMove&&c.hasSkill&&!c.skillUsed))).filter(Boolean);

// A formation's wide outlet may make one lateral grid step during an
// established possession. Selection uses only positions and duties known at
// the start of the action; the eventual pass or duel result is not predicted.
export function chooseWidthRunners(candidates,attackSide,occupiedFlanks,excludedIds=[]){
 const excluded=new Set(excludedIds),selected=[];
 for(const flank of [0,1]){
  if(occupiedFlanks[flank])continue;
  const runner=candidates.filter(c=>c.side===attackSide&&c.kind==='SUPPORT_WIDE'&&c.widthFlank===flank&&c.mayMove&&!excluded.has(c.id)).sort((a,b)=>a.targetGap-b.targetGap||a.id.localeCompare(b.id))[0];
  if(runner)selected.push(runner.id);
 }
 return selected;
}

// A defensive run is a positional response to a nearby attacker, never a
// second tackle roll. Both ordinary and burst runs draw from one team budget.
export function chooseDefensiveRunners(candidates,{defendingSide,remaining,burstUsed=false,maxThreatDistance=2}){
 const eligible=candidates.filter(c=>c.side===defendingSide&&c.mayMove&&c.threatDistance>=1&&c.threatDistance<=maxThreatDistance&&['APPROACH','MARK','COVER','CUT_LANE','REST_DEFENCE','SHAPE','PRESS'].includes(c.kind));
 const ranked=[...eligible].sort((a,b)=>{
  const aBurst=!burstUsed&&a.burstSkill&&a.threatDistance===2&&a.targetThreatDistance<=2&&a.kind!=='SHAPE';
  const bBurst=!burstUsed&&b.burstSkill&&b.threatDistance===2&&b.targetThreatDistance<=2&&b.kind!=='SHAPE';
  return Number(bBurst)-Number(aBurst)||(RUN_PRIORITY[b.kind]||2)-(RUN_PRIORITY[a.kind]||2)||a.threatDistance-b.threatDistance||b.targetGap-a.targetGap||a.id.localeCompare(b.id);
 });
 const selected=[];let burst=burstUsed;
 for(const row of ranked){if(selected.length>=remaining)break;const special=!burst&&row.burstSkill&&row.threatDistance===2&&row.targetThreatDistance<=2&&row.kind!=='SHAPE';selected.push({id:row.id,kind:special?'burst':'team'});if(special)burst=true;}
 return selected;
}
