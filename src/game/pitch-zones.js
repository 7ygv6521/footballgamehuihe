import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
// Physical penalty/goal areas retain their 105×68-world bounds when the grid is refined.
// widthCells/depthCells below document the legacy 15×9 reference, not the preview grid.
export function gridPenaltyBox(side) {
  if(side!==0&&side!==1)throw new RangeError('Invalid team side');
  const depth=21, yMin=40.1818181818182-68*5/18, yMax=40.1818181818182+68*5/18;
  return {xMin:side===0?0:116.052631578947-depth,xMax:side===0?depth:116.052631578947,yMin,yMax,widthCells:5,depthCells:3};
}
export function inGridPenaltyArea(side,point) {
  if((side!==0&&side!==1)||!point||!Number.isFinite(point.x)||!Number.isFinite(point.y))return false;
  const b=gridPenaltyBox(side);
  return point.x>=b.xMin&&point.x<=b.xMax&&point.y>=b.yMin&&point.y<=b.yMax;
}
export function gridGoalArea(side){
 if(side!==0&&side!==1)throw new RangeError('Invalid team side');
 return {xMin:side===0?0:109.052631578947,xMax:side===0?7:116.052631578947,yMin:40.1818181818182-68/6,yMax:40.1818181818182+68/6,widthCells:3,depthCells:1};
}
export function inGridGoalArea(side,point){
 if((side!==0&&side!==1)||!point||!Number.isFinite(point.x)||!Number.isFinite(point.y))return false;
 const b=gridGoalArea(side);return point.x>=b.xMin&&point.x<=b.xMax&&point.y>=b.yMin&&point.y<=b.yMax;
}
export function penaltySpot(side){
 if(side!==0&&side!==1)throw new RangeError('Invalid team side');
 return {x:side===0?11:105.052631578947,y:40.1818181818182};
}

// Ordinary passes and aerial lay-offs share the same attacking-box legality.
export function allowsAttackingPass(side,start,target,{cutback=false}={}){
 const dir=side===0?1:-1,backward=dir*(Math.floor(target.x/PITCH_CW)-Math.floor(start.x/PITCH_CW))<0;
 if(!inGridPenaltyArea(1-side,start)||!backward)return true;
 const depth=side===0?116.052631578947-start.x:start.x,receiverDepth=side===0?116.052631578947-target.x:target.x,retreat=dir*(target.x-start.x);
 return cutback&&depth<=14&&Math.abs(start.y-40.1818181818182)>=11&&retreat<0&&retreat>=-21&&receiverDepth<=31.5&&Math.abs(target.y-40.1818181818182)<Math.abs(start.y-40.1818181818182)&&Math.hypot(target.x-start.x,target.y-start.y)<=28;
}
