// Restore the match associated with each rendered sheet from its own historical code.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {record,createTape} from './tape.mjs';
import {fixtures} from './menu.mjs';
const [dir,n]=process.argv.slice(2);
const meta=JSON.parse(readFileSync(dir+'/info.json','utf8'));
const rec=record(meta.seed,fixtures[+n-1]),clip=createTape(rec);
assert.deepEqual(clip.score,meta.score);
assert.equal(clip.duration,meta.duration);
const shots=clip.markers.filter(m=>m.goal);
assert.deepEqual(shots.map(g=>[g.actor,g.finish]),meta.goals.map(g=>[g.actor,g.finish]));
const lines=['time,clock,home,away,player,team,x,z,speed,yaw,owner,ballX,ballY,ballZ'];
const fixed=n=>n.toFixed(3);
for(let i=0;i<=clip.duration;i++){
 const f=clip.sample(i);
 for(const id of clip.ids){
  const p=f.p[id];if(!p)continue;
  lines.push([i,f.seconds,f.score[0],f.score[1],id,id>100?'red':'white',fixed(p.x),fixed(p.z),fixed(p.speed),fixed(p.yaw),f.own,...f.ball.map(fixed)].join(','))
 }
}
writeFileSync(dir+'/positions.csv',lines.join('\n')+'\n');
writeFileSync(dir+'/events.json',JSON.stringify({seed:clip.seed,fixture:+n,names:clip.names,score:clip.score,markers:clip.markers,events:clip.events},null,1));
console.log('LOG6',dir,meta.seed,clip.duration,clip.events.length,lines.length-1);
