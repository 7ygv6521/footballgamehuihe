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
 const label=await page.evaluate(async()=>{
  const nodes=[...document.querySelectorAll('#freeze span,#angles span,#live-link span')],str=nodes.filter(n=>!n.closest('#live-link')).map(n=>n.textContent).join('')+document.querySelector('#live-link span').textContent;
  await document.fonts.ready;
  const font='700 28px Match',canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d');ctx.font=font;
  const forms=[...str].map((char)=>{
   ctx.clearRect(0,0,50,50);ctx.fillText(char,5,36);
   return canvas.toDataURL()
  });
  return [str,nodes.every(node=>getComputedStyle(node).fontFamily.startsWith('Match')),document.fonts.check(font,str),new Set(forms).size]
 });
 assert.deepEqual(label,['定格射门高位侧面身后门后看全场',true,true,13]);
 console.log('CHECK Chinese frame controls, angles and full match navigation glyphs');
 const liveLink=await page.locator('#picker #live-link').evaluate(a=>[a.getAttribute('href'),a.target,a.relList.contains('noopener')]);
 assert.deepEqual(liveLink,['../arena-live/','_blank',true]);
 const count=await page.evaluate(()=>lab.count);
 assert.equal(count,16);const reports=[];const seeds=new Set();
 for(let i=0;i<count;i++){
  const [clip,q]=await page.evaluate(i=>{if(i)lab.choose(i);return [lab.info,lab.audit()]},i);
  assert.ok(!seeds.has(clip.seed));seeds.add(clip.seed);reports.push(q);console.log('CHECK',i+1,clip.title,JSON.stringify(q));
  if(!i){
   await page.keyboard.press('f');
   const a=await page.evaluate(()=>lab.frame);
   assert.ok(Math.abs(a[1]-clip.shotTime)<1e-8);
   for(const index of [2,3,4,0]){
    await page.evaluate(index=>document.querySelector('[data-angle="'+index+'"]').click(),index);
    const b=await page.evaluate(()=>lab.frame);
    assert.equal(b[0],index);
    assert.ok(a.every((v,i)=>!i||Math.abs(v-b[i])<1e-8),'Same instant, different camera');
    if(!publicUrl&&index===3)await page.screenshot({path:'qa/1-frame.jpg',type:'jpeg',quality:89,timeout:90000})
   }
   await page.keyboard.press('.');
   const step=await page.evaluate(()=>lab.frame[1]);
   assert.ok(Math.abs(step-clip.shotTime-1/60)<1e-8);
   await page.keyboard.press(',');
   console.log('CHECK same-instant angle and frame controls passed')
  }
  // Also run these checks against the public bundle. The expected IDs come
  // from the match records, independently of any events the compiler emits.
  const {touch}=q,block=touch.block,receive=touch.recovery;
  const expectedBlock={4:[101,159,3,'foot'],6:[108,95,2,'chest']}[i+1];
  const expectedRecovery={2:101,4:106,10:5}[i+1];
  assert.equal(Boolean(block),Boolean(expectedBlock),'Block count in clip '+(i+1));
  assert.equal(Boolean(receive),Boolean(expectedRecovery),'Second ball count in clip '+(i+1));
  if(block){
   assert.deepEqual([clip.seed,touch.event,block.id,block.limb],expectedBlock);
   assert.equal(touch.outcome,'blocked');assert.equal(block.id,touch.defender);
   assert.ok(block.posed&&block.time>clip.shotTime&&block.time<clip.goalTime);
   const [lo,hi]=block.limb==='chest'?[.095,.13]:[.17,.30];
   assert.ok(block.gap>lo&&block.gap<hi,'Defender contact '+JSON.stringify(block));
   assert.ok(block.discontinuity<.01&&block.turn>40,'Missing ball deflection '+JSON.stringify(block))
  }
  if(receive){
   assert.equal(receive.id,expectedRecovery);assert.equal(receive.id,touch.next);
   assert.equal(receive.nextFocus,receive.id);assert.ok(receive.nextRange<.60);
   assert.ok(receive.posed&&receive.discontinuity<.01&&receive.gap>.17&&receive.gap<.30,
    'Second ball contact '+JSON.stringify(receive));
   assert.ok(receive.time>(block?.time??clip.parry)&&Math.abs(receive.time-clip.goalTime)<.001)
  }
  if(publicUrl)continue;
  const at=(index,t)=>{const c=clip.chapters.find(c=>c.index===index);return c.start+(t-c.from)/c.rate};
  const frames=[['live',0,clip.shotTime],['side',2,clip.goalTime-.08],['dive',4,clip.goalTime-.12],['face',1,clip.goalTime+3.43]];
  if(!clip.goal){frames.pop();frames.push(['hold',2,clip.goalTime+.16])}
  const chosen=block?[['block',2,block.time]]:i===0?frames:clip.header?[['header',2,clip.shotTime]]:clip.parry?[['parry',2,clip.parry]]:[frames[i%frames.length]];
  if(receive)chosen.push(['recovery',2,receive.time]);
  for(const [name,index,time] of chosen){
   await page.evaluate(t=>{lab.seek(t)},at(index,time));
   await page.screenshot({path:'qa/'+(i+1)+'-'+name+'.jpg',type:'jpeg',quality:87,timeout:90000})
  }
 }
 for(const q of reports){
  assert.equal(q.errors.length,0);assert.ok(q.floor>.055,"hand underground");
  assert.equal(q.identical,110);
  assert.equal(q.res[0],1920);
  assert.ok(!q.missing[0]&&!q.blocked[0],'Ball out of frame or obstructed');
  assert.ok(q.heads.every(d=>d>.045&&d<.205),'Forehead alignment');
  assert.ok(q.contacts.every(d=>d>.17&&d<.30),'Boot alignment');
 }
 await page.goto(base+'?clip=2&probe=1');
 await page.waitForFunction(()=>Number(document.querySelector('#seek').value)>.1&&document.querySelector('#waiting').hidden);
 assert.equal(await page.locator('#audio').getAttribute('aria-pressed'),'false');
 await page.evaluate(()=>document.querySelector('#audio').click());
 await page.waitForFunction(()=>document.querySelector('#audio').getAttribute('aria-pressed')==='true');
 await page.waitForTimeout(320);
 await page.keyboard.press('Space');
 await page.evaluate(()=>document.querySelector('#audio').click());
 await page.waitForFunction(()=>document.querySelector('#audio').getAttribute('aria-pressed')==='false');
 console.log('CHECK sound disabled by default, resumed, paused and disabled');
 await page.keyboard.press('3');
 await page.waitForFunction(()=>document.querySelector('#chapters').value==='2');
 await page.waitForFunction(()=>document.querySelector('#stage').dataset.ready==='2');
 await page.keyboard.press(']');
 await page.waitForFunction(()=>new URL(location.href).searchParams.get('clip')==='3'&&document.querySelector('#chapters').value==='0');
 assert.equal(await page.locator('#stage').getAttribute('data-cache'),'hit');
 console.log('CHECK preloaded next clip and reused timeline');
 await page.evaluate(()=>{document.querySelector('#prev').click();document.querySelector('#cycle').click()});
 assert.equal(await page.locator('#clips').inputValue(),'1');
 assert.equal(await page.locator('#cycle').getAttribute('aria-pressed'),'false');
 assert.equal(faults.length,0,JSON.stringify(faults));
 console.log('SUCCESS',count,'clips, four-angle replay, pause, chapter jump, next and previous clip');
}finally{await browser.close()}