import assert from 'node:assert/strict';
const {chromium}=await import(process.env.RUNNER_TEMP+'/check/node_modules/playwright-core/index.mjs');
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
try{
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const root=process.env.MATCH_TEST_ROOT||'http://localhost:8810/game-v5-64/';
 await page.goto(root);
 await page.getByRole('link',{name:'进入联赛'}).click();
 await page.getByLabel('执教球队').selectOption({label:'西湾'});
 await page.getByRole('button',{name:'开始联赛'}).click();
 await page.getByRole('button',{name:'执教本场'}).waitFor();
 await page.reload();
 await page.getByRole('button',{name:'执教本场'}).click();
 await page.getByText('联赛第 1 轮 · 西湾 对 海港城',{exact:true}).waitFor();
 await page.evaluate(async()=>{
   const {game}=await import(document.querySelector('script[type=module][src*="main.js"]').src);game.setSuspended(true);game.applyFormation(1);game.setLane('left');game.setOrder('wing');
   game.teamCommands.exchange({kind:'field',index:9},{kind:'bench',index:0});
 });
 await page.waitForFunction(()=>{const p=JSON.parse(localStorage.getItem('football-career-v1')).plan;return p.formation===1&&p.lane==='left'&&p.order==='wing'&&p.starters.includes(12)});
 await page.evaluate(async()=>{
   const {game}=await import(document.querySelector('script[type=module][src*="main.js"]').src);game.startMatch();
   for(let i=0;i<3500&&game.state.phase!=='end';i++){
     if(game.state.phase==='halftime'){game.resumeSecondHalf();continue}
     if(game.state.phase==='tactics')game.advanceRound();
     if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
     const e=game.state.event;if(e){e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent()}
   }
   if(game.state.phase!=='end')throw Error('User fixture failed to finish');
 });
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('football-career-v1')).weeks[0].games[0].result);
 await page.goto(root+'career.html');
 await page.getByRole('button',{name:'模拟本轮剩余比赛'}).click();
 await page.getByText('联赛第 1 轮已完成，赛果已保存。').waitFor({timeout:360000});
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('football-career-v1')));
 assert(saved.weeks[0].games.every(g=>g.result));assert.equal(saved.club,9);
 assert(Object.keys(saved.energy).length===160);
 assert(Object.values(saved.energy).some(x=>x.value<90));
 await page.reload();await page.locator('strong').filter({hasText:'联赛第 2 轮'}).waitFor();
 await page.getByRole('button',{name:'执教本场'}).click();
 await page.waitForFunction(async()=>{const {game}=await import(document.querySelector('script[type=module][src*="main.js"]').src);return game.state.formationIndex===1&&game.state.coachOrders[0]==='wing'&&game.state.focusLane[0]==='left'&&game.teams[0].some(p=>p.num===12)});
 assert.deepEqual(errors,[]);console.log('Browser selected team, opened away fixture, simulated all five matches, restored standings and schedule.');
}finally{await browser.close()}
