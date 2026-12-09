const el=id=>document.getElementById(id),canvas=el('field'),ctx=canvas.getContext('2d');
const names={'short-pass':'后场接应','long-pass':'长传找人','long-kick':'大脚找区域',short:'短传配合',cross:'直接传中',hold:'等待站位',quick:'立即快发',shoot:'直接射门',long:'长传',pass:'传球',carry:'带球'};
const outcome={intercepted:'对手断球',interception:'对手断球',received:'队友接到球',controlled:'控住了球',goal:'进球',saved:'门将扑救',loose:'形成松球',wide:'偏出'};
const generated=new Map();let worker;
let data,manifest,key,cursor=0,total=0,speed=1,active=true,last=0,token=0;
const format=id=>id==null?'':(id.split('-')[0]==='0'?'蓝':'红')+id.split('-')[1]+'号';
const option=(value,label)=>new Option(label,value);
function sampleName(row){if(key==='penalty'&&row.penaltyOutcome)return ({parry:'门将扑出 · 争第二点',saved:'门将扑救',goal:'点球入网',out:'射门出界',miss:'射偏'}[row.penaltyOutcome]||'点球 · 后续处理');return (names[row.choice]||'出球')+(key.startsWith('corner')?(row.keeperUp?' · 门将上前':' · 门将留后'):'');}
function selectCase(seed){key=el('scenario').value;const rows=manifest.runs[key];el('sample').replaceChildren(...rows.map((r,i)=>option(r.seed,(i+1)+'　'+sampleName(r))));if(rows.some(r=>r.seed===seed))el('sample').value=String(seed);return load();}
async function load(){const id=++token,row=manifest.runs[key].find(r=>String(r.seed)===el('sample').value);
 let next=generated.get(key+'-'+row.seed);if(!next){const res=await fetch('./replays/'+row.file);if(!res.ok)throw Error('读取片段失败');next=await res.json();}if(id!==token)return;
 data=next;total=data.clips.reduce((v,c)=>v+c.duration,0);cursor=0;active=true;last=0;
 const url=new URL(location.href);url.searchParams.set('case',key);url.searchParams.set('seed',row.seed);history.replaceState(null,'',url);
 el('condition').textContent=data.minute+'′　蓝 '+data.score[0]+' – '+data.score[1]+' 红　'+(data.side===0?'蓝':'红')+'方发起'+(data.mustNotLose?' · 本场不能输':'');
 el('seed').textContent='种子 '+data.seed;draw();}
