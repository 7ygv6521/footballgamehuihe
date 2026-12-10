import assert from 'node:assert/strict';
import {tackleApproach,approachAttemptChance} from '../src/game/phase-mechanics.js';
import {combinedFoulRisk} from '../src/game/football-rules.js';
import {rescaleDefenders} from '../src/game/calibration-model.js';
import {chooseIntent} from '../src/game/decision-model.js';
import {createDecisionConfig} from '../src/game/config/decision.default.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} vs ${b}`);
for(const angle of [0,.7,Math.PI/2,Math.PI]){
 const facing={x:Math.cos(angle),y:Math.sin(angle)},holder={x:30,y:20};
 for(const [offset,expected,base] of [[0,'front',1],[90,'front',1],[135,'rear-side',.15],[180,'rear',.05]]){
  const at=angle+offset*Math.PI/180;
  const sector=tackleApproach({x:30+6*Math.cos(at),y:20+6*Math.sin(at)},holder,facing);
  assert.equal(sector,expected);near(approachAttemptChance(sector,1),base);
 }
}
near(approachAttemptChance('rear',10),.15);near(approachAttemptChance('rear-side',10),.30);
for(const attrs of [{},{pressing:1,awareness:1,late:true,behind:true,stamina:0},{pressing:10,awareness:10,wonBall:true}])
 near(combinedFoulRisk({...attrs,slide:true})-combinedFoulRisk(attrs),.14);
const plain=rescaleDefenders(5,[5]),sliding=rescaleDefenders(5,[5],8);
near(1-plain.desired,.5);near(1-sliding.desired,.58);
const cfg=createDecisionConfig(),control=createDecisionConfig({oneOnOneChoice:{ordinaryPassWeight:1}});
const player=(side,num,x,y,keeper=false)=>({id:side+'-'+num,num,side,x,y,role:keeper?'门将':'前锋',keeper,passing:7,control:7,preferences:{}});
function scenario(mirror,closed){
 const players=[player(0,9,79,40),player(0,7,85,55),player(0,4,65,48),player(1,1,113,40,true),player(1,4,70,59),player(1,5,closed?92:80,closed?40:66)];
 if(mirror)for(const p of players){p.x=116.052631578947-p.x;p.side=1-p.side;p.id=p.side+'-'+p.num;}
 return {players,actorId:players[0].id,round:10,totalRounds:80,actionSlot:2,score:[0,0],orders:['attack','attack'],focus:['balanced','balanced'],history:[]};
}
for(const mirror of [false,true])for(const closed of [false,true]){
 const scene=scenario(mirror,closed),draws={coach:.5,category:.5,target:.5,method:.5,behaviour:.5};
 const before=chooseIntent(scene,control,draws),after=chooseIntent(scene,cfg,draws);
 const prob=(d,category)=>d.baseCategoryProbabilities.find(c=>c.category===category)?.probability||0;
 assert.equal(after.shotScene.breakawayStep,!closed);
 near(prob(after,'shoot'),prob(before,'shoot'));
 assert.ok(prob(before,'pass')>0);
 near(prob(after,'pass'),prob(before,'pass')*(closed?1:.25));
 console.log({mirror,closed,passBefore:prob(before,'pass'),passAfter:prob(after,'pass')});
}

const square=scenario(false,false);
square.players=[player(0,9,103,46),player(0,7,103,40),player(0,4,94,56),
 player(1,1,114,13,true),player(1,5,111,16),player(1,4,92,62)];
const choice=(d,opt)=>d.choiceTrace.categories.reduce((sum,c)=>sum+c.probability*c.options.filter(a=>opt.has(a.id)).reduce((v,a)=>v+a.probability,0),0);
const settings={coach:.5,category:.5,target:.5,method:.5,behaviour:.5};
const net=chooseIntent(square,cfg,settings),neutral=chooseIntent(square,control,settings);
assert.equal(net.shotScene.breakawayStep,true);
const ids=new Set(net.candidates.filter(a=>a.openGoalPass).map(a=>a.id));
assert.ok(ids.size>0,'A clear square ball across an empty net remains a full-weight option');
near(choice(net,ids),choice(neutral,ids));
