import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright-core';
import {record} from './tape.mjs';
import {fixtures} from './menu.mjs';
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox'],headless:true});
try{
 const page=await browser.newPage();
 await page.goto('http://localhost:8153/');
 const dig=x=>createHash('sha256').update(x).digest('hex');
 for(const n of [5,1,2,3,4]){
   const cfg=fixtures[n-1];
   const actual=page.evaluate(n=>new Promise((resolve,reject)=>{
     const w=new Worker('/arena-live/pitch.js',{type:'module'});
     w.onmessage=async m=>{
      const r=m.data.data;if(!r)return;
      const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),v=>v.toString(16).padStart(2,'0')).join('');
      resolve({score:r.score,count:r.count,events:await digest(new TextEncoder().encode(JSON.stringify(r.events))),motion:await digest(r.motion),balls:await digest(r.balls),info:await digest(r.info)})
     };w.onerror=e=>reject(Error(e.message));w.postMessage({index:n})
   }),n);
   const r=record(cfg.seed,cfg);
   const expected={score:r.score,count:r.count,events:dig(JSON.stringify(r.events)),motion:dig(r.motion),balls:dig(r.balls),info:dig(r.info)};
   const got=await actual;
   console.log('CROSS6',JSON.stringify({seed:cfg.seed,...got}));
   assert.deepEqual(got,expected)
 }
}finally{await browser.close()}