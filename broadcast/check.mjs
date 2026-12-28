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
 await page.goto('http://127.0.0.1:8153/arena/?test=1');
 await page.waitForFunction(()=>!!window.lab,null,{timeout:48000});
 await page.evaluate(()=>document.fonts.ready);
 const [cs,len,report]=await page.evaluate(()=>[window.lab.chapters,lab.duration,lab.audit()]);
 console.log('CHECK',len,JSON.stringify(report));
 const at=(i,t)=>cs[i].start+(t-cs[i].from)/cs[i].rate;
 const seen={};
 for(const [name,i,t] of [['open',0,1.5],['trap',0,6.68],['hold',0,4.53],['catch',0,1.97],['cross',0,5.8],['run',0,7.87],['live',0,9.38],['net',0,10.06],['portrait',1,12.45],['finale',1,15.23],['side',2,9.38],['chase',3,9.38],['boot',3,8.32],['dive',4,9.82],['post',4,9.38],['stop',4,10.38],['start',5,16.56]]){
  let frame=await page.evaluate(t=>lab.seek(t),at(i,t));
  if(t===9.38){
    const state=JSON.stringify([frame.p,frame.ball],(k,v)=>typeof v==='number'?v.toFixed(4):v);
    if(seen.shot)assert.equal(state===seen.shot,true);seen.shot=state
  }
  await page.screenshot({path:'qa/'+name+'.jpg',type:'jpeg',quality:90,timeout:70000});
  console.log('CHECK',name,frame.index,frame.time);
 }
 assert.equal(report.errors.length,0);assert.equal(report.contacts.length,12);assert.equal(report.blocked[0],0);assert.ok(report.minHandY>.04&&report.glove>.16);assert.ok(report.contacts.every(([, ,d])=>d>.193&&d<.281));assert.equal(report.res[0],1920);assert.equal(report.visible,report.checked);
 console.log('SUCCESS same shot in all four views');
 await page.goto('http://127.0.0.1:8153/arena/');
 page.setDefaultTimeout(100000);
 await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>0.12&&document.querySelector('#waiting').hidden);
 await page.keyboard.press('Space');
 await page.keyboard.press('3');
 await page.waitForFunction(()=>document.querySelector('#chapters').value==='2');
 const t0=await page.locator('#seek').inputValue();
 await page.keyboard.press('ArrowRight');
 await page.waitForFunction((t0)=>Number(document.querySelector('#seek').value)>Number(t0)+.9,t0);
 await page.keyboard.press('6');
 await page.waitForFunction(()=>document.querySelector('#chapters').value==='5');
 assert.equal(faults.length,0);
 console.log('SUCCESS playback, seek, pause, replay and restart controls');
}finally{await browser.close()}
