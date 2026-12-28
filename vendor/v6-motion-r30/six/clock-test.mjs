// Fast test of the real play, slow-motion, and restart clock. Pixel evidence is captured separately.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:720}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const options=[[],[1,4],[2],[3]];
 for(const n of options[Number(process.env.CLOCK_GROUP)]||[1,2,3,4]){
  await page.goto('http://localhost:8153/arena-live/?test&step&match='+n,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.liveTest||document.querySelector('#message').textContent.includes('失败'));
  const data=await page.evaluate(()=>{
   const l=liveTest,r=l.renderer,c=l.clip;
   r.render=()=>{};
   return c.goals.map(g=>{
    const seen=new Set(),sides=[],lastscore=c.sample(g.finish+.1).score.join(' – ');
    let old=0,ended=false;
    l.seek(g.time-.2);l.play();
    for(let i=0;i<600;i++){
     l.frame(50);
     if(l.replay){
      const angle=l.angle;
      seen.add(angle);
      if(angle!==old)sides.push([angle,l.time]);
      old=angle;
      if(document.querySelector('#result').textContent!==lastscore)throw Error('Score changed during replay');
      const f=c.sample(l.time),b=l.ball;
      if(b&&Math.hypot(b.x-f.ball[0],b.y-f.ball[1],b.z-f.ball[2])>1e-4)throw Error('Changed ball position');
     }else if(seen.size){ended=true;break}
    }
    l.pause();
    return {start:g.time,finish:g.finish,sides,done:ended,back:l.time}
   })
  });
  for(const q of data){
   assert.deepEqual(q.sides.map(a=>a[0]),[1,2,3]);assert(q.done);
   assert(q.back>=q.finish+2.7&&q.back<=q.finish+3.5)
  }
  console.log('CYCLE',n,JSON.stringify(data))
 }
 assert.deepEqual(errors,[]);
}finally{await browser.close()}