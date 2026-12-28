import {play} from './full-match.mjs';
import {createHash} from 'node:crypto';
import {writeFileSync,mkdirSync} from 'node:fs';
const original=Math.random, digest=m=>createHash('sha256').update(JSON.stringify(m.events.map(a=>[a.round,a.type,a.actor,a.next,a.ball,a.scoreAfter]))).digest('hex').slice(0,18)
mkdirSync('review',{recursive:true})
for(let i=0;i<16;i++){
 const seed=101+i,start=performance.now(),full=play(seed),fast=i===0?play(seed,false):null;
 Math.random=original;
 const types={},shots=[];
 for(const [j,a] of full.events.entries()){
  types[a.type]=(types[a.type]||0)+1;
  if(a.type==='shoot'){
   const v=full.events[j+2];shots.push([a.index,a.actor,a.target,a.ball,a.height,a.next,a.scoreAfter[a.side]>a.score[a.side],Object.keys(a.squad).length,full.events[j+1]?.type,v?.type,v?.next])
  }
 }
 console.log('MATCH',seed,full.phase,full.halves,full.round,full.events.length,full.score.join('-'),Math.round(performance.now()-start),JSON.stringify(types),digest(full),fast?digest(fast):'-')
 console.log('SHOTS',seed,JSON.stringify(shots))
 if(i<2)writeFileSync('review/m'+seed+'.json',JSON.stringify(full.events.map(({samples,curve,squad,...a})=>({...a,path:a.path?.type}))))
}
