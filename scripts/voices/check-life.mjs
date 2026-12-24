import {createSeason,table,currentWeek,recordResult} from '../../src/game/competition/season.js';
import {advanceDate,waiting,ban,answer,mine} from '../../src/game/competition/calendar.js';
import {seeded} from '../../src/game/competition/world.js';
import {eligibleXI} from '../../src/game/competition/fixture.js';
import {response,resolveChapter,plans,blocked} from '../../src/game/competition/life-game.js';
import {decode} from '../../src/game/competition/save.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const seed=631217;
let scenes=0,ends=0,dialog=false,reads=0;
const seen=new Set();
let s,asks=0,same=0,used=0,wrote=false,check=false,seasonSize=0,found=false;
const write=(f,s)=>fs.writeFileSync(f+'.json',JSON.stringify(s));
function handle(){
 while(blocked(s)){
  if(s.life.note){s.life.note=null;continue}
  if(s.life.stage){
    const a=s.life.stage,id=a.follow||a.id;
    const old=JSON.stringify(s.plan);
    if(a.follow){ends++;write('end',s)}
    else {
      seen.add(a.key);
      assert(!/undefined|NaN/.test(JSON.stringify(a)));
      if(a.choices.length&&a.paras.some(v=>v.portrait)&&!dialog){write('dialog',s);dialog=true}
      if(!a.choices.length){reads++;write('read',s)}
      scenes++;
    }
    s=decode(JSON.stringify(s));
    resolveChapter(s,id,a.choices?.length?scenes%2:0);
    assert.equal(JSON.stringify(s.plan),old);
    assert.throws(()=>resolveChapter(s,id,0));continue
  }
  const e=s.life.queue[0];if(e.k==="兴趣")assert.equal(e.lines.length,2);
  assert(!advanceDate(s,table(s)));assert(!recordResult(s,currentWeek(s).games[0].id,{home:1,away:0}));
  if(s.life.queue.length>1)same++;
  if(e.k==='机会'&&!found){write('promise',s);found=true}
  if(s.season===1&&!wrote){write('pop',s);wrote=true}
  s=decode(JSON.stringify(s));response(s,e.id,e.k==='机会'?0:asks%3);asks++;
  assert.equal(s.life.history[e.id-1].id,e.id);
  assert.throws(()=>response(s,e.id,0));
 }
}
for(let year=1;year<=10;year++){
 s=createSeason(0,seeded(seed+year),s,{seed,mode:'random',worldId:'testing'});
 while(waiting(s)){const m=waiting(s);assert.equal(m.story,'draft');assert(answer(s,m.id,m.choices[0][0]))}
 let played=0;
 while(currentWeek(s)){
  while(!advanceDate(s,table(s))){assert(blocked(s));handle()}
  const w=currentWeek(s),own=mine(s,w);
  if(own){
   for(const it of plans(s))if(it.final){
    if(!check){write('ready',s);check=true}
    used++;
   }
  }
  for(const f of w.games.filter(g=>g.away!==null&&!g.result)){
   const result={home:1,away:0,appearances:{},cards:{}};
   for(const c of [f.home,f.away]){
    const starters=eligibleXI(s,w.kind,c,c===0?s.plan.starters:[1,2,3,4,5,6,7,8,9,10,11]);
    assert.equal(starters.length,11);
    const O=result.appearances[c]={};for(const n of starters)O[n]=[0,0];
    if(c===f.home)O[starters[10]][0]=1;
   }
   assert(recordResult(s,f.id,result));played++;
  }
  handle();
 }
 const roots=s.life.history.filter(v=>v.year===year&&!v.prev);
 const majors=roots.filter(v=>v.later),briefs=roots.filter(v=>v.family==='short');
 console.log("AUDIT",JSON.stringify({year,seed,n:roots.length,arcs:majors.length,short:briefs.length,stories:roots.filter(v=>v.family).map(e=>[e.family,e.audit.mode,e.audit.shape,e.title,e.outcome,e.audit.fact]),warm:briefs.filter(e=>e.audit.mode==='warm').length,decisions:roots.filter(e=>e.choices.length).length}));
 assert(roots.length>=21);assert(!s.life.book.pending);assert(majors.length>=5&&majors.length<=7);
 for(const e of majors){
 const quotes=e.paras.filter(v=>typeof v!=='string').map(v=>v.text);
 assert.equal(new Set(quotes).size,quotes.length);
}
 assert(majors.every(v=>v.follow&&v.outcome?.length));
 assert(briefs.filter(e=>e.audit.mode==='warm').length<=1);
 assert(!/undefined|NaN|\[object Object\]/.test(JSON.stringify(roots)));

 assert.equal(played,99);assert.equal(s.life.queue.length,0);assert.equal(s.life.open.length,0);
 seasonSize=JSON.stringify(s).length;
 s=decode(JSON.stringify(s));
 console.log('SEASON',year,s.life.history.length,seasonSize);
}
console.log("CASES",scenes,ends,reads,dialog,used,asks,same);assert.ok(dialog&&ends&&reads);assert.ok(used&&asks&&wrote&&same&&found);
console.log('DELIVERY',JSON.stringify({asks,same,used,seasonSize}));
