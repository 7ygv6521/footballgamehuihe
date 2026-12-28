// Export a convenient viewing copy of a real WebGL broadcast.
// Run from project root with the packaged server on localhost:8153.
import {chromium} from 'playwright-core';
import {mkdirSync,writeFileSync} from 'node:fs';
const id=Number(process.env.N||1);
const [n,seed]=({4:[2,5232],5:[3,5253],6:[3,5263]})[id]||[id,0];
const fps=Number(process.env.FPS||24);
const width=Number(process.env.WIDTH||1280),height=width*9/16;
const dir='frames/'+id;mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width,height}});
 page.on('pageerror',e=>console.error(e.message));
 await page.goto('http://localhost:8153/arena-live/?test&step&match='+n+(seed?'&seed='+seed:''),{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>!!window.liveTest||document.querySelector('#message').textContent.includes('失败'),null,{timeout:120000});
 const clip=await page.evaluate(async({width,height,fps})=>{
  const l=liveTest,g=l.clip.goals[0];
  if(!g)throw Error('Missing goal');
  l.renderer.setSize(width,height,false);
  // Run the real playback clock deterministically, including automatic cuts.
  l.seek(g.time-5.5);l.play();
  await document.fonts.ready;
  return {width,height,goal:g,start:g.time-5.5,fps,seed:l.clip.seed}
 },{width,height,fps});
 console.log('CAPTURE',clip);
 const records=[];
 for(let i=0;i<fps*45;i++){
  const data=await page.evaluate(dt=>{
    const l=liveTest;
    l.frame(dt);
    return [l.time,!!l.replay,document.querySelector('#result').textContent]
  },1000/fps);
  await page.screenshot({type:'jpeg',quality:93,path:dir+'/'+String(i).padStart(5,'0')+'.jpg'});
  records.push(data);
  if(i%60===0)console.log(i,data);
  if(!data[1]&&data[0]>clip.goal.finish+5.4)break;
 }
 if((seed&&seed!==clip.seed)||!records.some(r=>r[1])||records.at(-1)[1]||records.at(-1)[0]<clip.goal.finish+5.39)throw Error('Incomplete replay');
 writeFileSync(dir+'/timeline.json',JSON.stringify({clip,records}));
}finally{await browser.close()}
