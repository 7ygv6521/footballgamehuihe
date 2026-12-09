import assert from 'node:assert/strict';
import {diveFrame,variants,impact,duration} from '../src/motion-review/dive-scenes.js';
import {keeperArms} from '../src/game/presentation/keeper-arms.js';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE);
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
try{
 for(const key of Object.keys(variants)){
  const hit=diveFrame(key,impact),getArms=s=>keeperArms(s.body,1,s.body.angle,s.mode,{reach:s.reach,target:s.target,lead:s.dir});
  const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  const hits=getArms(hit).filter(a=>dist(a.hand,hit.ball)<.85);
  assert.equal(hits.length,key==='catch'?2:1,key+' contact');
  assert.ok(Math.abs(hit.body.x)>8);
  for(let t=0;t<=duration;t+=.01){
   for(const a of getArms(diveFrame(key,t))){
    assert.ok(Math.abs(dist(a.elbow,a.shoulder)-.84)<1e-8);
    assert.ok(Math.abs(dist(a.elbow,a.hand)-.86)<1e-8);
   }
  }
  assert.ok(dist(hit.ball,diveFrame(key,impact+.00001).ball)<.001);
  assert.ok(key!=='fist'||getArms(hit).filter(a=>a.closed).length===1);
  console.log('CONTACT_OK',key,'pelvis travel',hit.body.x,'touching hands',hits.length);
  const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
  await page.goto('http://localhost:8842/footballgamehuihe/keeper-dives/?clip='+key);
  await page.waitForSelector('#pitch[data-ready=true]');
  await page.click('#contact');assert.equal(await page.locator('#play').textContent(),'继续');
  await page.click('#slow');await page.click('#replay');
  assert.equal(await page.locator('#slow').getAttribute('aria-pressed'),'true');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser.close();}
