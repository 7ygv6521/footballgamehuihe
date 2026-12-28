// Run the maintained headless friendly. Never edit player positions or force an outcome.
import {sampleBallRoute} from '../src/game/ball-routes.js';
import {createGame} from '../src/game/runtime.js';
import {writeFileSync} from 'node:fs';
const round=x=>+x.toFixed(3);
const pt=p=>[round(p.x*105/116.052631578947),round(p.y*68/80.3636363636364)];
function play(seed,pick){
 let rand=seed;
 const draw=()=>((rand=(Math.imul(rand,1664525)+1013904223)>>>0)/4294967296);
 Math.random=draw;

const noop=()=>{};
const node = {
  style: {},
  remove: noop,
  appendChild: noop,
  append: noop,
  replaceChildren: noop,
  addEventListener: noop,
  getContext: () => ({}),
  setAttribute: noop,
};
const game = createGame({
  headless: true,
  Math,
  crypto: globalThis.crypto,
  document: { createElement: () => ({ ...node }), getElementById: () => ({ ...node }) },
  window: {},
  innerWidth: 1920,
  innerHeight: 1080,
  addEventListener: noop,
  Image: class {},
  Audio: class {
    play() {
      return Promise.resolve();
    }
  },
  requestAnimationFrame: noop,
  performance: { now: () => 0 },
  location: { search: '' },
  records: { update: noop, archive: noop, newMatch: noop },
  setTimeout: noop,
  clearTimeout: noop,
});



 const state=game.state, key=p=>p?p.num+100*p.side:0;
 function pose(){
  return Object.fromEntries(game.teams.flat().map(p=>[key(p),pt(p)]))
 }
 let events=[],scored=0;
 game.startMatch();
 for(let i=0;i<800&&state.phase!=='end';i++){
  if(state.phase==='halftime'){game.resumeSecondHalf();continue}
  if(state.phase==='tactics')game.advanceRound();
  if(!state.event)game.chooseAutoAction(state.nextSide);
  const e=state.event;if(!e)continue;
  const a={index:i,type:e.type,actor:key(e.actor),side:e.side,start:pt(e.start),target:pt(e.target),round:state.round,duration:round(e.duration),score:state.score.slice(),carrier:key(state.carrier),previous:pose(),release:e.releaseTime,impact:e.impactTime,desc:e.description};
  a.path=e.ballRoute?{keys:Object.keys(e.ballRoute),type:e.ballRoute.kind,arc:e.ballRoute.arc,height:e.ballRoute.height}:null;
  a.time=state.round;
  a.stamina=Object.fromEntries(game.teams.flat().map(p=>[key(p),Math.round(p.currentStamina??100)]));
  if(pick&&i>=pick.begin&&i<=pick.end){
    a.samples=[];
    a.curve=e.ballRoute?Array.from({length:61},(_,j)=>{let p=sampleBallRoute(e.ballRoute,j/60);return [...pt(p),round(p.z||0)]}):null;
    for(let j=0;j<24;j++){
      e.elapsed=e.duration*j/24;game.updateEventMotion(e);
      a.samples.push({players:pose(),ball:[...pt(state.ball),round(state.ballZ||0)]})
    }
  }
  e.elapsed=e.duration;game.updateEventMotion(e);
  a.ball=pt(state.ball);a.height=state.ballZ||0;a.end=pose();
  game.finishEvent();
  a.next=key(state.carrier);a.after=pose();events.push(a);a.scoreAfter=state.score.slice();a.phase=state.phase;
  if(pick&&i===pick.end){
   const squad=Object.fromEntries(game.teams.flat().map(p=>[key(p),p.displayName||p.name||p.num]));
   const list=events.slice(pick.begin);
   if(!list.find(q=>q.index===pick.shot&&q.type==='shoot'))throw Error('Record mismatch');
   return {seed,squad,...pick,list}
  }
  if(!pick&&a.type==='shoot'){
   const recent=events.slice(-10);
   console.log('SHOT',seed+'-'+i,a.round,a.score[e.side]!==state.score[e.side]?'GOAL':a.next===101||a.next===1?'SAVE':'OUT',a.next,a.height,JSON.stringify(a.ball),
     recent.map(q=>q.actor+q.type.slice(0,2)+'('+q.start.map(Math.round)+'>'+q.ball.map(Math.round)+')').join(' '))
  }
 }
 if(pick)throw Error('Missing play');
}
if(process.env.SCOUT)for(let n=21;n<=47;n++)play(n);
else {
 const picks=JSON.parse(process.env.PICKS);
 for(const p of picks)writeFileSync('broadcast/reel-'+p.seed+'.json',JSON.stringify(play(p.seed,p)));
}