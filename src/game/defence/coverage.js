import {PITCH_COLS,PITCH_ROWS} from '../config/pitch.default.js';
const MID_ROW=(PITCH_ROWS-1)/2;
// Compare a defensive move with the rest of the line, using only the attack
// that has already been declared in this action. This never changes a ball
// verdict or grants a player another movement opportunity.
const distance=(a,b)=>Math.max(Math.abs(a.col-b.col),Math.abs(a.row-b.row));
const depth=(cell,side)=>side===0?cell.col:PITCH_COLS-1-cell.col;
const centrality=cell=>Math.max(0,1-Math.abs(cell.row-MID_ROW)/5);

export function defensiveExposure(defenders,attackers,side){
 let total=0;
 for(const threat of attackers){
  const cell=threat.cell,level=depth(cell,side);
  if(level>11)continue;
  const weight=(level<=5?3:level<=8?2:1)*(0.45+0.55*centrality(cell))*(threat.receiver?1.8:1);
  const near=defenders.some(d=>distance(d,cell)<=1);
  const goalSide=defenders.some(d=>depth(d,side)<level&&distance(d,cell)<=2&&Math.abs(d.row-cell.row)<=1);
  total+=weight*(near?0.08:goalSide?0.28:1);
 }
 // The space immediately in front of goal needs a second defender when one
 // steps toward the ball. It is a cover task, not an automatic interception.
 const front=defenders.filter(d=>depth(d,side)<=5&&Math.abs(d.row-MID_ROW)<=2);
 if(front.length===0)total+=5;
 else if(front.length===1)total+=1.5;
 return total;
}

export function defensiveMoveValue({before,after,attackers,side,intercept=false,challenge=false,target=null}){
 const saved=defensiveExposure(before,attackers,side)-defensiveExposure(after,attackers,side);
 const receiver=attackers.find(a=>a.receiver);
 const reach=receiver&&target?Math.max(0,3-distance(target,receiver.cell)):0;
 return saved*10+(intercept?100:0)+(challenge?100:0)+reach*3;
}
