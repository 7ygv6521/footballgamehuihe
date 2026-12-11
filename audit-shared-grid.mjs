import assert from 'node:assert/strict';
import {resolveTurnExecution} from './src/game/turn-execution.js';
import {PITCH_CW as W,PITCH_CH as H} from './src/game/config/pitch.default.js';
const at=(c,r,dx=0)=>({x:(c+.5)*W+dx,y:(r+.5)*H});
const turn=(actors,stationary=[])=>resolveTurnExecution({actors,stationary,orderOffset:0});
const actor=(id,from,target,maxSteps=1)=>({id,side:0,from,maxSteps,intent:{kind:'SUPPORT',target}});
for(const side of [0,1])for(const dx of [-1,0,1])for(const [c,r] of [[3,3],[1,1],[19,11],[10,6]]){
 const orig=at(c,r,dx),station=at(c,r,-dx),west=at(c-1,r),east=at(c+1,r);
 const g=turn([actor('a',orig,east),actor('z',west,station)],[{id:'stayer',side,...station}]);
 assert.equal(g.checks.finalCellsUnique,true);assert(Math.hypot(g.movements[0].to.x-east.x,g.movements[0].to.y-east.y)<1e-8);
 assert.notEqual(Math.floor(g.movements.find(q=>q.id==='z').to.x/W)+','+Math.floor(g.movements.find(q=>q.id==='z').to.y/H),c+','+r);
 assert.deepEqual(g.objectPositions.stayer,{id:'stayer',side,...station});
 const b=turn([actor('a',orig,orig),actor('b',station,station)]);
 assert(b.checks.finalCellsUnique&&b.checks.withinBudget);
 const none=turn([actor('a',orig,orig,0)],[{id:'b',...station}]);assert.equal(none.checks.finalCellsUnique,false);assert.equal(none.movements[0].pathSteps,0);
}
console.log('OCCUPANCY_OK 24 placements, three scenarios each');
