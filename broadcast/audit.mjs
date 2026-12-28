// Node 22. Run from the repository root with node broadcast/audit.mjs
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {compile,matchAngle} from './timeline.js';
const folder=new URL('./',import.meta.url);
for(const name of readdirSync(folder).filter(s=>/^reel-\d+\.json$/.test(s))){
 const record=JSON.parse(readFileSync(new URL(name,folder),'utf8'));
 const clip=compile(record);
 const {ids,keeper,hero,goal,stop,restartTime,sample,chapters,moment}=clip;
 const shot=record.list.find(a=>a.type==='shoot');
 assert.equal(shot.actor,hero);assert.equal(shot.index,record.shot);
 assert.equal(ids.length,22);
 assert.equal(goal,shot.scoreAfter[shot.side]>shot.score[shot.side]);
 if(!goal)assert.equal(shot.next,keeper);
 for(const a of record.list.filter(a=>a.type==='pass')){
   assert.ok(a.next&&ids.includes(a.next));assert.equal(a.samples.length,24)
 }
 let vBall=0,vMax=0;
 for(let j=1;j<=stop*180;j++){
  const t=j/180,a=sample(t),b=sample(t-1/180);
  if(Math.abs(t-restartTime)<.008)continue;
  assert.ok(a.ball[1]>=.11);
  vBall=Math.max(vBall,Math.hypot(...a.ball.map((x,i)=>x-b.ball[i]))*180);
  for(const n of ids){
   let p=a.p[n],q=b.p[n];
   vMax=Math.max(vMax,Math.hypot(p.x-q.x,p.z-q.z)*180);
  }
 }
 assert.ok(vMax<10&&vBall<26);
 const views=chapters.filter(c=>[0,2,3,4].includes(c.index));
 const from=Math.max(...views.map(c=>c.from))+.01,to=Math.min(...views.map(c=>c.to))-.01;
 for(let i=0;i<200;i++){
  let t=from+(to-from)*i/200;
  const shots=views.map(c=>moment(c.start+(t-c.from)/c.rate));
  const coords=f=>[...f.ball,...ids.flatMap(n=>[f.p[n].x,f.p[n].z,f.p[n].yaw,f.p[n].phase,f.p[n].dive])];
  const ref=coords(shots[0]);
  assert.ok(shots.every(f=>coords(f).every((v,k)=>Math.abs(ref[k]-v)<1e-6)));
 }
 for(const a of views)for(const b of views)for(let j=-30;j<30;j++){
  const t=clip.shotTime+j/60;
  const frame=moment(matchAngle(clip,a.start+(t-a.from)/a.rate,b));
  assert.equal(frame.index,b.index);assert.ok(Math.abs(t-frame.t)<1e-8)
 }
 console.log(record.title,record.seed,clip.before,clip.after,vMax.toFixed(2),vBall.toFixed(2));
}