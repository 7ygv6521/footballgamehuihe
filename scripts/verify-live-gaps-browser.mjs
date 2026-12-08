// Compare the previous and current Pages mounts in the same Chrome session.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_CORE || 'playwright-core');
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
const report={};
try{
 for(const cpuRate of [1,3])for(const directory of (cpuRate===1?['game-v5-55','game-v5-56']:['game-v5-56','game-v5-55'])){
  const context=await browser.newContext(),page=await context.newPage();
  if(cpuRate>1){const session=await context.newCDPSession(page);await session.send('Emulation.setCPUThrottlingRate',{rate:cpuRate});}
  await page.route('**/api/**',r=>r.fulfill({status:404,body:'static host'}));
  const errors=[];page.on('pageerror',err=>errors.push(String(err)));
  await page.addInitScript(()=>{
   window.textMeasures=0;
   const measure=CanvasRenderingContext2D.prototype.measureText;
   CanvasRenderingContext2D.prototype.measureText=function(text){window.textMeasures++;return measure.call(this,text);};
   window.scanFrames=0;const scale=CanvasRenderingContext2D.prototype.scale;CanvasRenderingContext2D.prototype.scale=function(x,y){if(y===1&&Math.abs(x)>=.929&&Math.abs(x)<.985)window.scanFrames++;return scale.call(this,x,y);};
   let seed=445001;
   Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  });
  await page.goto('http://127.0.0.1:8844/footballgamehuihe/'+directory+'/');
  await page.evaluate(async()=>{
   const {game}=await import(document.querySelector('script[type="module"][src*="main.js"]').src);
   window.trialGame=game;
   window.frameGaps=[];window.textMeasures=0;
   let last=performance.now();
   function frame(now){window.frameGaps.push(now-last);last=now;requestAnimationFrame(frame);}
   requestAnimationFrame(frame);game.startMatch();
  });
  await page.waitForFunction(()=>window.trialGame.state.actionHistory.length>=18,null,{timeout:180000});
  const result=await page.evaluate(()=>{
   const game=window.trialGame,gaps=window.frameGaps.slice(1).sort((a,b)=>a-b);
   return {measurementsPerFrame:window.textMeasures/Math.max(1,gaps.length),scanFrames:window.scanFrames,actions:game.state.actionHistory.length,phase:game.state.phase,
    metrics:game.state.playbackDiagnostics,frameP95:gaps[Math.floor(gaps.length*.95)],maxFrameGap:gaps.at(-1)};
  });
  if(directory==='game-v5-56')assert.equal(result.scanFrames,0);
  assert.equal(errors.length,0,JSON.stringify(errors));assert.ok(result.metrics.workerAvailable);
  assert.equal(result.metrics.workerErrors,0);assert.equal(result.metrics.timeouts,0);
  assert.ok(result.metrics.readyAtBoundary>0);
  report[directory+'-cpu'+cpuRate]={...result,errors};await context.close();
 }
 writeFileSync('live-gaps-browser.json',JSON.stringify(report,null,2));console.log(report);
}finally{await browser.close();}
