import assert from 'node:assert/strict';
import {createGame} from '../src/game/runtime.js';

const seed=Number(process.argv[2]||445001),maxSteps=Number(process.argv[3]||2200);
let randomState=seed;
const noop=()=>{};
const math=Object.create(Math);
math.random=()=>((randomState=(randomState*1664525+1013904223)>>>0)/4294967296);
const node={style:{},remove:noop,appendChild:noop,append:noop,replaceChildren:noop,addEventListener:noop,getContext:()=>({}),setAttribute:noop};
const game=createGame({headless:true,Math:math,crypto:globalThis.crypto,document:{createElement:()=>({...node}),getElementById:()=>({...node})},window:{},innerWidth:1920,innerHeight:1080,addEventListener:noop,Image:class{},Audio:class{play(){return Promise.resolve()}},requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop});
game.startMatch();

// Step the actual playback clock at 40 Hz. Only compare uninterrupted live pairs.
game.state.autoPlay=false;
const gap={carry:[],loose:[]};
let now=0,previous=null;
const step=.025;
for(let index=0;index<Math.min(maxSteps,100)&&game.state.phase!=='end';index++){
 if(game.state.phase==='halftime'){game.resumeSecondHalf();previous=null;}
 if(game.state.phase==='tactics')game.advanceRound();
 if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
 const e=game.state.event;if(!e)continue;
 const live=!e.rules?.verdict&&!e.result.restart&&!e.v434Preparation&&!e.v513FormationReset;
 if(index===69&&seed===445001||index===39&&seed===551001){
  const desc={index,type:e.type,out:e.result.outcome,duration:e.duration,impact:e.impactTime,rel:e.releaseTime,c:e.v437Collection?.touchAt,owner:e.motion.owner?.num,grid:e.gridPickup?.time,focus:e.settledFocus,stages:e.timeline,h:e.flowHandoff&&[e.flowHandoff.at,e.flowHandoff.touchEnd],loose:e.v437Uncontrolled,ballAfter:e.ballAfter?.map(b=>({from:b.from,to:b.to,duration:b.duration})),rebound:e.v437Rebound?.end,rest:e.result.restart,rule:e.rules?.verdict,quick:e.quickContact,chain:e.chainShot,spec:e.specialMoves?.length,routine:!!e.trace.routine,skill:e.v500PlannedSkill,contact:!!e.contact,aerial:!!e.result.aerial,ballBefore:game.state.ball,landing:e.result.landing,reach:e.trace.reachability?.filter(r=>r.eligible).map(r=>r.contactTime)};
  console.log('DETAIL',JSON.stringify(desc));
 }
 const chasers=e.v546Race?.chases.map(c=>({p:c.player,x:c.player.x,y:c.player.y}))||[];
 let firstBall=null,firstChase=null,lastBall=now,lastBallOrCarrier=now;
 let x=game.state.ball.x,y=game.state.ball.y,z=game.state.ballZ,px=e.actor.x,py=e.actor.y;
 for(let frame=0;game.state.event===e;frame++){
  assert.ok(frame<1800,'event did not finish');
  game.update(step);now+=step;
  const ball=game.state.ball;
  if((index===69&&seed===445001||index===39&&seed===551001)&&frame%4===0){console.log('FRAME',index,now.toFixed(2),e.elapsed.toFixed(2),[ball.x,ball.y,game.state.ballZ].map(v=>v.toFixed(2)).join(','),game.state.phase);}
  const ballMoved=Math.hypot(ball.x-x,ball.y-y,game.state.ballZ-z)>.05;
  if(ballMoved){firstBall??=now;lastBall=now;x=ball.x;y=ball.y;z=game.state.ballZ;}
  if(ballMoved||Math.hypot(e.actor.x-px,e.actor.y-py)>.05){lastBallOrCarrier=now;px=e.actor.x;py=e.actor.y;}
  if(firstChase==null&&chasers.some(c=>Math.hypot(c.p.x-c.x,c.p.y-c.y)>.05))firstChase=now;
 }
 if(live&&previous?.live){
  if(previous.carry&&e.actor===previous.actor&&firstBall!=null)gap.carry.push({index,seconds:firstBall-previous.lastBallOrCarrier});
  if(e.type==='scramble'&&firstChase!=null&&previous.type!=='scramble')gap.loose.push({index,seconds:firstChase-previous.lastBall});
 }
 previous={live,carry:e.type==='carry'&&e.result.outcome==='kept'&&!e.contact,type:e.type,actor:e.actor,lastBall,lastBallOrCarrier};
}
console.log(JSON.stringify(gap));
