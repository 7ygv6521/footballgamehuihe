import assert from 'node:assert/strict';
import fs from 'node:fs';
import {encodeFixture} from '../src/frame-review/fixture.js';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE);
const [dir,out,seedArg,cpuArg,clockArg]=process.argv.slice(2);
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const session=await page.context().newCDPSession(page);
 await session.send('Emulation.setCPUThrottlingRate',{rate:Number(cpuArg)});
 await page.route('**/api/**',r=>r.fulfill({status:404,body:'static'}));
 await page.addInitScript(({seed,rate})=>{
  window.profileClockRate=rate;
  Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const slow=[],frames=[],quiet=[],samples={};let last=0,bx,by,bz,still=0,oldEvent=null;
  window.frameData={slow,frames,quiet,samples};
  let work=[],sent=null,raw=null;
  window.captureRawQueue=(source,routineState)=>{raw={source,routineState,seed:0};};
  const picks=new Map();window.reviewPicks=picks;
  const post=Worker.prototype.postMessage;
  Worker.prototype.postMessage=function(data,...rest){
   if(data?.source?.graph?.state?.event){sent=data;if(raw?.source===data.source)raw.seed=data.seed;}
   return post.call(this,data,...rest);
  };
  function remember(ms,action,work){
   if(raw&&raw.source.history.length>110){
    const src=raw.source,e=src.graph.state.event;
    const send=work.find(w=>w.name==='send'&&w.action[0]===src.history.length&&w.action[2]===e.type);
    const old=picks.get('late');
    if(send&&send.ms>150&&(!old||send.ms>old.sendMs)){
     picks.set('late',{data:raw,ms,sendMs:send.ms,action:[src.history.length+1,src.graph.state.round,e.type,e.result.outcome,e.actor.num]});
    }
   }
   if(!sent||!work.some(w=>w.name==='send'&&w.ms>=12))return;
   const state=sent.source.graph.state,e=state.event;
   if(!e?.actor||e.v434Preparation||e.result.restart||sent.source.history.length>110)return;
   if(!work.some(w=>w.name==='send'&&w.action[0]===sent.source.history.length&&w.action[2]===e.type))return;
   const key=e.type,old=picks.get(key);
   if(!old||old.ms<ms)picks.set(key,{data:sent,ms,action:[sent.source.history.length+1,state.round,key,e.result.outcome,e.actor.num]});
  }
  const tag=()=>{const s=window.trial?.state,e=s?.event;return s?[s.actionHistory.length,s.round,e?.type||s.phase,e?.result?.outcome||'',e?.actor?.num||0]:[]};
  window.frameProbe=(name,fn)=>{const before=performance.now(),action=tag();try{return fn();}finally{const ms=performance.now()-before;
   if(name==='send'&&raw?.source.history.length>110){
    const src=raw.source,e=src.graph.state.event,old=picks.get('late');
    if(e?.actor&&!e.v434Preparation&&(!old||ms>old.sendMs)){
     picks.set('late',{data:raw,ms,sendMs:ms,action:[src.history.length+1,src.graph.state.round,e.type,e.result.outcome,e.actor.num]});
    }
   }
   if((samples[name]??=[]).length<200000)samples[name].push(ms);if(ms>=5)work.push({name,ms:Math.round(ms),action});}};
  function frame(t){const s=window.trial?.state;if(s&&s.phase!=='setup'){
   const action=tag(),dt=t-last;
   if(last){frames.push(dt);if(dt>100){slow.push({ms:Math.round(dt),action,work});remember(dt,action,work);}}
   const b=s.ball,e=s.event,moved=Math.hypot(b.x-bx,b.y-by,(s.ballZ||0)-bz)>.05;
   if(moved||oldEvent!==e){if(still>=100&&oldEvent)quiet.push({ms:Math.round(still),slot:s.actionHistory.length,type:oldEvent.type});still=0;bx=b.x;by=b.y;bz=s.ballZ||0;}else if(last&&dt<100)still+=dt;
   oldEvent=e;last=t;
  }work=[];requestAnimationFrame(frame);}requestAnimationFrame(frame);
 },{seed:Number(seedArg),rate:Number(clockArg)});
 if(process.env.CPU_PROFILE){await session.send('Profiler.enable');await session.send('Profiler.setSamplingInterval',{interval:1600});await session.send('Profiler.start');}
 await page.goto('http://127.0.0.1:8844/'+dir+'/');
 await page.evaluate(async()=>{const {game}=await import(document.querySelector('script[src*="main.js"]').src);window.trial=game;game.startMatch();});
 const timer=setInterval(()=>page.evaluate(()=>({round:trial.state.round,events:trial.state.actionHistory.length,phase:trial.state.phase})).then(x=>console.log('progress',x)).catch(()=>{}),30000);timer.unref();
 await page.waitForFunction(()=>window.trial.state.phase==='end'||window.trial.state.runtimeFailure,null,{timeout:1200000,polling:750});
 if(process.env.CPU_PROFILE){
  const {profile}=await session.send('Profiler.stop');
  const nodes=new Map(profile.nodes.map(n=>[n.id,n])),parents=new Map(),hot=new Map(),stacks=new Map();
  for(const n of profile.nodes)for(const c of n.children||[])parents.set(c,n.id);
  for(let i=0;i<profile.samples.length;i++){
   let id=profile.samples[i],labels=[];
   while(id){const n=nodes.get(id);labels.push(n.callFrame.functionName||'anonymous');id=parents.get(id);}
   if(!labels.some(n=>n.includes('chooseAutoAction')))continue;
   const ms=profile.timeDeltas[i]/1000,leaf=labels[0],stack=labels.slice(0,7).join(' / ');
   hot.set(leaf,(hot.get(leaf)||0)+ms);stacks.set(stack,(stacks.get(stack)||0)+ms);
  }
  const top=m=>[...m].sort((a,b)=>b[1]-a[1]).slice(0,18).map(([k,v])=>[k,Math.round(v)]);
  console.log('PLANNER_HOT',JSON.stringify({hot:top(hot),stacks:top(stacks)}));
 }
 const report=await page.evaluate(()=>{
  const s=trial.state,{slow,frames,quiet,samples}=frameData;const sorted=x=>x.slice().sort((a,b)=>a-b);const stats=x=>{const v=sorted(x);return [v.length,v[Math.floor(v.length*.95)],v.at(-1)].map(Math.round);};
  return {end:s.phase,score:s.score,history:s.actionHistory.length,errors:s.runtimeFailure,frames:stats(frames),over100:slow.length,over250:slow.filter(a=>a.ms>250).length,slow:slow.sort((a,b)=>b.ms-a.ms),quiet:quiet.sort((a,b)=>b.ms-a.ms).slice(0,12),functions:Object.fromEntries(Object.entries(samples).map(([k,v])=>[k,stats(v)])),worker:s.playbackDiagnostics};
 });
 assert.equal(report.end,'end');assert.equal(errors.length,0,JSON.stringify(errors));assert.ok(report.history>=240);
 clearInterval(timer);
 if(process.env.CAPTURE_FIXTURES){
  const picks=await page.evaluate(()=>[...reviewPicks].sort((a,b)=>Number(b[0]==='late')-Number(a[0]==='late')||b[1].ms-a[1].ms).slice(0,4).map(([key,v])=>({key,ms:Math.round(v.ms),action:v.action})));
  console.log('Selected clips',picks);
  assert.ok(picks.some(p=>p.key==='late'),'a late-match heavy queue is required');fs.mkdirSync('frame-fixtures',{recursive:true});
  await page.addScriptTag({content:'window.encodeFrameFixture='+encodeFixture.toString()});
  for(const pick of picks){
   const packed=await page.evaluate(async key=>{
    const pick=reviewPicks.get(key);reviewPicks.delete(key);
    const enc=window.encodeFrameFixture(pick.data);
    const stream=new Blob([JSON.stringify(enc)]).stream().pipeThrough(new CompressionStream('gzip'));
    const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
    let text='';for(let i=0;i<bytes.length;i+=16000)text+=String.fromCharCode(...bytes.subarray(i,i+16000));
    return btoa(text);
   },pick.key);
   const bytes=Buffer.from(packed,'base64');console.log('case',pick.key,pick.action,bytes.length);fs.writeFileSync('frame-fixtures/'+pick.key+'.json.gz',bytes);pick.bytes=bytes.length;
  }
  fs.writeFileSync('frame-fixtures/index.json',JSON.stringify(picks));console.log('FRAME_CASES',JSON.stringify(picks));
 }
 fs.writeFileSync(out,JSON.stringify(report));
 console.log('FRAME_REPORT '+JSON.stringify({...report,slow:report.slow.slice(0,8),quiet:report.quiet.slice(0,3)}));
}finally{await browser.close();}