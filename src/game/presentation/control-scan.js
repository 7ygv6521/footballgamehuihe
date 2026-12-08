import {controlScanWeight} from '../../animation-atomic/control-scan.js';
import {PITCH, PITCH_CW, PITCH_CH} from '../config/pitch.default.js';

const eligibility = new WeakMap();
function hasRoom(player, teams) {
 const col = Math.floor(player.x/PITCH_CW), row = Math.floor(player.y/PITCH_CH);
 const dir = player.side === 0 ? 1 : -1;
 let coveringDefender = false;
 for (const opponent of teams[1-player.side]) {
  if (Math.abs(Math.floor(opponent.x/PITCH_CW)-col)<=1 && Math.abs(Math.floor(opponent.y/PITCH_CH)-row)<=1) return false;
  if (!opponent.role?.includes('门将') && dir*(opponent.x-player.x)>=0) coveringDefender=true;
 }
 const advanced = dir*(player.x-PITCH.width/2)>PITCH.width/6;
 if (advanced && !coveringDefender) return false;
 return teams[player.side].some(p=>p!==player && Math.hypot(p.x-player.x,p.y-player.y)<=4*PITCH_CW);
}

// Called only by the canvas renderer, using visible positions at control.
// The clock, ball, tactical choice and worker snapshot are never modified.
export function matchControlScan(event, player, time, teams) {
 if (!event || player.role?.includes('门将') || event.result?.restart || event.v434Preparation ||
     event.v445Static || event.rules?.verdict || event.contact || event.chainShot ||
     event.v500PlannedSkill || event.v500ComboPart===2 || event.decision?.chainIntent || event.specialMoves?.length || event.trace?.routine ||
     event.result?.wallPhase || event.result?.followup || event.result?.feint || event.result?.aerial) return 0;
 let start, end=event.flowHandoff?.at??event.duration;
 if (event.type==='pass' && event.v437Collection?.owner===player && event.side===player.side) {
  start=event.v437Collection.touchAt;
 } else if (event.type==='carry' && event.actor===player && event.motion?.initialCarrier===player) {
  start=0;
 } else if (event.type==='pass' && event.actor===player && !event.result?.clearanceKind) {
  start=0;end=event.releaseTime;
 } else return 0;
 const weight=controlScanWeight(time-start,end-start);
 if (!weight) return 0;
 let seen=eligibility.get(event);
 if (!seen) {seen=new Map();eligibility.set(event,seen);}
 if (!seen.has(player)) seen.set(player,hasRoom(player,teams));
 return seen.get(player)?weight:0;
}
