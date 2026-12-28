import fs from 'node:fs';
const rounds=JSON.parse(fs.readFileSync('six/review-history.json','utf8'));
const all=new Map(rounds.flatMap(r=>r.versions));
const index=Array.from(Array.from(all).reverse(),([tag,v])=>{
 let path=tag+'/Matchday.html';
 const entry=rounds.find(r=>r.after===tag);
 const description=entry?'<p>'+entry.issues+'<br>'+entry.fixes+'<br>'+entry.review+'</p>':tag==='start'?'<p>起始版本</p>':'<p>试验中间版，仅用于对照，未作为当轮最终结果。</p>';
 const scenes=[...new Set((v.shots||[]).map(([n,t,hz,count,actor,zoom,name,cols,seed,view])=>'<a href="'+path+'?match='+n+'&seed='+(seed||[5102,5126,5113][n-1])+'&t='+Math.max(0,t-.48).toFixed(2)+'">'+n+' · '+t+' s'+(view?(parseInt(tag,10)>=10?' · 自动多机位':' · 进球'):'')+'</a>')))].join(' ');
 return '<section><h2>'+tag+'<small>'+v.src.slice(0,8)+'</small></h2><div>'+v.seeds.map((s,i)=>'<a class="match" href="'+path+'?match='+(i+1)+'&seed='+s+'">第 '+(i+1)+' 场 · '+s+'</a>').join('')+'</div><div>'+scenes+description+'</div></section>'
}).join('');
fs.writeFileSync('replays/Index.html','<!doctype html><html lang="zh-CN"><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>比赛审看档案 | MATCHDAY</title><style>body{margin:5vw auto;width:min(92vw,1000px);font:16px system-ui;background:#061822;color:#e9fffa}p,small{color:#a8c2cb}p{line-height:1.7;font-size:14px}section{border-top:1px solid #26414d;padding:16px 0;display:grid;grid-template-columns:130px 1fr}section div{grid-column:2}h2{grid-row:span 2;margin:4px 0}small{display:block;font:13px monospace;margin:5px 0}a{display:inline-block;text-decoration:none;color:#a8c2cb;font:14px system-ui;padding:10px}a.match{background:#103843;border-radius:5px;color:#99ffe2;margin:3px}a:hover{color:white;background:#167463}@media(max-width:630px){section{display:block}}</style><h1>实时比赛　<span style="color:#72dfbd">审看档案</span></h1><p>解压后在支持 WebGL 2 的 Chrome 中打开。每个版本可从头播放三场短赛，下方秒数可定位复看原场景。部分细节使用同一版本的其他固定种子。空格暂停，R 慢放。</p>'+index+'</html>')