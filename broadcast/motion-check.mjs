// Node 22, three 0.180.0. This checks actual bone transforms without a GPU.
import * as T from 'three';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {player} from './players.js';
import {compile,clamp,prepare,matchAngle} from './timeline.js';
const {hypot,abs,max}=Math;
// Only the shirt texture is stubbed. The browser test draws the full material.
const paint=new Proxy({},{get:()=>()=>{}});
globalThis.document={createElement:()=>({getContext:()=>paint})};
const scene=new T.Scene(),units=new Map();
function get(id){
 if(!units.has(id))units.set(id,player(id,scene));
 return units.get(id)
}
function stance(clip){
const {sample,shotTime,hero,goalTime,hits,traps}=clip;
const result=[0,0,0,0];const prev={};let high=0;
const subjects=new Set([...hits,...traps].map(h=>h.id));
for(let j=1;j<shotTime*90;j++){
 let t=j/90,f=sample(t);
 for(let id of subjects){
 let p=f.p[id];if(p.speed<1.8||p.hit||p.trap||p.dribble>.25)continue;
 let body=get(id);body.pose(p,t);body.root.updateMatrixWorld(true);
 for(const {foot,side} of body.legs){
  const u=(p.phase+(side>0?.5:0))%1,run=clamp(p.speed/6.8),support=.58-.35*run;
  if(u<.03||u>support-.035)continue;
  const key=id+'_'+side,b=foot.localToWorld(new T.Vector3(0,0,0)),pr=prev[key];
  if(pr&&pr.j===j){
   let d=hypot(pr.b.x-b.x,pr.b.z-b.z)*90;
   result[0]++;result[1]+=d;result[2]+=d>.25;result[3]+=abs(b.y-.094);
  }
  prev[key]={j:j+1,b}
 }
}}
return result
}
function arms(){
let actor=get(9),b=0,n=0,sum=0;
for(let v of [2,4,6,8])for(let i=0;i<120;i++){
 let phase=i/120;
 actor.pose({speed:v,phase,yaw:0,look:0,x:0,z:0},0);actor.root.updateMatrixWorld(true);
 const z=o=>o.getWorldPosition(new T.Vector3()).z;
 const f=z(actor.legs[0].foot)-z(actor.legs[1].foot),h=z(actor.arms[0].hand)-z(actor.arms[1].hand);
 if(abs(f)<.16)continue;
 b+=f*h<0;n++;sum+=f*h
}
return {b,n,rate:+(b/n).toFixed(3),sum}
}
function angles(clip){
 const views=clip.chapters.filter(c=>[0,2,3,4].includes(c.index));
 const vector=k=>[k.t,...k.ball,...clip.ids.flatMap(n=>{
  const p=k.p[n];return [p.x,p.z,p.yaw,p.phase]
 })];
 let maxd=0,ct=0;
 for(const a of views)for(const b of views)for(let j=-30;j<30;j++){
  const t=clip.shotTime+j/60,clock=a.start+(t-a.from)/a.rate;
  if(t<b.from||t>=b.to||t<a.from||t>=a.to)continue;
  const f=clip.moment(clock),g=clip.moment(matchAngle(clip,clock,b));
  assert.equal(g.index,b.index);
  const v=vector(g);maxd=max(maxd,...vector(f).map((q,i)=>abs(q-v[i])));ct++
 }
 return [ct,maxd]
}
const a=arms();
assert.equal(a.b,a.n);assert.ok(a.n>400);
let pairs=0,slip=0,jumps=0,checks=0,peak=0,turns=0;
for(const id of [22,36,23,21,27,30]){
 const record=JSON.parse(readFileSync(new URL('./reel-'+id+'.json',import.meta.url),'utf8'));
 const clip=compile(record);
 const [n,d]=stance(clip);pairs+=n;slip+=d;
 const [count,err]=angles(clip);
 checks+=count;assert.ok(err<1e-8);
 const job=prepare(record);let part;
 do part=job.next();while(!part.done);
 const snap=frame=>[frame.ball,frame.p,frame.focus];
 for(let i=0;i<175;i++){
  const t=clip.duration*i/175;
  assert.deepEqual(snap(clip.moment(t)),snap(part.value.moment(t)))
 }
 const speeds={};
 let old=clip.sample(0);
 for(let j=1;j<clip.shotTime*90;j++){
  const f=clip.sample(j/90);
  for(const n of clip.ids){
   const v=(f.p[n].yaw-old.p[n].yaw)*90;
   if(j>1){const dv=abs(v-speeds[n]);turns++;peak=max(peak,dv);jumps+=dv>2}
   speeds[n]=v
  }
  old=f
 }
 for(const h of [...clip.hits,...clip.traps]){
  const b=clip.sample(h.time-1e-8).ball,c=clip.sample(h.time+1e-8).ball;
  assert.ok(hypot(...b.map((x,i)=>x-c[i]))<.0001)
 }
}
assert.ok(pairs>6000&&slip/pairs<.2);
assert.equal(jumps,0);
assert.equal(checks,5760);
console.log('MOTION',JSON.stringify({pairs,slip:slip/pairs,arms:a.b,turns,peak,jumps,checks}));
