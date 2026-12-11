import {createGame} from './src/game/runtime.js';
import {PITCH_CW as W,PITCH_CH as H} from './src/game/config/pitch.default.js';
const mode = 'balanced',
  seed = Number(process.argv[2]);
let randomState = 13579246;
const noop = () => {};
const math = Object.create(Math);
math.random = () => (randomState = (randomState * 1664525 + 1013904223) >>> 0) / 4294967296;
Math.random = math.random;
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
const host = {
  headless: true,
  Math: math,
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
};

const dt=[1/30,1/45,1/60,1/24][seed%4],shape=seed%10, rows={},stats={events:0,handoffs:0,controlled:0,cutSeconds:0,shared:0,continued:0,persistent:0,touchEarly:0,earlyBall:0,stale:0,staleEvents:0,compared:0,receiverChecks:0,far:0,interceptAfterShare:0,sharedRunnerIntercept:0,sharedRunnerChecks:0,restartHandoff:0,consecutiveShared:0},samples={};
const game=createGame({...host,onEnd:finish,onFrame:frame});
const id=p=>p.side+'-'+p.num,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),cell=p=>Math.floor(p.x/W)+','+Math.floor(p.y/H);
function pairList(players){let a=[];for(let i=0;i<players.length;i++)for(let j=i+1;j<players.length;j++)if(cell(players[i])===cell(players[j]))a.push([id(players[i]),id(players[j])].sort().join('/'));return a}
const watching=new Map();let longest=0,staticLongest=0,watched=0;let prior=null,current=null,checked=false,source=null;function ex(key,data){(samples[key]??=[]);if(samples[key].length<3)samples[key].push(data)}
function frame(g,e){
 for(const [key,w] of watching){const [a,b]=w.ps;if(cell(a)!==cell(b)){watching.delete(key);continue}w.sec+=dt;w.still=(dist(a,w.a)<.005&&dist(b,w.b)<.005)?w.still+dt:0;w.a={x:a.x,y:a.y};w.b={x:b.x,y:b.y};if(w.sec>longest){longest=w.sec;stats.longPair=[key,w.desc,g.state.round,e.type,e.result.outcome]};staticLongest=Math.max(staticLongest,w.still)}
 if(e!==current){
  current=e;checked=false;source=prior;
  if(prior?.controlled && e.initialPositions && !e.v434Preparation&&!e.result.restart){
   stats.compared++;let bad=false;
   for(const [p,pt] of e.initialPositions){
    const old=prior.positions[id(p)];if(old&&dist(old,pt)>.061){bad=true;stats.stale++;ex('stale',{old,pt,player:id(p),prev:prior.desc,type:e.type})}
   }
   if(bad)stats.staleEvents++;
  }
 }
 const c=e.v437Collection;
 if(e.type==='pass'&&e.result.outcome==='intercept'&&c&&!checked&&e.elapsed>=c.touchAt){
  checked=true;stats.receiverChecks++;
  const gap=dist(c.owner,g.state.ball);
  if(gap>3.5){stats.far++;ex('far',{gap,type:e.type,round:g.state.round})}
  if(source?.pairs.length){stats.interceptAfterShare++;if(source.pairs.some(pair=>pair.split('/').includes(id(c.owner)))){stats.sharedRunnerIntercept++;if(gap<=3.5)stats.sharedRunnerChecks++}}
 }
}
function finish(g,e){
 const h=e.flowHandoff,all=g.teams.flat(),pairs=pairList(all),controlled=!!(h&&(e.v437Collection?.owner||e.motion?.owner));
 const desc={round:g.state.round,slot:e.actionSlot,type:e.type,result:e.result.outcome,sec:e.duration,exit:e.sharedExits?.size||0,h:h?.kind,original:h?.original};stats.events++;rows[e.type]=(rows[e.type]||0)+1;
 if(h){
  stats.handoffs++;if(controlled)stats.controlled++;stats.cutSeconds+=h.saved;
  if(h.at<h.touchEnd-1e-7||h.at<(e.v437Collection?.touchAt||0)-1e-7)stats.touchEarly++;
  if(e.v434Preparation||e.rules?.verdict||e.result?.restart)stats.restartHandoff++;
  const c=e.v437Collection;if(c&&dist(c.owner,g.state.ball)>3.5){stats.earlyBall++;ex('handoffBall',{...desc,d:dist(c.owner,g.state.ball)})}
  if(controlled&&pairs.length){for(const key of pairs){if(watching.has(key))continue;const ps=key.split('/').map(pid=>all.find(p=>id(p)===pid));watching.set(key,{ps,sec:0,still:0,desc,a:{x:ps[0].x,y:ps[0].y},b:{x:ps[1].x,y:ps[1].y}});watched++}stats.shared++;ex('shared',{...desc,pairs})}
 }
 if(prior?.controlled&&prior.pairs.length){
  stats.continued++;
  const repeat=pairs.filter(pair=>prior.pairs.includes(pair));
  if(repeat.length){stats.persistent++;ex('persistent',{...desc,prev:prior.desc,pairs:repeat,old:prior.positions,now:all.filter(p=>repeat.some(pair=>pair.split('/').includes(id(p)))).map(p=>[id(p),p.x,p.y,p.tx,p.ty])})}
 }
 prior={controlled,pairs,desc,positions:Object.fromEntries(all.map(p=>[id(p),{x:p.x,y:p.y}]))};
}
game.applyFormation(shape);game.startMatch();randomState=seed;
game.setPlaybackTempo([1,.8,1,.7][seed%4]);
for(let frames=0;frames<425000&&game.state.phase!=='end';frames++){if(game.state.phase==='halftime')game.resumeSecondHalf();game.update(dt)}
if(game.state.phase!=='end')throw Error('failed to finish '+game.state.phase);
if(stats.touchEarly||stats.earlyBall||stats.stale||stats.restartHandoff||stats.far)throw Error('回放交接验收失败 '+JSON.stringify(stats));
console.log('HANDOFF_AUDIT '+JSON.stringify({seed,stats:{...stats,longest,staticLongest,watched},rows,samples,score:game.state.score}));
