import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const site=process.argv[2],dir='game-v5-63-3',old='game-v5-63-2',prefix='/footballgamehuihe';
assert(!fs.existsSync(path.join(site,old))&&!fs.existsSync(path.join(site,dir)));
fs.cpSync(path.join(site,'platform-v563'),path.join(site,old),{recursive:true});
fs.cpSync(path.join(site,old),path.join('public',old),{recursive:true});
fs.cpSync(path.join('public',dir),path.join(site,dir),{recursive:true});
for(const [root,fn] of [[path.join('public',old),s=>s.replaceAll(prefix+'/','/')],[path.join(site,dir),s=>s.replace(/(["'\x60(=])\/(game-v5-|animation-atomic-v471|animation-combos|portrait-scale-lab)/g,'$1'+prefix+'/$2')]]){
 for(const n of fs.readdirSync(root).filter(n=>/\.(js|html|css)$/.test(n))){
  const p=path.join(root,n);fs.writeFileSync(p,fn(fs.readFileSync(p,'utf8')));
 }
}
const base='<base href="'+prefix+'/'+dir+'/">';
for(const [target,source] of [['index.html','index.html'],['platform-v563/index.html','index.html'],['career-preview/index.html','index.html'],['career-preview/career.html','career.html']]){
 const s=fs.readFileSync(path.join(site,dir,source),'utf8');assert(!s.includes('<base '));fs.writeFileSync(path.join(site,target),s.replace('<head>','<head>'+base));
}
