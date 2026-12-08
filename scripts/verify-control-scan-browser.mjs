import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_CORE);
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
try {
 const page=await browser.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.route('**/api/**',route=>route.fulfill({status:200,contentType:'application/json',body:'{"comments":[],"matches":[]}'}));
 await page.addInitScript(()=>{
  let state=445001;Math.random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const scale=CanvasRenderingContext2D.prototype.scale;window.glanceFrames=0;
  CanvasRenderingContext2D.prototype.scale=function(x,y){
   if(y===1&&Math.abs(x)>=.929&&Math.abs(x)<.985) window.glanceFrames++;
   return scale.call(this,x,y);
  };
 });
 const base='http://127.0.0.1:8844/footballgamehuihe/';
 await page.goto(base);assert.match(await page.title(),/V5\.55/);
 await page.evaluate(async()=>{
  const {game}=await import(document.querySelector('script[type="module"][src*="main.js"]').src);
  window.gameCheck=game;game.startMatch();
 });
 await page.waitForFunction(()=>window.glanceFrames>0&&window.gameCheck.state.actionHistory.length>=18,null,{timeout:180000});
 const report=await page.evaluate(()=>({matchGlanceFrames:window.glanceFrames,events:window.gameCheck.state.actionHistory.length,worker:window.gameCheck.state.playbackDiagnostics}));
 assert.ok(report.worker.workerAvailable);assert.equal(report.worker.workerErrors,0);
 await page.goto(base+'animation-atomic-v471/#action-24');await page.locator('#action-24').scrollIntoViewIfNeeded();
 assert.match(await page.locator('#action-24 h2').textContent(),/控球抬头观察/);
 await page.waitForFunction(()=>window.glanceFrames>0);
 const labFrames=await page.evaluate(()=>window.glanceFrames);
 assert.deepEqual(errors,[]);console.log(JSON.stringify({...report,labGlanceFrames:labFrames,errors}));
}finally{await browser.close();}
