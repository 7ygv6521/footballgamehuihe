// Bundle the OFL font ranges needed for this recording, without a runtime network call.
import {existsSync,readdirSync,readFileSync,copyFileSync,writeFileSync} from 'node:fs';
const root='node_modules/@fontsource/noto-sans-sc/',out='dist/arena/';
const txt=[...readdirSync('broadcast').filter(s=>s.startsWith('fixture-')&&s.endsWith('.json')),'live.html','live-motion.js','live.js','tv.js','timeline.js','index.html','playlist.js','reel-22.json','reel-36.json','reel-23.json','reel-21.json','reel-27.json','reel-30.json'].map(s=>readFileSync('broadcast/'+s,'utf8')).join('')+(existsSync('dist/arena-live/match.json')?readdirSync('dist/arena-live').filter(n=>/^match.*\.json$/.test(n)).map(n=>readFileSync('dist/arena-live/'+n,'utf8')).join(''):'');
const codes=[...new Set(txt.match(/[\u3400-\u9fff]/g))].map(c=>c.codePointAt(0));
let css='';
for(const rule of readFileSync(root+'700.css','utf8').match(/@font-face\s*{[^}]*}/g)){
 const ur=rule.match(/unicode-range:\s*([^;]+)/)?.[1],file=rule.match(/files\/([\w.-]+\.woff2)/)?.[1];
 if(!file||!ur)continue;
 if(![...ur.matchAll(/U\+([\da-f]+)(?:-([\da-f]+))?/gi)].some(([,a,b])=>codes.some(x=>x>=parseInt(a,16)&&x<=parseInt(b||a,16))))continue;
 css+="@font-face{font-family:Match;src:url("+file+") format('woff2');font-weight:100 900;unicode-range:"+ur+"}\n";
 copyFileSync(root+'files/'+file,out+file);
}
if(!css)throw Error('Font ranges absent');
writeFileSync(out+'font.css',css);
copyFileSync(root+'LICENSE',out+'OFL.txt');