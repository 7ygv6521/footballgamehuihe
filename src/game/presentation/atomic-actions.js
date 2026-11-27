import {sampleFootballPose} from '../football-actions.js';

// Presentation only. Seconds, not event progress, drive the visible stride.
// A beat never chooses a winner, grid cell, owner, touch count or ball route.
export const STRIDE_SECONDS=.52;
export const RAINBOW_HEIGHT_PIXELS_PER_WORLD_UNIT=16;
export const ACTION_STORYBOARDS=Object.freeze({
 carry:Object.freeze([
  {atom:'touch',ball:'已结算的持球者向前轻推',person:'身体前倾、头随球转',end:'球离开身体但仍由原人控制'},
  {atom:'run',ball:'沿已结算路径滚动',person:'按真实秒数追球',end:'赶到下一次已记录的触球点'},
 ]),
 shoot:Object.freeze([
  {atom:'run',ball:'维持已结算的出脚位置',person:'缩短准备动作、朝目标转身',end:'抵达触球时刻'},
  {atom:'touch',ball:'触球瞬间立即离脚',person:'身体完成起脚',end:'进入原生射门结果的球路'},
  {atom:'flight',ball:'沿已结算的进球、偏出或扑救球路飞行',person:'自然收势',end:'落在已判定位置'},
 ]),
 feint:Object.freeze([
  {atom:'touch',ball:'保持在控制范围内',person:'上半身向一侧试探',end:'对手对该方向作出反应'},
  {atom:'touch',ball:'随身体换向',person:'上半身向反侧晃动',end:'按已判定成败继续带离或丢球'},
 ]),
 rainbow:Object.freeze([
  {atom:'touch',ball:'原持球者向上挑球',person:'上身短促后仰再挑起',end:'球离地'},
  {atom:'flight',ball:'沿已判定弧线越过迎击者',person:'绕过防守者、继续追球',end:'球在可见高度下降'},
  {atom:'touch',ball:'已判定成功才重新控制；失败则按原结果交球',person:'触球后顺势推进或失去球权',end:'还原到已结算的终点'},
 ]),
});

const clamp=x=>Math.max(0,Math.min(1,Number.isFinite(x)?x:0));
const cycle=seconds=>((Math.max(0,seconds)/STRIDE_SECONDS)%1);
const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
const blend=(a,b,w)=>{
 w=smooth(w);const p={...a};
 for(const k of ['lean','shift','lift','lag','head','sway','slideFoot'])p[k]=(a[k]||0)*(1-w)+(b[k]||0)*w;
 p.squash=[0,1].map(i=>(a.squash?.[i]??1)*(1-w)+(b.squash?.[i]??1)*w);
 return p;
};
const kick=(time,contact,duration)=>{
 const before=time<contact;
 const q=before?.45*clamp(time/Math.max(.001,contact)):.45+.55*clamp((time-contact)/Math.max(.001,duration-contact));
 return sampleFootballPose('wall_pass',q);
};
const stride=time=>sampleFootballPose('forward_run',cycle(time)/3);
const touchPulse=(time,touches)=>touches.reduce((m,t)=>Math.max(m,Math.exp(-(((time-t)/.085)**2))),0);

export function sampleActionPose(action,seconds,{duration=1.3,contactAt=null,touches=[],outcome='kept'}={}){
 const time=Math.max(0,seconds),end=Math.max(.12,duration),contact=contactAt??end*.33;
 if(action==='carry'){
  const p=stride(time),pulse=touchPulse(time,touches);
  p.lean=10+3*Math.sin(time/STRIDE_SECONDS*Math.PI*2)+pulse*11;
  p.shift+=pulse*.15;p.head=(p.head||0)-pulse*.09;
  return p;
 }
 if(action==='shoot')return kick(time,contact,end);
 if(action==='feint'){
  const feintEnd=Math.min(end*.69,end-.12),phase=time/STRIDE_SECONDS*Math.PI*2;
  if(time>=feintEnd){
   const q=clamp((time-feintEnd)/(end-feintEnd));
   const tail=outcome==='lost'?sampleFootballPose('feint_lost',q):stride(time-feintEnd);
   return blend(sampleFootballPose('feint_stay',.5),tail,q);
  }
  const envelope=Math.sin(Math.PI*clamp(time/feintEnd));
  return {lean:Math.sin(phase)*23*envelope,shift:Math.sin(phase)*.29*envelope,
   lift:-.04*envelope,lag:-.08*Math.sin(phase)*envelope,
   head:-.19*Math.sin(phase)*envelope,sway:.48*Math.sin(phase)*envelope,
   slideFoot:0,squash:[1,1]};
 }
 if(action==='rainbow'){
  if(time<contact)return kick(time,contact,end);
  const land=Math.min(end*.69,contact+.52),air=clamp((time-contact)/Math.max(.001,land-contact));
  if(time<land){const p=blend(kick(contact,contact,end),stride(time-contact),air);
   p.lift=Math.max(p.lift||0,.16+.20*Math.sin(Math.PI*air));p.head=(p.head||0)-.09;
   return p;}
  const p=stride(time-land),q=clamp((time-land)/(end-land));
  return outcome==='lost'?blend(p,sampleFootballPose('feint_lost',q),q):p;
 }
 return sampleFootballPose('mark_run',0,{moving:false});
}

export function displayBallHeight(worldHeight,scale=1){
 return Math.max(0,worldHeight||0)*RAINBOW_HEIGHT_PIXELS_PER_WORLD_UNIT*scale;
}
