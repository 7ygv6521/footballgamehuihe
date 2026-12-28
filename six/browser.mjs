// Run against a built site with node broadcast/check-live.mjs.
import {chromium} from 'playwright-core';
import {mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
mkdirSync('qa',{recursive:true});
const base=process.env.LIVE_URL||'http://127.0.0.1:8153/arena-live/';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
 page.setDefaultTimeout(115000);
 // A disposable browser context with pre-existing data. Verify the preview
 // never edits or clears this origin's storage when loading or switching games.
 await page.addInitScript(()=>{
  if(location.protocol!=='http:'&&location.protocol!=='https:')return;
  if(localStorage.getItem('career-canary')===null)localStorage.setItem('career-canary','unchanged');
  window.storageMutations=[];
  for(const k of ['setItem','removeItem','clear']){
   const orig=Storage.prototype[k];Storage.prototype[k]=function(...args){window.storageMutations.push(k);return orig.apply(this,args)}
  }
 });
 const errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
 page.on('console',m=>{
  if(m.type()==='error'){errors.push(m.text());console.error('BROWSER',m.text().slice(0,850))}
 });
 page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])});
 page.on('requestfailed',r=>{
  const err=r.failure()?.errorText;
  if(err!=='net::ERR_ABORTED')errors.push([err,r.url()])
 });
 const quick=process.env.QUICK;
 const shots=async k=>page.screenshot({path:'qa/live-'+k+'.jpg',type:'jpeg',quality:89});
 for(const n of quick?[1,2]:[1,2,3,4,5]){
  const t0=Date.now();
  await page.goto(base+'?test&match='+n+(n===1?'&goal=1':''),{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.liveTest||document.getElementById('message')?.textContent?.includes('失败'));
  const result=await page.evaluate(()=>{
   const {clip:c,seek,renderer,camera}=window.liveTest;
   const goal=c.goals[0],f=seek(goal?goal.time-.07:16);
   return {score:c.score,seed:c.seed,duration:c.duration,events:c.events.length,size:[renderer.domElement.width,renderer.domElement.height],
     end:c.sample(c.duration).seconds,current:f.seconds,clockDiff:Math.abs(f.seconds-window.liveTest.time),goals:c.goals,ball:f.ball,ok:localStorage.getItem('career-canary')==='unchanged'&&!storageMutations.length}
  });
  console.log('BROWSER6',JSON.stringify({n,ms:Date.now()-t0,...result}));
  assert.ok((n===5||result.clockDiff<10)&&result.ok&&result.size.join()==='1920,1080');
  assert.ok(n===5?result.duration>=2000:result.duration>=480);
  assert.ok(result.end>=(n===5?5400:480));
  assert.deepEqual(result.score,[[2,0],[0,1],[1,0],[0,1],[3,3]][n-1]);
  if(n<=2)await shots('fixture'+n);
  if(n===1){
   await page.evaluate(()=>liveTest.seek(6.4));await shots('open');
   await page.evaluate(()=>{let a=liveTest.clip.goals[0];liveTest.seek(a?a.finish+1.5:20)});
   await shots('goal');
   const re=await page.evaluate(()=>{
    const l=liveTest,t=l.time,f=l.seek(t);
    l.seek(5);const g=l.seek(t);
    l.again();l.pause();const r=l.replay;l.again();l.pause();
    return r&&JSON.stringify(g)===JSON.stringify(f)&&Math.abs(l.time-t)<.001
   });
   assert(re);
   await page.evaluate(()=>{liveTest.seek(1);liveTest.play()});await page.waitForFunction(()=>liveTest.time>1.12);
   await page.evaluate(()=>liveTest.pause());
  }
  if(n===2){
   const save=await page.evaluate(()=>{let e=liveTest.clip.events.find(e=>e.type==='save');if(e)liveTest.seek(e.time);return !!e});
   if(save)await shots('save')
  }
  assert(await page.evaluate(()=>!storageMutations.length))
 }
 assert.deepEqual(errors,[]);
 console.log('CHROME6 PASS')
}finally{await browser.close()}