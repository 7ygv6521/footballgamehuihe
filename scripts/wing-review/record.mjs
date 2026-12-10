import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE);
const [config,out]=process.argv.slice(2),examples=JSON.parse(fs.readFileSync(config)),browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
try{for(const [i,row] of examples.entries()){
 const page=await browser.newPage({viewport:{width:1440,height:900}});const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error('CLIP_ERROR',e.message);});
 await page.goto('http://127.0.0.1:8842/capture/?i='+i,{timeout:120000});
 await page.waitForFunction(()=>!!globalThis.wingClip,null,{timeout:90000});
 const {end,release}=await page.evaluate(()=>({end:wingClip.end,release:wingClip.release}));
 const dir=out+'/frames-'+i;fs.mkdirSync(dir,{recursive:true});const fps=24;
 const still=Buffer.from(await page.evaluate(()=>wingClip.frame(0,true)),'base64');fs.writeFileSync(out+'/'+row.slug+'.jpg',still);
 let n=0;function write(data){fs.writeFileSync(dir+'/'+String(n++).padStart(4,'0')+'.jpg',data);}
 for(let j=0;j<fps*1.6;j++)write(still);
 for(let j=0;j<=Math.ceil(end*fps);j++)write(Buffer.from(await page.evaluate(t=>wingClip.frame(t,false),j/fps),'base64'));
 execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-framerate',String(fps),'-i',dir+'/%04d.jpg','-c:v','libx264','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',out+'/'+row.slug+'.mp4']);fs.rmSync(dir,{recursive:true});assert.deepEqual(errors,[]);
 console.log('CAPTURE_OK',row.slug,row.seed,row.step,row.chosen.id,release,end);await page.close();
}for(const width of [390,1280]){
 const page=await browser.newPage({viewport:{width,height:820}});
 await page.goto('http://127.0.0.1:8842/wing-pass-review/');
 for(const row of examples){await page.locator('[data-clip="'+row.slug+'"]').click();await page.waitForFunction(s=>{const v=document.querySelector('video');return v.currentSrc.endsWith(s+'.mp4')&&v.readyState>=2;},row.slug);
 await page.locator('#still').click();assert.equal(await page.locator('video').evaluate(v=>v.currentTime),0);}
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await page.close();
}}finally{await browser.close();}
