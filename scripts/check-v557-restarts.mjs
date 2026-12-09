import assert from 'node:assert/strict';
import {createGame} from '../src/game/runtime.js';
import {makeScenario} from '../src/event-lab/scenarios.js';
import {EVENT_LABELS} from '../src/game/events/registry.js';
const noop=()=>{},node={style:{},remove:noop,append:noop,appendChild:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
for(const kind of Object.keys(EVENT_LABELS)){
 const rows=[],errors=[];
 for(let i=0;i<20;i++){
  const seed=(Math.imul(i+1,2654435761))>>>0;
  let state=seed;const math=Object.create(Math);
  math.random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const g=createGame({headless:true,eventLab:true,Math:math,crypto:globalThis.crypto,document:{createElement:()=>({...node}),getElementById:()=>({...node})},window:{},innerWidth:1280,innerHeight:800,addEventListener:noop,Image:class{},Audio:class{},requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop});
  try{
   g.loadEventScenario(makeScenario(kind,seed,g.teams));g.state.autoPlay=false;
   const action=()=>{g.chooseAutoAction(g.state.nextSide);assert.ok(g.state.event);return g.state.event;};
   const finish=e=>{e.elapsed=e.duration;g.updateEventMotion(e);g.finishEvent();};
   const staging=action();assert.equal(staging.v434Preparation.kind,kind);finish(staging);
   const e=action();assert.equal(e.result.restart.kind,kind);
   const row={seed,side:e.side,strategy:staging.v529RestartPositioning.strategy,choice:e.result.restartChoice?.kind||e.type};
   finish(e);row.outcome=e.result.outcome;row.cell=!!g.state.preparationHistory.at(-1)?.checks?.uniqueFinalCells;rows.push(row);
  }catch(err){errors.push({seed,error:String(err.message).slice(0,200)});}
 }
 const tally=key=>Object.fromEntries([...new Set(rows.map(r=>r[key]))].map(k=>[k,rows.filter(r=>r[key]===k).length]));
 console.log('RESTART_AUDIT',JSON.stringify({kind,count:rows.length,sides:tally('side'),choices:tally('choice'),outcomes:tally('outcome'),unique:rows.filter(r=>r.cell).length,errors}));
}
