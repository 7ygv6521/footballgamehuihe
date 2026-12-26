// Explicit roster skills, shared symmetrically by both teams. They affect
// active-slot accounting only; neither the first nor following verdict is
// made more likely to succeed.
export const COMBINATION_SKILLS=Object.freeze({
  2:['defence_follow'],3:['defence_follow'],
  7:['receive_follow','escape_follow'],
  9:['receive_finish','dribble_follow'],
  10:['receive_finish','dribble_follow']
});
export const COMBINATION_SKILL_LABELS=Object.freeze({
  defence_follow:'夺球后接续',receive_follow:'接球后接续',
  escape_follow:'摆脱后接续',receive_finish:'接球射门／续攻',
  dribble_follow:'过人后接续'
});
export const combinationSkills=player=>Array.isArray(player?.combinationSkills)?player.combinationSkills:(COMBINATION_SKILLS[player?.num]||[]);

export function eligibleCombinationSkill(event,owner,round){
 if(!event||!owner||event.v500ComboPart||owner.v500ComboRound===round||event.rules?.verdict||event.result?.restart)return null;
 const skills=combinationSkills(owner),result=event.result||{};
 if(event.type==='pass'&&result.outcome==='complete'&&owner.side===event.side&&owner!==event.actor){
  if(skills.includes('receive_finish'))return 'receive_finish';
  if(skills.includes('receive_follow'))return 'receive_follow';
 }
 if(event.type==='carry'&&result.outcome==='kept'&&owner===event.actor&&result.contactOccurred){
  if(result.moveIntent==='dribble'&&skills.includes('dribble_follow'))return 'dribble_follow';
  if(skills.includes('escape_follow'))return 'escape_follow';
 }
 if(owner.side!==event.side&&skills.includes('defence_follow')&&(
  event.type==='pass'&&result.outcome==='intercept'||
  event.type==='carry'&&result.outcome==='tackled'||
  ['tackle','duel'].includes(event.type)&&result.outcome==='won'))return 'defence_follow';
 return null;
}
