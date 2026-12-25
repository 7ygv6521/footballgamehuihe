import fs from 'node:fs';
import {series,season} from './social-world.mjs';
function check(frames){
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const out=series(frames);
 assert(eq(out,series(frames)),'non-deterministic result');
 const tag=(r,t)=>r.flatMap(v=>v.log).filter(v=>v.tag===t).length;
 const safe=series(frames,{requireConsent:true});
 assert(!tag(safe,'hiddenOrder')&&!tag(safe,'overstep'),'missing consent');
 const mem={},alts=[];
 for(const [i,f] of frames.entries()){
  const snapshot=JSON.stringify(mem);
  const v=season(f,mem);
  assert(eq(v,out[i]),'season sequence');
  for(const c of v.choices){
   for(const k of c.opts.keys()){
    if(k===c.index)continue;
    const alt=season(f,JSON.parse(snapshot),{swap:{[c.id]:k}});
    const pre=t=>t.log.slice(0,t.log.findIndex(o=>o.tag==='policy'&&o.id===c.id.slice(0,c.id.lastIndexOf('/'))&&o.d===c.d));
    assert(eq(pre(v),pre(alt)),'later decision rewrote the past');
    const state=t=>[t.links,t.active.map(h=>[h.owner,h.cap,h.cash,h.debt,h.closed,h.delivered,h.replaced,h.reason,h.kept])];
    alts.push({year:f.year,id:c.id,d:c.d,option:k,different:!eq(state(v),state(alt)),events:alt.events});
   }
  }
 }
 let count=0,visits=0,due=0,trialMs=0;
 for(let world=0;world<120;world++){
   const start=performance.now();
   const r=series(frames,{world});trialMs+=performance.now()-start;
   for(const v of r){
    count++;visits+=v.active.length;due+=v.promises;
    assert(v.choices.length<=3,'too many prompts');
    assert(v.choices.every((c,i)=>!i||c.d>v.choices[i-1].d),'duplicate day');
    assert(Object.values(v.links).every(x=>Math.abs(x)<=2),'relationship bounds');
    for(const c of v.active){
     assert(c.closed!=null&&!c.pending,'pending');
     assert(!c.winner||c.verdict==='hit','draw without condition');
     if(c.promised)assert(v.choices.some(e=>e.tag==='return'&&e.d===c.promised),'late discussion');
    }
   }
 }
 const report={seed:frames[0].seed,count,visits,due,trialMs:Math.round(trialMs),fixtures:frames.reduce((s,f)=>s+f.fixtures.length,0),alt:alts.length,diff:alts.filter(a=>a.different).length,conflict:tag(out,'conflict'),safeConflict:tag(safe,'conflict'),claims:tag(out,'complaint'),safeClaims:tag(safe,'complaint'),stories:tag(out,'end'),choices:tag(out,'policy')};
 return {report,out,alts};
}
const frames=fs.readFileSync(process.argv[2],'utf8').split(/\r?\n/).filter(x=>x.startsWith('FRAME ')).map(x=>JSON.parse(x.slice(6)));
if(frames.length!==10)throw Error('expected ten seasons');
const {report,out,alts}=check(frames);
const demo=frames[0].seed===1039301?[
 {},{requireConsent:true},{swap:{'shop/A05/dispute':0}},{swap:{'shop/A05/dispute':1}},{swap:{'shop/A05/invite':1}}
].map(settings=>({settings,run:season(frames[1],{},settings)})):undefined;
console.log('REPORT '+JSON.stringify(report));
if(process.argv[3])fs.writeFileSync(process.argv[3],JSON.stringify({frames,report,out,alts,demo},null,2));
