import assert from 'node:assert/strict';
import {seeded} from '../src/game/competition/world.js';
import {createSeason,table} from '../src/game/competition/season.js';
import {advanceDate,answer} from '../src/game/competition/calendar.js';
import {simulate as old} from '../.old/src/game/competition/simulate.js';
import {simulate} from '../src/game/competition/simulate.js';
import * as path0 from '../.old/src/game/grid-path.js';
import * as path1 from '../src/game/grid-path.js';
import * as ball0 from '../.old/src/game/ball-routes.js';
import * as ball1 from '../src/game/ball-routes.js';
const rand=seeded(709),cell=()=>({col:Math.floor(rand()*21),row:Math.floor(rand()*13)});
for(let i=0;i<2000;i++){
 const a=cell(),b=cell(),blocked=new Set(Array.from({length:22},()=>path0.cellKey(cell()))),budget=Math.floor(rand()*9);
 assert.deepEqual(path1.shortestGridPath(a,b,blocked,budget),path0.shortestGridPath(a,b,blocked,budget));
 const route={from:{x:0,y:0},to:{x:100,y:55},apex:1,table:Array.from({length:10},(_,j)=>({x:rand()*100,y:rand()*60,z:rand()*4,t:j/9}))};
 const p={x:rand()*100,y:rand()*60};
 for(const name of ['closestOnRoute','contactOnRoute'])assert.deepEqual(ball1[name](p,route),ball0[name](p,route));
}
console.log("GEOMETRY PASS");
const s=createSeason(0,seeded(101),null,{seed:650});answer(s,'board','safe');advanceDate(s,table(s));const w=s.weeks[0];
for(let i=0;i<3;i++){
 const k=Number(process.env.BATCH||0)*3+i;
 const pair=[];
 for(const fn of (k%2?[simulate,old]:[old,simulate])){
  Math.random=seeded(62104+k);const start=performance.now(),r=fn(s,w,w.games[k%5]);
  pair[fn===old?0:1]={r,ms:Math.round(performance.now()-start)};
 }
 assert.deepEqual(pair[0].r,pair[1].r);
 console.log('SAME PASS',k,pair[0].ms,pair[1].ms);
}