import {PLAYER_DATA} from '../game/data/player-data.js';
import {prepareFootballFigure,drawFootballFigure} from '../game/presentation/figure.js';
import portraitSamples from './portrait-samples.json';

const canvas=document.querySelector('#field'),ctx=canvas.getContext('2d');
const label=document.querySelector('#variant-label');
const variants={
 center:{size:4.5,headFollow:.6,motion:true,seatR:.5,sideR:0,label:'横向原位 · 下移 0.50r'},
 forward25:{size:4.5,headFollow:.6,motion:true,seatR:.5,sideR:.25,label:'朝面部方向 0.25r'},
 forward45:{size:4.5,headFollow:.6,motion:true,seatR:.5,sideR:.45,label:'朝面部方向 0.45r'},
 forward65:{size:4.5,headFollow:.6,motion:true,seatR:.5,sideR:.65,label:'朝面部方向 0.65r'},
 backward25:{size:4.5,headFollow:.6,motion:true,seatR:.5,sideR:-.25,label:'背离面部方向 0.25r'},
 standing:{size:4.5,headFollow:.6,seatR:.5,sideR:.45,label:'站立检查 · 朝面部 0.45r'}
};
let selected='forward45';
const stadium=new Image();stadium.src='./assets/stadium-bg.webp';stadium.onload=()=>draw();
const sourceImages=Object.fromEntries(['head-angle-samples.png','head-team-0.png','head-team-1.png'].map(name=>{
 const image=new Image();image.src=`./assets/${name}`;image.onload=()=>draw();return [name,image];
}));
function sampleHead(side,num){
 const sample=portraitSamples.teams[side]?.[num-1];
 return sample?{headSample:{...sample,image:sourceImages[sample.source],normalized:true}}:null;
}
const W=1920,H=1080,L=105,FIELD_W=68,COLS=19,ROWS=11;
function project(x,y){const t=y/FIELD_W,half=(560+t*260)*.82;return{x:W/2+(x/L-.5)*2*half,y:300+t*560,s:.75+t*.35};}
function line(points,close=false){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));if(close)ctx.closePath();ctx.stroke();}
function drawPitch(){
 ctx.fillStyle='#071324';ctx.fillRect(0,0,W,H);
 if(stadium.complete&&stadium.naturalWidth)ctx.drawImage(stadium,0,0,W,H);
 for(let i=0;i<12;i++){const p=[project(L*i/12,0),project(L*(i+1)/12,0),project(L*(i+1)/12,FIELD_W),project(L*i/12,FIELD_W)];ctx.fillStyle=i%2?'#2f7d32':'#378c3a';ctx.beginPath();p.forEach((v,j)=>j?ctx.lineTo(v.x,v.y):ctx.moveTo(v.x,v.y));ctx.closePath();ctx.fill();}
 ctx.strokeStyle='rgba(255,255,255,.78)';ctx.lineWidth=3;
 line([project(0,0),project(L,0),project(L,FIELD_W),project(0,FIELD_W)],true);
 line([project(L/2,0),project(L/2,FIELD_W)]);
 for(const side of [0,1]){const gx=side?L:0,front=side?L-16.5:16.5,near=side?L-5.5:5.5;
  line([project(gx,13.84),project(front,13.84),project(front,54.16),project(gx,54.16)]);
  line([project(gx,24.84),project(near,24.84),project(near,43.16),project(gx,43.16)]);
 }
 const circle=[];for(let i=0;i<=40;i++){const t=i/40*Math.PI*2;circle.push(project(L/2+Math.cos(t)*9.15,FIELD_W/2+Math.sin(t)*9.15));}line(circle);
 ctx.strokeStyle='rgba(255,255,255,.13)';ctx.lineWidth=1;
 for(let x=0;x<COLS;x++)line([project(L*x/COLS,0),project(L*x/COLS,FIELD_W)]);
 for(let y=0;y<ROWS;y++)line([project(0,FIELD_W*y/ROWS),project(L,FIELD_W*y/ROWS)]);
}
const players=[];
for(let side=0;side<2;side++)PLAYER_DATA.formations[0].cells.forEach(([col,row],i)=>{
 const x=(side?COLS-col-.5:col+.5)*L/COLS,y=(row+.5)*FIELD_W/ROWS;
 players.push({side,num:i+1,x,y});
});
function draw(){
 if(!ctx)return;
 const variant=variants[selected],headDiameterR=variant.size;
 label.value=variant.label;
 document.querySelectorAll('[data-variant]').forEach(b=>b.classList.toggle('active',b.dataset.variant===selected));
 drawPitch();
 if(Object.values(sourceImages).some(image=>!image.complete||!image.naturalWidth)){
  ctx.fillStyle='#fff';ctx.font='bold 34px system-ui';ctx.textAlign='center';ctx.fillText('头像资源加载中',W/2,H/2);return;
 }
 for(const p of players.slice().sort((a,b)=>a.y-b.y)){
  const s=project(p.x,p.y),r=14*s.s;
  ctx.fillStyle='rgba(4,24,20,.55)';ctx.beginPath();ctx.ellipse(s.x,s.y+4*s.s,r*.9,r*.26,0,0,Math.PI*2);ctx.fill();
  const chosen=sampleHead(p.side,p.num);
  const lean=variant.motion&&chosen?({2:12,4:-9,7:-15,8:18,9:10,11:-12}[p.num]||0):0;
  const facing=variant.motion&&[4,8,11].includes(p.num)&&chosen?(p.side?1:-1):(p.side?-1:1);
  const figure=prepareFootballFigure(s,r,{lean,bodyFaceX:facing}, {x:facing,y:0});
  drawFootballFigure(ctx,{radius:r,figure,side:p.side,num:p.num,goalkeeper:p.num===1,headDiameterR,
   headAngleDegrees:figure.oriented.pose.lean*variant.headFollow,headSample:chosen?.headSample,
   headSeatR:variant.seatR,headSideR:variant.sideR});
 }
 drawSampleComparisons();
}
function drawSampleComparisons(){
 for(const num of [2,7,8]){
  const canvas=document.getElementById(`sample-${num}`),c=canvas?.getContext('2d');if(!c)continue;
  c.fillStyle='#245d3b';c.fillRect(0,0,canvas.width,canvas.height);
  c.fillStyle='#2b6842';c.fillRect(0,200,canvas.width,100);
  c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.beginPath();c.moveTo(0,257);c.lineTo(canvas.width,257);c.stroke();
  for(const [index,x] of [180,540].entries()){
   const radius=25,root={x,y:251};
   const figure=prepareFootballFigure(root,radius,{lean:num===8?15:num===7?-12:0,bodyFaceX:num===8?-1:1},{x:num===8?-1:1,y:0});
   const chosen=sampleHead(0,num);
   drawFootballFigure(c,{radius,figure,side:0,num,headDiameterR:4.5,
    headSample:chosen?.headSample,headSeatR:.5,headSideR:index?.45:0,
    headAngleDegrees:figure.oriented.pose.lean*.6});
  }
 }
}
document.querySelectorAll('[data-variant]').forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.variant;draw();}));
window.addEventListener('load',draw);
setTimeout(draw,250);
draw();
