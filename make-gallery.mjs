import fs from 'node:fs';
const dir='handoff-videos',ms=JSON.parse(fs.readFileSync(dir+'/clips.json','utf8'));
const titles={turnover:'断球后，谁先行动？',shared:'两人同格，球继续走',tail:'反例：断球后仍在等人'};
const cards=ms.map(m=>'<article id="'+m.kind+'"><small>第 '+m.round+' 回合 · 第 '+m.slot+' 槽</small><h2>'+titles[m.kind]+'</h2><p>'+m.blurb+'</p><video controls playsinline loop muted preload="metadata" poster="./'+m.kind+'.jpg" aria-label="'+titles[m.kind]+'" src="./'+m.kind+'.mp4"></video><div class="tools"><button data-rate="1" aria-pressed="true">原速播放</button><button data-rate=".5" aria-pressed="false">半速播放</button><a href="./'+m.kind+'.mp4" download>下载视频</a></div></article>').join('');
fs.writeFileSync(dir+'/index.html',fs.readFileSync('replay-template.html','utf8').replace('<!--clips-->',cards));