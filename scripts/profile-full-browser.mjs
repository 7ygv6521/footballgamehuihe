import assert from 'node:assert/strict';
import fs from 'node:fs';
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
  let work=[];
  const tag=()=>{const s=window.trial?.state,e=s?.event;return s?[s.actionHistory.length,s.round,e?.type||s.phase,e?.result?.outcome||'',e?.actor?.num||0]:[]};
  window.frameProbe=(name,fn)=>{const before=performance.now(),action=tag();try{return fn();}finally{const ms=performance.now()-before;if((samples[name]??=[]).length<200000)samples[name].push(ms);if(ms>=5)work.push({name,ms:Math.round(ms),action});}};
  function frame(t){const s=window.trial?.state;if(s&&s.phase!=='setup'){
   const action=tag(),dt=t-last;
   if(last){frames.push(dt);if(dt>100)slow.push({ms:Math.round(dt),action,work});}
   const b=s.ball,e=s.event,moved=Math.hypot(b.x-bx,b.y-by,(s.ballZ||0)-bz)>.05;
   if(moved||oldEvent!==e){if(still>=100&&oldEvent)quiet.push({ms:Math.round(still),slot:s.actionHistory.length,type:oldEvent.type});still=0;bx=b.x;by=b.y;bz=s.ballZ||0;}else if(last&&dt<100)still+=dt;
   oldEvent=e;last=t;
  }work=[];requestAnimationFrame(frame);}requestAnimationFrame(frame);
 },{seed:Number(seedArg),rate:Number(clockArg)});
 await page.goto('http://127.0.0.1:8844/'+dir+'/');
 await page.evaluate(async()=>{const {game}=await import(document.querySelector('script[src*="main.js"]').src);window.trial=game;game.startMatch();});
 await page.waitForFunction(()=>window.trial.state.phase==='end'||window.trial.state.runtimeFailure,null,{timeout:1200000,polling:750});
 const report=await page.evaluate(()=>{
  const s=trial.state,{slow,frames,quiet,samples}=frameData;const sorted=x=>x.slice().sort((a,b)=>a-b);const stats=x=>{const v=sorted(x);return [v.length,v[Math.floor(v.length*.95)],v.at(-1)].map(Math.round);};
  return {end:s.phase,score:s.score,history:s.actionHistory.length,errors:s.runtimeFailure,frames:stats(frames),over100:slow.length,over250:slow.filter(a=>a.ms>250).length,slow:slow.sort((a,b)=>b.ms-a.ms),quiet:quiet.sort((a,b)=>b.ms-a.ms).slice(0,12),functions:Object.fromEntries(Object.entries(samples).map(([k,v])=>[k,stats(v)])),worker:s.playbackDiagnostics};
 });
 assert.equal(report.end,'end');assert.equal(errors.length,0,JSON.stringify(errors));assert.ok(report.history>=240);
 fs.writeFileSync(out,JSON.stringify(report));
 console.log('FRAME_REPORT '+JSON.stringify({...report,slow:report.slow.slice(0,8),quiet:report.quiet.slice(0,3)}));
}finally{await browser.close();}