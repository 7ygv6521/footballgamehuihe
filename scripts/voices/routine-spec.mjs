import {timetable,roomList,available,reserve,locations} from '../../src/game/competition/routine.js';
import assert from 'node:assert/strict';
const ids=['p1','p2','p3','p4','p5','p6'], q=d=>timetable(s,0,d);
const club={shirts:ids}, L={people:Object.fromEntries(ids.map(i=>[i,{}]))};
const s={season:1,world:{clubs:[club]},life:L,discipline:{},weeks:[
 {round:2,kind:'league',games:[{home:0,away:1,id:'a'}]},
 {round:0,kind:'cup',games:[{home:0,away:null,id:'bye'}]},
 {round:3,kind:'league',games:[{home:2,away:0,id:'b'}]}]};
assert(q(7).today);assert(q(8).recovery);assert(q(9).free);assert(q(10).training);
assert(q(13).road);assert(q(15).recovery);
assert.deepEqual(locations(q(13),'餐',[]),['酒店餐厅']);
assert.deepEqual(locations(q(9),'旅',['车站']),[]);
s.weeks[1].games[0].away=2;
for(let d=7;d<=14;d++)assert(!q(d).free);
assert(q(10).today&&q(12).tight);
s.energy={p1:{day:8,value:20}};assert(!available(L,s,0,q(9),'p1',true));
s.discipline['league/p2']={ban:1};L.people.p3.out='b';reserve(L,1,13,['p4']);
const pairs=roomList(L,s,0,q(13),ids,()=>0,()=>.4);
assert.equal(pairs.length,1);assert(!pairs.flat().some(i=>['p2','p3','p4'].includes(i)));
assert(!available(L,s,0,q(13),'p4'));
assert.equal(roomList(L,s,0,q(11),ids,()=>0,()=>.4).length,0);
console.log('PASS: byes, congestion, venue, fatigue, absence, bans and shared rooms');
