// Single source of truth for the 16-match showcase. Run after select-fixtures.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const paths=Array.from({length:16},(_,i)=>'fixture-'+(i+1)+'.json');
const fixtures=paths.map(p=>JSON.parse(readFileSync('broadcast/'+p,'utf8')));
assert.equal(new Set(fixtures.map(r=>r.seed)).size,16);
for(const f of fixtures)assert.equal(f.list.find(a=>a.index===f.shot).type,'shoot');
const imports=paths.map((p,i)=>"import r"+i+" from './"+p+"';").join('\n');
writeFileSync('broadcast/playlist.js',imports+'\nexport const reel=['+paths.map((_,i)=>'r'+i).join(',')+'];\n');
