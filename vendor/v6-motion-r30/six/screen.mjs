import {chromium} from 'playwright-core';
import {mkdirSync,writeFileSync} from 'node:fs';
const n=Number(process.env.N),dir='qa/'+n;
const seed=JSON.parse(process.env.SEEDS||'[]')[n-1];
mkdirSync(dir,{recursive:true});
const args=['--no-sandbox','--enable-webgl','--ignore-gpu-blocklist','--use-gl=angle','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--disable-gpu-sandbox'];
const browser=await chromium.launch({channel:'chrome',headless:true,args:args.concat('--use-angle=swiftshader')});
try{
const page=await browser.newPage({viewport:{width:960,height:540}});
page.on('pageerror',e=>console.error(e.message));
await page.goto('http://localhost:8153/arena-live/?test&match='+n+(seed?'&seed='+seed:''),{waitUntil:'domcontentloaded'});
await page.waitForFunction(()=>!!window.liveTest||document.getElementById("message").textContent.includes("加载失败"),null,{timeout:90000});
   if(!await page.evaluate(()=>!!window.liveTest))throw Error("liveTest boot failed")
let info=await page.evaluate(()=>{
 const l=liveTest,r=l.renderer,gl=r.getContext();
 r.setSize(352,198,false);
 r.shadowMap.enabled=false;
 return {device:gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL),duration:l.clip.duration,goals:l.clip.markers.filter(m=>m.goal),seed:l.clip.seed,score:l.clip.score}
});
console.log('SCREEN',n,JSON.stringify(info));
const end=Math.ceil(info.duration);
for(let k=0;k<=end;k+=100){
 if(process.env.PART && Math.floor(k/100)!==Number(process.env.PART))continue;
 const grid=await page.evaluate(({k,end})=>{
 const l=liveTest,r=l.renderer,el=r.domElement;
 const c=document.createElement('canvas'),g=c.getContext('2d');
 const w=176,h=99;c.width=w*10;c.height=h*Math.ceil(Math.min(100,end+1-k)/10);
 for(let i=0;i<100&&i+k<=end;i++){
  const t=Math.min(k+i,l.clip.duration),f=l.seek(t);
  const u=i%10*w,v=Math.floor(i/10)*h;
  g.drawImage(el,u,v,w,h);
  g.fillStyle='#051422bb';g.fillRect(u,v,27,12);g.fillStyle='white';g.font='10px monospace';g.fillText(String(k+i),u+2,v+10)
 }
 return c.toDataURL('image/jpeg',.83).split(',')[1]
 },{k,end});
 writeFileSync(dir+'/s'+(k/100)+'.jpg',Buffer.from(grid,'base64'));console.log('SCREEN',n,k,grid.length)
}
if(!Number(process.env.PART))writeFileSync(dir+'/info.json',JSON.stringify(info));
}finally{await browser.close()}