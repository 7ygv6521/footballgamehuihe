import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
// Isolated source kit. Rebuild in an empty new directory and compare actual bytes.
const root='career-source',build='coach-preview/Football-V6.2.html';
fs.mkdirSync(root,{recursive:true});
for(const dir of ['src/game','src/animation-atomic','public/animation-v4/legacy-actions.js','docs/v62','public/animation-atomic-v471/player-head.png']){
 if(fs.existsSync(dir))fs.cpSync(dir,root+'/'+dir,{recursive:true});
}
fs.mkdirSync(root+'/scripts',{recursive:true});
for(const file of fs.readdirSync('scripts')){
 if(/^(build-game|coach-offline|v6-[^/]+|v61-[^/]+|v62-[^/]+|manager-check|coach-lineup-check|coach-dom-check)\.mjs$/.test(file))fs.copyFileSync('scripts/'+file,root+'/scripts/'+file);
}
fs.writeFileSync(root+'/package.json',JSON.stringify({name:'coach-career',private:true,type:'module',version:'6.2.0',scripts:{build:'node scripts/build-game.mjs && node scripts/coach-offline.mjs',test:'node scripts/v61-checks.mjs && node scripts/v6-world-check.mjs && node scripts/v62-checks.mjs'},devDependencies:{esbuild:'0.28.2','puppeteer-core':'24.15.0',jsdom:'26.1.0'}},null,2));
fs.copyFileSync('docs/v62/BUILD.md',root+'/README.md');
for(const file of ['AGENTS.md','.github/workflows/career62.yml']){
 fs.mkdirSync(root+'/'+file.split('/').slice(0,-1).join('/'),{recursive:true});
 fs.copyFileSync(file,root+'/'+file);
}
if(fs.existsSync('real-run/continuous.json'))fs.cpSync('real-run/continuous.json',root+'/real-run/continuous.json');
for(const file of fs.readdirSync('coach-preview').filter(f=>f.endsWith('.json')))fs.cpSync('coach-preview/'+file,root+'/samples/'+file);
const clean='rebuild-check';
fs.cpSync(root,clean,{recursive:true});
execFileSync('npm',['install','--no-fund','--no-audit'],{cwd:clean,stdio:'inherit'});
execFileSync('npm',['run','build'],{cwd:clean,stdio:'inherit'});
assert(fs.readFileSync(build).equals(fs.readFileSync(clean+'/'+build)),'offline rebuild bytes differ');
fs.copyFileSync(clean+'/package-lock.json',root+'/package-lock.json');
execFileSync('npm',['test'],{cwd:clean,stdio:'inherit'});
console.log('SOURCE REBUILD PASS',fs.statSync(build).size);
