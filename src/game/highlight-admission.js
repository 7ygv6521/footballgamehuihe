import {FREQUENCY} from './config/highlight-frequency.default.js';
export const ESCAPES=new Set(['C01','C02','C04','C05','C06','C07']);
export function repeatAdmission(state,side,actorId){
 const recent=state.actionHistory.slice(-FREQUENCY.repetition.teamWindow).flatMap(e=>(e.spectacles||[]).filter(s=>s.side===side&&ESCAPES.has(s.id)&&!s.nativeOnly)),same=state.actionHistory.slice(-FREQUENCY.repetition.actorWindow).flatMap(e=>(e.spectacles||[]).filter(s=>s.side===side&&ESCAPES.has(s.id)&&!s.nativeOnly&&s.participants?.includes(actorId)));
 return {teamRecent:recent.length,actorRecent:same.length,factor:1/(1+recent.length*FREQUENCY.repetition.teamCost+same.length*FREQUENCY.repetition.actorCost)};
}
export function isSuppressed(state,event,side){return state.highlightAdmissionSuppression?.event===event&&state.highlightAdmissionSuppression.side===side;}
