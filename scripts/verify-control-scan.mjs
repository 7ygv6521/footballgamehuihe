import assert from 'node:assert/strict';
import {matchControlScan} from '../src/game/presentation/control-scan.js';
import {sampleAtomicClip} from '../src/animation-atomic/clip-runtime.js';
const p={side:0,num:8,x:50,y:34},mate={side:0,num:9,x:63,y:32};
const back={side:1,num:4,x:78,y:34},teams=[[p,mate],[back]];
const carry={type:'carry',actor:p,motion:{initialCarrier:p},duration:.9,result:{}};
const at=(e,time,player=p,squads=teams)=>matchControlScan(e,player,time,squads);
assert.ok(at(carry,.22)>.9);
assert.equal(at(carry,0),0);
assert.equal(at(carry,.65),0);
assert.equal(at({...carry,contact:{}},.22),0);
assert.equal(at({...carry,chainShot:true},.22),0);
assert.equal(at({...carry,type:'shoot'},.22),0);
assert.equal(at({...carry,type:'scramble'},.22),0);
assert.equal(at({...carry,v500ComboPart:2},.22),0);
assert.equal(at({...carry},.22,p,[[p,mate],[{...back,x:53}]]),0);
assert.equal(at({...carry},.22,p,[[p],[back]]),0);
const striker={...p,x:90},breakaway={...carry,actor:striker,motion:{initialCarrier:striker}};
assert.equal(at(breakaway,.22,striker,[[striker,{...mate,x:94}],[back]]),0);
const pass={...carry,type:'pass',side:0,releaseTime:.30,v437Collection:{owner:mate,touchAt:.68}};
assert.equal(at(pass,.1,mate),0);
assert.ok(at(pass,.77,mate)>0);
assert.equal(at(pass,.31,p),0);
assert.equal(at({...pass,result:{wallPhase:'return'}},.12),0);
for(const direction of ['E','W','N','S','NW','NE','SW','SE']){
 const frame=sampleAtomicClip('controlScan','kept',.4,direction);
 assert.equal(frame.ballOwner,'actor');assert.ok(frame.actorPose.controlScan>.9);
 assert.equal(sampleAtomicClip('controlScan','kept',1,direction).actorPose.controlScan,0);
}
