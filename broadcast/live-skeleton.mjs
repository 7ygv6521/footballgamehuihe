// Cross-check the final world-space shoe, shirt, head or hands. A valid
// root check alone cannot detect an incorrect animation at contact time.
import * as T from 'three';
import {readFileSync} from 'node:fs';
import {player} from './players.js';
import {createLive} from './live-motion.js';
import assert from 'node:assert/strict';
const paint=new Proxy({},{get:()=>()=>{}});
globalThis.document={createElement:()=>({getContext:()=>paint})};
const scene=new T.Scene(),players=new Map();
function unit(id){
 if(!players.has(id))players.set(id,player(id,scene));
 return players.get(id)
}
const v=(...p)=>new T.Vector3(...p);
const records={},worst={};
for(const path of process.argv.slice(2)){
 const data=JSON.parse(readFileSync(path)),c=createLive(data);
 console.log('KEYS',data.seed,JSON.stringify(c.events.filter(e=>e.block||e.race||e.goal||e.save||e.header).map(e=>[e.index,e.a.outcome,e.carrier,e.a.next,+(e.start.toFixed(2))]).slice(0,20)));
 const audit={};
 for(const e of c.events)for(const h of e.touches){
  const frame=c.sample(h.time-1e-7),p=frame.p[h.id],obj=unit(h.id),ball=v(...frame.ball);
  assert.ok(p);
  obj.pose(p,h.time);obj.root.updateMatrixWorld(true);
  const left=obj.legs.find(l=>l.side===h.side);
  let gap;
  if(h.kind==='chest')gap=obj.chest.localToWorld(v(0,.31,.13)).distanceTo(ball);
  else if(h.kind==='glove'||h.kind==='throw')gap=Math.min(...obj.arms.map(a=>a.hand.localToWorld(v(0,-.061,0)).distanceTo(ball)));
  else if(h.kind==='head')gap=obj.head.localToWorld(v(0,.16,.097)).distanceTo(ball);
  else gap=left.foot.localToWorld(v(0,-.028,.181)).distanceTo(ball);
  assert.ok(Number.isFinite(gap));
  const r=records[h.kind]??={n:0,bad:0,total:0,max:0};r.n++;r.total+=gap;
  if(gap>r.max){r.max=gap;worst[h.kind]=[data.seed,e.index,h.id,h.time,e.a.outcome]}
  if(gap>.205)r.bad++;
  const k=h.kind+'s';audit[k]=(audit[k]||0)+1;
 }
 console.log('BODIES',data.seed,JSON.stringify(audit));
}
for(const [k,s] of Object.entries(records)){
 console.log('CONTACT',k,s.n,'mean',+(s.total/s.n).toFixed(3),'max',+s.max.toFixed(3),'over20.5cm',s.bad,JSON.stringify(worst[k]))
}

assert.ok(Object.values(records).every(a=>a.bad===0),'one or more posed contacts out of range');
