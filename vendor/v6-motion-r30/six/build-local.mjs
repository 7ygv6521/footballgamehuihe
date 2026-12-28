// Run from 02/Source with Node 22 after npm ci. No Actions account or Pages required.
import {mkdirSync,copyFileSync,readdirSync} from 'node:fs';
import {build} from 'esbuild';
const out='dist/arena-live';
for(const dir of [out,'dist/arena'])mkdirSync(dir,{recursive:true});
await import('./fonts.mjs');
for(const name of readdirSync('dist/arena')){
 if(name.endsWith('.woff2')||['OFL.txt','font.css'].includes(name))copyFileSync('dist/arena/'+name,out+'/'+name);
}
copyFileSync('six/index.html',out+'/index.html');
copyFileSync('node_modules/three/LICENSE',out+'/THREE-LICENSE.txt');
for(const [entry,dest] of [['live.js','live.js'],['worker.mjs','pitch.js']]){
 const {metafile}=await build({bundle:true,entryPoints:['six/'+entry],outfile:out+'/'+dest,format:'esm',minify:true,metafile:true});
 if(dest==='pitch.js'&&Object.keys(metafile.inputs).some(x=>!x.startsWith('six/')))throw Error('Unexpected match dependency');
}
await import('./portable.mjs');
console.log('Built dist/arena-live and Matchday.html');
