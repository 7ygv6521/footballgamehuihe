import {PITCH_COLS,PITCH_ROWS} from '../config/pitch.default.js';
const MID_ROW=(PITCH_ROWS-1)/2;
// Shape movement protects the next action; it never grants another tackle.
const distance=(a,b)=>Math.max(Math.abs(a.col-b.col),Math.abs(a.row-b.row));
const depth=(c,side)=>side===0?c.col:PITCH_COLS-1-c.col;

export function carriedIntoOwnBox(ball,side){
 return depth(ball,side)<=3&&Math.abs(ball.row-MID_ROW)<=3;
}

export function boxCoverage(positions,ball,side){
 const ballDepth=depth(ball,side),defenders=[...positions.values()];
 const near=defenders.filter(d=>distance(d,ball)<=2&&depth(d,side)<=ballDepth+1).length;
 const corridor=defenders.filter(d=>{
  const dDepth=depth(d,side);
  if(dDepth>=ballDepth||dDepth<0)return false;
  const row=MID_ROW+(ball.row-MID_ROW)*dDepth/Math.max(1,ballDepth);
  return Math.abs(d.row-row)<=1;
 }).length;
 const closest=defenders.length?Math.min(...defenders.map(d=>distance(d,ball))):5;
 return {near,corridor,closest,depth:ballDepth};
}

export function boxCoveragePenalty(positions,ball,side){
 const c=boxCoverage(positions,ball,side),central=Math.abs(ball.row-MID_ROW)<=2;
 return (c.near===0?78:c.near===1&&central?27:0)
  +Math.min(4,c.closest)*9
  +(c.depth>=2&&c.corridor===0?42:0);
}

export function vacatesBoxThreat(before,after){
 if(before.near&&after.near<Math.min(before.near,2))return true;
 return before.depth>=2&&before.corridor>0&&after.corridor===0;
}
