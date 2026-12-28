import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:720}});
 const errors=[];page.on('pageerror',err=>{errors.push(String(err));console.error('EXCEPTION',String(err).slice(0,340))});
 page.on("console",m=>{if(m.type()==="error")console.error('CONSOLE',m.text().slice(0,360))});
 page.on('requestfailed',r=>console.error('request',r.url().slice(0,50),r.failure()));
 const file=pathToFileURL(process.argv[2]||'Matchday.html').href;
 for(const n of [1,2,3,4,5]){
  await page.goto(file+'?test&match='+n,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.liveTest||document.querySelector('#message').textContent.includes('失败'),null,{timeout:175000});
  const row=await page.evaluate(()=>{
   if(!window.liveTest)throw Error(document.querySelector('#message').textContent);
   const l=liveTest,c=l.clip;
   let pick=c.goals[0]?.finish||c.duration*.4;
   const first=l.seek(pick),end=l.seek(c.duration);
   const repeat=l.seek(pick);
   if(JSON.stringify(first)!==JSON.stringify(repeat))throw Error('non-repeatable seek');
   return [c.seed,c.duration,end.half,end.seconds,end.score]
  });
  console.log('OFFLINE',n,JSON.stringify(row));assert.equal(row[2],2);assert.ok(row[3]>=(n===5?5400:480));
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}