import {createGame} from './src/game/runtime.js';
import {loadGamePortraits} from './src/game/presentation/portrait-catalog.js';
import {PITCH as pitch,PITCH_CW as cw,PITCH_CH as ch} from './src/game/config/pitch.default.js';
const project=([x,y])=>[960+(x/pitch.width-.5)*2*(560+y/pitch.height*260)*.82,300+y/pitch.height*560];
const id=p=>p.side+'-'+p.num,pt=p=>[p.x,p.y],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),cell=q=>[Math.floor(q[0]/cw),Math.floor(q[1]/ch)].join(',');
const player=id=> (id.startsWith('0-')?'蓝':'红')+id.split('-')[1]+'号';
const tag=t=>({pass:'传球',carry:'带球',duel:'过人',shoot:'射门',tackle:'抢断',scramble:'争抢松球'})[t]||t;
const noop=()=>{};
export async function replay(kind,selection=null){
 const overlap=kind==='overlap',seed=overlap?459:454,dt=overlap?1/24:1/30;
 globalThis.recreateRound14=kind==='fixed';
 let rng=13579246;const random=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296);
 Math.random=random;
 const assets=n=>'./assets/'+n;
 await loadGamePortraits(async n=>{const img=new Image();img.src=assets(n);await img.decode();return img});
 let tick=0,active=null,want=null,completed=false,totalTime=0,meta=null,pending=null;const allFrames=[],images=[];
 const g=createGame({headless:true,Math,crypto,document,window,innerWidth:1920,innerHeight:1080,addEventListener:noop,
 Image,Audio,requestAnimationFrame:noop,performance:{now:()=>0},location:{search:''},setTimeout:noop,clearTimeout:noop,
 records:{update:noop,archive:noop,newMatch:noop},assetUrl:assets});
 const canvas=document.querySelector('#game-container canvas'),output=document.createElement('canvas');
 output.width=960;output.height=540;const ctx=output.getContext('2d');
 g.applyFormation(overlap?seed%10:0);g.startMatch();rng=seed;if(overlap)g.setPlaybackTempo(.7);

 function begin(e){const owner=e?.v437Collection?.owner||e?.gridPickup?.owner||e?.motion?.owner;
 return e?{e,owner,id:owner&&id(owner),round:g.state.round,slot:e.actionSlot,start:tick,run:0,best:0,ids:[],bestIds:[],lastBall:null,prev:{},bestStart:0}:null}

 function consider(a,next){
  if(!a||!next||want||(!a.owner&&!overlap))return;
  const e=a.e,c=e.v437Collection,h=e.flowHandoff;
  const exact=kind==='fixed'&&a.start===2177&&a.round===14&&e.actionSlot===3&&e.result.outcome==='intercept';
  const race=kind==='race'&&e.type==='scramble'&&a.round===8&&e.v546Race?.chases.length===2&&
    e.v546Race.chases.every(p=>Number.isFinite(p.arrivalTime))&&
    Math.abs(e.v546Race.chases[0].arrivalTime-e.v546Race.chases[1].arrivalTime)<=e.v546Race.simultaneousWindow;
  const free=kind==='free'&&e.result.restart?.kind==='direct_free'&&e.result.outcome==='intercept'&&c&&e.duration-c.touchAt>.3;
  const normal=kind==='receive'&&e.type==='pass'&&e.result.outcome==='complete'&&h?.kind==='reception'&&next.actor===a.owner;
  const sample=OVERLAP_SAMPLE;
  const same=overlap&&a.round===sample.round&&e.actionSlot===sample.slot&&e.type===sample.type&&e.result.outcome===sample.result&&Math.abs(e.duration-sample.sec)<.0001;
  if(!(exact||race||free||normal||same))return;
  if(exact&&(!h||Math.abs(h.at-.71093)>.002||next.type!=='carry'||next.actor!==a.owner||
    !h.runners.some(r=>id(r.p)==='0-3'&&dist(pt(next.initialPositions.get(r.p)),pt(r.point))<.001)))throw Error('Round 14 handoff mismatch');
  const focus=same?sample.pairs[0].split('/'):race?e.v546Race.chases.map(ch=>id(ch.player)):exact?[a.id,'0-3']:[a.id,id(e.actor)];
  want={kind,seed,dt,round:a.round,slot:a.slot,focus,owner:a.id,actor:id(e.actor),nextActor:id(next.actor),
   next:next.type,eventType:e.type,eventStart:a.start,boundary:tick,controlAt:c?.touchAt??null,plannedEnd:e.duration,
   start:Math.max(1,a.start-Math.round((same?1.1:race?1.15:.33)/dt)),end:tick+Math.ceil(1.5/dt)};
 }
 function finish(){
  const m=want;
  const use=allFrames.filter(f=>f.t>=m.start&&f.t<=m.end);
  const focus=use.flatMap(f=>[f.b,...m.focus.map(k=>f.ps[k]).filter(Boolean)]).map(project);
  const xs=focus.map(p=>p[0]),ys=focus.map(p=>p[1]),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys);
  const width=Math.min(1850,Math.max(680,xmax-xmin+160,(ymax-ymin+130)*16/9)),height=width*9/16;
  const bound=(n,a,b)=>Math.max(a,Math.min(b,n));
  m.crop=[bound((xmin+xmax-width)/2,0,1920-width),bound((ymin+ymax-height)/2-20,185,955-height),width,height];
  const blurbs={overlap:'两名球员在连续两次动作结束时都落在同一格。可以半速观察两人和球是否仍然各走各的路线。',fixed:'蓝 4 号断球后开始带球。青圈里的蓝 3 号从截停位置进入下一动作。',race:'带球被破坏后球滚开。等球停稳，两队各有一名球员争球。',free:'任意球被截后，黄圈球员已接到球。请看接球到下一动作之间的节奏。',receive:'黄圈是接球队员。看他接住队友的传球后怎样开始下一动作。'};
  m.blurb=blurbs[kind];meta=m;completed=true;
 }
 function stamp(x,y,str,color){
  ctx.font='bold 16px "Noto Sans CJK SC",sans-serif';const width=ctx.measureText(str).width+14;
  x=Math.max(width/2+2,Math.min(958-width/2,x));ctx.fillStyle='rgba(8,18,25,.9)';ctx.fillRect(x-width/2,y-17,width,22);
  ctx.fillStyle=color;ctx.textAlign='center';ctx.fillText(str,x,y);
 }
 function draw(m,f){
  const saved=rng;g.render();rng=saved;
  const [x,y,w,h]=m.crop;ctx.drawImage(canvas,x,y,w,h,0,0,960,540);
  function screen(q){const [a,b]=project(q);return [(a-x)*960/w,(b-y)*540/h]}
  m.focus.forEach((pid,i)=>{if(!f.ps[pid])return;const [a,b]=screen(f.ps[pid]),color=i?'#77edff':'#ffe47d';
   ctx.beginPath();ctx.ellipse(a,b+2,15,6,0,0,2*Math.PI);ctx.lineWidth=2.3;ctx.strokeStyle=color;ctx.stroke();
   stamp(a+(m.focus.length>1?(i?29:-29):0),b-(i?48:69),player(pid),color)
  });
  const phase=tick>=m.boundary?'下一动作 · '+tag(m.next):m.kind==='race'?(tick<m.eventStart?'球被碰开':'双方争球'):m.kind==='overlap'?'观察同格两人':m.kind==='free'?'任意球与拦截':m.kind==='fixed'?'断球前后':'传球与接应';
  ctx.font='bold 19px "Noto Sans CJK SC",sans-serif';ctx.fillStyle='rgba(10,19,23,.90)';ctx.fillRect(12,12,ctx.measureText(phase).width+24,36);
  ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(phase,24,37);
  images.push(output.toDataURL('image/jpeg',.86).split(',')[1]);
 }
 for(tick=1;tick<400000&&g.state.phase!=='end';tick++){
  if(g.state.phase==='halftime')g.resumeSecondHalf();
  g.update(dt);
  const e=g.state.event;
  const f={t:tick,b:pt(g.state.ball),z:g.state.ballZ||0,ps:Object.fromEntries(g.teams.flat().map(p=>[id(p),pt(p)]))};
  if(selection){
   if(tick>=selection.start&&tick<=selection.end&&Math.floor((tick-selection.start)*dt*Math.min(30,Math.round(1/dt))+1e-5)>images.length-1)draw(selection,f);
   if(tick===selection.boundary&&(!e||id(e.actor)!==selection.nextActor||e.type!==selection.next))throw Error('Replay event diverged');
   if(tick>=selection.end)return {images};
  }else{
   if(e!==active?.e){if(active&&e)consider(active,e);active=begin(e)}

   allFrames.push(f);if(allFrames.length>Math.ceil(15/dt))allFrames.shift();
   if(want&&tick>=want.end)finish();
   if(completed)return meta;
  }
 }
 throw Error('No matching '+kind+' case in seed '+seed);
}