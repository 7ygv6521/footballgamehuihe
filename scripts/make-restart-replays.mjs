import fs from 'node:fs';
import assert from 'node:assert/strict';
import {simulate,cases} from '../src/set-piece-lab/simulate.js';
const out=process.argv[2];fs.mkdirSync(out+'/replays',{recursive:true});
const manifest={cases,examples:{},runs:{}};
for(const key of Object.keys(cases)){
 const rows=manifest.runs[key]=[],found=new Set();
 const targets=key==='goal_kick'?['short-pass','long-pass','long-kick']:key==='keeper_hold'?['quick','hold','safe-short','punt']:key==='cornerLate'?['up','stay','short','cross']:key==='penalty'?['follow']:[];
 for(let i=0;i<140;i++){
  const seed=Math.imul(i+1,2654435761)>>>0;
  const r=simulate(key,seed),tags=[r.choice,...(key.startsWith('corner')?[r.keeperUp?'up':'stay']:[])];
  const action=r.clips.find(c=>!c.prep);
  if(key==='keeper_hold'&&r.choice==='hold')tags.push(action.secureOutlet?'safe-short':'punt');
  if(key==='penalty'&&action.runners.length>=4)tags.push('follow');
  if(key==='penalty'&&action.outcome!=='goal')tags.push(action.outcome);if(action.parried)tags.push('parry');
  if(i<5||tags.some(t=>!found.has(t))){
   for(const t of tags){found.add(t);manifest.examples[key+'-'+t]??=seed;}
   const file=key+'-'+seed+'.json';
   fs.writeFileSync(out+'/replays/'+file,JSON.stringify(r));rows.push({seed,file,choice:r.choice,keeperUp:r.keeperUp,penaltyOutcome:key==='penalty'?(action.parried?'parry':action.outcome):undefined});
  }
  if(i>=4&&targets.every(t=>found.has(t))&&(key!=='penalty'||found.has('parry')))break;
 }
 console.log('REPLAY',key,rows.map(r=>[r.seed,r.choice,r.keeperUp]));
 assert.ok(targets.every(t=>found.has(t)),key+' missing '+targets.filter(t=>!found.has(t)));
}
fs.writeFileSync(out+'/manifest.json',JSON.stringify(manifest));
