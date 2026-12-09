import {createGame} from '../game/runtime.js';
import {makeScenario} from '../event-lab/scenarios.js';
import {loadGamePortraits} from '../game/presentation/portrait-catalog.js';

const clip=new URLSearchParams(location.search).get('clip'),saving=['catch','parry'].includes(clip);
const kind=saving?'penalty':clip==='keeper'?'keeper_hold':'throw_in';
let seed=kind==='keeper_hold'?2710938419:2654435761;
let if(saving)rand=seed;const math=Object.create(Math),noop=()=>{};
math.random=()=>((rand=(Math.imul(rand,1664525)+1013904223)>>>0)/4294967296);
if(!await loadGamePortraits())throw Error('比赛头像未加载');
const motionReview={close:false};
const g=createGame({headless:true,eventLab:true,motionReview,disableRoutines:true,document,window,innerWidth,innerHeight,addEventListener:noop,Image,Audio,Math:math,crypto,performance,location,fetch,setTimeout,clearTimeout,requestAnimationFrame:noop,records:{archive:noop,update:noop,newMatch:noop}});
let e;
for(let attempt=0;attempt<(saving?180:1);attempt++){
 rand=seed;
 const scenario=makeScenario(kind==='keeper_hold'?'goal_kick':kind,seed,g.teams);
 scenario.kind=kind;scenario.minute=24;g.loadEventScenario(scenario);g.state.autoPlay=false;
 g.chooseAutoAction(g.state.nextSide);
 if(g.state.event.v434Preparation){const prep=g.state.event;prep.elapsed=prep.duration;g.updateEventMotion(prep);g.finishEvent();g.chooseAutoAction(g.state.nextSide);}
 e=g.state.event;
 if(!saving||e.type==='shoot'&&e.result.outcome==='saved'&&!!e.result.caught===(clip==='catch'))break;
 if(attempt===179)throw Error('未找到扑救样本 '+clip);
 seed=(seed+0x9e3779b9)>>>0;
}
if(kind==='keeper_hold'&&(!e.v4KeeperRelease?.punt||e.result.outletIntent!=='quick-keeper'))throw Error('样本没有触发手中球快发');
if(kind==='throw_in'&&e.result.restart?.kind!=='throw_in')throw Error('样本没有触发界外球');
const actor=saving?g.teams[1-e.side].find(p=>p.role.includes('门将')):e.actor;
const start=g.projectForReview(actor.x,actor.y),aim=g.projectForReview(e.target.x,e.target.y);
const source=document.querySelector('#game-container canvas');
const close=document.createElement('canvas');close.width=300;close.height=180;
const wide=document.createElement('canvas');wide.width=960;wide.height=540;
const left=Math.max(0,Math.min(source.width-close.width,start.x-close.width/2+Math.sign(start.x-aim.x)*36)),top=Math.max(0,start.y-(kind==='throw_in'?124:112));
const contact=saving?e.impactTime:e.releaseTime;
const end=saving?e.duration:Math.min(e.duration,e.releaseTime+1.10);
function frame(t){
 e.elapsed=Math.max(0,Math.min(t,end));g.updateEventMotion(e);motionReview.close=true;g.render();
 close.getContext('2d').drawImage(source,left,top,close.width,close.height,0,0,close.width,close.height);
 motionReview.close=false;g.render();wide.getContext('2d').drawImage(source,0,0,wide.width,wide.height);
 const data=c=>c.toDataURL('image/png').split(',')[1];
 return {close:data(close),wide:data(wide),keeper:e.keeperReview,clearance:e.throwReviewClearance,ball:[g.state.ball.x,g.state.ball.y,g.state.ballZ]};
}
globalThis.motionReview={frame,end,contact,drop:kind==='keeper_hold'?Math.max(0,e.releaseTime-.65)+.47*Math.min(.65,e.releaseTime):null,flightStart:e.ballRoute.from,seed};
