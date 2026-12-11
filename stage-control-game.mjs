import fs from 'node:fs';
import path from 'node:path';
const site=process.argv[2],dir=path.join(site,'pass-control-preview/game');
fs.mkdirSync(dir,{recursive:true});
const base='/footballgamehuihe',prefix=/([\x22\x27\x60(=])\/(game-v5-|animation-atomic-v471|animation-combos|portrait-scale-lab)/g;
for(const name of ['index.html','game.css','main.js','continuous-worker.js','career.html','career.css','career.js','career-worker.js']){
 let content=fs.readFileSync('public/game-v5-63/'+name,'utf8').replace(prefix,(_,pre,part)=>pre+base+'/'+part);
 if(name==='index.html')content=content.replace('V5.63.2 · 抢断与犯规','预览 · 控稳球后交接');
 // Same-build worker and match links must resolve under this preview.
 content=content.replaceAll(base+'/game-v5-63/continuous-worker.js',base+'/pass-control-preview/game/continuous-worker.js')
   .replaceAll(base+'/game-v5-63/index.html',base+'/pass-control-preview/game/index.html');
 fs.writeFileSync(path.join(dir,name),content);
}
fs.cpSync('public/game-v5-63/assets',path.join(dir,'assets'),{recursive:true});
