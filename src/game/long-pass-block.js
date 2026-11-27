import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
import {CONTACT_CONFIG} from './config/contact.default.js';
const cell=p=>({col:Math.floor(p.x/PITCH_CW),row:Math.floor(p.y/(80.3636363636364/PITCH_ROWS))});
export function earlyLongPassBlockApplies({type,side,winnerSide,start,target,point,phase='flight',deliveryKind,clearanceKind},params=CONTACT_CONFIG.earlyLongPassBlock){
 if(type!=='pass'||side===winnerSide||phase!=='flight')return false;
 const a=cell(start),b=cell(point),near=Math.max(Math.abs(a.col-b.col),Math.abs(a.row-b.row))<=params.maxOriginCellDistance;
 return near&&(Math.hypot(target.x-start.x,target.y-start.y)>=params.longDistance||deliveryKind==='long-pass'||clearanceKind==='long');
}
export function longPassBlockLanding(point,direction,rangeRoll,params=CONTACT_CONFIG.earlyLongPassBlock){
 const angle=Math.round(Math.atan2(direction.y,direction.x)/(Math.PI/4))*Math.PI/4,dx=Math.round(Math.cos(angle)),dy=Math.round(Math.sin(angle)),c=cell(point),steps=rangeRoll<params.shortBounceShare?params.shortBounceCells:params.longBounceCells;
 // Do not clip: a real rebound may cross a touchline or goal line.
 return {steps,direction:{x:dx,y:dy},target:{x:(c.col+dx*steps+.5)*PITCH_CW,y:(c.row+dy*steps+.5)*80.3636363636364/PITCH_ROWS,z:0}};
}
