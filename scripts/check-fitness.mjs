import assert from 'node:assert/strict';
import {fitness,chargeEvent,restAtHalf} from '../src/game/fitness.js';
import {rating,WEIGHTS} from '../src/game/dice-model.js';
import {availableEnergy,createSeason,recordResult} from '../src/game/competition/season.js';
import {PITCH_CW} from '../src/game/config/pitch.default.js';
const p={currentStamina:100,stamina:5,num:3,side:1};
for(const kind of Object.keys(WEIGHTS)){
 const def=['keeper','keeperIntercept','block','intercept','tackle'].includes(kind);
 p.currentStamina=100;
 const nominal=rating(p,kind);
 for(const [v,attack,defence] of [[90,1,1],[80,.95,.8],[70,.82,.61],[60,.7,.475],[30,.45,.225],[0,.45,.225]]){
   p.currentStamina=v;
   assert(Math.abs(rating(p,kind)/nominal-(def?defence:attack))<1e-9,kind+' '+v);
 }
}
p.currentStamina=100;
const evt={type:'carry',actor:p,duration:1,result:{},trace:{}};
for(let i=0;i<2;i++)chargeEvent(evt,[p],(e,q,t)=>({point:{x:t*PITCH_CW*3,y:0}}),()=> 'test');
assert.equal(p.currentStamina,99.1);
p.currentStamina=70;p.kickoffStamina=90;restAtHalf(p);restAtHalf(p);
assert.equal(p.currentStamina,75);
assert.equal(fitness(p).defence,.705);
const s=createSeason(0),f=s.weeks[0].games[0],id=f.home;
assert.equal(availableEnergy(s,s.weeks[0],id,1),100);
assert(recordResult(s,f.id,{home:1,away:0,energy:{[id]:{1:40,2:80}}}));
assert(!recordResult(s,f.id,{home:1,away:0}));
assert.equal(availableEnergy(s,s.weeks[1],id,1),92.5);
assert.equal(availableEnergy(s,s.weeks[1],id,2),100);
s.energy[id+'/1']={day:7,value:60};
assert.equal(availableEnergy(s,s.weeks[2],id,1),82.5);
assert.equal(availableEnergy(s,s.weeks[3],id,1),100);
s.energy[id+'/1']={day:10,value:60};
assert.equal(availableEnergy(JSON.parse(JSON.stringify(s)),s.weeks[3],id,1),90);
console.log('Energy, all nine dice categories, one charge, halftime, saved recovery and byes OK.');
