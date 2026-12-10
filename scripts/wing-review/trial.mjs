import fs from 'node:fs';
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
const counts={seed,passes:0,carries:0,shots:0,bigKicks:0,cases:0,crosses:0,center:0,unknown:0,withShort:0,short:0,crossWith:0,withoutShort:0,crossWithout:0},isClear=e=>e.result.clearanceKind||e.decision?.selected?.clearanceKind||e.result.outletIntent==='clearance';
let steps=0;
for(;steps<2000&&game.state.phase!=='end';steps++){
 if(game.state.phase==='halftime'){game.resumeSecondHalf();continue;}
 if(game.state.phase==='tactics')game.advanceRound();
 if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
 const e=game.state.event;if(!e)continue;
 if(e.side===0&&!e.result?.restart&&!e.v434Preparation&&!e.v513FormationReset){
 if(e.type==='pass'){if(isClear(e))counts.bigKicks++;else counts.passes++;}
 if(e.type==='shoot')counts.shots++;
 if(e.type==='carry')counts.carries++;
}
if(isCase(e)){
 const r=inspect(e,game,seed,steps);counts.cases++;counts.crosses+=Number(r.cross);counts.center+=Number(r.inward);
 if(r.unknown)counts.unknown++;
 else if(r.eligible){counts.withShort++;counts.short+=Number(r.selectedSafe);counts.crossWith+=Number(r.cross);}
 else{counts.withoutShort++;counts.crossWithout+=Number(r.cross);}
}
 e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();
}
assert.equal(game.state.phase,'end');counts.goals=game.state.score[0];counts.conceded=game.state.score[1];fs.writeFileSync(process.argv[3],JSON.stringify(counts));console.log('TRIAL',seed,steps);
