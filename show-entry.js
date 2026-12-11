import {createGame} from './src/game/runtime.js';
import {loadGamePortraits} from './src/game/presentation/portrait-catalog.js';
import {PITCH as pitch,PITCH_CW as cw,PITCH_CH as ch} from './src/game/config/pitch.default.js';
const project=([x,y])=>[960+(x/pitch.width-.5)*2*(560+y/pitch.height*260)*.82,300+y/pitch.height*560];
const id=p=>p.side+'-'+p.num,pt=p=>[p.x,p.y],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),cell=q=>[Math.floor(q[0]/cw),Math.floor(q[1]/ch)].join(',');
const player=id=> (id.startsWith('0-')?'蓝':'红')+id.split('-')[1]+'号';
const tag=t=>({pass:'传球',carry:'带球',duel:'过人',shoot:'射门',tackle:'抢断',scramble:'争抢松球'})[t]||t;
const seedBy={turnover:451,shared:457,tail:454};
const noop=()=>{};
export async function replay(kind,selection=null){
 const seed=seedBy[kind],standard=kind==='tail',dt=standard?1/30:[1/30,1/45,1/60,1/24][seed%4];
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
 g.applyFormation(standard?0:seed%10);g.startMatch();rng=seed;
 if(!standard)g.setPlaybackTempo([1,.8,1,.7][seed%4]);
 function begin(e){const owner=e?.v437Collection?.owner||e?.gridPickup?.owner||e?.motion?.owner;
 return e?{e,owner,id:owner&&id(owner),round:g.state.round,slot:e.actionSlot,start:tick,run:0,best:0,ids:[],bestIds:[],lastBall:null,prev:{},bestStart:0}:null}
 function measure(a,f){const e=a.e;const xy=f.ps[a.id],prev=a.prev;
  if(!a.owner||!xy||e.rules?.verdict||e.result.restart||e.v434Preparation)return;
  const can=a.lastBall&&e.elapsed>=Math.max(e.impactTime||0,e.v437Collection?.touchAt||0,e.gridPickup?.time||0)&&f.z<.12&&Math.hypot(dist(f.b,a.lastBall),f.z-a.lastZ)<=dt*.6&&dist(xy,prev[a.id])<=dt*.6;
  const moving=can?Object.keys(f.ps).filter(k=>dist(f.ps[k],prev[k])>dt*.6):[];
  if(!can){a.best=0;a.run=0;a.ids=[];a.bestIds=[]}
  else if(moving.length>=1&&moving.length<=3){if(!a.run){a.ids=[];a.runStart=tick}a.run++;a.ids=[...new Set([...a.ids,...moving])];
   if(a.run>a.best){a.best=a.run;a.bestIds=a.ids;a.bestStart=a.runStart}}
  else{a.run=0;a.ids=[]}
  a.lastBall=f.b;a.lastZ=f.z;a.prev=f.ps;
 }
 function consider(a,next){
  if(!a||!next||want||a.e.rules?.verdict||a.e.result?.restart||next.result?.restart||next.v434Preparation||!a.id)return;
  const e=a.e,h=e.flowHandoff,prev=allFrames.at(-1);if(!prev)return;
  const nextActor=next.actor&&id(next.actor);
  if(kind==='turnover'&&!(e.type==='pass'&&e.result.outcome==='intercept'&&h?.kind==='turnover'&&h.saved>=.20&&nextActor===a.id&&['pass','carry','shoot'].includes(next.type)))return;
  let pair=[];
  if(kind==='shared'){
   if(!h||!e.trace.runningHandoff?.sharedCells||!a.owner)return;
   const roots=[...next.initialPositions].map(([p,q])=>[id(p),pt(q)]);
   for(let i=0;i<roots.length;i++)for(let j=i+1;j<roots.length;j++)if(cell(roots[i][1])===cell(roots[j][1])&&roots[i][0][0]!==roots[j][0][0]){
    if(!pair.length||[roots[i][0],roots[j][0]].includes(a.id))pair=[roots[i][0],roots[j][0]];
   }
   if(!pair.length)return;
  }
  if(kind==='tail'&&!(e.type==='pass'&&e.result.outcome==='intercept'&&a.best*dt>=.40&&a.bestIds.length===1))return;
  const focus=kind==='shared'?pair:kind==='tail'?[a.id,...a.bestIds]:[a.id];
  want={kind,seed,dt,round:a.round,slot:a.slot,focus,owner:a.id,actor:id(e.actor),nextActor,next:next.type,
   eventType:e.type,eventStart:a.start,start:Math.max(0,a.start-Math.round(.33/dt)),boundary:tick,
   waitStart:a.bestStart,waitEnd:a.bestStart+a.best,wait:+(a.best*dt).toFixed(2),pair,
   end:tick+Math.ceil((kind==='shared'?2.0:1.6)/dt),separated:null};
 }
 function finish(){
  const m=want;
  if(kind==='shared'&&(!m.separated||(m.separated-m.boundary)*dt<.16)){want=null;return}
  const use=allFrames.filter(f=>f.t>=m.start&&f.t<=m.end);
  const focus=use.flatMap(f=>[f.b,...m.focus.map(k=>f.ps[k]).filter(Boolean)]).map(project);
  const xs=focus.map(p=>p[0]),ys=focus.map(p=>p[1]),xmin=Math.min(...xs),xmax=Math.max(...xs),ymin=Math.min(...ys),ymax=Math.max(...ys);
  const width=Math.min(1850,Math.max(680,xmax-xmin+160,(ymax-ymin+130)*16/9)),height=width*9/16;
  const bound=(n,a,b)=>Math.max(a,Math.min(b,n));
  m.crop=[bound((xmin+xmax-width)/2,0,1920-width),bound((ymin+ymax-height)/2-20,185,955-height),width,height];
  const blurb={turnover:player(m.owner)+'断下'+player(m.actor)+'的传球，注意他何时开始'+tag(m.next)+'。',
   shared:m.focus.map(player).join('和')+'在交接时位于同一格。看他们分开时，球是否还在继续走。',
   tail:player(m.owner)+'断球后已经站稳，'+player(m.focus[1]||m.owner)+'还在补跑。下一动作晚了约 '+m.wait.toFixed(2)+' 秒。'};
  m.blurb=blurb[kind];meta=m;completed=true;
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
  if(m.kind==='shared'&&tick>=m.boundary-1&&tick<(m.separated||m.end)){
   const q=f.ps[m.focus[0]],col=Math.floor(q[0]/cw),row=Math.floor(q[1]/ch);const corners=[[col,row],[col+1,row],[col+1,row+1],[col,row+1]].map(([a,b])=>screen([a*cw,b*ch]));
   ctx.beginPath();corners.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.lineWidth=2;ctx.strokeStyle='#fff2ac';ctx.stroke();
  }
  m.focus.forEach((pid,i)=>{if(!f.ps[pid])return;const [a,b]=screen(f.ps[pid]),color=i?'#77edff':'#ffe47d';
   ctx.beginPath();ctx.ellipse(a,b+2,15,6,0,0,2*Math.PI);ctx.lineWidth=2.3;ctx.strokeStyle=color;ctx.stroke();
   stamp(a+(m.focus.length>1?(i?29:-29):0),b-(i?48:69),player(pid),color)
  });
  const phase=m.kind==='tail'?(tick>=m.boundary?'下一动作开始':tick>=m.waitStart&&tick<m.waitEnd?'球已停稳 · 仍有队员补跑':'断球前后'):
   m.kind==='shared'?(tick>=(m.separated||m.end)?'两人已分开':tick>=m.boundary?'同一格 · 下一动作已开始':'交接前'):
   (tick>=m.boundary?'已开始下一动作：'+tag(m.next):'传球与拦截');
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
   if(active)measure(active,f);
   allFrames.push(f);if(allFrames.length>Math.ceil(15/dt))allFrames.shift();
   if(want?.pair?.length&&tick>=want.boundary&&cell(f.ps[want.pair[0]])!==cell(f.ps[want.pair[1]])&&!want.separated)want.separated=tick;
   if(want&&tick>=want.end)finish();
   if(completed)return meta;
  }
 }
 throw Error('No matching '+kind+' case in seed '+seed);
}