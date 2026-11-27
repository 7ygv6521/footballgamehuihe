import {createGame} from '../src/game/runtime.js';
import {PITCH_CH,PITCH_ROWS} from '../src/game/config/pitch.default.js';

const seed=Number(process.argv[2]||445001),formation=Number(process.argv[3]||0),maxSteps=Number(process.argv[4]||340);
let randomState=seed;
const noop=()=>{};
const math=Object.create(Math);
math.random=()=>((randomState=(randomState*1664525+1013904223)>>>0)/4294967296);
const node={style:{},remove:noop,appendChild:noop,append:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
const game=createGame({headless:true,Math:math,crypto:globalThis.crypto,document:{createElement:()=>({...node}),getElementById:()=>({...node})},window:{},innerWidth:1920,innerHeight:1080,addEventListener:noop,Image:class{},Audio:class{play(){return Promise.resolve()}},requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop});
game.applyFormation(formation);game.startMatch();
const totals={seed,formation,maxSteps,actions:0,stableActions:0,attackOuter:0,defenceOuter:0,attackBroad:0,defenceBroad:0,bothBroad:0,stableOuter:0,stableBothBroad:0,bySide:[{actions:0,outer:0,bothBroad:0},{actions:0,outer:0,bothBroad:0}],widthDuties:0,widthRunners:0,widthRunnerRoles:{},carries:0,passes:0,shots:0,clearances:0,longPasses:0,wingBallActions:0,criticalChecks:[],score:null};
const outer=p=>p.y<2*PITCH_CH||p.y>=(PITCH_ROWS-2)*PITCH_CH;
const broad=p=>p.y<80.3636363636364/3||p.y>160.727272727273/3;
for(let step=0;step<maxSteps&&game.state.phase!=='end';step++){
 if(game.state.phase==='halftime'){game.resumeSecondHalf();continue;}
 if(game.state.phase==='tactics')game.advanceRound();
 if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
 const e=game.state.event;if(!e)continue;
 e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();
 if(!['pass','carry','shoot'].includes(e.type))continue;
 totals.actions++;
 const stable=e.v530SeriesAction>=2&&game.state.carrier?.side===e.side&&!e.result?.restart;
 if(stable)totals.stableActions++;
 const attack=game.teams[e.side].filter(p=>!p.role.includes('门将')),defence=game.teams[1-e.side].filter(p=>!p.role.includes('门将'));
 const aOuter=attack.filter(outer).length,dOuter=defence.filter(outer).length,aBroad=attack.filter(broad).length,dBroad=defence.filter(broad).length;
 const both=attack.some(p=>p.y<80.3636363636364/3)&&attack.some(p=>p.y>160.727272727273/3);
 totals.attackOuter+=aOuter;totals.defenceOuter+=dOuter;totals.attackBroad+=aBroad;totals.defenceBroad+=dBroad;totals.bothBroad+=Number(both);
 totals.bySide[e.side].actions++;totals.bySide[e.side].outer+=aOuter;totals.bySide[e.side].bothBroad+=Number(both);
 if(stable){totals.stableOuter+=aOuter;totals.stableBothBroad+=Number(both);}
 totals.widthDuties+=e.trace?.teamMovement?.decisions?.filter(r=>r.side===e.side&&r.kind==='SUPPORT_WIDE').length||0;
 const runners=e.trace?.offballRunPolicy?.widthRunners||[];totals.widthRunners+=runners.length;
 for(const id of runners){const p=game.teams.flat().find(q=>q.side+'-'+q.num===id),role=p?.role||'?';totals.widthRunnerRoles[role]=(totals.widthRunnerRoles[role]||0)+1;}
 if(e.type==='carry')totals.carries++;
 if(e.type==='shoot')totals.shots++;
 if(e.type==='pass'){totals.passes++;if(e.result?.clearanceKind||e.result?.outletIntent==='clearance')totals.clearances++;if(e.target&&Math.max(Math.abs(e.target.x-e.start.x)/5.53,Math.abs(e.target.y-e.start.y)/PITCH_CH)>=4)totals.longPasses++;}
 if((e.type==='pass'||e.type==='carry')&&e.target&&broad(e.target))totals.wingBallActions++;
 for(const [key,value] of Object.entries(e.trace?.turnExecution?.checks||{}))if(value===false&&['finalCellsUnique','withinBudget'].includes(key))totals.criticalChecks.push({step,key,action:e.type,side:e.side,runPolicy:e.trace?.offballRunPolicy,positions:e.trace?.turnExecution?.movements?.map(m=>({id:m.id,from:m.from,to:m.to,pathSteps:m.pathSteps}))});
}
totals.score=game.state.score;
for(const key of ['attackOuter','defenceOuter','attackBroad','defenceBroad','bothBroad'])totals[key]=Number((totals[key]/Math.max(1,totals.actions)).toFixed(3));
for(const key of ['stableOuter','stableBothBroad'])totals[key]=Number((totals[key]/Math.max(1,totals.stableActions)).toFixed(3));
for(const side of totals.bySide)for(const key of ['outer','bothBroad'])side[key]=Number((side[key]/Math.max(1,side.actions)).toFixed(3));
console.log(JSON.stringify(totals));
