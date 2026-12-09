import assert from 'node:assert/strict';
import {recoverRestart,validRestart} from '../src/game/restarts/referee-incident.js';
for(const coach of [0,1])for(const existing of [null,{kind:'corner',side:0,point:{x:116,y:0}}]){
 const rules={cards:[{yellow:0},{yellow:0}]},state={round:17,actionsInRound:1,v530AttackSeries:{side:0},ball:{x:61,y:24},actionHistory:[]};
 const args={rules,state,reason:'验收',existing,width:116,height:80,random:()=>coach?.8:.2,log:()=>{},award:r=>{rules.pending=r;}};
 const award=recoverRestart(args);assert.ok(validRestart(award));assert.equal(award.side,existing?.side??1);assert.equal(award.kind,existing?.kind??'direct_free');
 assert.equal(rules.coachCautions[0].coach,coach);assert.deepEqual(rules.cards,[{yellow:0},{yellow:0}]);
 recoverRestart({...args,existing:award});assert.equal(rules.coachCautions.length,1);
}
console.log('Coach caution, original award, fallback ownership and repeat handling verified');
