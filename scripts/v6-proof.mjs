import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createGame} from '../src/game/runtime.js';
import {simulate} from '../src/game/competition/simulate.js';
import {createSeason} from '../src/game/competition/season.js';
const rng=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const [key,output]=process.argv.slice(2);
const i=Number(key);
Math.random=rng(52452+i*427);
const s=createSeason(i%10),w=s.weeks[0],f=w.games.find(g=>[g.home,g.away].includes(s.club));
s.plan.formation=i%10;s.plan.order=['attack','counter','possession','wing','defend'][i%5];
const start=performance.now();
const result=simulate(s,w,f);
const {appearances,...old}=result;
console.log('MATCH',i,result.home,result.away,Math.round(performance.now()-start),'ms');
if(output==='old')fs.writeFileSync('/tmp/baseline.json',JSON.stringify(old));
else{
 assert.deepEqual(JSON.parse(JSON.stringify(old)),JSON.parse(fs.readFileSync('/tmp/baseline.json')));
 for(const club of [f.home,f.away])assert(Object.keys(appearances[club]).length>=11);
 console.log('V6 REPLAY PASS',i);
}
