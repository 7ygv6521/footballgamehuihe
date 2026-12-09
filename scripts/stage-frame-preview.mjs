import fs from 'node:fs';
import path from 'node:path';
import {build} from 'esbuild';
const [site,fixtures]=process.argv.slice(2),name='game-v5-57-preview',root=path.join(site,name);
if(fs.existsSync(root))throw Error('Preview directory already exists');
fs.cpSync('public/'+name,root,{recursive:true});
const reference=path.join(root,'reference');fs.cpSync(path.join(site,'game-v5-56'),reference,{recursive:true});
fs.cpSync(fixtures,path.join(root,'fixtures'),{recursive:true});
fs.mkdirSync(path.join(root,'review'));fs.copyFileSync('src/frame-review/index.html',path.join(root,'review/index.html'));
await build({entryPoints:['src/frame-review/player.js'],outfile:path.join(root,'review-player.js'),format:'esm',target:'es2022',bundle:true});
for(const dir of [root,reference]){
 const ref=dir===reference;
 const file=path.join(dir,'index.html');
 let html=fs.readFileSync(file,'utf8');
 if(!ref)html=html.replaceAll('href="/game-v5-','href="/footballgamehuihe/game-v5-').replaceAll('href="/animation-','href="/footballgamehuihe/animation-');
 const player=ref?'../review-player.js':'./review-player.js';
 const hook=`<script>if(new URLSearchParams(location.search).has('clip')){
 document.documentElement.classList.add('reviewing');
 const nativeFrame=window.requestAnimationFrame.bind(window);
 window.requestAnimationFrame=fn=>nativeFrame(t=>{if(!window.reviewFrozen)fn(t)});
 }</script><style>.reviewing .app-nav,.reviewing .tempo-controls,.reviewing #match-length-control{display:none}</style>`;
 html=html.replace('</head>',hook+'</head>').replace('</body>','<script type="module">if(new URLSearchParams(location.search).has("clip"))await import("'+player+'");</script></body>');
 fs.writeFileSync(file,html);
}
for(const name of ['main.js','continuous-worker.js','game.css']){
 const file=path.join(root,name);fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace(/(["'\x60(=])\/(game-v5-|animation-atomic-v471|animation-combos|portrait-scale-lab)/g,'$1/footballgamehuihe/$2'));
}
