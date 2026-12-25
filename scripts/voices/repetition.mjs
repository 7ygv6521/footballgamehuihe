// node scripts/voices/repetition.mjs docs/voices/variety-991787.json
// Alternatively pass raw CI job logs containing READ rows. Use one cohort per invocation.
import fs from 'node:fs';
const events=[];
for(const file of process.argv.slice(2)){
 const t=fs.readFileSync(file,'utf8');
 if(file.endsWith('.json'))events.push(...JSON.parse(t).events);
 else for(const line of t.split(/\r?\n/)){
  const result=line.match(/READ (\d+) (\{.+\})\s*$/);
  if(result)events.push({seed:Number(result[1]),...JSON.parse(result[2])});
 }
}
if(!events.length)throw Error('Provide event JSON or READ logs');
events.sort((a,b)=>a.seed-b.seed||a.id-b.id);
for(let i=0;i<events.length;i++){
 const {seed,id}=events[i];
 if(id!==(events[i-1]?.seed===seed?events[i-1].id+1:1))throw Error('Incomplete or duplicated seed '+seed+' near '+id);
}
// Strip names, numbers and order before comparing choice sets. Count only explicit
// parent links as continuations for the historical comparison. Also report the
// stricter measure that removes callbacks to older choices from the window.
const measure=a=>{let repeat=0,root=0,seen=new Map(),counts={},dec=0,menus=0,reasons={},all=new Set,word=[],warm=0,topics=new Map,oc=0,novel=0,rev=0,mem=new Set,rec=0,plural=0,annual=new Map;
for(let e of a){let n=e.seed, k=e.kind,t=e.mode,body=e.lines.join(''),norm=s=>e.cast.filter(Boolean).sort((a,b)=>b.length-a.length).reduce((x,v)=>x.replaceAll(v,'#'),s).replace(/\d+/g,'N');
let key=n+'/'+e.year;annual.set(key,(annual.get(key)||0)+1);word.push((e.recall||'').length+body.length);if(e.facts?.tone==='温情')warm++;
if(e.choices.length){dec++;if(e.actions&&e.actions.some(v=>v?.includes(':')))novel++;let m=n+':'+e.choices.map(norm).sort().join('|');if(all.has(m)){menus++;reasons[k]=(reasons[k]||0)+1}all.add(m)}
if(e.parent)continue;root++;
let tag=k==='object'||k==='物品'?'私人物品':k==='request'?['voice','sponsor','correction','consent'].includes(t)?'媒体':['cut','schedule','partner','swap','blind'].includes(t)?'复盘训练':['custody','gift','auction','tag'].includes(t)?'私人物品':['vote','trial','minutes','exception'].includes(t)?'改规则':t==='pledge'?'赌约':t:k==='forecast'?'赌约':k==='visit'||k==='婚礼'?'撞期':k==='采访'?'媒体':k==='private'?e.route:k==='short'?t==='squad'?e.route:t:k;
let ar=seen.get(n)||[];if(ar.slice(-20).includes(tag)){repeat++;counts[tag]=(counts[tag]||0)+1}ar.push(tag);seen.set(n,ar);
if(e.choices.length){oc++;if(ar.slice(-21,-1).includes(tag))rec++}
}let years=[...annual.values()];word.sort((a,b)=>a-b);return {total:a.length,years:years.length,range:[Math.min(...years),Math.max(...years)],root,repeat,rate:+(100*repeat/root).toFixed(1),dec,menus,reuse:+(menus/dec*100).toFixed(1),novel,mid:word[word.length>>1],p90:word[Math.floor(word.length*.9)],warm,rec,oc,counts,reasons}};
console.log(JSON.stringify({main:measure(events),withoutCallbacks:measure(events.filter(e=>!e.origin))},null,2));
