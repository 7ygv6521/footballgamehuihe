import {chromium} from 'playwright-core';
import {mkdirSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
mkdirSync('qa',{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const faults=[];
 const page=await browser.newPage({viewport:{width:1152,height:648},deviceScaleFactor:1});
 page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log('CHECK',m.text().slice(0,1050))});
 page.on('pageerror',e=>{faults.push(e.message);console.log('CHECK ERROR',e.stack)});
 const publicUrl=process.env.PUBLIC_URL;
 const base=publicUrl||'http://127.0.0.1:8153/arena/';
 page.setDefaultTimeout(115000);
 page.on('response',r=>{if(r.status()>=400)faults.push([r.status(),r.url()])});
 await page.goto(base+'?test=1');
 await page.waitForFunction(()=>window.lab!=null);
 const count=await page.evaluate(()=>lab.count);
 const reports=[];
 for(let i=0;i<count;i++){
  const [clip,q]=await page.evaluate(i=>{if(i)lab.choose(i);return [lab.info,lab.audit()]},i);
  reports.push(q);console.log('CHECK',i+1,clip.title,JSON.stringify(q));
  if(publicUrl)continue;
  const at=(index,t)=>{const c=clip.chapters.find(c=>c.index===index);return c.start+(t-c.from)/c.rate};
  const frames=[['live',0,clip.shotTime],['side',2,clip.goalTime-.08],['dive',4,clip.goalTime-.12],['face',1,clip.goalTime+3.43]];
  if(!clip.goal){frames.pop();frames.push(['hold',2,clip.goalTime+.16])}
  for(const [name,index,time] of frames){
   await page.evaluate(t=>{lab.seek(t)},at(index,time));
   await page.screenshot({path:'qa/'+(i+1)+'-'+name+'.jpg',type:'jpeg',quality:87,timeout:90000})
  }
 }
 for(const q of reports){
  assert.equal(q.errors.length,0);assert.ok(q.floor>.055,"hand underground");
  assert.equal(q.identical,110);
  assert.equal(q.res[0],1920);
  assert.ok(!q.missing[0]&&!q.blocked[0],'Ball out of frame or obstructed');
  assert.ok(q.contacts.every(d=>d>.17&&d<.30),'Boot alignment');
 }
 await page.goto(base+'?clip=2');
 await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>.1&&document.querySelector('#waiting').hidden);
 await page.keyboard.press('Space');
 await page.keyboard.press('3');
 await page.waitForFunction(()=>document.querySelector('#chapters').value==='2');
 await page.keyboard.press(']');
 await page.waitForFunction(()=>new URL(location.href).searchParams.get('clip')==='3'&&document.querySelector('#chapters').value==='0');
 await page.evaluate(()=>{document.querySelector('#prev').click();document.querySelector('#cycle').click()});
 assert.equal(await page.locator('#clips').inputValue(),'1');
 assert.equal(await page.locator('#cycle').getAttribute('aria-pressed'),'false');
 assert.equal(faults.length,0,JSON.stringify(faults));
 console.log('SUCCESS',count,'clips, four-angle replay, pause, chapter jump, next and previous clip');
}finally{await browser.close()}