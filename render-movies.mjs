import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {build} from 'esbuild';
const {chromium}=await import(process.env.RUNNER_TEMP+'/pw/node_modules/playwright-core/index.mjs');
const dir='public/game-v5-63',out='handoff-videos';
fs.mkdirSync(out,{recursive:true});
const sample=JSON.parse(fs.readFileSync('overlap-input/result-459.json','utf8')).samples.persistent[0];console.log('PAIR_CASE',JSON.stringify([sample.round,sample.slot,sample.type,sample.pairs]));
await build({define:{OVERLAP_SAMPLE:JSON.stringify(sample)},entryPoints:['show-entry.js'],bundle:true,format:'esm',plugins:[{name:'restore-original-match-prefix',setup(b){
 b.onLoad({filter:/src\/game\/runtime\.js$/},({path})=>{
  const code=fs.readFileSync(path,'utf8'),key="const collectedPass=e.type===";
  assert.equal(code.split(key).length,2);
  return {contents:code.replace(key,"const collectedPass=(!globalThis.recreateRound14 || state.round>=14 && (state.round>14 || e.actionSlot===3)) && e.type==="),loader:'js'};
 });
}}],outfile:dir+'/replay.js'});
fs.writeFileSync(dir+'/laboratory.html',fs.readFileSync(dir+'/index.html','utf8').replace(/<script type="module"[^>]+><\/script>/,''));
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
const metadata=[];
try{
 for(const kind of ['fixed','receive','race','free','overlap']){
  async function run(meta){
   const page=await browser.newPage({viewport:{width:1280,height:800}});
   try{
    await page.goto('http://localhost:8822/game-v5-63/laboratory.html');return await page.evaluate(async({kind,meta})=>{
      return await (await import('./replay.js')).replay(kind,meta)
    },{kind,meta})
   }finally{await page.close()}
  }
  const meta=await run(null);console.log('MATCH_SELECTION',JSON.stringify(meta));
  const {images}=await run(meta);
  const fps=Math.min(30,Math.round(1/meta.dt));assert(images.length>=fps*1.5);assert(new Set(images).size>fps);
  const tmp=fs.mkdtempSync(path.join(process.env.RUNNER_TEMP,'frames-'));
  for(let i=0;i<images.length;i++)fs.writeFileSync(path.join(tmp,String(i).padStart(5,'0')+'.jpg'),Buffer.from(images[i],'base64'));
  execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-framerate',String(fps),'-i',tmp+'/%05d.jpg','-c:v','libx264','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',out+'/'+kind+'.mp4']);
  let poster=meta.boundary;
  fs.writeFileSync(out+'/'+kind+'.jpg',Buffer.from(images[Math.min(images.length-1,Math.max(0,Math.round((poster-meta.start)*meta.dt*fps)))],'base64'));
  meta.fps=fps;meta.frames=images.length;metadata.push(meta);fs.rmSync(tmp,{recursive:true});
 }
 fs.writeFileSync(out+'/clips.json',JSON.stringify(metadata,null,2));
}finally{await browser.close()}