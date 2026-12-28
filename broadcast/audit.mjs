// After bundling with esbuild --bundle --platform=node --outfile=/tmp/audit.cjs
import assert from 'node:assert/strict';
import {sample,ids,chapters,moment,duration} from './timeline.js';
const hzTest=180;
const summarize={duration,duplicate:0,frames:0,maxBallSpeed:0,minBallHeight:10,maxSprint:0,torsoCollisions:0};
for(let j=1;j<=18.59*hzTest;j++){
 let t=j/hzTest,f=sample(t),a=sample((j-1)/hzTest);
 if(t===16)continue;
 let [x,y,z]=f.ball;
 summarize.maxBallSpeed=Math.max(summarize.maxBallSpeed,Math.hypot(...f.ball.map((v,i)=>v-a.ball[i]))*hzTest);
 summarize.minBallHeight=Math.min(summarize.minBallHeight,y);
 for(const id of ids){
  const v=f.p[id],u=a.p[id];let d=Math.hypot(v.x-u.x,v.z-u.z)*hzTest;
  summarize.maxSprint=Math.max(summarize.maxSprint,d);
  if(y>.6&&y<1.9&&Math.hypot(x-v.x,z-v.z)<.29)summarize.torsoCollisions++;
 }
}
for(let j=0;j<198;j++){
 const t=8.61+j/100;
 const samples=[0,2,3,4].map(i=>{
   const c=chapters[i],f=moment(c.start+(t-c.from)/c.rate);
   return [...f.ball,...ids.flatMap(x=>[f.p[x].x,f.p[x].z,f.p[x].yaw,f.p[x].phase,f.p[x].dive])]
 });
 if(samples.every(a=>a.every((v,k)=>Math.abs(v-samples[0][k])<1e-6)))summarize.duplicate++;
 summarize.frames++;
}
console.log(summarize);
assert.equal(summarize.duplicate,summarize.frames);
assert.ok(summarize.maxBallSpeed<25 && summarize.maxSprint<10);
assert.equal(summarize.torsoCollisions,0);
assert.ok(summarize.minBallHeight>.1)