import * as T from 'three';
import {fixtures} from './menu.mjs';
import {record,createTape} from './tape.mjs';
import {player} from './players.js';
import assert from 'node:assert/strict';
// The skeleton test needs only canvas method signatures. Chrome renders and checks the real atlas.
const paint=new Proxy({createLinearGradient:()=>({addColorStop(){}})},{get:(target,key)=>target[key]??(()=>{})});
globalThis.document={createElement:()=>({getContext:()=>paint})};
const scene=new T.Scene(),players=new Map(),hits={},worst={};
const v=(...p)=>new T.Vector3(...p);
let seeks=0,goals=0,contacts=0,frames=0,changed=0;
const tests=process.env.GALLERY?fixtures:Array.from({length:16},(_,n)=>({seed:5031+n+(n>=8?Number(process.env.EXTRA_SEED||0):0),halfSecs:240,shapes:[n%10,(n*7+3)%10]}));
for(const opts of tests){
 const seed=opts.seed,rec=record(seed,opts),c=createTape(rec);
 const end=c.sample(c.duration);
 assert(end.seconds>=opts.halfSecs*2&&end.half===2);
 console.log('MATCH6',seed,JSON.stringify({score:c.score,goals:c.goals,events:c.events.length,duration:c.duration}));
 assert(c.score[0]+c.score[1]===c.goals.length);goals+=c.goals.length;
 frames+=rec.count;
 for(let i=0;i<rec.count;i++){
  if(i&&rec.info[i*5]===rec.info[i*5-5]){
   const l=i*4,a=rec.balls;
   assert(Math.hypot(a[l]-a[l-4],a[l+1]-a[l-3],a[l+2]-a[l-2])<.86,'teleport '+seed+' '+a[l+3]+' '+a.slice(l-4,l+4));
  }
 }
 for(let i=0;i<50;i++){
  const t=c.duration*(i+.5)/50,one=c.sample(t);c.sample(t*.35);
  assert.deepEqual(c.sample(t),one);assert.ok(one.seconds>=t-.001&&one.seconds<=end.seconds);
  if(opts.halfSecs===240)assert.ok(Math.abs(one.seconds-t)<.001);seeks++;
  for(const p of Object.values(one.p))assert(Number.isFinite(p.x+p.z+p.yaw+p.phase+p.energy+p.speed))
 }
 for(const e of c.events){
  if(!['trap','pass','shot','drive','save','header','nod','slide','tackle','catch','block','deflect'].includes(e.type))continue;
  const f=c.sample(e.time),p=f.p[e.id];if(!p)continue;
  if(Math.hypot(f.ball[0]-e.x,f.ball[1]-e.y,f.ball[2]-e.z)>.003){changed++;console.log('DIVERGED6',seed,JSON.stringify(e),f.ball);continue}
  const tag=e.restart==='throw'?'throw':e.type;
  if(!players.has(e.id))players.set(e.id,player(e.id,scene,p.keeper));
  const obj=players.get(e.id);
  obj.pose(p,e.time);obj.root.updateMatrixWorld(true);const ball=v(...f.ball);
  const d=Math.min(...obj.legs.map(l=>l.foot.localToWorld(v(0,-.028,.181)).distanceTo(ball)),
     ...obj.arms.filter(a=>p.keeper||tag==='throw').map(a=>a.hand.localToWorld(v(0,-.061,0)).distanceTo(ball)),
     obj.head.localToWorld(v(0,.16,.097)).distanceTo(ball),obj.chest.localToWorld(v(0,.31,.13)).distanceTo(ball));
  assert(Number.isFinite(d));contacts++;
  (hits[tag]??=[]).push(d);
  if(!worst[tag]||worst[tag][0]<d)worst[tag]=[+d.toFixed(3),seed,e.time,e.id,e.y,p.contact||[p.saveX,p.saveY,p.saveZ]]
 }
}
// The hand can reach the ball even when the boots disappear. Test the
// actual skeleton on both sides of contact, including landing and recovery.
for(const [n,seed,time,id] of [[1,5261,15.52,1],[2,5262,186.72,1],[3,5253,418.8,1],[1,5251,268.44,101]]){
 const c=createTape(record(seed,fixtures[n-1])),obj=player(id,scene,true);
 let lowest=1,when;
 for(let i=-13;i<=39;i++){
  const t=time+i*.02,p=c.sample(t).p[id];
  if(!p.dive)continue;
  obj.pose(p,t);obj.root.updateMatrixWorld(true);
  for(const l of obj.legs)for(const z of [-.05,.155]){
    const y=l.foot.localToWorld(v(0,-.087,z)).y;
    if(y<lowest){lowest=y;when=t}
  }
 }
 if(seed===5261){
  let prev,peak=0;
  for(let i=0;i<=110;i++){
   const t=15.88+i*.001;
   obj.pose(c.sample(t).p[id],t);obj.root.updateMatrixWorld(true);
   const now=obj.legs.map(l=>l.foot.localToWorld(v(0,-.04,.128)));
   if(prev)for(const k of [0,1])peak=Math.max(peak,now[k].distanceTo(prev[k]));
   prev=now
  }
  console.log('STEP',peak);assert(peak<.018,'foot pop on rise')
 }
 console.log('STUDS',seed,time,lowest,when);
 assert(when&&lowest>-.019,'boot through turf '+seed+' '+lowest);
}
let quality={};
for(const [tag,row] of Object.entries(hits)){
 row.sort((a,b)=>a-b);quality[tag]=[row.length,...[.5,.95,.99,1].map(q=>+row[Math.floor((row.length-1)*q)].toFixed(3))]
}
console.log("SWEEP6",JSON.stringify({frames,goals,seeks,changed,contacts,quality}));
console.log("WORST6",JSON.stringify(worst));
for(const tag of ['pass','shot','drive'])if(quality[tag])assert.ok(quality[tag][2]<.16,tag+' p95');
for(const tag of ['trap','throw','save','catch','header','nod'])if(quality[tag])assert.ok(quality[tag][2]<.27,tag+' p95');
assert.equal(changed,0);assert.ok(contacts>3000&&seeks===tests.length*50);