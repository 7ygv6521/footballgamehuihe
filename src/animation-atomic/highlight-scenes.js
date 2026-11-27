import {sampleFootballPose} from '../game/football-actions.js';
import {face,turn,clamp,smooth} from './facing.js';

const b=(until,atom,ball,people,end)=>({until,atom,ball,people,end});
const p=(x,y,z=0)=>({x,y,z});
const lerp=(a,b,t)=>a+(b-a)*clamp(t);
const between=(a,b,t)=>({x:lerp(a.x,b.x,smooth(t)),y:lerp(a.y,b.y,smooth(t)),z:lerp(a.z||0,b.z||0,smooth(t))});
const f=(q,a,b)=>clamp((q-a)/(b-a));

export const HIGHLIGHT_SCENES=[
 {id:'A01',name:'人球分过',action:'splitDribble',duration:2.1,description:'球从防守者一侧趟过，人沿另一侧地面绕行；两条路线在防守者身后重新汇合。',triggers:{kept:'持球者正面遇防守者，防守者身后有合法空位；已预置球和人分别走两侧，持球者先追上球。',lost:'持球者尝试人球分过，但已预置防守者先控制被趟出的球。'},outcomes:[['kept','成功：绕人追球'],['lost','失败：防守先到']]},
 {id:'J01',name:'跃起躲铲',action:'jumpSlide',duration:1.85,description:'持球者先推球出滑铲线路，再真正跃起躲过贴地滑行的对手；影子留在地上。',triggers:{kept:'对手选择滑铲，持球者本次已预置先推球、跃过防守者并继续控制。',lost:'对手选择滑铲，持球者尝试跃过，但已预置防守者先碰到球形成松球。'},outcomes:[['kept','成功：落地带球'],['lost','失败：球被铲松']]},
];
const BEATS={
 splitDribble:{
 kept:[b(.18,'趟向一侧','持球者将球推向防守者上侧','进攻者:身体朝前，准备走防守者下侧','球与人开始分离'),b(.45,'两侧通过','球沿上侧地面滚过防守者','进攻者:沿下侧地面弧线跑过；防守者:转身跟球','人球分走两侧'),b(.72,'身后追球','球到达防守者身后的已定落点','进攻者:跑回球路；防守者:未先触球','进攻者追上'),b(1,'重新控制','球在进攻者身前','进攻者:触球继续推进；防守者:转身回追','按预置结果控球')],
 lost:[b(.18,'趟向一侧','持球者将球推向防守者上侧','进攻者:准备绕下侧','球与人开始分离'),b(.45,'两侧通过','球沿上侧地面滚向防守者','进攻者:沿下侧跑；防守者:朝球转身','进入争抢'),b(.72,'防守先触球','球在既定接触点被防守者控制','防守者:伸身控制；进攻者:尚在另一侧','失败已定'),b(1,'防守带离','球跟随防守者离开','防守者:收球带离；进攻者:止步','球权归防守方')],
 },
 jumpSlide:{
 kept:[b(.20,'推球避铲','球向前离开滑铲线路','进攻者:保持地面跑姿；防守者:降低重心','球先脱离危险'),b(.46,'起跳','球继续向前滚动','进攻者:身体抬升，影子仍在地上；防守者:开始贴地滑行','人与球分开'),b(.72,'越过与落地','球已越过防守者','进攻者:真正越过滑铲者并落地；防守者:贴地滑过','进攻者追球'),b(1,'继续带球','球在预定终点脚边','进攻者:追上球；防守者:收势','保持控球')],
 lost:[b(.20,'推球避铲','球向前离开脚边','进攻者:准备躲铲；防守者:降低重心','球离身'),b(.46,'起跳','球来到滑铲接触处','进攻者:身体抬升；防守者:贴地滑向球','双方接近'),b(.72,'防守碰球','球沿预置方向弹到空位','进攻者:越过对手但未带回球；防守者:触球滑过','形成松球'),b(1,'落地止步','球在预置无人位置','进攻者:落地；防守者:收势','后续争抢另算')],
 },
};
export const isHighlightAction=action=>Object.hasOwn(BEATS,action);
export const highlightBeats=(action,outcome)=>BEATS[action]?.[outcome]||[];
export function sampleHighlightScene(action,seconds,duration,outcome){
 const q=clamp(seconds/duration),success=outcome==='kept';
 let actor,defender,ball,actorPose,defenderPose,target,defenderDirection,ballOwner,label,slideDefender=0;
 if(action==='splitDribble'){
  actor=q<.18?p(55,34):q<.45?between(p(55,34),p(60,36.3),f(q,.18,.45)):q<.72?between(p(60,36.3),success?p(68,35):p(66,36.3),f(q,.45,.72)):success?between(p(68,35),p(72,34),f(q,.72,1)):p(66,36.3);
  defender=success?p(64,34):q<.45?p(64,34):q<.58?between(p(64,34),p(65,29),f(q,.45,.58)):between(p(65,29),p(61,29),f(q,.58,1));
  ball=q<.18?between(p(56,34),p(57,33.4),f(q,0,.18)):q<.45?between(p(57,33.4),p(65,29),f(q,.18,.45)):success?q<.72?between(p(65,29),p(70,31),f(q,.45,.72)):between(p(70,31),p(72.7,34),f(q,.72,1)):q<.58?p(65,29):between(p(65,29),p(61.5,29),f(q,.58,1));
  const aFace=1,dFace=success?turn(q,-1,1,.46,.75):q<.42?-1:q<.60?turn(q,-1,1,.42,.60):turn(q,1,-1,.61,.85);
  actorPose=face(sampleFootballPose(q<.18?'mark_run':'forward_run',q/3),aFace);
  defenderPose=face(sampleFootballPose(success?'mark_run':q<.58?'cut_lane_run':'forward_run',q/3),dFace);
  target={x:aFace,y:q<.72?.35:0};defenderDirection={x:dFace,y:0};ballOwner=q<.18?'actor':success&&q>.82?'actor':!success&&q>.58?'defender':'flight';label=success?'人球两侧通过，身后重新控制':'防守者先到球路，夺球带离';
 }else{
  actor=q<.20?p(55,34):q<.46?between(p(55,34),p(59,34),f(q,.20,.46)):q<.72?between(p(59,34),p(65,34),f(q,.46,.72)):success?between(p(65,34),p(70,34),f(q,.72,1)):p(65,34);
  defender=q<.20?p(67,34):q<.72?between(p(67,34),p(58,34),f(q,.20,.72)):p(58,34);
  ball=q<.20?between(p(56,34),p(57,34),f(q,0,.20)):q<.46?between(p(57,34),success?p(64,34):p(61.3,34),f(q,.20,.46)):success?q<.72?between(p(64,34),p(69,34),f(q,.46,.72)):between(p(69,34),p(70.8,34),f(q,.72,1)):q<.55?p(61.3,34):between(p(61.3,34),p(54,29),f(q,.55,1));
  const jump=q<.24?0:q<.68?1.65*Math.sin(Math.PI*f(q,.24,.68)):0;
  actorPose=face(sampleFootballPose('forward_run',q/3),1);actorPose.lift=(actorPose.lift||0)+jump;
  defenderPose=face(sampleFootballPose(success?'slide_miss':'slide_loose',q),-1);
  slideDefender=q<.18?0:q<.30?smooth(f(q,.18,.30)):q<.75?1:1-smooth(f(q,.75,.93));
  target={x:1,y:0};defenderDirection={x:-1,y:0};ballOwner=q<.20?'actor':success&&q>.85?'actor':!success&&q>.55?'loose':'flight';label=success?'先推球，再跃过滑铲并追回':'进攻者越过对手，球被铲成松球';
 }
 return {actor,defender,ball,actorPose,defenderPose,target,defenderDirection,ballOwner,label,slideDefender,slideTrail:action==='jumpSlide'&&slideDefender>.05?{point:defender,weight:slideDefender}:null};
}
