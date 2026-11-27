import {TACTICAL_POLICY} from './config/tactical-policy.default.js';
import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const snap=p=>({x:(clamp(Math.floor(p.x/PITCH_CW),0,PITCH_COLS-1)+.5)*PITCH_CW,y:(clamp(Math.floor(p.y/PITCH_CH),0,PITCH_ROWS-1)+.5)*PITCH_CH});
export function tacticalDefenceLine(base,ballOwnDepth,coach,emergency=false){
 const n=TACTICAL_POLICY.organization.defence[coach?.order],strength=coach?.strength||0;
 if(!n||!strength||emergency)return base;
 return base+strength*(clamp(ballOwnDepth-n.gap,n.min,n.max)-base);
}
export function tacticalSlotBonus(player,slot,transition=false){
 const c=player.coachResponse;if(!c?.strength)return 0;
 const n=TACTICAL_POLICY.organization.slotPriority[c.order]||{},purpose=slot.purpose.startsWith('attack-mark-')?'attack-mark':slot.purpose;
 let bonus=n[purpose]||0;
 if(c.order==='counter'&&transition&&['forward-development','depth-outlet'].includes(purpose))bonus+=20;
 return c.strength*bonus;
}
// Candidate arrangements only: no player has made a decision, spent steps or rolled again.
export function attackingArrangements(scene,actor){
 const dir=actor.side===0?1:-1,ball=actor,proposals=[];
 for(const p of scene.players.filter(p=>p.side===actor.side&&p.id!==actor.id&&!p.keeper)){
  const c=scene.coachResponses?.[p.id]||p.coachResponse;if(!c?.strength)continue;
  const role=/锋/.test(p.role)?'forward':/中场|前腰|后腰|前卫/.test(p.role)?'midfield':'defender';
  const lane=c.focus==='right'?(p.side===0?61.4545454545455:18.9090909090909):c.focus==='left'?(p.side===0?18.9090909090909:61.4545454545455):ball.y>=40.1818181818182?62.6363636363636:17.7272727272727;
  let target,purpose;
  if(c.order==='possession'&&role!=='defender'){
   const dx=role==='forward'?PITCH_CW:0,dy=p.y>=ball.y?PITCH_CH*2:-PITCH_CH*2;
   target={x:ball.x+dir*dx,y:ball.y+dy};purpose='passing-connection';
  }else if(c.order==='wing'&&role!=='defender'){
   const wide=Math.abs(p.y-40.1818181818182)>15;
   target=wide?{x:p.x+dir*PITCH_CW*2,y:lane}:{x:ball.x+dir*PITCH_CW,y:lane+(lane>40.1818181818182?-PITCH_CH:PITCH_CH)};
   purpose=wide?'wide-overlap':'inside-wing-connection';
  }else if((c.order==='attack'||c.order==='counter'&&scene.justWonPossession)&&role!=='defender'){
   target={x:p.x+dir*PITCH_CW*2,y:p.y};purpose='attack-space';
  }else continue;
  target=snap(target);
  if(D(p,target)<PITCH_CW*.5||Math.max(Math.abs(target.x-p.x)/PITCH_CW,Math.abs(target.y-p.y)/PITCH_CH)>4.01)continue;
  proposals.push({playerId:p.id,target,purpose,strength:c.strength,unconfirmed:true});
 }
 return proposals;
}
export function plannedConnectionValue(scene,actor,candidate,proposals){
 const strength=scene.coachResponses?.[actor.id]?.strength||0;
 if(!strength||candidate.type!=='pass'||candidate.clearanceKind)return {bonus:0,available:0};
 const side=actor.side,opponents=scene.players.filter(p=>p.side!==side),target=candidate.target;
 const usable=proposals.filter(p=>p.playerId!==candidate.receiverId&&D(target,p.target)>=6&&D(target,p.target)<=23).filter(p=>{
  const dx=p.target.x-target.x,dy=p.target.y-target.y,dd=dx*dx+dy*dy;
  return !opponents.some(q=>{const t=((q.x-target.x)*dx+(q.y-target.y)*dy)/dd;return t>.05&&t<.95&&D(q,{x:target.x+t*dx,y:target.y+t*dy})<3;});
 });
 const style=scene.coachResponses[actor.id].order,scale=style==='possession'?1:style==='wing'?.6:.25;
 return {bonus:Math.min(TACTICAL_POLICY.organization.maximumConnectionBonus,usable.length*TACTICAL_POLICY.organization.connectionBonus)*strength*scale,available:usable.length,unconfirmed:true,completionGuaranteed:false};
}
export function counterOpportunity(history,players,actor){
 const side=actor.side,ownName=side===0?'我方':'对手',otherName=side===0?'对手':'我方';let age=null;
 for(let i=history.length-1;i>=Math.max(0,history.length-4);i--){
  const h=history[i],epoch=h.possessionEpoch,after=epoch?.owner||h.actionOutcomeState?.ball?.carrier||h.ballStateAfter?.carrier,before=h.ballStateBefore?.carrier;
  if(after?.startsWith(otherName))break;
  if(epoch?.changed&&epoch.toSide===side&&epoch.fromSide===1-side||after?.startsWith(ownName)&&before?.startsWith(otherName)){age=history.length-1-i;break;}
 }
 const dir=side===0?1:-1,opponents=players.filter(p=>p.side!==side&&!p.keeper),goalSide=opponents.filter(p=>dir*(p.x-actor.x)>0),depth=side===0?actor.x:116.052631578947-actor.x;
 const unorganised=goalSide.length<=5||opponents.filter(p=>dir*(p.x-actor.x)<-7).length>=3;
 return {active:age!==null&&age<=2&&unorganised&&depth<91,ageSlots:age,opponentsGoalSide:goalSide.length,unorganised,source:'actual possession boundary plus current geometry; no future outcome'};
}
