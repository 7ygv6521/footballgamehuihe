import fs from 'node:fs';
import {chooseIntent} from '../../src/game/decision-model.js';
import {createDecisionConfig} from '../../src/game/config/decision.default.js';
const bonuses=[24,12,6,0,-4,-8,-12,-16,-20,-24,-36,-48];
const configs=bonuses.map(deliveryBonus=>createDecisionConfig({cross:{deliveryBonus}}));
import {isCase,inspect} from './inspect.mjs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createGame} from '../../src/game/runtime.js';
import {PITCH,PITCH_CH,PITCH_CW} from '../../src/game/config/pitch.default.js';
const mode='balanced',seed=Number(process.argv[2]);
let randomState=13579246;
const noop=()=>{};
const math=Object.create(Math);
math.random=()=>((randomState=(randomState*1664525+1013904223)>>>0)/4294967296);
Math.random=math.random;
const node={style:{},remove:noop,appendChild:noop,append:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
const game=createGame({headless:true,Math:math,crypto:globalThis.crypto,document:{createElement:()=>({...node}),getElementById:()=>({...node})},window:{},innerWidth:1920,innerHeight:1080,addEventListener:noop,Image:class{},Audio:class{play(){return Promise.resolve()}},requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop});

game.applyFormation(0);
game.startMatch();
game.state.focusLane[0]=mode;game.state.focusLane[1]='balanced';
const orders=[...game.state.coachOrders];
// The audit fixes the opponent's tactics for every treatment using its existing change budget.
game.state.aiTacticalPlan??={lastRound:1,lastScore:[...game.state.score],history:[]};
game.state.aiTacticalPlan.changes=999;
const roster=game.teams.map(t=>t.map(p=>[p.num,p.role,p.hx,p.hy,p.running,p.passing,p.shooting,p.mental,p.preferences]));
const id=createHash('sha256').update(JSON.stringify(roster)).digest('hex').slice(0,16);
randomState=seed;
const lane=p=>p.y<4*PITCH_CH?0:p.y>=9*PITCH_CH?2:1;
const front=p=>p.x>=14*PITCH_CW;
const cases=[];let steps=0;
for(;steps<2000&&game.state.phase!=='end';steps++){
 if(game.state.phase==='halftime'){game.resumeSecondHalf();continue;}
 if(game.state.phase==='tactics')game.advanceRound();
 if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
 const e=game.state.event;if(!e)continue;
 if(isCase(e)&&e.decision?.scene&&e.decision?.draws){
 const row=inspect(e,game,seed,steps),d=e.decision;
 const decisions=configs.map(cfg=>chooseIntent(d.scene,cfg,d.draws)),selections=decisions.map(v=>v.selected);
 if(selections[0].id===row.chosen?.id){
  const types=selections.map(a=>row.safeIds.includes(a.id)?'short':a.tacticalIntent==='cross'?'cross':a.type);
  cases.push({seed,step:steps,withShort:row.eligible>0,isolated:!row.near,types,shares:decisions.map(v=>{const pass=v.choiceTrace.categories.find(c=>c.category==='pass'),opts=pass?.options||[];return [opts.filter(o=>row.safeIds.includes(o.id)).reduce((n,o)=>n+o.probability,0),opts.filter(o=>v.candidates.find(c=>c.id===o.id)?.tacticalIntent==='cross').reduce((n,o)=>n+o.probability,0),pass?.probability||0];}),recipients:selections.map(a=>a.receiverId??null),ids:selections.map(a=>a.id)});
 }
}
 e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();
}
assert.equal(game.state.phase,'end');fs.writeFileSync(process.argv[3],JSON.stringify(cases));console.log('REVIEW',seed,cases.length);
