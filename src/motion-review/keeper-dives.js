import {prepareFootballFigure,drawFootballFigure} from '../game/presentation/figure.js';
import {loadGamePortraits,getGamePortrait,GAME_PORTRAIT_FIT} from '../game/presentation/portrait-catalog.js';
import {variants,diveFrame,impact,duration} from './dive-scenes.js';

const el=id=>document.getElementById(id),canvas=el('pitch'),ctx=canvas.getContext('2d');
const requested=new URLSearchParams(location.search).get('clip'),key=Object.hasOwn(variants,requested)?requested:'fist';
el(key).setAttribute('aria-current','true');
el('description').textContent={catch:'向左蹬出，身体压低，双手收住来球，落地后护球。',parry:'向右横扑，肩膀先到，单手把球挡向球门外侧。',fist:'向左斜上方跃起，先屈肘蓄力，再用单拳把高球击远。'}[key];
const r=15,home={x:410,y:244};
const screen=p=>({x:home.x+r*p.x,y:home.y+r*p.y});
function segment(x,y,xx,yy,color,width){
 ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(xx,yy);ctx.stroke();
}
function pitch(){
 ctx.fillStyle='#162a26';ctx.fillRect(0,0,820,370);
 for(let y=12;y<77;y+=12)segment(0,y,820,y,'#213c34',4);
 ctx.fillStyle='#397c48';ctx.fillRect(0,80,820,290);
 for(let x=0;x<820;x+=156){ctx.fillStyle='#337542';ctx.fillRect(x,80,78,290);}
 segment(0,218,820,218,'#d6e7cf',2);
 segment(82,218,39,342,'#d6e7cf',2);segment(738,218,781,342,'#d6e7cf',2);segment(39,342,781,342,'#d6e7cf',2);
 ctx.fillStyle='rgba(17,40,33,.33)';ctx.fillRect(148,59,524,157);
 for(let x=148;x<=672;x+=15)segment(x,59,x,215,'#bcd2bf55',1);
 for(let y=65;y<216;y+=13)segment(148,y,672,y,'#bcd2bf55',1);
 segment(125,218,148,215,'#ebeee0',2);segment(695,218,672,215,'#ebeee0',2);
 for(const [x,back] of [[125,148],[695,672]]){
  segment(x,43,back,59,'#c3cfc3',3);segment(back,59,back,215,'#b6c9b8',2);
  for(let y=67;y<215;y+=15)segment(x,y,back,y+9,'#bcd2bf55',1);
  segment(x,43,x,218,'#f2f3e6',5);
 }
 segment(125,43,695,43,'#f4f3e8',5);
}
function draw(t){
 pitch();const sample=diveFrame(key,t),b=sample.body,pivot=screen(b);
 const lift=Math.max(0,-b.y);
 ctx.fillStyle='rgba(10,31,20,'+(.33-.027*lift)+')';ctx.beginPath();
 ctx.ellipse(pivot.x,home.y+14,17+lift,5+lift*.2,0,0,2*Math.PI);ctx.fill();
 const face=sample.dir,pose={lean:b.angle*180/Math.PI*face,bodyFaceX:face};
 const figure=prepareFootballFigure({x:pivot.x,y:pivot.y+.75*r},r,pose,{x:face,y:0});
 drawFootballFigure(ctx,{figure,radius:r,goalkeeper:true,side:0,num:1,keeperHands:sample.mode,
  keeperMotion:{target:screen(sample.target),reach:sample.reach,lead:face},
  headSample:getGamePortrait(0,1),headSeatR:GAME_PORTRAIT_FIT.seatR,headSideR:GAME_PORTRAIT_FIT.sideR});
 const pt=screen(sample.ball);ctx.save();ctx.translate(pt.x,pt.y);
 ctx.beginPath();ctx.arc(0,0,r*.57,0,2*Math.PI);ctx.fillStyle='#fffdf3';ctx.fill();ctx.strokeStyle='#282c29';ctx.lineWidth=1.7;ctx.stroke();
 ctx.restore();
}
await loadGamePortraits();
let playing=true,speed=1,time=0,last=null;
function play(value){playing=value;last=null;el('play').textContent=value?'暂停':'继续';}
el('replay').onclick=()=>{time=0;play(true);draw(time);};
el('play').onclick=()=>play(!playing);
el('contact').onclick=()=>{time=impact;play(false);draw(time);};
el('slow').onclick=()=>{speed=speed===1?.35:1;el('slow').setAttribute('aria-pressed',String(speed!==1));};
function frame(now){
 if(playing){
  if(last!==null)time=(time+Math.min(.10,(now-last)/1000)*speed)%(duration+.45);
  draw(Math.min(time,duration));last=now;
 }
 requestAnimationFrame(frame);
}
draw(0);canvas.dataset.ready='true';requestAnimationFrame(frame);
