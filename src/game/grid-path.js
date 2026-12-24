import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
// Shared geometry only. Lexicographic cost: cells, actual distance, turns.
const DIRS=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
export const cellKey=c=>c.col+','+c.row;
export function reachableGridPaths(start,occupied,budget,options){
 return search(start,occupied,budget,null,options);
}
function search(start,occupied,budget,goal,{cols=PITCH_COLS,rows=PITCH_ROWS,cellWidth=PITCH_CW,cellHeight=80.3636363636364/PITCH_ROWS}={}){
 const limit=Math.max(0,Math.floor(budget)),total=cols*rows,occ=new Uint8Array(total);
 if(occupied?.size){for(const k of occupied){const comma=k.indexOf(',');if(comma>0){const c=+k.slice(0,comma),r=+k.slice(comma+1);if(c>=0&&c<cols&&r>=0&&r<rows)occ[c*rows+r]=1;}}}
 const diag=Math.hypot(cellWidth,cellHeight),stepDist=[cellWidth,cellWidth,cellHeight,cellHeight,diag,diag,diag,diag];
 const bestArr=new Array(total),visited=[],buckets=Array.from({length:limit+1},()=>[]);
 let seq=0;
 const compare=(a,b)=>a.steps-b.steps||a.distance-b.distance||a.turns-b.turns;
 const bucketSort=(a,b)=>a.distance-b.distance||a.turns-b.turns||a.seq-b.seq;
 buckets[0].push({col:start.col,row:start.row,prev:null,steps:0,distance:0,turns:0,dc:0,dr:0,seq:seq++});
 for(let s=0;s<=limit;s++){
  const layer=buckets[s];if(!layer.length)continue;
  if(layer.length>1)layer.sort(bucketSort);
  for(let i=0;i<layer.length;i++){
   const a=layer[i],idx=a.col*rows+a.row,prior=bestArr[idx];
   if(prior&&compare(prior,a)<=0)continue;
   if(!prior)visited.push(idx);
   bestArr[idx]=a;
   if(goal&&a.col===goal.col&&a.row===goal.row){
    const path=new Array(s+1);let node=a;
    for(let i=s;i>0;i--){path[i]={col:node.col,row:node.row};node=node.prev}
    path[0]=start;return path;
   }
   if(s>=limit)continue;
   const nextBucket=buckets[s+1];
   for(let d=0;d<8;d++){
    const [dc,dr]=DIRS[d],nc=a.col+dc,nr=a.row+dr;
    if(nc<0||nc>=cols||nr<0||nr>=rows)continue;
    const nIdx=nc*rows+nr;if(occ[nIdx])continue;
    if(dc&&dr&&occ[nc*rows+a.row]&&occ[a.col*rows+nr])continue;
    const row={col:nc,row:nr,prev:a,steps:s+1,distance:a.distance+stepDist[d],turns:a.turns+(s&&(dc!==a.dc||dr!==a.dr)?1:0),dc,dr,seq:seq++};
    const old=bestArr[nIdx];
    if(!old||compare(row,old)<0)nextBucket.push(row);
   }
  }
 }
 if(goal)return null;
 const best=new Map();
 for(let vi=0;vi<visited.length;vi++){
  const n=bestArr[visited[vi]];
  const path=new Array(n.steps+1);let cur=n;
  for(let k=n.steps;k>=0;k--){path[k]=cur.steps===0?start:{col:cur.col,row:cur.row};cur=cur.prev;}
  const cell=n.steps===0?start:path[n.steps];
  best.set(n.col+','+n.row,{cell,path,steps:n.steps,distance:n.distance,turns:n.turns,dc:n.dc,dr:n.dr});
 }
 return best;
}
export function shortestGridPath(start,target,occupied,budget,options={}){
 const limit=Math.max(0,Math.floor(budget));
 if(Math.max(Math.abs(start.col-target.col),Math.abs(start.row-target.row))>limit)return null;
 const cols=options.cols??PITCH_COLS,rows=options.rows??PITCH_ROWS;
 if(target.col<0||target.col>=cols||target.row<0||target.row>=rows)return null;
 const tk=cellKey(target);
 if(tk!==cellKey(start)&&occupied?.has(tk))return null;
 if(start.col===target.col&&start.row===target.row)return [start];
 return search(start,occupied,limit,target,options);
}

