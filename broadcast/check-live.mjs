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
 async function open(extra={}){
  if(page.url().startsWith('http')){
    assert.deepEqual(await page.evaluate(()=>[localStorage.getItem('career-canary'),window.storageMutations]),['unchanged',[]]);
  }
  const u=new URL(base);
  for(const [k,v] of Object.entries({test:1,fixed:1,...extra}))u.searchParams.set(k,v);
  const res=await page.goto(u.href,{waitUntil:'domcontentloaded'});
  assert.ok(res?.ok(),'Cannot open '+u.href);
  await page.waitForFunction(()=>!!window.liveTest||document.querySelector('#loading a')?.hidden===false);
  assert.ok(await page.evaluate(()=>!!window.liveTest),await page.locator('#message').textContent()+' '+JSON.stringify(errors));
  await page.evaluate(async()=>{await document.fonts.ready});
  assert.equal(await page.locator('#loading').isVisible(),false);
  assert.deepEqual(errors,[])
 }
 const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,'Expected '+a+' ≈ '+b);
 const at=()=>page.evaluate(()=>window.liveTest.time);
 const seek=t=>page.evaluate(t=>{window.liveTest.seek(t)},t);
 const shot=name=>page.screenshot({path:'qa/live-'+name+'.jpg',type:'jpeg',quality:88,timeout:90000});
 await open();
 const data=await page.evaluate(()=>{
  const h=window.liveTest,c=h.clip,gl=h.renderer.getContext();
  const {width,height}=h.renderer.domElement;
  const times=new Set([0,c.duration]);
  for(let i=1;i<181;i++)times.add(c.duration*i/181);
  for(const m of c.markers){
   for(const t of [m.time-.05,m.time,m.time+.05,m.finish-.05,m.finish,m.finish+.05])
    times.add(Math.min(c.duration,Math.max(0,t)))
  }
  let errors=[],observed=0;
  for(const t of times){
   const f=c.sample(t),ids=c.ids.filter(n=>f.p[n]);
   const values=[...f.ball,f.seconds,...f.score,...ids.flatMap(n=>{
    const p=f.p[n];return [p.x,p.z,p.yaw,p.speed,p.phase]
   })];
   if(!ids.length||!values.every(Number.isFinite)||f.ball[1]<-.05||f.score.length!==2)errors.push(t);
   observed=Math.max(observed,ids.length)
  }
  const start=c.sample(0),final=c.sample(c.duration);
  const span=c.events[Math.floor(c.events.length*.55)];
  return {width,height,webgl:gl instanceof WebGL2RenderingContext&&!gl.isContextLost(),paused:h.paused,
    seconds:[start.seconds,final.seconds],score:final.score,duration:c.duration,errors,observed,
    checked:times.size,markers:c.markers.map(({time,goal,finish,actor})=>({time,goal,finish,actor})),
    count:c.events.length,index:span.index,start:span.start}
 });
 console.log('LIVE RECORD',JSON.stringify(data));
 assert.ok(data.paused&&data.webgl&&data.duration>0&&data.count>0);
 assert.deepEqual([data.width,data.height],[1920,1080]);
 assert.deepEqual(data.errors,[]);assert.ok(data.observed>=20);
 assert.ok(data.seconds[1]>data.seconds[0]&&data.seconds[1]<=5400.01);
 const shots=data.markers,goals=shots.filter(m=>m.goal);
 assert.ok(shots.length>0,'Recording has no shots');
 const m=goals[0]||shots[Math.floor(shots.length/2)];
 assert.ok(m.finish>=m.time&&m.finish<=data.duration+.001);
 const loc=m=>Math.max(0,m.time-2.25);
 const inspect=async(t,name)=>{
  const row=await page.evaluate(t=>{
   const h=window.liveTest,f=h.seek(t);
   const screen=h.camera.position.clone().set(...f.ball).project(h.camera);
   const unexpected=[];
   for(const [n,p] of h.players){
    if(!p.root.visible)continue;
    const q=f.p[n];
    if(!q||Math.hypot(q.x-p.root.position.x,q.z-p.root.position.z)>.001||
       p.mesh.skeleton.boneMatrices.some(a=>!Number.isFinite(a)))unexpected.push(n)
   }
   return {time:h.time,screen:screen.toArray(),unexpected,clock:document.querySelector('#minute').textContent,
     score:document.querySelector('#result').textContent,expected:f.score.join(' – '),
     map:!document.querySelector('#map').hidden,goal:!document.querySelector('#goal').hidden}
  },t);
  console.log('LIVE FRAME',name,JSON.stringify(row));
  assert.ok(row.screen.every(v=>Number.isFinite(v)&&Math.abs(v)<=1.0001),'Off-screen ball at '+t);
  assert.equal(row.score,row.expected);assert.deepEqual(row.unexpected,[]);
  assert.notEqual(row.goal,row.map);
  if(name)await shot(name)
 };
 await inspect(0,'01-opening');
 await inspect(data.duration*.36,'02-midfield');
 await inspect(m.time,'03-strike');
 await inspect(Math.min(data.duration,m.finish+.115),m.goal?'04-goal':'04-result');
 if(m.goal)assert.ok(await page.locator('#goal').isVisible());
 // The slow angle must read the same timeline. Enter and pause synchronously
 // so a slow software renderer cannot advance the clock between assertions.
 const replay=await page.evaluate(()=>{
  const h=window.liveTest;
  const snapshot=f=>[...f.ball,...f.score,f.seconds,...h.clip.ids.flatMap(id=>{
   const q=f.p[id];return q?[id,q.x,q.z,q.yaw,q.phase]:[]
  })];
  const resume=h.time,expected=snapshot(h.render());
  document.querySelector('#again').click();h.pause();
  const playing=h.replay,t=h.time,slow=snapshot(h.render()),eye=h.camera.position.toArray();
  document.querySelector('#again').click();h.pause();
  const back=h.time,restored=snapshot(h.render());
  const real=snapshot(h.seek(t)),wide=h.camera.position.toArray();
  return {playing,back,resume,restored:JSON.stringify(restored)===JSON.stringify(expected),
   identical:JSON.stringify(real)===JSON.stringify(slow),different:eye.some((v,i)=>Math.abs(v-wide[i])>.1)}
 });
 console.log('LIVE REPLAY',JSON.stringify(replay));
 assert.ok(replay.playing&&replay.identical&&replay.different&&replay.restored);
 close(replay.back,replay.resume);
 // In normal playback the goal automatically hands off to the slower angle.
 if(m.goal&&m.finish+.85<data.duration){
  await page.evaluate(t=>{const h=window.liveTest;h.seek(t);h.play()},m.finish+.835);
  await page.waitForFunction(()=>{if(!window.liveTest.replay)return false;window.liveTest.pause();return true});
  assert.ok(await page.locator('#detail').isVisible());
  await shot('05-replay');
  await page.evaluate(()=>{const h=window.liveTest;h.again();h.pause()})
 }else await inspect(data.duration*.74,'05-second-half');
 await seek(0);
 await page.locator('#next').click();close(await at(),loc(shots[0]));
 await page.locator('#prev').click();close(await at(),loc(shots.at(-1)));
 if(goals.length){
  await page.locator('#kind').selectOption('goal');
  await seek(0);await page.locator('#next').click();close(await at(),loc(goals[0]));
  await page.locator('#prev').click();close(await at(),loc(goals.at(-1)))
 }
 await page.locator('#speed').selectOption('2');await page.locator('#speed').blur();
 await seek(data.duration*.32);
 const begin=await at();
 await page.keyboard.press('Space');
 await page.waitForFunction(t=>window.liveTest.time>t+.08,begin);
 await page.keyboard.press('Space');
 assert.ok(await page.evaluate(()=>window.liveTest.paused));
 const stopped=await at();await page.waitForTimeout(120);close(await at(),stopped);
 await page.keyboard.press('.');close(await at(),stopped+1/60);
 await page.keyboard.press(',');close(await at(),stopped);
 await page.locator('#seek').evaluate((e,d)=>{e.value=d/2;e.dispatchEvent(new Event('input',{bubbles:true}))},data.duration);
 close(await at(),data.duration/2);
 await inspect(data.duration,'06-final');
 assert.equal(await page.locator('#status').textContent(),'全场结束');
 assert.ok(await page.evaluate(()=>window.liveTest.paused));
 await open({event:data.index});close(await at(),data.start);
 if(goals.length){await open({goal:1});close(await at(),loc(goals[0]))}
 for(const [width,height] of [[844,390],[390,844]]){
  await page.setViewportSize({width,height});
  const layout=await page.evaluate(()=>{
   const box=id=>document.getElementById(id).getBoundingClientRect();
   const s=box('picture');
   return {ratio:s.width/s.height,buttons:['play','prev','kind','next','speed','again','fixture','full'].filter(id=>{
    const b=box(id);return b.width<1||b.height<1||b.x<-.5||b.right>innerWidth+.5||b.bottom>innerHeight+.5
   })}
  });
  assert.ok(Math.abs(layout.ratio-16/9)<.002);
  assert.deepEqual(layout.buttons,[],'Clipped controls at '+width);
  await page.locator('#next').click();
  assert.ok(Number.isFinite(await at()))
 }
 await page.setViewportSize({width:1280,height:720});
 for(let i=1;i<=4;i++){
  const start=[206,213,291,42][i-1];
  await open({match:i,t:start});close(await at(),start);
  const info=await page.evaluate(()=>{
   const h=window.liveTest,c=h.clip,errors=[];
   for(const e of c.events){
    for(const t of [e.start,e.start+.51*e.span,e.stop-.00001]){
      const f=c.sample(t);
      if(!f.ball.every(Number.isFinite)||!f.p[f.focus]||Object.values(f.p).some(p=>!Number.isFinite(p.x+p.z+p.yaw+p.phase)))errors.push(e.index)
    }
   }
   const slide=c.events.find(e=>e.outFlight&&e.run),pass=c.events.find(e=>e.a.look&&e.a.next===e.a.look.id&&e.pass);
   const races=c.events.filter(e=>e.race&&!e.hard&&e.a.next&&e.a.next%100!==1&&e.span>.44);
   const race=races.sort((a,b)=>b.span-a.span)[0];
   const meet=c.events.find(e=>e.run&&e.a.next&&e.a.next!==e.a.actor&&!e.a.stoppage&&e.span>.5);
   const best=c.events.filter(e=>e.run&&!e.hard&&!e.a.stoppage).sort((a,b)=>b.travel[b.carrier].at(-1)-a.travel[a.carrier].at(-1))[0];
   const raceTest=()=>{
    const x=c.sample(race.start+.01),y=c.sample(race.stop-.01),active=[0,0];
    const runners=new Set([race.a.next,race.a.actor,...race.a.chasers]);
    for(const id of race.ids){
     if(id%100===1||runners.has(id))continue;
     if(Math.hypot(x.p[id].x-y.p[id].x,x.p[id].z-y.p[id].z)>.32)active[Number(id>100)]++
    }
    return {index:race.index,t:race.start,dt:race.span,next:race.a.next,active}
   };
   return {race:race&&raceTest(),meet:meet&&[meet.index,meet.start,meet.stop],best:best&&[best.index,best.start,best.stop],samples:c.events.length*3,errors,carry:slide?.stop,pass:pass?.stop,security:[localStorage.getItem('career-canary'),window.storageMutations]}
  });
  console.log("SWEEP",i,JSON.stringify(info));
  assert.deepEqual(info.errors,[]);assert.deepEqual(info.security,['unchanged',[]]);
  if(info.race){
   const {t,dt,active}=info.race;
   assert.ok(active.every(n=>n>0),'Neither side may freeze through a long loose-ball race');
   await inspect(t+dt*.47,'loose-'+i);
  }
  if(info.meet)await inspect(info.meet[2]-.08,'challenge-'+i);
  if(info.best)await inspect((info.best[1]+info.best[2])*.5,'advance-'+i);
  if(info.carry>0)await inspect(info.carry,'run-'+i);
  if(info.pass>0)await inspect(info.pass-.14,'receive-'+i);
  const contact=await page.evaluate(start=>{
   const h=window.liveTest,c=h.clip,targets=c.events.filter(e=>e.start>=start&&e.start<start+5);
   const pick=targets.find(e=>e.block||e.a.mode==='volley');
   if(!pick)return null;
   return [pick.index,pick.a.outcome,pick.block?pick.impact:pick.kick];
  },start);
  if(contact){await inspect(contact[2],null);console.log('SHARE',i,start,...contact)}
  if(i===1)continue;
  const row=await page.evaluate(()=>{const h=window.liveTest,c=h.clip,f=h.seek(c.duration);return [c.events.length,c.markers.length,f.seconds,...f.score]});
  console.log('ALTERNATE',i,...row);
  assert.ok(row[0]>=80&&row[1]>=1&&row[2]===5400)
 }
 assert.deepEqual(errors,[]);
 console.log('LIVE PASS',data.checked,'recorded instants,',shots.length,'shots,',goals.length,'goals, replay, event URL, mobile, seek and full time')
}finally{await browser.close()}
