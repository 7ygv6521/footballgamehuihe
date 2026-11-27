import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
// Shared geometry only. Lexicographic cost: cells, actual distance, turns.
export const cellKey=c=>c.col+','+c.row;
export function reachableGridPaths(start,occupied,budget,{cols=PITCH_COLS,rows=PITCH_ROWS,cellWidth=PITCH_CW,cellHeight=80.3636363636364/PITCH_ROWS}={}){
 const key=cellKey,limit=Math.max(0,Math.floor(budget)),queue=[{cell:start,path:[start],steps:0,distance:0,turns:0,dc:0,dr:0}],best=new Map(),compare=(a,b)=>a.steps-b.steps||a.distance-b.distance||a.turns-b.turns;
 while(queue.length){queue.sort(compare);const a=queue.shift(),k=key(a.cell),prior=best.get(k);if(prior&&compare(prior,a)<=0)continue;best.set(k,a);if(a.steps>=limit)continue;
  for(const [dc,dr]of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   const cell={col:a.cell.col+dc,row:a.cell.row+dr},id=key(cell);if(cell.col<0||cell.col>=cols||cell.row<0||cell.row>=rows||occupied.has(id))continue;
   if(dc&&dr&&occupied.has((a.cell.col+dc)+','+a.cell.row)&&occupied.has(a.cell.col+','+(a.cell.row+dr)))continue;
   const row={cell,path:[...a.path,cell],steps:a.steps+1,distance:a.distance+Math.hypot(dc*cellWidth,dr*cellHeight),turns:a.turns+(a.steps&&(dc!==a.dc||dr!==a.dr)?1:0),dc,dr},old=best.get(id);if(!old||compare(row,old)<0)queue.push(row);
  }
 }
 return best;
}
export function shortestGridPath(start,target,occupied,budget,options={}){return reachableGridPaths(start,occupied,budget,options).get(cellKey(target))?.path||null;}
