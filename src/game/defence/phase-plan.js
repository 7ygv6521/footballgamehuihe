import {DEFENSIVE_PHASE as DEFAULTS} from '../config/defensive-phase.default.js';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ownDepth=(point,side)=>side===0?point.x:116.052631578947-point.x;

// The attacking side is the side that actually controlled the ball when this
// action was confirmed. A loose ball uses the separate neutral duty planner.
export function planDefensivePhase({players,attackingSide,ball,orders,score,round,totalRounds,emergency=false,settings=DEFAULTS}){
 const side=1-attackingSide,depth=ownDepth(ball,side),late=round/Math.max(1,totalRounds)>=settings.lateFraction,margin=(score?.[side]||0)-(score?.[attackingSide]||0),order=orders?.[side]||'possession';
 const defenders=players.filter(p=>p.side===side&&!p.role?.includes('门将'));
 const heard=defenders.length?defenders.reduce((n,p)=>n+clamp(p.coachResponse?.strength||0,0,1),0)/defenders.length:0;
 const danger=emergency||depth<=settings.emergencyDepth?'emergency':depth<=settings.dangerDepth?'high':depth<=settings.highBlockDepth?'medium':'low';
 const leadLate=late&&margin>0,trailLate=late&&margin<0;
 const coachPress=(settings.coachPressure[order]||0)*heard;
 const scorePress=trailLate?settings.scoreLatePressBonus:leadLate?-settings.scoreLateProtectBonus:0;
 const pressurePriority=settings.pressPriorityBase+coachPress+scorePress+(danger==='emergency'?18:danger==='high'?9:0);
 const markPriority=settings.markPriorityBase+(danger==='emergency'?22:danger==='high'?11:0)+(leadLate?7:0);
 const coverPriority=settings.coverPriorityBase+(danger==='emergency'?25:danger==='high'?12:0)+(leadLate?9:0);
 const willingHighPress=order==='attack'&&heard>=.25&&!leadLate&&depth>settings.dangerDepth;
 const pressSlots=willingHighPress?2:1;
 const markSlots=danger==='emergency'||danger==='high'||leadLate?3:2;
 const outletBonus=(settings.coachOutlet[order]||0)*heard;
 const outletCount=danger==='emergency'||danger==='high'?1:clamp(Math.round(settings.normalOutletCount+outletBonus+(trailLate&&depth>settings.highBlockDepth?1:0)),1,settings.maxOutletCount);
 return {version:'v5.12-phase-roles',side,attackingSide,phase:'defend',danger,ballOwnDepth:depth,order,heardStrength:heard,scoreMargin:margin,late,pressSlots,markSlots,outletCount,pressurePriority,markPriority,coverPriority,leadLate,trailLate,protectMinimum:danger==='emergency'?4:danger==='high'?3:2};
}

export function outletCandidates(players,phase,ball,fixedIds=new Set(),settings=DEFAULTS){
 const side=phase.side,depth=p=>ownDepth(p,side),distance=p=>Math.hypot(p.x-ball.x,p.y-ball.y);
 const minimum=phase.danger==='emergency'?settings.emergencyOutletDistance:settings.closeOutletDistance;
 const pool=players.filter(p=>p.side===side&&!p.role?.includes('门将')&&!fixedIds.has(p.id)&&distance(p,ball)>=minimum&&depth(p)>=depth(ball)+7);
 const primary=pool.filter(p=>p.role?.includes('锋')||/前腰|前卫|中场/.test(p.role||''));
 return primary.length?primary:phase.danger==='emergency'?[]:pool;
}
