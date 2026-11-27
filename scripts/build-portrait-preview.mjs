import {build} from 'esbuild';
import fs from 'node:fs';

const out='public/portrait-scale-lab';
fs.mkdirSync(out+'/assets',{recursive:true});
await build({entryPoints:['src/portrait-preview/main.js'],bundle:true,format:'esm',target:'es2022',outfile:out+'/main.js',minifySyntax:true,treeShaking:true,legalComments:'none'});
fs.copyFileSync('src/portrait-preview/index.html',out+'/index.html');
fs.copyFileSync('src/portrait-preview/style.css',out+'/style.css');
for(const name of ['portrait-team-0.webp','portrait-team-1.webp','stadium-bg.webp'])fs.copyFileSync('src/game/assets/'+name,out+'/assets/'+name);
for(const name of ['head-angle-samples.png','head-team-0.png','head-team-1.png'])fs.copyFileSync('src/portrait-preview/assets/'+name,out+'/assets/'+name);
console.log('Built independent portrait scale lab.');
