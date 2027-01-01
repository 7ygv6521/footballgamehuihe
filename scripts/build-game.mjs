import {build} from 'esbuild';
import fs from 'node:fs';
import {RELEASE} from '../src/game/release.js';
const out='public/'+RELEASE.directory;fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
await build({entryPoints:['src/game/browser.js'],bundle:true,format:'esm',target:'es2022',outfile:out+'/main.js',minifySyntax:true,treeShaking:true,legalComments:'none'});
await build({entryPoints:['src/game/presentation/continuous-worker.js'],bundle:true,format:'esm',target:'es2022',outfile:out+'/continuous-worker.js',minifySyntax:true,treeShaking:true,legalComments:'none'});
await build({entryPoints:{career:'src/game/competition/career.js'},bundle:true,format:'esm',target:'es2022',outdir:out,minifySyntax:true,legalComments:'none'});
await build({entryPoints:['src/game/competition/week-worker.js'],bundle:true,format:'iife',platform:'browser',target:'es2022',outfile:out+'/career-worker.js',minifySyntax:true,legalComments:'none'});
await build({entryPoints:['src/game/competition/career-host.js'],bundle:true,format:'esm',target:'es2022',outfile:out+'/career-host.js',minifySyntax:true,treeShaking:true,legalComments:'none'});
await build({entryPoints:['src/game/match3d/match3d.js'],bundle:true,format:'esm',target:'es2022',outfile:out+'/match3d.js',minifySyntax:true,treeShaking:true,legalComments:'none'});
for(const name of ['career.html','career.css'])fs.copyFileSync('src/game/competition/'+name,out+'/'+name);
for(const name of ['match3d.html','match3d.css'])fs.copyFileSync('src/game/match3d/'+name,out+'/'+name);
fs.writeFileSync(out+'/index.html',`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>足球战术教练 · ${RELEASE.gameVersion.toUpperCase()}</title><script>location.replace('./career.html'+location.search+location.hash)</script><noscript><meta http-equiv="refresh" content="0;url=./career.html"></noscript></head><body><a href="./career.html">进入主教练办公室</a></body></html>`);
fs.copyFileSync('src/game/ui/game.css',out+'/game.css');
fs.cpSync('src/game/assets',out+'/assets',{recursive:true});
// Earlier releases keep the large source head. The new atlas renderer does not
// request it, so omit that obsolete copy from newly built releases.
fs.rmSync(out+'/assets/player-head.png',{force:true});
if(!RELEASE.preview)fs.writeFileSync('public/index.html',`<!doctype html>\n<html lang="zh-CN"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n<title>足球战术教练 · ${RELEASE.gameVersion.toUpperCase()}</title>\n<script>location.replace('./${RELEASE.directory}/career.html'+location.search+location.hash)</script>\n<noscript><meta http-equiv="refresh" content="0;url=./${RELEASE.directory}/career.html"></noscript>\n</head><body><a href="./${RELEASE.directory}/career.html">进入主教练办公室</a></body></html>\n`);
fs.writeFileSync(out+'/start.html','<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=./career.html"><a href="./career.html">主教练办公室</a>');
console.log('Built '+RELEASE.gameVersion+' from maintained source; old version directories untouched.');
