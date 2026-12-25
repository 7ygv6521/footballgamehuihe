// Run on a concatenation of logs from scripts/voices/routine-check.mjs.
// GitHub timestamps are allowed. Only the first complete copy of a seed is used.
import {readFileSync} from 'node:fs';
function report(rows){
 const unique=new Map(),bySave=new Map(),kinds={},byYear=new Map();
 for(const v of rows)unique.set(v.seed+'/'+v.id,v);
 let repeated=0,spoken=0,sameLine=0,warm=0;
 for(const v of unique.values()){
  const memory=bySave.get(v.seed)||{body:new Set(),lines:new Set()};
  bySave.set(v.seed,memory);
  const key=v.seed+'/'+v.year;
  const year=byYear.get(key)||{events:0,warm:0};
  byYear.set(key,year);year.events++;
  if(v.facts?.tone==='温情'){year.warm++;warm++}
  const normalize=t=>[...v.cast].sort((x,y)=>y.length-x.length).reduce((s,name)=>s.replaceAll(name,'#'),t).replace(/\d+/g,'N');
  const text=normalize(v.lines.join(''));
  if(memory.body.has(text)){
   repeated++;kinds[v.kind]=(kinds[v.kind]||0)+1;
  }
  memory.body.add(text);
  for(const line of v.lines){
   const t=normalize(line);if(t.length<10)continue;
   spoken++;if(memory.lines.has(t))sameLine++;
   memory.lines.add(t);
  }
 }
 const n=Array.from(byYear.values());
 return {saves:bySave.size,seasons:n.length,events:unique.size,range:[Math.min(...n.map(v=>v.events)),Math.max(...n.map(v=>v.events))],
  repeated,kinds,lines:spoken,reusedLines:sameLine,warm,maxWarm:Math.max(...n.map(v=>v.warm))};
}
const rows=readFileSync(0,'utf8').split('\n').flatMap(line=>{
 const m=line.match(/READ (\d+) (\{.*\})\s*$/);return m?[{seed:Number(m[1]),...JSON.parse(m[2])}]:[];
});
if(!rows.length)throw Error('No READ records');
console.log(JSON.stringify(report(rows),null,2));
