import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_CORE);
const out=process.argv[2],browser=await chromium.launch({channel:'chrome',args:['--no-sandbox']});
const contacts=[],scores=[],windows=[];
const samples={},counts={save:0,punch:0,fist:0};let games=0;
try{
 for(let seed=451;seed<459;seed++){
  const page=await browser.newPage(),errors=[];page.on('pageerror',err=>errors.push(err.message));
  await page.addInitScript(seed=>{
   let n=seed;Math.random=()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
   window.requestAnimationFrame=()=>0;
  },seed);
  await page.goto('http://127.0.0.1:8837/footballgamehuihe/game-v5-62/');
  await page.evaluate(async()=>{
   const {game}=await import(document.querySelector('script[src*="main.js"]').src);
   window.g=game;game.startMatch();
  });
  const result=await page.evaluate(async existing=>{
   const g=window.g,clips={},contacts=[],windows=[],count={save:0,punch:0,fist:0};
   const {keeperContactMode}=await import('./keeper-check.js');
   const canvas=document.querySelector('#game-container canvas'),crop=document.createElement('canvas');
   crop.width=800;crop.height=444;
   let i=0;
   for(;i<2400&&g.state.phase!=='end';i++){
    if(g.state.phase==='halftime'){g.resumeSecondHalf();continue;}
    if(g.state.phase==='tactics')g.advanceRound();
    if(!g.state.event)g.chooseAutoAction(g.state.nextSide);
    const e=g.state.event;if(!e)continue;
    const keeper=g.teams[1-e.side]?.find(p=>p.role.includes('门将'));
    const h=e.result?.impactPoint||e.ballFlight?.end;
    // Restrict recorded pass examples to the defending penalty area.
    const inbox=h&&Math.abs(h.y-40.18)<20&&(keeper?.side===0?h.x<16.5:h.x>99.55);
    const mode=keeper&&keeperContactMode(e,keeper,inbox);
    if(e.trace?.keeperFlightWindow){
     const w=e.trace.keeperFlightWindow;
     windows.push({...w,outcome:e.result.outcome,index:i,impact:e.result.impactT});
    }
    if(mode){
     count[mode]++;
     const ctx=canvas.getContext('2d'),arc=ctx.arc,wrists=[],balls=[];
     ctx.arc=function(x,y,r,...rest){
      const m=ctx.getTransform(),p={x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f,r};
      if(Math.abs(r-14*.925*.85*.27)<.01)wrists.push(p);
      if(Math.abs(r-8*.925*.85)<.01)balls.push(p);
      return arc.call(this,x,y,r,...rest);
     };
     try{e.elapsed=e.impactTime;g.updateEventMotion(e);g.render();}finally{ctx.arc=arc;}
     const ball=balls.at(-1);
     if(!ball||!wrists.length)throw Error('Missing match sprites at contact '+JSON.stringify([mode,balls,wrists]));
     const gap=Math.min(...wrists.map(w=>Math.hypot(w.x-ball.x,w.y-ball.y)-w.r-ball.r));
     // Sample the defending keeper's shirt pivot on both sides of the touch at 120 Hz.
     const marker=ctx.fillText,positions=[];
     const ky=300+keeper.y/80.363636*560,kx=960+(keeper.x/116.0526316-.5)*2*(560+keeper.y/80.363636*260)*.82;
     let maxFrameStep=0;
     try{
      for(let n=-4;n<=4;n++){
       const marks=[];
       ctx.fillText=function(value,x,y,...rest){
        if(String(value)===String(keeper.num)&&x===0&&Math.abs(y+14*.925*.85*.73)<.02){
         const m=ctx.getTransform();marks.push({x:m.e,y:m.f});
        }
        return marker.call(this,value,x,y,...rest);
       };
       e.elapsed=Math.max(0,Math.min(e.duration,e.impactTime+n/120));g.updateEventMotion(e);g.render();
       marks.sort((a,b)=>Math.hypot(a.x-kx,a.y-ky)-Math.hypot(b.x-kx,b.y-ky));
       if(!marks.length)throw Error('Missing keeper shirt');
       const last=positions.at(-1),pt=marks[0];if(last)maxFrameStep=Math.max(maxFrameStep,Math.hypot(pt.x-last.x,pt.y-last.y));positions.push(pt);
      }
     }finally{ctx.fillText=marker;}
     e.elapsed=e.impactTime;g.updateEventMotion(e);
     const pos=e.initialPositions?.get(keeper);
     contacts.push({index:i,maxFrameStep:+maxFrameStep.toFixed(2),mode,gap:+gap.toFixed(1),span:+(e.impactTime-e.releaseTime).toFixed(3),rel:e.releaseTime,kind:e.type,hit:h,launch:e.ballRoute?.from,landing:e.result.landing,initial:pos,root:{x:keeper.x,y:keeper.y},routed:e.ballFlight.end,visible:{x:g.state.ball.x,y:g.state.ball.y,z:g.state.ballZ}});

     if(!existing.includes(mode)&&!clips[mode]&&gap<=1&&e.impactTime-e.releaseTime>=.14){
      const clip={index:i,round:g.state.round,kind:e.type,outcome:e.result.outcome,mode,frames:[]};
      const from=Math.max(0,e.releaseTime-.32),end=e.duration;
      const before=JSON.stringify([e.result.outcome,e.result.caught,e.result.landing,e.releaseTime,e.impactTime,e.duration]);
      const y=300+h.y/80.363636*560,x=960+(h.x/116.0526316-.5)*2*(560+h.y/80.363636*260)*.82;
      const left=Math.max(0,Math.min(canvas.width-800,x-400)),top=Math.max(0,Math.min(canvas.height-444,y-244));
      for(let j=0;j<=Math.ceil((end-from)*24);j++){
       e.elapsed=Math.min(end,from+j/24);g.updateEventMotion(e);g.render();
       crop.getContext('2d').drawImage(canvas,left,top,800,444,0,0,800,444);
       clip.frames.push(crop.toDataURL('image/jpeg',.83).split(',')[1]);
      }
      if(before!==JSON.stringify([e.result.outcome,e.result.caught,e.result.landing,e.releaseTime,e.impactTime,e.duration]))throw Error('Rendering changed settlement');
      clips[mode]=clip;
     }
    }
    e.elapsed=e.duration;g.updateEventMotion(e);g.finishEvent();
   }
   return {clips,count,contacts,windows,score:[...g.state.score],finished:g.state.phase==='end',events:i};
  },Object.keys(samples));
  assert.ok(result.finished,'Match did not finish');assert.deepEqual(errors,[]);games++;
  for(const [key,n] of Object.entries(result.count))counts[key]+=n;
  for(const [key,{frames,...info}] of Object.entries(result.clips)){
   const dir=process.env.RUNNER_TEMP+'/save-'+key;fs.mkdirSync(dir,{recursive:true});
   frames.forEach((jpg,i)=>fs.writeFileSync(dir+'/'+String(i).padStart(4,'0')+'.jpg',Buffer.from(jpg,'base64')));
   execFileSync('ffmpeg',['-y','-loglevel','error','-framerate','24','-i',dir+'/%04d.jpg','-pix_fmt','yuv420p','-c:v','libx264','-crf','18','-movflags','+faststart',out+'/'+key+'.mp4']);
   samples[key]={seed,...info};
  }
  windows.push(...result.windows);scores.push(result.score);contacts.push(...result.contacts.map(x=>({...x,seed})));
  await page.close();console.log('MATCH_DONE',seed,result.events,result.count);
  
 }
 const misses=contacts.filter(x=>x.gap>1);
 
 console.log('VISUAL_CONTACTS',contacts.length,misses.length,'worst',JSON.stringify(contacts.slice().sort((a,b)=>b.gap-a.gap).slice(0,6)));
 fs.writeFileSync(process.env.RUNNER_TEMP+'/keeper-trials.json',JSON.stringify({scores,contacts,counts,games}));
 console.log('SPEED_TRIAL',JSON.stringify({games,counts,misses:misses.length,scores,maxFrameStep:Math.max(...contacts.map(x=>x.maxFrameStep))}));
 const later=windows.filter(x=>x.firstMiss!=null&&x.firstReachable>x.firstMiss&&x.outcome==='saved').length;
 const passed=windows.filter(x=>x.firstReachable==null&&x.outcome==='goal').length;
 console.log('CONTACT_WINDOWS',JSON.stringify({later,passed,shots:windows.length,samples:contacts.length,misses:misses.map(x=>({gap:x.gap,kind:x.kind,seed:x.seed,index:x.index,span:x.span}))}));
 assert.ok(later>0&&passed>0,'Need both a later save and a ball that continues to goal');
 assert.equal(misses.filter(x=>x.kind==='shoot').length,0,'Settled shot save without visible touch');
 assert.ok(counts.save>0&&counts.punch>0);console.log('LIVE_SAMPLES',JSON.stringify({games,counts,samples}));
}finally{await browser.close();}
