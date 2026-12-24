// V6.3 offline preview. Keep all entry points and workers inside a single
// file so file:// play does not require CORS, npm, a server or a Git checkout.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {RELEASE} from '../src/game/release.js';
const root='public/'+RELEASE.directory+'/';
const read=p=>fs.readFileSync(root+p,'utf8');
const b64=p=>fs.readFileSync(root+p).toString('base64');
const data={};
for(const p of fs.readdirSync(root+'assets',{recursive:true})){
 if(!/\.(webp|mp3|png|wav|ogg|jpg|svg)$/i.test(p))continue;
 const ext=p.split('.').pop(),mime=ext==='mp3'?'audio/mpeg':ext==='svg'?'image/svg+xml':'image/'+ext;
 data[p]='data:'+mime+';base64,'+b64('assets/'+p);
}
for(const p of ['stadium-bg.webp','head-team-0.webp','head-team-1.webp','head-angle-samples.webp','audio/kick.mp3','audio/match-music.mp3','audio/goal-cheer.mp3'])assert(data[p],p);
const body=p=>read(p+'.html').split('<body>')[1].split('<script')[0]
 .replaceAll('./career.html','?career=1').replaceAll('./index.html','?friendly=1');
const route=s=>s.replaceAll('./career.html?return=','?career=1&return=').replaceAll('./career.html','?career=1').replaceAll('./index.html?season=','?season=').replaceAll('./index.html','?friendly=1');
const pages={};
for(const [key,entry,css,worker] of [['index','main','game','continuous-worker'],['career','career','career','career-worker']]){
 let js=route(read(entry+'.js'));
 const legacyHead="public/animation-atomic-v471/player-head.png";
 const fallback=fs.existsSync(legacyHead)?'data:image/png;base64,'+fs.readFileSync(legacyHead).toString('base64'):data['head-angle-samples.webp'];
 js=js.replace('new URL("../animation-atomic-v471/player-head.png", document.baseURI).href',JSON.stringify(fallback));
 js=js.replace(/new URL\(\x60\.\/assets\/\$\{(\w+)\}\x60, document.baseURI\).href/g,(_,name)=>'globalThis.offlineImages['+name+']');
 js=js.replace(/new URL\(\x60\.\/assets\/portrait-team-\$\{(\w+)\}\.webp\x60, document.baseURI\).href/g,(_,side)=>'globalThis.offlineImages["portrait-team-"+'+side+'+".webp"]');
 if(key==='index'){
  assert(js.includes('globalThis.offlineImages['),'embed portraits');
  assert(js.includes('globalThis.offlineImages["portrait-team-"'),'embed reserve atlas');
 }
 assert(!js.includes('/game-v5-28-preferences/assets/'));
 js=js.replace(/(["'])\.\/assets\/([^"']+)\1/g,(m,q,k)=>data[k]?'globalThis.offlineImages['+JSON.stringify(k)+']':m);
 js=js.replace(new RegExp('["\x27]\\.\\/'+worker+'\\.js(?:\\?[^"\x27]*)?["\x27]','g'),'globalThis.plannerURL');
 assert(js.includes('globalThis.plannerURL'),worker);
 for(const source of [js,read(worker+'.js')]){
  const res=spawnSync(process.execPath,['--input-type=module','--check'],{input:source});
  assert.equal(res.status,0,res.stderr.toString().slice(-600));
 }
 const cssText=read(css+'.css').replace(/url\(["']?(?:\.\/)?assets\/([^"')]+)["']?\)/g,(m,k)=>data[k]?'url('+data[k]+')':m);
 let task=read(worker+'.js');
 if(key==='career')task='try{'+task+'\n}catch(e){self.postMessage({error:String(e.stack||e)})}';
 if(key==='career')new Function(task);
 pages[key]={js,body:body(key),css:cssText,worker:task};
}
const payload=JSON.stringify({pages,data}).replaceAll('<','\\u003c');
const html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>足球战术教练 · V6.3 试玩</title><body><script id="bundle" type="application/json">'+payload+'</script><script type="module">'+
 'const {pages,data}=JSON.parse(document.querySelector("#bundle").textContent);'+
 'const q=new URLSearchParams(location.search);const p=pages[q.has("friendly")||q.has("fixture")?"index":"career"];'+
 'const css=document.createElement("style");css.textContent=p.css;document.head.append(css);'+
 'document.body.innerHTML=p.body;globalThis.offlineImages=data;globalThis.plannerURL=URL.createObjectURL(new Blob([p.worker],{type:"text/javascript"}));'+
 'if(q.has("fixture"))globalThis.careerEngineURL=URL.createObjectURL(new Blob([pages.career.worker],{type:"text/javascript"}));'+
 'try{await import(URL.createObjectURL(new Blob([p.js],{type:"text/javascript"})))}catch(e){document.body.insertAdjacentHTML("afterbegin","<p>载入失败，请使用桌面版 Chrome 或 Edge 打开。</p>");console.error(e);throw e}'+
 '</script></body></html>';
assert.equal(Object.keys(JSON.parse(payload).pages).length,2);
fs.mkdirSync('coach-preview',{recursive:true});
fs.writeFileSync('coach-preview/Football-V6.3.html',html);
console.log('COACH OFFLINE',html.length,Object.keys(data));

fs.copyFileSync('docs/v63/README.md','coach-preview/试玩说明.txt');
