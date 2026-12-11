import {observe} from './probe.mjs';
const {chromium}=await import(process.env.RUNNER_TEMP+'/pw/node_modules/playwright-core/index.mjs');
const b=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
try{
 const p=await b.newPage();
 await p.addInitScript(seed=>{let x=seed;Math.random=()=>((x=(Math.imul(1664525,x)+1013904223)>>>0)/4294967296)},Number(process.argv[2]));
 await p.goto('https://7ygv6521.github.io/footballgamehuihe/career-preview/index.html');
 const out=await p.evaluate(async source=>{
  const {game}=await import('./main.js');const probe=Function('return ('+source+')')()(game,'published');
  game.startMatch();let last=game.state.motionClock||0,start=performance.now();
  return await new Promise(resolve=>{
   function poll(){
    const now=game.state.motionClock||0,dt=now-last;last=now;if(dt>0)probe.frame(dt);
    const r=probe.report();
    if((r.eligible>=12&&r.hits.length>=1)||performance.now()-start>=130000||game.state.runtimeFailure){
     resolve({...r,count:r.hits.length,hits:r.hits.slice(0,5),failed:!!game.state.runtimeFailure});return;
    }
    requestAnimationFrame(poll)
   }requestAnimationFrame(poll)
  });
 },observe.toString());console.log('BROWSER_RESULT',JSON.stringify(out));if(out.failed)throw Error('runtime failed');
}finally{await b.close()}