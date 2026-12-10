import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
// Intent geometry and phase configuration. No attributes, animation seconds or RNG here.
export const PHASE_CONFIG=Object.freeze({rounds:80,keeper_hold:2,kickoff:1,corner:1,penalty:1,direct_free:1,indirect_free:1,goal_kick:1,throw_in:1});
const cell=p=>({col:Math.max(0,Math.min(PITCH_COLS-1,Math.floor(p.x/PITCH_CW))),row:Math.max(0,Math.min(PITCH_ROWS-1,Math.floor(p.y/(80.3636363636364/PITCH_ROWS))))});
export function neighbouringBall(root,ball){
 if(!root||!ball||ball.x<0||ball.x>116.052631578947||ball.y<0||ball.y>80.3636363636364)return false;
 const a=cell(root),b=cell(ball);return Math.max(Math.abs(a.col-b.col),Math.abs(a.row-b.row))<=1;
}
export function rearOfCarrier(defender,holder,facing){
 const dx=defender.x-holder.x,dy=defender.y-holder.y,d=Math.hypot(dx,dy),f=Math.hypot(facing.x,facing.y);
 // The rear 90-degree sector follows the athlete's movement/facing, in all eight directions.
 return d>.01&&f>.01&&(dx*facing.x+dy*facing.y)/(d*f)<-Math.SQRT1_2+1e-9;
}
// The side cones include a true square challenge, even on a diagonal run.
export function tackleApproach(defender,holder,facing){
 const dx=defender.x-holder.x,dy=defender.y-holder.y;
 const length=Math.hypot(dx,dy)*Math.hypot(facing.x,facing.y);
 if(length<1e-6)return 'front';
 const dot=(dx*facing.x+dy*facing.y)/length;
 if(dot<=-Math.cos(Math.PI/8))return 'rear';
 if(dot<-Math.sin(Math.PI/8))return 'rear-side';
 return 'front';
}
export function approachAttemptChance(sector,preference){
 if(sector==='rear')return Math.min(.15,.05*preference);
 if(sector==='rear-side')return Math.min(.30,.15*preference);
 return 1;
}
export function preparationMoveLegal(point,constraint){
 if(!constraint||!constraint.opponent)return true;
 if(Math.hypot(point.x-constraint.ball.x,point.y-constraint.ball.y)<constraint.minimum-.001)return false;
 if(constraint.kind==='goal_kick'){
  const inside=(constraint.side===0?point.x<=21:point.x>=95.0526315789474)&&point.y>=40.1818181818182-68*5/18&&point.y<=40.1818181818182+68*5/18;
  if(inside)return false;
 }
 return true;
}
