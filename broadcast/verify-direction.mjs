import {compile} from './timeline.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {reversed} from './reverse-record.mjs';

const from=1,to=16;
 let a=[];
 for(let i=from;i<=to;i++){
  const r=JSON.parse(readFileSync('broadcast/fixture-'+i+'.json','utf8')),c=compile(r);
  const mirror=reversed(r);
  const m=compile(mirror);
  let peak=0,delay=0,stationary=0,speed=0,delta=0;
  for(const ch of c.chapters.filter(q=>q.index===0||q.index===5)){
    let prev;
    for(let j=0;j<=Math.floor((ch.to-ch.from)*60);j++){
      const t=ch.from+j/60,l=c.sample(t),v=m.sample(t),p=l.p;
      if(prev){
       let d=Math.hypot(...l.ball.map((x,k)=>x-prev.ball[k]))*60;
       peak=Math.max(peak,d);
       if(t<c.goalTime&&d<.12){stationary++;delay=Math.max(stationary,delay)}else stationary=0;
       for(let id of c.ids)speed=Math.max(speed,60*Math.hypot(p[id].x-prev.p[id].x,p[id].z-prev.p[id].z))
      }
      delta=Math.max(delta,Math.hypot(...l.ball.map((x,k)=>x-v.ball[k])));
      prev=l
    }
  }
  assert.ok(Math.abs(c.duration-m.duration)<.001&&delta<.001, 'Different timing or ball position for direction '+i);
  assert.ok(speed<=10&&peak<=35, 'Speed spike at 60 Hz in fixture '+i);
  a.push([i, c.duration,c.shotTime,c.goalTime,peak,speed,delay/60,Math.abs(c.duration-m.duration),delta].map(n=>+n.toFixed(4)))
 }
console.log("DIRECTION RESULTS", JSON.stringify(a));
