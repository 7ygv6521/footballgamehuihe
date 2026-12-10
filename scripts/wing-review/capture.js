import {createGame} from '../../src/game/runtime.js';
import {loadGamePortraits} from '../../src/game/presentation/portrait-catalog.js';
import {isCase,inspect} from './inspect.mjs';
const cfg=await (await fetch('/capture/examples.json')).json();
const index=Number(new URLSearchParams(location.search).get('i')),example=cfg[index],seed=example.seed;
const noop=()=>{},math=Object.create(Math);let randomState=13579246;
math.random=()=>((randomState=(randomState*1664525+1013904223)>>>0)/4294967296);Math.random=math.random;
if(!await loadGamePortraits())throw Error('Missing release portraits');
const game=createGame({headless:true,Math:math,crypto,document,window,innerWidth:1920,innerHeight:1080,addEventListener:noop,Image,Audio,requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},records:{update:noop,archive:noop,newMatch:noop},setTimeout:noop,clearTimeout:noop});
game.applyFormation(0);game.startMatch();game.state.focusLane[0]='balanced';game.state.focusLane[1]='balanced';
game.state.aiTacticalPlan??={lastRound:1,lastScore:[...game.state.score],history:[]};game.state.aiTacticalPlan.changes=999;randomState=seed;
let event,rec;
for(let step=0;step<=example.step;step++){
 if(game.state.phase==='halftime'){game.resumeSecondHalf();continue;}
 if(game.state.phase==='tactics')game.advanceRound();
 if(!game.state.event)game.chooseAutoAction(game.state.nextSide);
 const e=game.state.event;if(!e)continue;
 if(isCase(e)){
  const row=inspect(e,game,seed,step);
  if(step===example.step){event=e;rec=row;break;}
 }
 e.elapsed=e.duration;game.updateEventMotion(e);game.finishEvent();
}
if(!event||rec.chosen?.id!==example.chosen?.id||Math.abs(rec.start.x-example.start.x)>.01||Math.abs(rec.end.y-example.end.y)>.01||rec.outcome!==example.outcome||rec.actor!==example.actor||rec.best?.id!==example.best?.id)throw Error('Decision did not reproduce: '+JSON.stringify([seed,example.step,rec?.chosen?.id,example.chosen?.id]));
const source=document.querySelector('#game-container canvas'),canvas=document.createElement('canvas');canvas.width=960;canvas.height=580;const ctx=canvas.getContext('2d');
function project(p){const t=p.y/80.3636363636364;return {x:960+(p.x/116.052631578947-.5)*2*(560+t*260)*.82,y:300+t*560};}
const ball=project(rec.start),wanted=project(rec.end),alt=rec.best&&project(rec.best.target),near=rec.visible&&project(rec.visible);
const pts=[ball,wanted,alt,near].filter(Boolean);
const minX=Math.min(...pts.map(p=>p.x)),maxX=Math.max(...pts.map(p=>p.x)),minY=Math.min(...pts.map(p=>p.y)),maxY=Math.max(...pts.map(p=>p.y));
const width=Math.max(770,maxX-minX+180,(maxY-minY+210)*960/580),height=width*580/960;
const x=Math.max(0,Math.min(source.width-width,(minX+maxX-width)/2)),y=Math.max(0,Math.min(source.height-height,(minY+maxY-height)/2-25));
const local=p=>({x:(p.x-x)*960/width,y:(p.y-y)*580/height});
function arrow(from,to,color,dashed){
 const a=local(from),b=local(to),angle=Math.atan2(b.y-a.y,b.x-a.x);
 ctx.save();ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=3.5;ctx.shadowColor='#082017';ctx.shadowBlur=3;
 if(dashed)ctx.setLineDash([9,6]);ctx.beginPath();ctx.moveTo(a.x,a.y-4);ctx.lineTo(b.x,b.y-4);ctx.stroke();ctx.setLineDash([]);
 ctx.beginPath();ctx.moveTo(b.x,b.y-4);ctx.lineTo(b.x-13*Math.cos(angle-.48),b.y-4-13*Math.sin(angle-.48));ctx.lineTo(b.x-13*Math.cos(angle+.48),b.y-4-13*Math.sin(angle+.48));ctx.fill();ctx.restore();
}
function ring(p,color){const a=local(p);ctx.strokeStyle=color;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(a.x,a.y,17,7,0,0,2*Math.PI);ctx.stroke();}
function frame(t,mark){
 event.elapsed=Math.min(event.duration,Math.max(0,t));game.updateEventMotion(event);game.render();
 ctx.drawImage(source,x,y,width,height,0,0,960,580);
 if(mark){
  if(alt){arrow(ball,alt,'#a5faff',true);const mate=rec.players.find(p=>p.id===rec.best.receiver);if(mate)ring(project(mate),'#a5faff');}
  else if(near){ring(near,'#a5faff');}
  arrow(ball,wanted,'#ffdd5c',false);ring(ball,'#ffdd5c');
 }
 return canvas.toDataURL('image/jpeg',.91).split(',')[1];
}
globalThis.wingClip={frame,end:event.duration,release:event.releaseTime,caseId:[seed,example.step]};
