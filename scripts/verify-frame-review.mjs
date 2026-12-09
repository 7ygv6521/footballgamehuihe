import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import fs from 'node:fs';
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE);
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
const host='http://127.0.0.1:8844/footballgamehuihe/game-v5-57-preview/';
try{
 const page=await browser.newPage({viewport:{width:1280,height:800}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/api/**',r=>r.fulfill({status:404,body:'static'}));
 await page.addInitScript(()=>{
  let previous=0;
  window.clipGaps=[];window.sentCounts=[];
  const post=Worker.prototype.postMessage;
  Worker.prototype.postMessage=function(message,...rest){
   if(message?.source&&window.reviewCheck)window.sentCounts.push({pastRoutineRecords:(message.routineState?.queue||[]).reduce((n,f)=>n+(f.before?.history?.length||0),0),rounds:message.source.graph.state.roundHistory?.length,preparations:message.source.graph.state.preparationHistory?.length});
   return post.call(this,message,...rest);
  };
  function frame(t){if(window.reviewCheck&&!window.reviewFrozen){const gap=t-(previous||window.reviewCheck.startedAt);if(gap>0)clipGaps.push(gap);previous=t;}requestAnimationFrame(frame);}
  requestAnimationFrame(frame);
 });
 await page.goto(host+'review/');
 const items=await (await page.request.get(host+'fixtures/index.json')).json();
 const results=[];
 for(const item of items){
  const pair={};
  for(const [id,version] of [['old','V5.56'],['next','preview']]){
   await page.locator('#clip').selectOption(item.key);
   await page.locator('#'+id).click();
   await page.waitForFunction(({key,old})=>{
    const w=document.querySelector('iframe')?.contentWindow;
    return w?.location.search.includes('clip='+key)&&w.location.pathname.includes('/reference/')===old&&w.reviewFrozen&&w.reviewCheck?.result;
   },{key:item.key,old:id==='old'},{timeout:90000});
   pair[version]=await page.evaluate(()=>{
    const w=document.querySelector('iframe').contentWindow,g=w.clipGaps.slice().sort((a,b)=>a-b);
    return {...w.reviewCheck,packets:w.sentCounts,frames:g.length,maxGap:Math.round(g.at(-1)||0),over100:g.filter(t=>t>100).length};
   });
  }
  assert.deepEqual(pair['V5.56'].plan,pair.preview.plan);assert.deepEqual(pair['V5.56'].result,pair.preview.result);
  assert.equal(pair.preview.plan.event,item.action[0]);assert.ok(pair.preview.frames>2);
  results.push({key:item.key,...pair});console.log('REPLAY',JSON.stringify(results.at(-1)));
 }
 await page.locator('#again').click();await page.waitForFunction(()=>document.getElementById('status').textContent.includes('正在播放'),null,{timeout:90000});
 await Promise.all([page.waitForURL(host),page.locator('a[href="../"]').click()]);
 await page.locator('script[src*="main.js"]').waitFor({state:'attached'});
 await page.evaluate(async()=>{const {game}=await import(document.querySelector('script[src*="main.js"]').src);window.freeMatch=game;game.startMatch();});
 await page.waitForFunction(()=>freeMatch.state.actionHistory.length>=4,null,{timeout:90000});
 assert.equal(await page.evaluate(()=>freeMatch.state.runtimeFailure||false),false);
 assert.deepEqual(errors,[]);fs.writeFileSync('replay-check.json',JSON.stringify(results));
}finally{await browser.close();}
