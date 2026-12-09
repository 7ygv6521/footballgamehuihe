import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createGame} from '../src/game/runtime.js';
import {PITCH} from '../src/game/config/pitch.default.js';
import {makeScenario} from '../src/event-lab/scenarios.js';
const {width:W,height:H}=PITCH;
const noop=()=>{},node={style:{},remove:noop,append:noop,appendChild:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
const out=process.argv[2];fs.mkdirSync(out+'/replays',{recursive:true});
const cases={goal_kick:'球门球',keeper_hold:'门将抱球',cornerLate:'末段角球 · 必须保分',cornerEarly:'相同角球 · 第 60 分钟',cornerNormal:'相同角球 · 普通比赛',cornerDraw:'相同角球 · 平局',freeCentral:'禁区前任意球',freeWide:'边路任意球',freeDeep:'后场任意球',throw_in:'界外球',penalty:'点球'};
const labels={'short-pass':'传给后场接应队友','long-pass':'长传找指定队友','long-kick':'大脚踢向争抢区',quick:'抱球后立即快发',hold:'抱球等待跑位',short:'短传配合',cross:'直接传中',shoot:'直接射门',long:'长距离传球',pass:'传球',carry:'带球',clearance:'解围'};
const manifest={cases,examples:{},runs:{}};
const round=v=>Math.round(v*100)/100;
function simulate(key,seed){
 let rng=seed;const math=Object.create(Math);
 math.random=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296);
 const g=createGame({headless:true,eventLab:true,disableRoutines:true,Math:math,crypto:globalThis.crypto,document:{createElement:()=>({...node}),getElementById:()=>({...node})},window:{},innerWidth:1280,innerHeight:800,addEventListener:noop,Image:class{},Audio:class{},requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop});
 const kind=key.startsWith('corner')?'corner':key.startsWith('free')?'direct_free':key;
 const s=makeScenario(kind==='keeper_hold'?'goal_kick':kind,seed,g.teams);
 s.kind=kind;s.minute=key==='cornerEarly'?60:key.startsWith('corner')?88:24;
 s.mustNotLose=key.startsWith('corner')&&key!=='cornerNormal';
 s.score=[0,0];if(key.startsWith('corner')&&key!=='cornerDraw')s.score[1-s.side]=1;
 if(kind==='direct_free'){const x=key==='freeDeep'?W*.36:W-23;s.point={x:s.side===0?x:W-x,y:key==='freeWide'?8:H/2-3};}
 g.loadEventScenario(s);g.state.autoPlay=false;
 const players=g.teams.flat(),id=p=>p?p.side+'-'+p.num:null;
 const record={key,seed,side:s.side,minute:s.minute,score:s.score,mustNotLose:s.mustNotLose,pitch:[W,H],players:players.map(p=>({id:id(p),side:p.side,num:p.num,keeper:p.role?.includes('门将')})),clips:[]};
 for(let i=0;i<5;i++){
  g.chooseAutoAction(g.state.nextSide);const e=g.state.event;assert.ok(e);
  const prep=e.v434Preparation,layout=e.v529RestartPositioning;
  const choice=e.result.restartChoice?.kind||e.type;
  const desc=prep?(layout?.strategy||'门将抱球 · 队友拉开接应'):(e.result.outletIntent==='quick-keeper'?'抱球后立即长传':labels[choice]||'出球');
  const clip={description:desc,actor:id(e.actor),receiver:id(e.result.receiver),target:e.target&&[round(e.target.x),round(e.target.y)],prep:!!prep,tasks:layout?.assignments?.map(a=>[a.id,a.task]),duration:round(e.duration),frames:[]};
  assert.ok(e.duration>0&&e.duration<60);
  const steps=Math.ceil(e.duration*18);
  for(let j=0;j<=steps;j++){e.elapsed=e.duration*j/steps;g.updateEventMotion(e);const f=[g.state.ball.x,g.state.ball.y,g.state.ballZ||0,...players.flatMap(p=>[p.x,p.y])];assert.ok(f.every(Number.isFinite));clip.frames.push(f.map(round));}
  if(prep&&kind==='keeper_hold')record.held=true;
  g.finishEvent();record.clips.push(clip);
  if(!prep){
   record.choice=kind==='keeper_hold'?(record.held?'hold':'quick'):choice;
   record.keeperUp=!!e.result.restart?.cornerPlan?.keeperUp;
   record.tactic=e.result.restart?.cornerPlan?.tactic;
   record.result=e.result.outcome;record.controller=id(g.state.carrier);
   break;
  }
 }
 assert.ok(record.choice);
 if(key.startsWith('corner')&&key!=='cornerLate')assert.equal(record.keeperUp,false);
 return record;
}
for(const key of Object.keys(cases)){
 const rows=manifest.runs[key]=[],found=new Set();
 const targets=key==='goal_kick'?['short-pass','long-pass','long-kick']:key==='keeper_hold'?['quick','hold']:key==='cornerLate'?['up','stay','short','cross']:[];
 for(let i=0;i<140;i++){
  const seed=Math.imul(i+1,2654435761)>>>0;
  const r=simulate(key,seed),tags=[r.choice,...(key.startsWith('corner')?[r.keeperUp?'up':'stay']:[])];
  if(i<5||tags.some(t=>!found.has(t))){
   for(const t of tags){found.add(t);manifest.examples[key+'-'+t]??=seed;}
   const file=key+'-'+seed+'.json';
   fs.writeFileSync(out+'/replays/'+file,JSON.stringify(r));rows.push({seed,file,choice:r.choice,keeperUp:r.keeperUp});
  }
  if(i>=4&&targets.every(t=>found.has(t)))break;
 }
 console.log('REPLAY',key,rows.map(r=>[r.seed,r.choice,r.keeperUp]));
 assert.ok(targets.every(t=>found.has(t)),key+' missing '+targets.filter(t=>!found.has(t)));
}
fs.writeFileSync(out+'/manifest.json',JSON.stringify(manifest));
