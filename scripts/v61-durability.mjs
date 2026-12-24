import {Worker,isMainThread,parentPort} from 'node:worker_threads';
import {simulate} from '../src/game/competition/simulate.js';
import {seeded} from '../src/game/competition/world.js';
import {createSeason} from '../src/game/competition/season.js';
import {advanceDate,answer} from '../src/game/competition/calendar.js';
import assert from 'node:assert/strict';
if(!isMainThread){
 parentPort.on('message',i=>{
  Math.random=seeded(942535+i);
  const s=createSeason(i%10,Math.random,null,{seed:552+i,mode:'random'});
  answer(s,'board','safe');advanceDate(s,[]);
  const w=s.weeks[0],f=w.games[i%5];
  const r=simulate(s,w,f);
  assert.equal(r.report.goals.length,r.home+r.away);
  const ordinary=r.report.goals.filter(x=>x[5]==='goal').length;
  const players=Object.values(r.appearances).flatMap(team=>Object.values(team));
  assert.equal(players.reduce((n,row)=>n+row[0],0),ordinary);
  for(const goal of r.report.goals)if(goal[5]!=='goal')console.log('SPECIAL',i,JSON.stringify(goal));
  parentPort.postMessage(r.report.goals);
 });
}else{
 const data=[];
 await Promise.all([0,1].map(async index=>{
  const worker=new Worker(new URL(import.meta.url));
  try{
   for(let j=0;j<1;j++){
    const goals=await new Promise((resolve,reject)=>{
     worker.once('error',reject);worker.once('message',resolve);worker.postMessage(index?41:0);
    });
    const deflection=goals.find(x=>x[0]===(index?55:5));
    assert.equal(deflection[2],index?8:6);assert.equal(deflection[5],'goal');
    console.log('REBOUND REAL PASS',JSON.stringify(deflection));
    data.push(...goals);
   }
  }finally{await worker.terminate()}
 }));
 console.log('ATTRIBUTION REAL PASS',JSON.stringify({matches:2,total:data.length,own:data.filter(r=>r[5]==='own').length,unknown:data.filter(r=>r[5]==='unknown').length}));
}
