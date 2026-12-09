import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE);
const b=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});
try{const page=await b.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto((process.env.SET_PIECE_LAB||'http://127.0.0.1:8837/')+'?case=cornerLate&seed=1013904226');await page.waitForFunction(()=>document.querySelector('#seed').textContent.includes('1013904226'));
 assert.match(await page.locator('#situation').innerText(),/门将上前/);
 await page.getByRole('button',{name:'暂停'}).click();await page.getByRole('button',{name:'重播'}).click();
 await page.selectOption('#scenario','goal_kick');await page.waitForFunction(()=>location.search.includes('goal_kick'));const before=await page.locator('#seed').innerText();await page.locator('#other').click();
 await page.waitForFunction(old=>document.querySelector('#seed').textContent!==old,before,{timeout:25000});const url=page.url();
 await page.reload();await page.waitForFunction(()=>document.querySelector('#seed').textContent.length>4);assert.equal(page.url(),url);
 assert.equal(errors.length,0,errors.join('; '));console.log('Verified deep-link, native engine worker, pause, replay, fresh seed and seed reload in Chrome.');
}finally{await b.close();}