function draw(){
 if(!data)return;const dpr=window.devicePixelRatio||1,w=Math.max(1,Math.round(canvas.clientWidth*dpr)),h=Math.max(1,Math.round(canvas.clientHeight*dpr));
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
 const [W,H]=data.pitch,s=Math.min(w/(W+10),h/(H+9));ctx.setTransform(s,0,0,s,(w-W*s)/2,(h-H*s)/2);ctx.clearRect(-w/s,-h/s,2*w/s,2*h/s);
 const path=(fn,color='#a7c2a9',line=.24)=>{ctx.beginPath();fn();ctx.strokeStyle=color;ctx.lineWidth=line;ctx.stroke();},circle=(x,y,r,color)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();};
 ctx.fillStyle='#285b40';ctx.fillRect(0,0,W,H);
 for(let i=0;i<10;i+=2){ctx.fillStyle='#2c6245';ctx.fillRect(i*W/10,0,W/10,H);}
 path(()=>{ctx.rect(0,0,W,H);ctx.moveTo(W/2,0);ctx.lineTo(W/2,H);});path(()=>ctx.arc(W/2,H/2,9.15,0,Math.PI*2));circle(W/2,H/2,.42,'#c4d5bd');
 for(const side of [0,1]){const x=side?W:0,dir=side?-1:1;path(()=>{ctx.rect(x,(H-40)/2,16.5*dir,40);ctx.rect(x,(H-18.3)/2,5.5*dir,18.3);ctx.rect(x,(H-7.32)/2,-1.4*dir,7.32);});circle(x+dir*11,H/2,.42,'#c4d5bd');}
 let t=cursor,c=data.clips.at(-1);for(const clip of data.clips){c=clip;if(t<=clip.duration+.00001)break;t-=clip.duration;}
 const i=Math.max(0,Math.min(c.frames.length-1,t/Math.max(c.duration,.001)*(c.frames.length-1))),a=c.frames[Math.floor(i)],b=c.frames[Math.ceil(i)],mix=i%1,v=j=>a[j]+(b[j]-a[j])*mix;
 if(!c.prep&&c.target){ctx.setLineDash([.9,.8]);path(()=>ctx.arc(...c.target,3.1,0,Math.PI*2),'#ffe39c',.38);ctx.setLineDash([]);}
 data.players.forEach((p,j)=>{const x=v(3+j*2),y=v(4+j*2);
 if(p.id===c.actor)path(()=>ctx.arc(x,y,2.32,0,Math.PI*2),'#f1dc91',.4);
 if(p.keeper){ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);ctx.fillStyle=p.side?'#ff9379':'#81cfe9';ctx.fillRect(-1.6,-1.6,3.2,3.2);ctx.restore();}
 else circle(x,y,1.65,p.side?'#ff9379':'#81cfe9');
 const run=c.runners?.find(r=>r.id===p.id);if(run&&t>c.release){ctx.fillStyle='#fff3ca';ctx.font='bold 1.8px system-ui';ctx.textAlign='center';ctx.fillText(run.role==='FOLLOW_SHOT'?'补射':'解围',x,y-2.8);}
 const task=c.tasks?.find(t=>t[0]===p.id)?.[1];if(task==='门将争顶'||task==='留后保护'){ctx.fillStyle='#fff3ca';ctx.font='bold 1.9px system-ui';ctx.textAlign='center';ctx.fillText(task,x,y-2.65);}
 ctx.font='bold 2.05px system-ui';ctx.fillStyle='#102822';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(p.num,x,y+.06);});
 if(!c.prep&&i>=1){path(()=>{for(let j=Math.max(0,Math.floor(i)-6);j<=Math.floor(i);j++){const frame=c.frames[j],ex=frame[0],ey=frame[1]-Math.min(frame[2]*.65,4.5)-.45;if(j===Math.max(0,Math.floor(i)-6))ctx.moveTo(ex,ey);else ctx.lineTo(ex,ey);}},'#ead897a6',.29);}
 const bx=v(0),by=v(1),z=Math.max(0,v(2));circle(bx,by,.73,'#122d2290');circle(bx,by-Math.min(z*.65,4.5)-.45,.76,'#fff9de');path(()=>ctx.arc(bx,by-Math.min(z*.65,4.5)-.45,.76,0,Math.PI*2),'#32372e',.17);
 const end=cursor>=total-.001;el('phase').textContent=end?'本脚结算':c.prep?'准备站位':c===data.clips.find(v=>!v.prep)?'出球':'后续争抢';
 el('situation').textContent=end?(data.result==='goal'?'进球':data.controller?format(data.controller)+' 控球':outcome[data.result]||'本脚结束，球权尚未落实到具体球员'):(c.prep?c.description:format(c.actor)+' · '+c.description+(c.receiver?' → '+format(c.receiver):''));
 el('play').textContent=active?'暂停':end?'再看一次':'继续';el('seek').value=Math.round(1000*cursor/total);}
function loop(now){if(active&&last&&data){cursor=Math.min(total,cursor+(now-last)/1000*speed);if(cursor>=total)active=false;}last=now;draw();requestAnimationFrame(loop);}
function replay(){cursor=0;active=true;last=0;draw();}
el('play').onclick=()=>{if(cursor>=total)replay();else active=!active;draw();};el('replay').onclick=replay;
el('speed').onclick=()=>{const values=[1,.5,1.5,2];speed=values[(values.indexOf(speed)+1)%values.length];el('speed').textContent=speed+'×';};
el('seek').oninput=()=>{cursor=total*Number(el('seek').value)/1000;active=false;draw();};
el('scenario').onchange=()=>selectCase().catch(fail);el('sample').onchange=()=>load().catch(fail);
async function generate(seed){
 const k=key,button=el('other');button.disabled=true;button.textContent='模拟中…';
 try{
  worker??=new Worker('./generator.js',{type:'module'});
  const record=await new Promise((resolve,reject)=>{worker.onmessage=e=>e.data.error?reject(Error(e.data.error)):resolve(e.data.record);worker.onerror=e=>{worker.terminate();worker=null;reject(Error(e.message||'模拟未完成'));};worker.postMessage({key:k,seed});});
  generated.set(k+'-'+seed,record);manifest.runs[k].push({seed,choice:record.choice,keeperUp:record.keeperUp});
  if(key===k)await selectCase(seed);
 }finally{button.disabled=false;button.textContent='重新随机模拟';}
}
el('other').onclick=()=>generate(crypto.getRandomValues(new Uint32Array(1))[0]).catch(fail);
function fail(e){active=false;el('phase').textContent='';el('situation').textContent=e.message;}
try{manifest=await (await fetch('./manifest.json')).json();el('scenario').replaceChildren(...Object.entries(manifest.cases).map(([k,n])=>option(k,n)));
 const query=new URLSearchParams(location.search);key=Object.hasOwn(manifest.cases,query.get('case'))?query.get('case'):'goal_kick';el('scenario').value=key;
 const seed=query.has('seed')?Number(query.get('seed')):manifest.examples[key+'-'+(query.get('example')||'short-pass')];if(query.has('seed')&&Number.isInteger(seed)&&seed>=0&&seed<=4294967295&&!manifest.runs[key].some(r=>r.seed===seed))await generate(seed);else await selectCase(seed);requestAnimationFrame(loop);}catch(e){fail(e);}
