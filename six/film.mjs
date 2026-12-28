// Actual WebGL frames at points on the broadcast timeline. Frames are never fed back to the match.
import {chromium} from 'playwright-core';
import {mkdirSync,writeFileSync} from 'node:fs';
const shots=JSON.parse(process.env.SHOTS||'[]'),dir=process.env.DIR||'qa';
mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox','--enable-webgl','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
 const page=await browser.newPage({viewport:{width:1920,height:1080}});
 page.on('pageerror',err=>console.error(err.message));
 let fixture;
 for(const [n,start,hz,count,actor,zoom,name,cols=4,seed=0,view=0] of shots){
  if(n+'-'+seed!==fixture){
   await page.goto('http://localhost:8153/arena-live/?test&match='+n+(seed?'&seed='+seed:''),{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>!!window.liveTest||document.getElementById("message").textContent.includes("加载失败"),null,{timeout:120000});
   if(!await page.evaluate(()=>!!window.liveTest))throw Error("liveTest boot failed")
   fixture=n+'-'+seed
  }
  // Include the composited player interface as well as the WebGL sequence.
  if(name.startsWith("ui")){
   await page.evaluate(async ([t,view])=>{
    liveTest.renderer.setSize(1920,1080,false);
    if(view)liveTest.review(t,view);else liveTest.seek(t);
    await document.fonts.ready;
   },[start,view]);
   await page.screenshot({path:dir+'/'+name+'.jpg',quality:94});
   continue
  }
  const grid=await page.evaluate(({start,hz,count,actor,zoom,cols,view})=>{
   const l=liveTest,r=l.renderer,el=r.domElement;
   for(const li of l.scene.children) if(li.isDirectionalLight&&li.castShadow){li.shadow.mapSize.set(1024,1024);li.shadow.map?.dispose();li.shadow.map=null}
   r.setSize(640,360,false);
   const c=document.createElement('canvas'),g=c.getContext('2d');
   const pw=actor?250:352,ph=actor?204:198;
   c.width=pw*cols;c.height=ph*Math.ceil(count/cols);
   const a=l.camera.position.clone();
   const frames=[];
   for(let i=0;i<count;i++){
    const draw=r.render;
    if(actor)r.render=()=>{};
    const t=start+i/hz,f=view?l.review(t,view):l.seek(t);
    r.render=draw;
    const q=actor===-2?{x:f.ball[0],y:f.ball[1],z:f.ball[2]}:f.p[actor===-1?f.focus:actor];
    let w=960,h=540,x=0,y=0;
    if(q){
      a.set(q.x,q.y??.94,q.z).project(l.camera);
      w=960/zoom;h=w*ph/pw;
      x=Math.max(0,Math.min(960-w,(1+a.x)*480-w/2));
      y=Math.max(0,Math.min(540-h,(1-a.y)*270-h/2));
    }
    const u=(i%cols)*pw,v=Math.floor(i/cols)*ph;
    if(q){
      // Render the same lens and instant using a smaller frustum for a readable boot/glove detail.
      l.camera.setViewOffset(960,540,x,y,w,h);
      if(el.width!==pw)r.setSize(pw,ph,false);
      r.render(l.scene,l.camera);
      g.drawImage(el,u,v,pw,ph);
      l.camera.clearViewOffset();
    }else {if(actor)r.render(l.scene,l.camera);g.drawImage(el,u,v,pw,ph)}
    g.fillStyle='#071724cf';g.fillRect(u,v,66,17);g.fillStyle='white';g.font='12px monospace';g.fillText(t.toFixed(3),u+5,v+13);
    frames.push([+t.toFixed(3),f.focus,f.label]);
   }
   return {jpg:c.toDataURL('image/jpeg',.9).split(',')[1],frames};
  },{start,hz,count,actor,zoom,cols,view});
  writeFileSync(dir+'/'+name+'.jpg',Buffer.from(grid.jpg,'base64'));
  console.log('FILM',name,grid.jpg.length,JSON.stringify(grid.frames))
 }
}finally{await browser.close()}