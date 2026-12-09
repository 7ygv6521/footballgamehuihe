import assert from 'node:assert/strict';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE);const b=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
try{for(const kind of ['throw','keeper','catch','parry']){
 const page=await b.newPage({viewport:{width:390,height:820}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:8842/release-motion-review/?clip='+kind);
 await page.waitForFunction(()=>document.querySelector('video').readyState>=2);
 await page.click('#slow');assert.equal(await page.locator('video').evaluate(v=>v.playbackRate),.35);
 await page.click('#contact');await page.waitForFunction(()=>document.querySelector('video').paused);
 await page.click('#wide');await page.waitForFunction(()=>{const v=document.querySelector('video');return v.currentSrc.includes('-wide')&&v.readyState>=2});
 if(kind==='keeper')await page.click('#drop');
 await page.click('#replay');await page.waitForFunction(()=>!document.querySelector('video').paused);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);await page.close();
}console.log('Checked both mobile video pages, playback and freeze frames.');}finally{await b.close();}
