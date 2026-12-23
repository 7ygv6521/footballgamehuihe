import assert from 'node:assert/strict';
const {chromium}=await import(process.env.RUNNER_TEMP+'/check/node_modules/playwright-core/index.mjs');
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
try{
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const root=process.env.MATCH_TEST_ROOT||'http://localhost:8810/game-v5-65/';
 await page.goto(root);
 assert.match(await page.title(),/5\.65/);
 await page.evaluate(async()=>{
   const {game}=await import(document.querySelector('script[type=module][src*="main.js"]').src);
   window.fixture=game;game.state.autoPlay=true;game.startMatch();
 });
 await page.waitForFunction(()=>window.fixture?.state?.playbackDiagnostics?.completedPlans>=3&&window.fixture.state.actionHistory.length>=4,null,{timeout:60000}).catch(async e=>{console.log(await page.evaluate(()=>[window.fixture?.state.phase,window.fixture?.state.playbackDiagnostics]));throw e});
 const result=await page.evaluate(()=>{
   const g=window.fixture;
   const metrics={...g.state.playbackDiagnostics};
   g.setSuspended(true);
   const mental=g.teams.flat().map(p=>[p,p.mental]);
   for(let i=0;i<3500&&g.state.phase!=='end';i++){
     if(g.state.phase==='halftime'){g.resumeSecondHalf();continue}
     if(g.state.phase==='tactics')g.advanceRound();
     if(!g.state.event)g.chooseAutoAction(g.state.nextSide);
     const e=g.state.event;if(e){e.elapsed=e.duration;g.updateEventMotion(e);g.finishEvent()}
   }
   return {metrics,phase:g.state.phase,tick:g.state.matchForm.lastTick,score:g.state.score,trailed:g.state.matchForm.trailed,stable:mental.every(([p,m])=>p.mental===m),form:g.teams.flat().map(p=>p.formTier)};
 });
 console.log('FRIENDLY',JSON.stringify(result),errors);
 assert.equal(result.phase,'end');assert.equal(result.tick,80);assert(result.stable);assert(result.form.every(t=>t>=-2&&t<=2));assert.equal(result.metrics.workerErrors,0);assert.deepEqual(errors,[]);
}finally{await browser.close()}
