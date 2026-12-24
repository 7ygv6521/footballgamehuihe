import fs from 'node:fs';
import {testCareer as first} from './branches-first.mjs';
import {testCareer as second} from './branches-next.mjs';
function audit(tapes,run){
 const out=tapes.map(t=>run(t)),all=out.flatMap(r=>r.stories),seen=new Set,turns=[];
 let alt=0,changed=0;
 function duplicate(list){return list.length-new Set(list).size}
 const normal=(s,text)=>Object.values(tapes.find(x=>x.seed===s.seed).names).reduce((v,n)=>v.replaceAll(n,'人'),text).replace(/海港城|西湾|北川|江南联|山城竞技|松林|南岭|河西联|东湖城|滨海蓝星/g,'队').replace(/\d+/g,'#');
 for(const t of tapes){
  const r=out.find(v=>v.stories[0]?.seed===t.seed)??run(t),flip=run(t,'flip');
  for(const s of r.stories){
    const key=t.seed+'/'+s.type;
    if(seen.has(key))throw Error('duplicate story in same career');seen.add(key);
    const spot=t.seasons[s.y-1].matches.find(m=>m.date===s.day);
    if(!spot)throw Error('missing source');
    const [a,b]=s.who,us=i=>spot.us.find(t=>t[0]===i),them=i=>spot.them.find(t=>t[0]===i);
    if(s.type==='选秀'&&(!us(a)||!them(b)?.[1]||!t.seasons.slice(0,s.y-2).some(q=>q.draft.some(row=>row[0]===a&&row.includes(b)))))throw Error('draft');
    if(s.type==='家属票'&&(us(a)||spot.kind!=='cup'||spot.r!==3))throw Error('family');
    if(s.type==='口袋'&&(!us(a)?.[1]||!us(b)?.[1]||!t.seasons.slice(0,s.y-1).some(q=>q.acts.some(row=>row[1]==='物品'&&row[2]===a&&row[3]===b))))throw Error('rivalry');
    if(s.type==='婚礼'&&!us(a))throw Error('wedding');
    const z=flip.stories.find(z=>z.type===s.type);
    if(z&&s.ch){
      if(z.y!==s.y||z.day!==s.day||z.evidence[0]!==s.evidence[0])throw Error('score changed');
      alt++;changed+=z.end!==s.end;turns.push([t.seed,s.type,s.end,z.end]);
    }
  }
 }
 const stats=((r)=>{let a=r.flatMap(x=>x.stories);let cnt=b=>b.reduce((out,v)=>(out[v]=(out[v]||0)+1,out),{}),c=cnt(a.map(e=>e.seed+'-'+e.y));return {total:a.length,covered:Object.keys(c).length,twice:Object.values(c).filter(x=>x>=2).length,first:a.filter(e=>e.y===1).length,phone:a.filter(e=>e.y===1&&e.type==='掌机').length,check:r.reduce((a,b)=>a+b.M.checks,0),keeperRace:r.reduce((a,b)=>a+(b.M.keeperRace||0),0),topics:cnt(a.map(e=>e.type)),missing:r.map(v=>10-new Set(v.stories.map(e=>e.y)).size)}})(out);
 return {stats,rawEnd:duplicate(all.map(s=>s.end)),normalEnd:duplicate(all.map(s=>normal(s,s.end))),alt,changed,turns,all}
}
const tapes=fs.readFileSync(process.argv[2],'utf8').split('\n').filter(l=>l.includes('TAPE {')).map(l=>JSON.parse(l.slice(l.indexOf('TAPE {')+5)));
if(tapes.length!==10)throw Error('Provide all ten raw TAPE lines from a single cohort');
console.log(JSON.stringify({first:audit(tapes,first),second:audit(tapes,second)}));
