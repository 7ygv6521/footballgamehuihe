import {sampleFootballPose} from '../game/football-actions.js';
import {PRESS_BEATS} from './press-scene.js';

// Animation lab only. This file is independent of the game runtime.
// Seconds, not event progress, drive the visible stride.
// A beat never chooses a winner, grid cell, owner, touch count or ball route.
export const STRIDE_SECONDS=.52;
export const RAINBOW_HEIGHT_PIXELS_PER_WORLD_UNIT=16;
export const ACTION_STORYBOARDS=Object.freeze({
 carry:{kept:[
  {until:.48/2.2,atom:'启动触球',ball:'控球=脚边；末尾第一次轻推',people:'进攻:姿态=启动，轨迹=原地',end:'开始带球'},
  {until:1.02/2.2,atom:'推球追上',ball:'轨迹=向前小幅滚动',people:'进攻:姿态=跑，轨迹=追向球',end:'进入连续推进'},
  {until:1.84/2.2,atom:'连续触球',ball:'控球=数次轻推，始终近身',people:'进攻:姿态=跑与触球交替，轨迹=向前',end:'到达既定落点'},
  {until:1,atom:'停稳',ball:'控球=收在身前',people:'进攻:姿态=减速站稳',end:'推进完成'},
 ]},
 run:{kept:[
  {until:.17,atom:'启动',ball:'无球',people:'球员:姿态=起跑，轨迹=向空位',end:'开始跑动'},
  {until:.40,atom:'加速',ball:'无球',people:'球员:姿态=加速跑，轨迹=向目的地',end:'进入跑动节奏'},
  {until:.68,atom:'跑动',ball:'无球',people:'球员:姿态=跑，轨迹=已给定路线',end:'接近目的地'},
  {until:1,atom:'停步',ball:'无球',people:'球员:姿态=减速站稳',end:'抵达已给定位置'},
 ]},
 pass:{kept:[
  {until:.90/2.25,atom:'准备',ball:'控球=脚边',people:'传球者:姿态=调整；接球者:姿态=等待',end:'准备出球'},
  {until:1.01/2.25,atom:'触球',ball:'触球后立即离脚',people:'传球者:姿态=出脚',end:'球开始滚动'},
  {until:1.70/2.25,atom:'送出',ball:'轨迹=预定地面传球线路',people:'传球者:姿态=收势；接球者:姿态=迎球',end:'抵达接球者'},
  {until:1,atom:'收势',ball:'控球=接球者',people:'接球者:姿态=缓冲停球',end:'传球完成'},
 ]},
 receive:{kept:[
  {until:1.08/2.7,atom:'迎球',ball:'轨迹=向接球者滚来',people:'接球者:姿态=迎球，轨迹=小幅接近',end:'接触球'},
  {until:1.34/2.7,atom:'缓冲',ball:'控球=缓冲减速',people:'接球者:姿态=停球',end:'球留在身前'},
  {until:1.85/2.7,atom:'转身',ball:'控球=脚边',people:'接球者:姿态=转向',end:'面向后续路线'},
  {until:1,atom:'领走',ball:'控球=向前推出',people:'接球者:姿态=带球离开',end:'完成接球'},
 ]},
 press:{kept:PRESS_BEATS},
 tackle:{kept:[
  {until:.28/.96,atom:'靠近',ball:'控球=原持球者',people:'防守者:姿态=快速靠近',end:'进入接触范围'},
  {until:.31/.96,atom:'抢先触球',ball:'控球=抢断者',people:'防守者:姿态=瞬间捅球',end:'球权已按结果转移'},
  {until:.6/.96,atom:'带离',ball:'控球=抢断者',people:'抢断者:姿态=带球离开；原持球者:姿态=停下',end:'离开接触处'},
  {until:1,atom:'结束',ball:'控球=抢断者',people:'两人:姿态=站稳',end:'按既定结果结束'},
 ]},
 shoot:{goal:[
  {until:1/2.04,atom:'助跑蓄力',ball:'控球=停在起脚点',people:'进攻:姿态=先助跑靠近，再站定蓄力',end:'朝球门准备'},
  {until:1.08/2.04,atom:'出脚',ball:'控球=触球即离脚',people:'进攻:姿态=大幅前摆，轨迹=原地',end:'球立即飞离'},
  {until:1.49/2.04,atom:'飞行',ball:'轨迹=射门路线→球门',people:'进攻:姿态=收势',end:'球抵达球门'},
  {until:1,atom:'入网',ball:'轨迹=进入球门',people:'进攻:姿态=站稳',end:'预置进球结果'},
 ],wide:[
  {until:1/2.04,atom:'助跑蓄力',ball:'控球=停在起脚点',people:'进攻:姿态=先助跑靠近，再站定蓄力',end:'朝球门准备'},
  {until:1.08/2.04,atom:'出脚',ball:'控球=触球即离脚',people:'进攻:姿态=大幅前摆，轨迹=原地',end:'球立即飞离'},
  {until:1.49/2.04,atom:'飞行',ball:'轨迹=射门路线→门框外',people:'进攻:姿态=收势',end:'球抵达门框外'},
  {until:1,atom:'偏出',ball:'轨迹=门框外落点',people:'进攻:姿态=站稳',end:'预置偏出结果'},
 ]},
 feint:{kept:[
  {until:.95/3.04,atom:'带球接近',ball:'控球=近身',people:'进攻与防守:姿态=相向跑动',end:'双方进入对抗距离'},
  {until:1.65/3.04,atom:'上下晃动',ball:'控球=随持球者上下摆动',people:'进攻:姿态=连续变向，轨迹=原格内晃动；防守:姿态=跟随',end:'防守者重心被带偏'},
  {until:2.65/3.04,atom:'触球带离',ball:'控球=随持球者向前推出',people:'进攻:姿态=触球后跑，轨迹=绕开防守；防守:姿态=失位',end:'通过防守者'},
  {until:1,atom:'摆脱停稳',ball:'控球=保持在身前',people:'进攻:姿态=减速站稳；防守:姿态=停下',end:'保持控球'},
 ],lost:[
  {until:.25,atom:'第一晃',ball:'控球=身前',people:'进攻:姿态=向左试探，轨迹=原地；防守:姿态=跟随',end:'防守作出反应'},
  {until:.51,atom:'反向晃',ball:'控球=换向',people:'进攻:姿态=向右晃动，轨迹=原地；防守:姿态=稳住重心',end:'未骗开防守'},
  {until:.85,atom:'被截球',ball:'控球=被防守者碰走',people:'防守:姿态=迎球，轨迹=原地；进攻:姿态=失去控制',end:'球权按预置结果转移'},
  {until:1,atom:'结束',ball:'控球=防守方',people:'进攻:姿态=停下；防守:姿态=控制球',end:'进攻失败'},
 ]},
 rainbow:{kept:[
  {until:.19,atom:'脚后跟挑高',ball:'控球=挑高(脚后跟向后挑)',people:'进攻:姿态=踢/挑，轨迹=原地；防守:姿态=站立',end:'球离地'},
  {until:.49,atom:'弧线前半段',ball:'轨迹=高球弧线 起点→防守头顶(最高点)',people:'进攻:姿态=跑，轨迹=绕点弧线(绕防守)，结束=绕行点；防守:姿态=站立',end:'球飞到防守头顶'},
  {until:.81,atom:'弧线后半段',ball:'轨迹=高球弧线 防守头顶→身后落点',people:'进攻:姿态=跑，轨迹=绕点弧线(绕防守继续)，结束=身后落点；防守:姿态=站立，轨迹=原地',end:'人球到达防守身后'},
  {until:1,atom:'停球',ball:'控球=停脚底',people:'进攻:姿态=停球，轨迹=落点；防守:姿态=站立',end:'进攻方继续控球'},
 ],lost:[
  {until:.19,atom:'脚后跟挑高',ball:'控球=挑高(脚后跟向后挑)',people:'进攻:姿态=踢/挑，轨迹=原地；防守:姿态=站立',end:'球离地'},
  {until:.49,atom:'弧线前半段',ball:'轨迹=高球弧线 起点→防守头顶(最高点)',people:'进攻:姿态=跑，轨迹=绕点弧线(绕防守)，结束=绕行点；防守:姿态=站立',end:'球飞到防守头顶'},
  {until:.67,atom:'头球解围',ball:'控球=头球解围',people:'防守:姿态=跳+头球，轨迹=原地起跳，结束=原地；进攻:姿态=跑',end:'防守者先触球'},
  {until:1,atom:'解围飞行',ball:'轨迹=高球弧线 防守头顶→进攻方身后(约5格)',people:'防守:姿态=站立，轨迹=原地；进攻:姿态=停下',end:'球飞离进攻者'},
 ]},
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
const RESULT_BEATS={
 pass:{
  intercepted:[
   {until:.9/2.25,atom:'准备出球',ball:'控球=传球者脚边',people:'传球者:调整并转向目标；对手:看球路',end:'准备触球'},
   {until:1.3/2.25,atom:'传球离脚',ball:'沿已定地面球路滚向拦截格',people:'传球者:复用传球出脚；对手:迎球',end:'对手碰到球'},
   {until:1.8/2.25,atom:'对手控制',ball:'球改变为预定拦截后的球路',people:'对手:缓冲并控制；接应者:未碰到',end:'球权按已定结果转移'},
   {until:1,atom:'结束',ball:'球在对手身前',people:'双方:收势',end:'传球被截'},
  ],
  misplaced:[
   {until:.9/2.25,atom:'准备出球',ball:'控球=传球者脚边',people:'传球者:调整目标',end:'准备触球'},
   {until:1.2/2.25,atom:'传球离脚',ball:'沿预定偏差路线滚动',people:'传球者:复用传球出脚',end:'球离脚'},
   {until:1.8/2.25,atom:'偏离目标',ball:'球逐渐偏向无人落点',people:'接应者:观察但未接触',end:'未到队友脚边'},
   {until:1,atom:'结束',ball:'球到已定偏差位置',people:'双方:收势',end:'传球传偏'},
  ],
 },
 shoot:{
  high:[{until:1/2.04,atom:'蓄力',ball:'球在脚边',people:'射手:准备起脚',end:'准备触球'},{until:1.15/2.04,atom:'触球',ball:'球立即向上飞出',people:'射手:前倾随摆',end:'球离脚'},{until:1.49/2.04,atom:'高出横梁',ball:'沿已定高球路越过球门上方',people:'射手:看向球门',end:'未进球'},{until:1,atom:'结束',ball:'球在门上方越过',people:'射手:收势',end:'射高'}],
  saved:[{until:1/2.04,atom:'蓄力',ball:'球在脚边',people:'射手:准备；门将:张臂',end:'准备触球'},{until:1.2/2.04,atom:'射门',ball:'沿已定球路飞向门将',people:'射手:前倾随摆；门将:看球',end:'球接近门将'},{until:1.49/2.04,atom:'双臂扑救',ball:'球在预定触点被门将碰到',people:'门将:伸双臂扑救',end:'射门被扑'},{until:1,atom:'结束',ball:'球在门将身前',people:'射手:收势；门将:控制球',end:'扑救成功'}],
  blocked:[{until:1/2.04,atom:'蓄力',ball:'球在脚边',people:'射手:准备；防守者:封线',end:'准备触球'},{until:1.28/2.04,atom:'射门',ball:'沿已定球路飞向封堵者',people:'射手:前倾随摆',end:'球接近防守者'},{until:1.64/2.04,atom:'挡出',ball:'球在预定触点反弹',people:'防守者:身体挡球',end:'原射门球路被改变'},{until:1,atom:'结束',ball:'沿已定反弹路线滚动',people:'双方:收势',end:'射门被封堵'}],
 },
 tackle:{
  loose:[{until:.28/.96,atom:'快速接近',ball:'原控球者脚边',people:'防守者:短促上抢',end:'进入接触范围'},{until:.31/.96,atom:'捅球',ball:'触球后立即弹开',people:'防守者:伸身触球',end:'球变松'},{until:.6/.96,atom:'弹向空格',ball:'沿预定方向滚动',people:'双方:及时收步',end:'无人控制'},{until:1,atom:'结束',ball:'球在预置空格',people:'双方:站稳',end:'后续争抢另算'}],
  miss:[{until:.28/.96,atom:'快速接近',ball:'原控球者脚边',people:'防守者:短促上抢',end:'进入接触范围'},{until:.31/.96,atom:'扑空',ball:'继续随原控球者前进',people:'防守者:未碰球',end:'原人继续控球'},{until:.6/.96,atom:'带离',ball:'随原控球者离开',people:'原控球者:带球；防守者:收身',end:'双方分开'},{until:1,atom:'结束',ball:'在原控球者脚边',people:'双方:站稳',end:'不增加硬直'}],
 },
};
export const actionBeats=(action,outcome)=>RESULT_BEATS[action]?.[outcome]||ACTION_STORYBOARDS[action]?.[outcome]||ACTION_STORYBOARDS[action]?.kept||[];

export function sampleActionPose(action,seconds,{duration=1.3,contactAt=null,touches=[],outcome='kept'}={}){
 const time=Math.max(0,seconds),end=Math.max(.12,duration),contact=contactAt??end*.33;
 if(action==='carry'){
  const p=stride(time),pulse=touchPulse(time,touches);
  p.lean=10+3*Math.sin(time/STRIDE_SECONDS*Math.PI*2)+pulse*11;
  p.shift+=pulse*.15;p.head=(p.head||0)-pulse*.09;
  return p;
 }
 if(action==='shoot'){
  const p=kick(time,contact,end),wind=Math.sin(Math.PI*clamp(time/contact));
  p.lean-=time<contact?22*wind:0;
  p.lean+=time>=contact?28*Math.exp(-(((time-contact)/.22)**2)):0;
  p.shift+=time>=contact?.15*Math.exp(-(((time-contact)/.18)**2)):0;
  p.squash=[1.04,1-.08*Math.exp(-(((time-contact)/.18)**2))];
  return p;
 }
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
  if(time<contact){
   const p=kick(time,contact,end),u=clamp(time/contact);
   p.lean=u<.66?-12+4*u: -9+34*smooth((u-.66)/.34);
   p.shift=u<.66?-.17:.24*smooth((u-.66)/.34);
   p.head=u<.66?-.12:.14*smooth((u-.66)/.34);
   return p;
  }
  const run=stride(time-contact),start=smooth((time-contact)/(end*.12));
  if(outcome==='lost')return time<end*.67?blend(kick(contact,contact,end),run,start):blend(run,sampleFootballPose('mark_run',0,{moving:false}),(time-end*.67)/(end*.33));
  if(time<end*.81)return blend(kick(contact,contact,end),run,start);
  return blend(run,sampleFootballPose('block_control',1),(time-end*.81)/(end*.19));
 }
 return sampleFootballPose('mark_run',0,{moving:false});
}

export function displayBallHeight(worldHeight,scale=1){
 return Math.max(0,worldHeight||0)*RAINBOW_HEIGHT_PIXELS_PER_WORLD_UNIT*scale;
}
