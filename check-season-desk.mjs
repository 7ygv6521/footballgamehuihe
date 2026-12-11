import assert from 'node:assert/strict';
const {chromium}=await import(process.env.RUNNER_TEMP+'/desk/node_modules/playwright-core/index.mjs');
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
try{
 for(const width of [390,1000]){
  const page=await browser.newPage({viewport:{width,height:840},deviceScaleFactor:1}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const dir='season-desk-preview',url='http://localhost:8891/'+dir+'/';await page.goto(url);await page.evaluate(()=>document.fonts.ready);
  for(const scene of ['cup','bye','yellow']){
   await page.locator('[data-mode="'+scene+'"]').click();
   const s=page.locator('#summary');assert(await s.getByText(scene==='yellow'?'主场对阵滨海蓝星':scene==='bye'?'主场对阵松林':'客场对阵松林',{exact:true}).isVisible());
   assert(await s.getByText('停赛一场',{exact:true}).isVisible());
   await page.getByRole('button',{name:'查看本场名单'}).click();
   assert((await page.locator('dialog .roster li').count())===16);assert.equal(await page.locator('dialog .roster .ban').count(),scene==='bye'?1:0);
   await page.keyboard.press('Escape');await s.getByRole('button',{name:/查看积分榜/}).click();assert.equal(await page.locator('dialog tbody tr').count(),10);assert.equal(await page.locator('dialog .mine td').first().innerText(),scene==='yellow'?'6':'4');
   await page.getByRole('button',{name:'关闭'}).click();await page.reload();assert.equal(await page.locator('[data-mode="'+scene+'"]').getAttribute('aria-pressed'),'true');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  await page.locator('[data-mode="cup"]').click();await page.locator('[data-mode="cup"]').evaluate(b=>b.blur());await page.locator('main').screenshot({type:'jpeg',quality:89,path:dir+'/'+(width===390?'mobile':'overview')+'.jpg'});assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser.close()}
