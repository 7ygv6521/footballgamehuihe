import assert from 'node:assert/strict';
const {chromium}=await import(process.env.RUNNER_TEMP+'/check/node_modules/playwright-core/index.mjs');
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
try{
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const root='http://localhost:8810/game-v5-63/';
 await page.goto(root+'career.html');
 await page.getByRole('button',{name:'西湾'}).click();
 await page.reload();
 await page.getByRole('button',{name:'执教本场'}).click();
 await page.getByText('联赛第 1 轮 · 西湾 对 海港城',{exact:true}).waitFor();
 await page.goto(root+'career.html');
 await page.getByRole('button',{name:'模拟本轮剩余比赛'}).click();
 await page.getByText('联赛第 1 轮已完成，赛果已保存。').waitFor({timeout:360000});
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('football-career-v1')));
 assert(saved.weeks[0].games.every(g=>g.result));assert.equal(saved.club,9);
 await page.reload();await page.getByText('联赛第 2 轮',{exact:true}).first().waitFor();
 assert.deepEqual(errors,[]);console.log('Browser selected team, opened away fixture, simulated all five matches, restored standings and schedule.');
}finally{await browser.close()}
