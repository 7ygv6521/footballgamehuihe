import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE);
const [out,temp]=process.argv.slice(2);
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
const meta={};
try{for(const kind of ['throw','keeper','catch','parry']){
 const page=await browser.newPage({viewport:{width:1440,height:900}}),errors=[];
 page.on('pageerror',e=>{errors.push(e.message);console.error('CAPTURE',e.message);});
 await page.goto('http://127.0.0.1:8842/motion-capture/index.html?clip='+kind);
 await page.waitForFunction(()=>!!globalThis.motionReview,null,{timeout:20000});
 const info=await page.evaluate(()=>{const {end,contact,drop,flightStart,seed}=motionReview;return {end,contact,drop,flightStart,seed};});
 const clip=path.join(temp,kind);for(const size of ['close','wide'])fs.mkdirSync(path.join(clip,size),{recursive:true});
 const fps=40,lead=.23,tail=.32,frames=Math.ceil((lead+info.end+tail)*fps), hashes=new Set();
 let minGap=Infinity;
 for(let j=0;j<frames;j++){const t=Math.min(info.end,Math.max(0,j/fps-lead));
  const f=await page.evaluate(t=>motionReview.frame(t),t);assert.ok(f.ball.every(Number.isFinite));
  if(kind==='throw'&&t<info.contact){assert.ok(Number.isFinite(f.clearance));minGap=Math.min(minGap,f.clearance);}
  for(const size of ['close','wide'])fs.writeFileSync(path.join(clip,size,String(j).padStart(4,'0')+'.png'),Buffer.from(f[size],'base64'));
  hashes.add(f.close);
 }
 if(kind==='throw'){assert.ok(minGap>3,'ball intersects head: '+minGap);console.log('OVERHEAD_GAP',minGap);}
 assert.ok(hashes.size>9);assert.deepEqual(errors,[]);
 if(kind==='catch'||kind==='parry'){
  const hit=await page.evaluate(()=>motionReview.frame(motionReview.contact).keeper);
  console.log('SAVE_CONTACT',kind,JSON.stringify(hit));assert.ok(hit&&Math.abs(hit.upper-.84)<.001&&hit.gap<.87,'missed contact '+JSON.stringify(hit));
 }
 if(kind==='keeper'){
  assert.ok(info.contact>=.55&&info.contact-info.drop>=.25,'punt dropped too late');
  const check=await page.evaluate(()=>{const m=motionReview;return [m.frame(m.drop).ball,m.frame(m.contact-.00001).ball,m.frame(m.contact+.00001).ball]});
  assert.ok(check[0][2]>check[1][2]+.32,JSON.stringify(check));assert.ok(check[1][2]>.26,JSON.stringify(check));
  assert.ok(Math.hypot(...check[1].map((v,i)=>v-check[2][i]))<.32,JSON.stringify(check));
 }
 const ff=(args)=>execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y',...args]);
 for(const size of ['close','wide']){
  const input=path.join(clip,size,'%04d.png');
  ff(['-framerate',String(fps),'-i',input,'-vf',size==='close'?'scale=840:504:flags=lanczos':'null','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',path.join(out,kind+'-'+size+'.mp4')]);
  fs.copyFileSync(path.join(clip,size,String(Math.round((lead+(info.drop??(kind==='throw'?info.contact*.58:info.contact)))*fps)).padStart(4,'0')+'.png'),path.join(out,kind+'-'+size+'.png'));
 }
 const input=path.join(clip,'close','%04d.png');
 ff(['-framerate',String(fps),'-i',input,'-filter_complex','fps=18,scale=420:-1,split[a][b];[a]palettegen=max_colors=192[p];[b][p]paletteuse=dither=bayer','-loop','0',path.join(out,kind+'.gif')]);
 meta[kind]={contact:lead+info.contact,drop:info.drop==null?null:lead+info.drop,seed:info.seed};console.log('MOTION_OK',kind,JSON.stringify(info),hashes.size);
 await page.close();
}}finally{await browser.close();}
fs.writeFileSync(path.join(out,'timings.json'),JSON.stringify(meta));
