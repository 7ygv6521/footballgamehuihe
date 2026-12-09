import assert from 'node:assert/strict';
import {simulate} from '../src/set-piece-lab/simulate.js';
const faults=[],counts={};
for(const key of ['goal_kick','keeper_hold','cornerNormal','cornerLate','freeDeep','freeCentral','freeWide','penalty']){
 const sum=counts[key]={n:0,secured:0,immediate:0,interceptions:0,scriptedFollowers:0,minimumGap:999};
 for(let i=0;i<(key==='goal_kick'||key==='keeper_hold'||key==='cornerNormal'||key==='freeDeep'?160:48);i++){
  const seed=Math.imul(i+1,2654435761)>>>0,r=simulate(key,seed),c=r.clips.find(v=>!v.prep),p=r.clips[0],first=c.frames[0];
  sum.n++;
  const error=(what)=>{if(faults.length<32)faults.push({key,seed,what});};
  if(c.secureOutlet){
   if(key==='goal_kick'||key==='keeper_hold'){const third=r.pitch[0]/3;const danger=r.players.some((p,j)=>p.side!==r.side&&(r.side===0?first[3+2*j]:r.pitch[0]-first[3+2*j])<third-.03);if(danger)error('opponent inside defensive third');}
   sum.secured++;
   if(c.outcome!=='complete'||c.receiver!==c.winner)error('short: '+[c.outcome,c.receiver,c.winner]);
  }
  if(c.outcome==='intercept'||c.outcome==='loose'&&c.impact){if(c.outcome==='intercept')sum.interceptions++;let gap=c.impact?Math.hypot(c.impact.x-first[0],c.impact.y-first[1]):999;
   if(gap<6&&['freeDeep','goal_kick','cornerNormal','cornerLate'].includes(key)){sum.immediate++;error('intercept/block at '+gap);}
  }
  if(key.startsWith('free')){
   const f=p.frames.at(-1),occupied=new Set();let gap=Infinity;
   const cells=r.players.map((_,j)=>[f[3+j*2],f[4+j*2]]);
   for(const [x,y] of cells)occupied.add(Math.min(20,Math.floor(x*21/r.pitch[0]))+','+Math.min(12,Math.floor(y*13/r.pitch[1])));
   for(let j=0;j<cells.length;j++)for(let k=0;k<j;k++)gap=Math.min(gap,Math.hypot(cells[j][0]-cells[k][0],cells[j][1]-cells[k][1]));
   sum.minimumGap=Math.min(sum.minimumGap,gap);
   if(occupied.size!==22||gap<3.35)error('position '+occupied.size+' gap '+gap);
  }
  if(key==='penalty'){
   sum.scriptedFollowers+=c.shotFollowers;
   if(c.shotFollowers||p.tasks?.some(([,task])=>task==='等待补射'||task==='等待解围'))error('penalty reserved a rebound runner');
   if(c.parried&&!r.controller&&r.clips.length===2&&!['out','goal'].includes(r.result))error('live rebound did not resume');
  }
 }
 console.log('AUDIT',key,JSON.stringify(sum));
}
for(const key of ['goal_kick','keeper_hold','cornerNormal','freeDeep'])assert.ok(counts[key].secured>0,'no safe option sampled: '+key);
console.log('FAILURES',JSON.stringify(faults));assert.equal(faults.length,0);assert.equal(counts.penalty.scriptedFollowers,0);
