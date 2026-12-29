import {build} from 'esbuild';
import fs from 'node:fs';
import {RELEASE} from '../src/game/release.js';
const out='public/'+RELEASE.directory;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
await build({entryPoints:['src/game/browser.js'],bundle:true,format:'esm',target:'es2022',outfile:out+'/main.js',minifySyntax:true,treeShaking:true,legalComments:'none'});
await build({entryPoints:['src/game/presentation/continuous-worker.js'],bundle:true,format:'esm',target:'es2022',outfile:out+'/continuous-worker.js',minifySyntax:true,treeShaking:true,legalComments:'none'});
await build({entryPoints:{career:'src/game/competition/career.js'},bundle:true,format:'esm',target:'es2022',outdir:out,minifySyntax:true,legalComments:'none'});
await build({entryPoints:['src/game/competition/week-worker.js'],bundle:true,format:'iife',platform:'browser',target:'es2022',outfile:out+'/career-worker.js',minifySyntax:true,legalComments:'none'});
await build({entryPoints:['src/game/match3d/match3d.js'],bundle:true,format:'esm',target:'es2022',outfile:out+'/match3d.js',minifySyntax:true,treeShaking:true,legalComments:'none'});
for(const name of ['career.html','career.css'])fs.copyFileSync('src/game/competition/'+name,out+'/'+name);
for(const name of ['match3d.html','match3d.css'])fs.copyFileSync('src/game/match3d/'+name,out+'/'+name);
fs.writeFileSync(out+'/index.html','<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=./career.html"><title>足球战术教练</title><script>location.replace("./career.html"+location.search+location.hash)</script><a href="./career.html">进入主教练办公室</a>');
fs.copyFileSync('src/game/ui/game.css',out+'/game.css');
fs.cpSync('src/game/assets',out+'/assets',{recursive:true});
// Earlier releases keep the large source head. The new atlas renderer does not
// request it, so omit that obsolete copy from newly built releases.
fs.rmSync(out+'/assets/player-head.png',{force:true});
if(!RELEASE.preview)fs.writeFileSync('public/index.html',fs.readFileSync(out+'/index.html','utf8').replace('<head>',`<head><base href="/${RELEASE.directory}/">`));
fs.writeFileSync(out+'/start.html','<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=./career.html"><a href="./career.html">主教练办公室</a>');
console.log('Built '+RELEASE.gameVersion+' from maintained source; old version directories untouched.');
