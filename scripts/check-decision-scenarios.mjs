import assert from 'node:assert/strict';
import {chooseIntent} from '../src/game/decision-model.js';
import {createDecisionConfig} from '../src/game/config/decision.default.js';

const cfg=createDecisionConfig();
const player=(id,side,x,y,role,keeper=false)=>({id,num:Number(id.split('-')[1]),side,x,y,role,keeper,passing:7,control:7,preferences:{}});
const scene=(players,actorId)=>({players,actorId,round:10,totalRounds:80,score:[0,0],actionSlot:2,orders:['attack','attack'],focus:['balanced','balanced'],history:[]});
const draws=i=>({coach:.5,category:(i+.5)/100,target:((i*37)%100+.5)/100,method:.5,behaviour:.5});

const safeKeeper=scene([
 player('0-1',0,10,40,'门将',true),player('0-3',0,25,54,'中卫'),player('1-9',1,10,34,'前锋')
],'0-1');
let safePasses=0;
for(let i=0;i<100;i++){
 const decision=chooseIntent(safeKeeper,cfg,draws(i));
 assert.equal(decision.keeperDecision.safeForwardOutlets.length>0,true);
 assert.equal(decision.keeperDecision.forcedClearance,false);
 if(!decision.selected.clearanceKind)safePasses++;
}
assert.ok(safePasses>=50,`安全向前出口被忽略：${safePasses}/100`);

const unsafeKeeper=scene([
 player('0-1',0,10,40,'门将',true),player('0-3',0,25,54,'中卫'),player('1-9',1,13,39,'前锋')
],'0-1');
let forced=0;
for(let i=0;i<100;i++){
 const decision=chooseIntent(unsafeKeeper,cfg,draws(i));
 assert.equal(decision.keeperDecision.safeForwardOutlets.length,0);
 if(decision.keeperDecision.forcedClearance)forced++;
}
assert.ok(forced>=90,`没有安全出口却缺少解围：${forced}/100`);

const openCarry=scene([
 player('0-7',0,50,40,'中场'),player('0-9',0,70,35,'前锋'),player('0-4',0,38,52,'后卫'),
 player('1-3',1,93,20,'后卫'),player('1-4',1,93,60,'后卫')
],'0-7');
let forwardCarries=0;
for(let i=0;i<100;i++)if(chooseIntent(openCarry,cfg,draws(i)).selected.openForward)forwardCarries++;
assert.ok(forwardCarries>=60&&forwardCarries<=80,`空旷前方带球比例偏离约70%：${forwardCarries}/100`);

console.log(JSON.stringify({safeKeeperPasses:safePasses,unsafeKeeperForcedClearances:forced,openForwardCarries:forwardCarries}));
