import {Session} from 'node:inspector/promises';
import {createSeason,table} from '../src/game/competition/season.js';
import {advanceDate,answer} from '../src/game/competition/calendar.js';
import {seeded} from '../src/game/competition/world.js';
import {simulate} from '../src/game/competition/simulate.js';
import {writeFileSync} from 'node:fs';
const session=new Session();session.connect();await session.post("Profiler.enable");await session.post("Profiler.start");
const s=createSeason(0,seeded(101),null,{seed:650});answer(s,'board','safe');advanceDate(s,table(s));
const w=s.weeks[0];
for(let i=0;i<2;i++){
 Math.random=seeded(62104+i);
 const start=performance.now(),result=simulate(s,w,w.games[i]);
 console.log('MATCH',i,performance.now()-start,result.home,result.away);
 writeFileSync('game'+i+'.json',JSON.stringify(result));
}
const {profile:p}=await session.post("Profiler.stop");session.disconnect();
const leaf={},tree={};
function visit(node){
 const f=node.callFrame,t=f.functionName+' '+f.url.split('/').at(-1)+':'+(f.lineNumber+1);
 leaf[t]=(leaf[t]||0)+node.hitCount;
 let sum=node.hitCount;for(const id of node.children||[])sum+=visit(byId.get(id));
 tree[t]=(tree[t]||0)+sum;return sum;
}
const byId=new Map(p.nodes.map(n=>[n.id,n]));visit(p.nodes[0]);
for(const [name,map] of Object.entries({leaf,tree}))for(const [k,v] of Object.entries(map).sort((a,b)=>b[1]-a[1]).slice(0,34))console.log(name,Math.round(1000*v/p.samples.length)/10,k);