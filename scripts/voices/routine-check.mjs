import fs from 'node:fs';
if(!fs.existsSync('old-src')){
 fs.cpSync('src','old-src',{recursive:true});
 fs.cpSync('scripts/voices/old','old-src/game/competition',{recursive:true});
}
import('./old-check.mjs');