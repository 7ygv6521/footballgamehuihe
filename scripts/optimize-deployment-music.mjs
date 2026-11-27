// Run after the normal build when packaging every historical game version.
// The source assets and the newest playable versions remain unchanged.
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {copyFileSync,existsSync,mkdtempSync,readFileSync,readdirSync,rmSync,statSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';

const client=resolve('dist/client'),preserved=new Set(['game-v5-18','game-v5-19','game-v5-20']);
const music=readdirSync(client,{withFileTypes:true})
 .filter(d=>d.isDirectory()&&/^game-v\d/.test(d.name)&&!preserved.has(d.name))
 .map(d=>join(client,d.name,'assets/audio/match-music.mp3'))
 .filter(existsSync);
const groups=new Map();
for(const file of music){
 const hash=createHash('sha256').update(readFileSync(file)).digest('hex');
 const files=groups.get(hash)||[];files.push(file);groups.set(hash,files);
}
const working=mkdtempSync(join(tmpdir(),'football-deploy-music-'));
let changed=0,bytesBefore=0,bytesAfter=0;
try{
 for(const files of groups.values()){
  const output=join(working,`${changed}.mp3`);
  const result=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',files[0],'-codec:a','libmp3lame','-b:a','40k','-ac','2',output],{encoding:'utf8'});
  if(result.status!==0)throw Error(`ffmpeg could not optimize deployment audio: ${result.stderr?.slice(0,300)}`);
  const before=statSync(files[0]).size,after=statSync(output).size;
  if(after>=before)continue;
  for(const file of files){copyFileSync(output,file);changed++;bytesBefore+=before;bytesAfter+=after;}
 }
}finally{rmSync(working,{recursive:true,force:true});}
console.log(JSON.stringify({changed,bytesSaved:bytesBefore-bytesAfter,preserved:[...preserved]}));
