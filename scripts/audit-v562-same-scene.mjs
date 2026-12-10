import {chooseIntent} from '../src/game/decision-model.js';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createGame} from '../src/game/runtime.js';
import {PITCH,PITCH_CH,PITCH_CW} from '../src/game/config/pitch.default.js';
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
const names=['balanced','left','center','right'];
const stats=Object.fromEntries(names.map(n=>[n,{to:[0,0,0],changed:0,pressed:0,exit:0}]));
let count=0,skips=0;
for(let step=0;step<2000&&game.state.phase!=='end';step++){
 if(game.state.phase==='halftime'){game.resumeSecondHalf();continue;}
 if(game.state.phase==='tactics')game.advanceRound();
 if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
 const e=game.state.event;if(!e)continue;
 const d=e.decision,s=d?.scene;
 if(e.side===0&&s&&d.draws&&front(e.start)&&!e.result.restart&&['pass','shoot','carry'].includes(e.type)){
  const calc=mode=>{
   const copy=structuredClone(s);
   copy.focus[0]=mode;
   for(const p of copy.players)if(p.side===0&&copy.coachResponses?.[p.id])copy.coachResponses[p.id].focus=mode;
   return chooseIntent(copy,game.DECISION_CONFIG,{...d.draws});
  };
  const baseline=calc('balanced');
  if(baseline.selected.id!==d.selected.candidateId){skips++;}
  else{
   count++;
   const pos=s.players.find(p=>p.id===s.actorId);
   const col=p=>Math.floor(p.x/PITCH_CW),row=p=>Math.floor(p.y/PITCH_CH);
   const pressed=s.players.some(p=>p.side===1&&col(p)===col(pos)+1&&Math.abs(row(p)-row(pos))<=1);
   for(const n of names){
    const v=n==='balanced'?baseline:calc(n),a=v.selected,t=stats[n],wanted=n==='left'?0:n==='right'?2:1;
    if(a.id!==baseline.selected.id)t.changed++;
    if(['pass','carry'].includes(a.type)&&!a.clearanceKind&&a.outletIntent!=='clearance'&&a.category!=='protect')t.to[lane(a.target)]++;
    const exits=c=>c.type==='pass'&&(!c.clearanceKind&&c.outletIntent!=='clearance')&&(lane(c.target)!==wanted||c.target.x<pos.x-.5*PITCH_CW);
    if((n==='left'||n==='right')&&lane(pos)===wanted&&pressed&&v.candidates.some(c=>exits(c)&&!(c.blockers||[]).length)){
     t.pressed++;if(exits(a))t.exit++;
    }
   }
  }
 }
 e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();
}
assert.equal(game.state.phase,'end');assert.ok(count>0);
console.log('SCENE_MATCH '+JSON.stringify({seed,id,count,skips,stats}));