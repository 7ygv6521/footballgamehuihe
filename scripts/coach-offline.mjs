// V6.2 offline preview. Keep all entry points and workers inside a single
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
const html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>足球战术教练 · V6.2 试玩</title><body><script id="bundle" type="application/json">'+payload+'</script><script type="module">'+
 'const {pages,data}=JSON.parse(document.querySelector("#bundle").textContent);'+
 'const q=new URLSearchParams(location.search);const p=pages[q.has("friendly")||q.has("fixture")?"index":"career"];'+
 'const css=document.createElement("style");css.textContent=p.css;document.head.append(css);'+
 'document.body.innerHTML=p.body;globalThis.offlineImages=data;globalThis.plannerURL=URL.createObjectURL(new Blob([p.worker],{type:"text/javascript"}));'+
 'if(q.has("fixture"))globalThis.careerEngineURL=URL.createObjectURL(new Blob([pages.career.worker],{type:"text/javascript"}));'+
 'try{await import(URL.createObjectURL(new Blob([p.js],{type:"text/javascript"})))}catch(e){document.body.insertAdjacentHTML("afterbegin","<p>载入失败，请使用桌面版 Chrome 或 Edge 打开。</p>");console.error(e);throw e}'+
 '</script></body></html>';
assert.equal(Object.keys(JSON.parse(payload).pages).length,2);
fs.mkdirSync('coach-preview',{recursive:true});
fs.writeFileSync('coach-preview/Football-V6.2.html',html);
console.log('COACH OFFLINE',html.length,Object.keys(data));

fs.writeFileSync('coach-preview/试玩说明.txt',"足球战术教练 V6.2 · 教练生涯试玩\n解压后，用桌面版 Chrome 或 Edge 打开 Football-V6.2.html。无需安装游戏或运行命令。\n\n从主菜单的空档导入随附的 JSON。01 是小将请求，02 是冬季窗口，03 是两季实战存档。04 可直接竞争新援，05 是经纪人已经还价的谈判。无需从第一轮开始。\n\n教练组按季聘任，未占用的岗位可以空缺。球员有个人倾向，经纪人可能就基础合同提出一次还价。建议第一局选择随机世界和青训立队。执教委托可以选自由执教、青训立队、重整旗鼓或双线争冠。限期委托在三季内评估，结束后仍可留队。\n\n先在转会页比较候选人，季前和联赛第九轮后各有两笔签约机会。进入下一轮就会关窗。在青训页选择专项人选，收件箱答应的出场次数，杯赛和替补出场也算。球队页可以交换号码和续约，季末别忘了处理到期合同。\n\n新生涯默认在比赛日提前演算其他球队的比赛。只在完成本轮时结算。可到存档页关闭同步演算。委托助教期间可以浏览球队。跨季和覆盖前自动保留一个共享回退点。重要进度请单独导出。\n\n选择新建生涯或已有存档进入主教练办公室。决定赛季目标后推进日历，到达比赛日可以亲自执教或交给助教。夺冠、三球逆转等重要经历会自动记下。每种经历仅首次可以选择提升威望或激励，点击后不能改选。没选的可留到下赛季。\n\n友谊赛开球前，点“对手教练”可选择初级、中级或高级，以及六种风格。也可以直接开始。\n比赛进行中或结束后，再点“对手教练”可看首发、替补、轮换原因、临场变阵和换人。\n试试控球渗透、五后卫或高位压迫，观察对方如何应对。比赛仍按正常规则结算。\n对手可能在季末换帅，你的执教球队固定。联赛试玩使用独立本地存档，不继承正式版进度。\n在存档页可导出 JSON 备份或导入已有生涯。旧版存档需来自同一浏览器存储位置或以 JSON 导入。请允许本地存储，使用同一浏览器和文件路径。隐私模式或限制本地存储的浏览器可能无法保留联赛进度。\n友谊赛记录仅在当前会话可见。此包没有云端同步。V5.65 正式版没有被替换。\n");
