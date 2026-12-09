import {createGame} from '../game/runtime.js';
import {PITCH} from '../game/config/pitch.default.js';
import {makeScenario} from '../event-lab/scenarios.js';
const {width:W,height:H}=PITCH;
const noop=()=>{},node={style:{},remove:noop,append:noop,appendChild:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};

export const cases={goal_kick:'球门球',keeper_hold:'门将抱球',cornerNormal:'角球 · 普通',cornerLate:'角球 · 必须保分',freeCentral:'禁区前任意球',freeWide:'边路任意球',freeDeep:'后场任意球',throw_in:'界外球',penalty:'点球'};
const labels={'short-pass':'传给后场接应队友','long-pass':'长传找指定队友','long-kick':'大脚踢向争抢区',quick:'抱球后立即快发',hold:'抱球等待跑位',short:'短传配合',cross:'直接传中',shoot:'直接射门',long:'长距离传球',pass:'传球',carry:'带球',clearance:'解围'};

const round=v=>Math.round(v*100)/100;
export function simulate(key,seed){
 let rng=seed;const math=Object.create(Math);
 math.random=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296);
 const g=createGame({headless:true,eventLab:true,disableRoutines:true,Math:math,crypto:globalThis.crypto,document:{createElement:()=>({...node}),getElementById:()=>({...node})},window:{},innerWidth:1280,innerHeight:800,addEventListener:noop,Image:class{},Audio:class{},requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop});
 const kind=key.startsWith('corner')?'corner':key.startsWith('free')?'direct_free':key;
 const s=makeScenario(kind==='keeper_hold'?'goal_kick':kind,seed,g.teams);
 s.kind=kind;s.minute=key==='cornerLate'?88:24;
 s.mustNotLose=key==='cornerLate';
 s.score=[0,0];if(key==='cornerLate')s.score[1-s.side]=1;
 if(kind==='direct_free'){const x=key==='freeDeep'?W*.36:W-23;s.point={x:s.side===0?x:W-x,y:key==='freeWide'?8:H/2-3};}
 if(kind==='keeper_hold'&&(seed&1)===0){
  // A retreating opponent leaves an open distribution option after a catch.
  // Other samples retain the active press from the initial formation.
  const normal=x=>s.side===0?x:W-x,used=new Set();
  const teamOf=p=>Number(p.id.split('-')[0]);
  const fixed=s.players.filter(p=>teamOf(p)===s.side||normal(p.x)>W*.52);
  const gridKey=p=>Math.floor(p.x*21/W)+','+Math.floor(p.y*13/H);
  for(const p of fixed)used.add(gridKey(p));
  for(const p of s.players.filter(p=>!fixed.includes(p))){
   const grid=[];for(let j=0;j<13;j++)for(let c=0;c<21;c++){const at={x:(c+.5)*W/21,y:(j+.5)*H/13};if(normal(at.x)>W*.52&&!used.has(gridKey(at)))grid.push(at);}
   grid.sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y));Object.assign(p,grid[0]);used.add(gridKey(p));
  }
 }
 g.loadEventScenario(s);g.state.autoPlay=false;
 const players=g.teams.flat(),id=p=>p?p.side+'-'+p.num:null;
 const record={key,seed,side:s.side,minute:s.minute,score:s.score,mustNotLose:s.mustNotLose,pitch:[W,H],players:players.map(p=>({id:id(p),side:p.side,num:p.num,keeper:p.role?.includes('门将')})),clips:[]};
 for(let i=0;i<5;i++){
  g.chooseAutoAction(g.state.nextSide);const e=g.state.event;if(!e)throw Error('未生成行动');
  const prep=e.v434Preparation,layout=e.v529RestartPositioning;
  const choice=e.result.restartChoice?.kind||e.type;
  const desc=prep?(layout?.strategy||'门将抱球 · 队友拉开接应'):(e.result.outletIntent==='quick-keeper'?'抱球后立即长传':labels[choice]||(e.type==='scramble'?'争抢落点':e.type==='tackle'?'争抢球权':'后续触球'));
  const clip={description:desc,actor:id(e.actor),receiver:id(e.result.receiver),target:e.target&&[round(e.target.x),round(e.target.y)],prep:!!prep,tasks:layout?.assignments?.map(a=>[a.id,a.task]),duration:round(e.duration),frames:[]};
  if(!(e.duration>0&&e.duration<60))throw Error('动作时长异常');
  if(!prep){clip.secureOutlet=!!e.result.secureOutlet;clip.outcome=e.result.outcome;clip.parried=e.result.outcome==='saved'&&e.result.caught===false;clip.outlet=e.result.outletIntent;clip.winner=id(e.result.winner);clip.impact=e.result.impactPoint;clip.release=e.releaseTime;clip.restart=e.result.restart?.kind;
   clip.runners=e.v590ShotFollow?.map(r=>({id:r.playerId,role:r.role}));
   if(e.result.outletIntent==='short-pass'&&kind==='keeper_hold')clip.description='抱球等待后短传接应';
   if(e.result.outletIntent==='long-kick'&&kind==='keeper_hold')clip.description='抱球等待后大脚开出';
  }
  const steps=Math.ceil(e.duration*18);
  for(let j=0;j<=steps;j++){e.elapsed=e.duration*j/steps;g.updateEventMotion(e);const f=[g.state.ball.x,g.state.ball.y,g.state.ballZ||0,...players.flatMap(p=>[p.x,p.y])];if(!f.every(Number.isFinite))throw Error('位置数据无效');clip.frames.push(f.map(round));}
  if(prep&&kind==='keeper_hold')record.held=true;
  g.finishEvent();record.clips.push(clip);
  if(!prep){
   if(!record.choice){record.choice=kind==='keeper_hold'?(record.held?'hold':'quick'):choice;
   record.keeperUp=!!e.result.restart?.cornerPlan?.keeperUp;
   record.tactic=e.result.restart?.cornerPlan?.tactic;
   }
   record.result=e.result.outcome;record.controller=id(g.state.carrier);
   if(!record.controller&&(g.state.pendingAerial||!g.v415Rules().pending)&&i<4&&e.result.outcome!=='goal')continue;
   break;
  }
 }
 if(!record.choice)throw Error('场景没有出球');
 if(key.startsWith('corner')&&key!=='cornerLate')if(record.keeperUp)throw Error('门将错误参与角球');
 return record;
}
