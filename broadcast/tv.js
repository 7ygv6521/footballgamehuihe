import {clamp,matchAngle} from './timeline.js';
const $=id=>document.getElementById(id),hud=$('hud'),g=hud.getContext('2d'),rad=Math.PI*2;
function rect(x,y,w,h,c,r=0){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill()}
function text(s,x,y,size,col='#fff',align='left',weight=700){
 g.font=weight+' '+size+'px Arial, Match, "Microsoft YaHei", sans-serif';g.textAlign=align;g.fillStyle=col;g.fillText(s,x,y)
}
function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,rad);g.fillStyle=c;g.fill()}
const base='#0a1628',mint='#67f5bf';
function crest(x,y,a,size=1){
 g.save();g.translate(x,y);g.scale(size,size);g.beginPath();g.moveTo(-17,-18);g.lineTo(0,-22);g.lineTo(17,-18);g.lineTo(16,3);g.quadraticCurveTo(14,14,0,21);g.quadraticCurveTo(-14,14,-16,3);g.closePath();
 g.fillStyle=a?'#b91531':'#faffff';g.fill();g.lineWidth=2;g.strokeStyle=a?'#fcddae':'#59a4f8';g.stroke();
 g.fillStyle=a?'#ffedc9':'#11569a';g.beginPath();g.moveTo(-13,6);g.lineTo(-4,-10);g.lineTo(0,-2);g.lineTo(6,-13);g.lineTo(13,6);g.lineTo(0,0);g.closePath();g.fill();g.fillRect(-9,8,18,2);g.restore()
}
function clock(s){return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')}
function map(f){
 const x=809,y=842,w=302,h=190;
 g.save();g.globalAlpha=.89;rect(x-9,y-8,w+18,h+16,'rgba(5,21,25,.52)',8);
 g.strokeStyle='#efefefd6';g.lineWidth=1.5;g.strokeRect(x,y,w,h);g.strokeRect(x+w/2,y,0,h);
 g.beginPath();g.arc(x+w/2,y+h/2,w*.084,0,rad);g.stroke();
 g.strokeRect(x,y+h*.21,w*.156,h*.58);g.strokeRect(x+w*.844,y+h*.21,w*.156,h*.58);
 for(const n of f.clip.ids){
  const q=f.p[n],px=x+(f.clip.view>0?q.x:105-q.x)*w/105,py=y+(f.clip.view>0?q.z:68-q.z)*h/68;
  if(n===f.focus)dot(px,py,9,'#7effbb');
  dot(px,py,6.3,'#101727');dot(px,py,4.6,n>100?'#ff4156':'#fff')
 }
 dot(x+(f.clip.view>0?f.ball[0]:105-f.ball[0])*w/105,y+(f.clip.view>0?f.ball[2]:68-f.ball[2])*h/68,4,'#ffdc42');g.restore()
}
export function overlay(f,marker){
 g.clearRect(0,0,1920,1080);
 const {hero,names,goalTime,restartTime,before,after,minute,goal,finish}=f.clip;
 const replay=f.index>=2&&f.index<=4,score=(f.t>=goalTime||f.index>0)?after:before;
 g.save();g.translate(70,53);g.shadowColor='#00112640';g.shadowBlur=12;g.shadowOffsetY=5;
 rect(0,0,425,58,base,5);g.shadowColor='transparent';
 rect(0,0,107,58,mint,[5,0,0,5]);rect(107,0,6,58,'#ff3549');rect(419,0,6,58,'#e7efff');
 let seconds=finish+Math.min(0,f.t-goalTime)+(f.index===5?f.t-restartTime+1:0);
 text(clock(seconds),53,39,29,base,'center',800);
 crest(144,29,true,.89);text('HBC',191,39,25,'#fff','center',800);
 rect(230,0,76,58,'#fafbff');text(score,268,40,32,base,'center',900);
 text('BAY',349,39,25,'#fff','center',800);crest(395,29,false,.89);
 if(replay){rect(0,58,213,39,base);text('REPLAY   /   0'+(f.index-1),17,85,20,mint)}
 g.restore();
 g.save();g.globalAlpha=.91;g.shadowColor='#00112277';g.shadowBlur=8;
 g.font='italic 900 30px Arial';g.textAlign='right';g.fillStyle='#fff';g.fillText('MATCHDAY',1786,83);
 rect(1799,57,51,32,'#ffffff',3);text('TV',1824,81,23,base,'center',900);
 text((replay?'REPLAY':'LIVE')+'    /    '+$('number').textContent,1847,112,17,'#ffffffdd','right',900);g.restore();
 if((f.index===0&&f.t<goalTime)||f.index===5){
  if(marker){
    g.save();g.translate(marker[0],marker[1]);g.beginPath();g.moveTo(-10,-16);g.lineTo(10,-16);g.lineTo(0,0);g.closePath();g.fillStyle=mint;g.fill();g.lineWidth=2;g.strokeStyle='#042532aa';g.stroke();g.restore()
  }
  g.save();if($('stage').matches('.active,.paused,:focus-within'))g.translate(0,-68);
  map(f);
  let id=f.focus;rect(70,944,290,78,'#081427ec',5);rect(70,945,6,76,id>100?'#ff334f':'#fcfcfc');
  crest(112,983,id>100,1.05);text(String(id%100).padStart(2,'0'),155,986,31,mint);text(names[id],211,985,28);
  rect(155,1001,178,5,'#445365');rect(155,1001,178*f.energy/100,5,mint);g.restore()
 }
 if(goal&&!replay&&f.t>=goalTime&&f.index!==5){
  const a=clamp((f.t-goalTime)*4)*clamp((restartTime-.06-f.t)*3);
  g.save();g.globalAlpha=a;g.translate(630,884+30*(1-a));
  rect(0,0,660,105,base,7);rect(0,0,130,105,mint,[7,0,0,7]);text('GOAL',65,51,30,base,'center',900);text(minute+"′",65,83,24,base,'center');
  crest(184,54,f.clip.scoring===1,1.38);text(f.clip.ownGoal?'门前进球':hero%100+'   '+names[hero],237,53,35);text(f.clip.scoring===1?'HARBOUR CITY   /   海港城':'BAY UNITED   /   海湾联',238,83,19,'#becdde');
  rect(516,0,144,105,'#f9faff',[0,7,7,0]);text(after.replace('–',' – '),588,68,44,base,'center',900);
  g.restore()
 }
 const d=Math.min(f.clock-f.chapter.start,f.chapter.end-f.clock);
 if(d<.125&&f.index!==0&&f.index!==1&&!$('stage').classList.contains('paused')){g.save();g.globalAlpha=1-clamp(d*8);rect(0,0,1920,1080,'#10243b');g.restore()}
}
export function controls(state,render,reel,select){
 let {chapters,duration}=state.clip,choice=$('clips');
 reel.forEach((c,i)=>choice.add(new Option(c.title,i)));
 function switchTo(i){
  select((i+reel.length)%reel.length);
  refresh();render();active()
 }
 function refresh(){
  chapters=state.clip.chapters;duration=state.clip.duration;
  $('number').textContent=String(state.index+1).padStart(2,'0')+' / '+String(reel.length).padStart(2,'0');
  choice.selectedIndex=state.index;
  opts.replaceChildren();
  seek.max=duration;chapters.forEach((c,i)=>opts.add(new Option(c.name,i)))
 }
 $('prev').onclick=()=>switchTo(state.index-1);$('next').onclick=()=>switchTo(state.index+1);
 choice.onchange=()=>{switchTo(+choice.value);choice.blur()};
 function cycleLabel(){$('cycle').setAttribute('aria-pressed',state.cycle);$('cycle').textContent=state.cycle?'连续播放':'单段循环'}
 cycleLabel();$('cycle').onclick=()=>{state.cycle=!state.cycle;cycleLabel()};
 const panel=$('stage'),p=$('play'),seek=$('seek'),opts=$('chapters');
 refresh();state.refresh=()=>{refresh();active()};
 let timeout;function active(){panel.classList.add('active');clearTimeout(timeout);timeout=setTimeout(()=>panel.classList.remove('active'),2900)}
 const sound=$('audio');
 sound.onclick=async()=>{
  sound.disabled=true;
  const enabled=await state.audio.toggle();
  sound.setAttribute('aria-pressed',String(enabled));
  sound.title=enabled?'关闭现场声':(globalThis.AudioContext||globalThis.webkitAudioContext)?'开启现场声':'当前浏览器不支持现场声';
  sound.disabled=false;sound.blur();active()
 };
 function button(){if(state.paused)state.audio.suspend();panel.classList.toggle('paused',state.paused);p.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(state.paused?'M6 3L21 12 6 21Z':'M5 3h5v18H5zM14 3h5v18h-5z')+'"/></svg>'}
 function toggle(){state.paused=!state.paused;button();active()}
 const angles=[...$('angles').querySelectorAll('button')];
 function change(c){
  jump(matchAngle(state.clip,state.at,c))
 }
 angles.forEach(b=>b.onclick=()=>{change(chapters.find(c=>c.index===+b.dataset.angle));b.blur()});
 function freeze(){
  const c=chapters.find(c=>state.at<c.end);
  const cam=c&&c.index>=2&&c.index<=4?c:chapters[0];
  state.paused=true;button();jump(cam.start+(state.clip.shotTime-cam.from)/cam.rate)
 }
 $('freeze').onclick=()=>{freeze();$('freeze').blur()};
 function step(dir){
  const c=chapters.find(c=>state.at<c.end)||chapters.at(-1);
  state.paused=true;button();jump(clamp(state.at+dir/(60*c.rate),c.start,c.end-.00001))
 }
 function jump(t){state.audio.suspend();state.at=clamp(t,0,duration-.01);render();active()}
 panel.addEventListener('pointermove',active);panel.addEventListener('pointerdown',active);
 panel.onclick=e=>{if(!e.target.closest('#tools,#picker'))toggle()};
 p.onclick=toggle;button();
 $('restart').onclick=()=>{state.paused=false;button();jump(0)};
 seek.oninput=()=>jump(+seek.value);
 $('speed').onchange=e=>{state.speed=+e.target.value;e.target.blur()};
 opts.onchange=()=>{const c=chapters[+opts.value];opts.blur();jump(c.start+.15)};
 $('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
 window.addEventListener('keydown',e=>{
  if(['INPUT','BUTTON','SELECT'].includes(e.target.tagName))return;
  if(e.code==='KeyF')freeze();
  if(e.key===','||e.key==='.')step(e.key===','?-1:1);
  if(e.code==='Space'){e.preventDefault();toggle()}
  if(e.key==='ArrowLeft'||e.key==='ArrowRight')jump(state.at+(e.key==='ArrowLeft'?-1:1));
  if(e.key==='['||e.key===']')switchTo(state.index+(e.key===']'?1:-1));
  if(chapters[+e.key-1])change(chapters[+e.key-1])
 });
 let last=-1;
 active();return f=>{
  if(last!==f.index){last=f.index;for(let b of angles)b.setAttribute('aria-pressed',String(+b.dataset.angle===f.index))}
  seek.value=f.clock;$('track').style.setProperty('--p',100*f.clock/duration+'%');if(document.activeElement!==opts)opts.value=chapters.indexOf(f.chapter);
  $('timer').textContent=clock(f.clock)+' / '+clock(duration)}
}
