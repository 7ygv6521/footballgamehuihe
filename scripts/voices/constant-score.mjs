import {book,readDate} from '../../src/game/competition/chapters.js';
import {draw,direct} from '../../src/game/competition/director-events.js';
import assert from 'node:assert/strict';
function repeat(n,scenario,span=10){
const summary=[],empty=[];
const players=Array.from({length:18},(_,i)=>'p'+i);
for(let seed=0;seed<n;seed++){
const b=book(); const F={y:1,team:0,coach:'boss',assistant:'assistant',chair:'chair',fan:'fan',doctor:'doctor',seed,
squad:Object.fromEntries(players.map((i,t)=>[i,[0,t===0||t===15?0:t<6?1:t<10?2:3,24]])),jobs:{assistant:'助教',chair:'董事长',fan:'球迷代表',doctor:'医生'},
people:Object.fromEntries([...players,'boss','assistant','chair','fan','doctor'].map(i=>[i,{name:i,aim:0,firm:0,care:0,duty:0,direct:0}])),drafts:[],
acts:[],rel:()=>0,names:Object.fromEntries(players.map(i=>[i,i])),clubs:['A','B']};
let id=0;
for(F.y=1;F.y<=span;F.y++){
let count=0;
for(let r=1;r<=18;r++){
const score=scenario==='tie'?[0,0]:scenario==='lose'?[0,2]:[1,0];
const m={us:players.slice(0,11).map((a,k)=>[a,k===10?score[0]:0,0]),g:score,them:[],op:1,kind:'league',r,date:r*6};
const e=readDate(b,F,m);
if(e?.choices){count++;direct(b,{...e,options:e.choices},Math.floor(draw(seed+'t'+id)*2),++id);}
else if(!e&&b.stagecraft.calendar.days.includes(r))empty.push([seed,F.y,r]);
}
summary.push(count)
}
}

 assert.equal(summary.length,span*n);
 assert(Math.min(...summary)>=6);
 assert.deepEqual(empty,[]);
 console.log('STRESS',scenario,summary.length,Math.min(...summary),Math.max(...summary));
}
for(const scenario of ['tie','lose','win'])repeat(15,scenario);
