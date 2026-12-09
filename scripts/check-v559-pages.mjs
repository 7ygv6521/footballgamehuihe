import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE);
const host=process.env.MATCH_SITE||'http://127.0.0.1:8837/footballgamehuihe/';
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
try{
 for(const path of ['', 'game-v5-59/']){
  const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(host+path);
  await p.locator('script[src*="main.js"]').waitFor({state:'attached'});
  await p.locator('#show-settings').click();await p.locator('#must-not-lose').selectOption('0');
  await p.locator('[data-close="settings-dialog"]').click();
  const version=await p.evaluate(async()=>{
   const u=document.querySelector('script[src*="main.js"]').src;
   const {game}=await import(u);window.matchProbe=game;if(game.state.mustNotLoseSide!==0)throw Error("Match objective not retained");game.startMatch();return game.buildMatchRecord().gameVersion;
  });
  assert.equal(version,'v5.59.0-set-pieces');
  await p.waitForFunction(()=>matchProbe.state.actionHistory.length>=3,null,{timeout:90000});
  const diag=await p.evaluate(()=>matchProbe.state.playbackDiagnostics);
  assert.ok(diag.workerAvailable&&diag.completedPlans>0&&!diag.workerErrors);
  assert.deepEqual(errors,[]);console.log('MATCH_PAGE',path||'home',version,diag.completedPlans);
  await p.close();
 }
 for(const path of ['game-v5-57/','game-v5-59-set-piece-lab/']){const p=await browser.newPage();assert.ok((await p.goto(host+path)).ok());await p.close();}
}finally{await browser.close();}
