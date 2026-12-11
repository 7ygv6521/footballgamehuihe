import assert from 'node:assert/strict';
import {createGame} from '../src/game/runtime.js';
import {PITCH_CW,PITCH_CH} from '../src/game/config/pitch.default.js';

const noop=()=>{};
const node={style:{},remove:noop,appendChild:noop,append:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
const at=(col,row)=>({x:(col+.5)*PITCH_CW,y:(row+.5)*PITCH_CH});
function setup(seed,firstCol,secondCol){
 let randomState=seed;const math=Object.create(Math);math.random=()=>((randomState=(randomState*1664525+1013904223)>>>0)/4294967296);
 const game=createGame({headless:true,Math:math,crypto:globalThis.crypto,document:{createElement:()=>({...node}),getElementById:()=>({...node})},window:{},innerWidth:1920,innerHeight:1080,addEventListener:noop,Image:class{},Audio:class{play(){return Promise.resolve()}},requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop});
 game.startMatch();game.state.carrier=null;game.state.possession=-1;game.state.controlOffset=null;game.state.phase='autoWait';game.state.v434Preparation=null;game.state.pendingAerial=null;game.v415Rules().pending=null;game.v415Rules().ballState='live';
 for(const [side,team] of game.teams.entries())for(const [index,p] of team.entries()){const point=at(side?18:2,index);p.x=p.tx=point.x;p.y=p.ty=point.y;}
 for(const [side,col] of [[0,firstCol],[1,secondCol]]){const p=game.teams[side].find(p=>p.num===8),point=at(col,6);p.x=p.tx=point.x;p.y=p.ty=point.y;}
 Object.assign(game.state.ball,{...at(10,6),tx:at(10,6).x,ty:at(10,6).y});game.state.ballZ=0;
 return game;
}
function play(game){
 game.chooseAutoAction(game.state.nextSide);const e=game.state.event;assert.equal(e?.type,'scramble');
 const participants=e.looseArrivals.map(a=>{const middle=game.samplePlayerMotion(e,a.player,e.impactTime*.8).point,from=e.initialPositions.get(a.player),trace=e.trace.looseBallRace.participants.find(row=>row.side===a.player.side);return {side:a.player.side,steps:a.steps,eligible:trace.eligible,movedBeforeContact:Math.hypot(middle.x-from.x,middle.y-from.y)>.1};});
 const planned={winner:e.result.winner?.side??null,contested:e.trace.looseBallRace.contested,arrivalGap:e.trace.looseBallRace.arrivalGap,participants};
 assert(participants.every(p=>p.steps<=2),'每人最多离开起点两格');
 assert.equal((e.trace.abilityContests||[]).filter(row=>row.type==='LOOSE').length,e.trace.looseBallRace.contested?2:0,'仅同时抵达者按属性与骰子争球');
 const slot=game.state.actionsInRound;e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();assert.equal(game.state.actionsInRound,slot,'松球争抢不消耗进攻行动槽');
 const settledCarrier=game.state.carrier,settledSide=game.state.nextSide,series=game.state.v530AttackSeries;
 const cells=game.teams.flat().map(p=>`${Math.floor(p.x/PITCH_CW)},${Math.floor(p.y/PITCH_CH)}`);if(new Set(cells).size!==cells.length){
  assert(planned.winner!=null&&e.flowHandoff,'仅允许形成控球的动作边界暂时同格');
  const dupPlayers=game.teams.flat().filter((p,i)=>cells.indexOf(cells[i])!==cells.lastIndexOf(cells[i]));
  const roots=dupPlayers.map(p=>[p,{x:p.x,y:p.y}]);
  const cp=game.state.carrier;assert(cp&&game.state.nextSide===cp.side);
  game.chooseAutoAction(game.state.nextSide);
  const next=game.state.event;
  for(const [p,pos] of roots)assert.deepEqual(next.initialPositions.get(p),pos,'下一脚必须从真实位置开始');
 }
 assert.equal(settledCarrier?.side??null,planned.winner,'获胜方应立即实际控球');
 if(settledCarrier){assert.equal(settledSide,settledCarrier.side,'获胜方开始新进攻');assert.equal(series,null,'获球后重新开始三次进攻行动');}
 return planned;
}
const both=play(setup(101,9,11));assert.equal(both.participants.length,2);assert(both.participants.every(p=>p.eligible&&p.movedBeforeContact));
const one=play(setup(102,9,14));assert.equal(one.winner,0);assert.equal(one.participants[1].eligible,false);
const far=setup(103,7,13);const first=play(far);assert.equal(first.winner,null);let last=first;for(let i=0;i<4&&!far.state.carrier;i++)last=play(far);assert(far.state.carrier,'两队较远时应在后续追球事件中取得球权');
console.log(JSON.stringify({both,one,farFirst:first,farLast:last}));
