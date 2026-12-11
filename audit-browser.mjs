import assert from 'node:assert/strict';
const {chromium}=await import(process.env.RUNNER_TEMP+'/pw/node_modules/playwright-core/index.mjs');
const browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});try{
 const page=await browser.newPage({viewport:{width:400,height:850}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:8810/game-v5-63/career.html');
 await page.getByLabel('执教球队').selectOption({label:'西湾'});await page.getByRole('button',{name:'开始联赛'}).click();
 await page.getByRole('button',{name:'执教本场'}).click();
 const data=await page.evaluate(async()=>{
  const {game}=await import('./main.js');game.startMatch();let started=performance.now(),last,controlled=0,shared=0,susp=false;
  return new Promise(resolve=>{function read(){
   const e=game.state.event;
   if(e&&e!==last){last=e;if(e.flowHandoff&&(e.v437Collection?.owner||e.motion.owner)){controlled++;if(e.trace.runningHandoff?.sharedCells)shared++}}
   if(!susp&&controlled>0){susp=true;game.setSuspended(true);setTimeout(()=>game.setSuspended(false),240)}
   if(game.state.runtimeFailure||performance.now()-started>85000||controlled>=8&&game.state.actionHistory.length>=16){
    resolve({controlled,shared,completed:game.state.actionHistory.length,suspended:susp,failed:game.state.runtimeFailure||false,worker:game.state.playbackDiagnostics});return
   }requestAnimationFrame(read)
  }requestAnimationFrame(read)});
 });
 console.log('LIVE_BROWSER',JSON.stringify(data));assert(!data.failed&&data.controlled>=1&&data.completed>=5&&data.suspended);assert(data.worker?.completedPlans>0&&!data.worker.workerErrors);assert.deepEqual(errors,[]);
}finally{await browser.close()}
