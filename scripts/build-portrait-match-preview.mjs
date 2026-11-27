import {build} from 'esbuild';
import fs from 'node:fs';

const source='public/game-v5-22',out='public/game-v5-22-head-lab';
fs.rmSync(out,{recursive:true,force:true});
fs.cpSync(source,out,{recursive:true});
await build({
 entryPoints:['src/portrait-preview/game-lab-browser.js'],bundle:true,format:'esm',
 target:'es2022',outfile:out+'/main.js',minifySyntax:true,treeShaking:true,legalComments:'none'
});
for(const name of ['head-angle-samples.png','head-team-0.png','head-team-1.png']){
 fs.copyFileSync('src/portrait-preview/assets/'+name,out+'/assets/'+name);
}
let html=fs.readFileSync(source+'/index.html','utf8');
html=html.replace('<title>足球战术教练 · V5.22</title>','<title>足球战术教练 · 头像比赛试播</title>');
html=html.replace('<span class="preview-label">V5.22</span>','<span class="preview-label">头像试播 · 4.5r</span><a href="/portrait-scale-lab/">头像对照</a><a href="/game-v5-22/">返回正式比赛</a>');
html=html.replace('比赛记录自动保存云端','头像试播：比赛记录不上传');
const tempoEnd=html.indexOf('</section>',html.indexOf('id="playback-tempo"'));
if(tempoEnd<0)throw Error('Playback tempo panel missing in game preview template');
html=html.slice(0,tempoEnd)+'<label for="portrait-seat-slider">上下接点 <input id="portrait-seat-slider" type="range" min="0" max="0.75" step="0.05" value="0.5" aria-label="头像沿身体方向下移格距"></label><output id="portrait-seat-value" for="portrait-seat-slider">0.50r</output><label for="portrait-side-slider">左右接点 <input id="portrait-side-slider" type="range" min="-0.4" max="0.9" step="0.05" value="0.45" aria-label="头像沿身体左右轴移动，正值朝面部方向"></label><output id="portrait-side-value" for="portrait-side-slider">+0.45r</output>'+html.slice(tempoEnd);
fs.writeFileSync(out+'/index.html',html);
console.log('Built independent full-match portrait preview; formal V5.22 untouched.');
