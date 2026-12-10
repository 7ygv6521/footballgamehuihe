import {KEEPER_SAVE_SPEED} from './config/keeper-save-speed.js';

// Pitch metres and elapsed ball-flight seconds. The keeper's planned run is already in root.
const handReach=1.0;
const maxDive=2.5;
const diveSpeed=7*KEEPER_SAVE_SPEED;
export function keeperTouchAt(root,ball,flightSeconds){
 if(!root||!ball||flightSeconds<0||!Number.isFinite(flightSeconds))return null;
 if(![root.x,root.y,ball.x,ball.y,ball.z??0].every(Number.isFinite)||(ball.z??0)>2.2)return null;
 const dx=ball.x-root.x,dy=ball.y-root.y,d=Math.hypot(dx,dy);
 const extension=Math.max(0,d-handReach);
 if(extension>Math.min(maxDive,diveSpeed*flightSeconds)+1e-7)return null;
 const q=d>0?extension/d:0;
 return {x:root.x+dx*q,y:root.y+dy*q};
}
