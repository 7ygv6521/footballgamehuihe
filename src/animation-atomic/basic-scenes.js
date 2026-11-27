import {sampleFootballPose} from '../game/football-actions.js';
import {sampleKickMotion,sampleKickCue} from './kick-motion.js';
import {face,turn} from './facing.js';

// Review-only examples. Outcome, contact, owner and endpoints are chosen before
// sampling; no scene below is allowed to settle a match event.
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{const u=clamp(x);return u*u*(3-2*u);};
const easeOut=x=>1-(1-clamp(x))**2;
const lerp=(a,b,u)=>a+(b-a)*u;
const point=(a,b,u)=>({x:lerp(a.x,b.x,ease(u)),y:lerp(a.y,b.y,ease(u))});
const roll=(a,b,u)=>({x:lerp(a.x,b.x,easeOut(u)),y:lerp(a.y,b.y,easeOut(u)),z:0});
const fraction=(q,a,b)=>clamp((q-a)/(b-a));
const hold=(x,y,z=0)=>({x,y,z});
// An already kicked ball leaves with speed. Smoothstep made it appear to wait
// at the boot and float to a stop; only the height forms an arc here.
const fly=(a,b,u,arc)=>({x:lerp(a.x,b.x,clamp(u)),y:lerp(a.y,b.y,clamp(u)),z:lerp(a.z||0,b.z||0,clamp(u))+arc*4*clamp(u)*(1-clamp(u))});
const pose=(key,q)=>sampleFootballPose(key,clamp(q));
const still=()=>pose('mark_run',0);
const beat=(until,atom,ball,people,end)=>({until,atom,ball,people,end});
const poseKeys=(keys,q)=>{
 const u=clamp(q),a=keys.findLast(k=>k[0]<=u)||keys[0],b=keys.find(k=>k[0]>u)||a,w=a===b?0:ease((u-a[0])/(b[0]-a[0])),p=still();
 for(const key of ['lean','shift','lift','lag','head','sway'])p[key]=lerp(a[1][key]||0,b[1][key]||0,w);
 return p;
};
const contactPose=(q,t,{lean=25,reverse=false}={})=>poseKeys([[0,{lean:2}], [Math.max(0,t-.12),{lean:reverse?-10:11,shift:-.05}], [t,{lean:reverse?-lean:lean,shift:.23,head:.1}], [Math.min(1,t+.16),{lean:reverse?-lean*.8:lean*.8,shift:.15}], [1,{lean:3}]],q);

export const NEW_SCENES=[
 {id:'9',name:'高球传球',action:'loftPass',duration:2.25,description:'地面控球后一次挑起；球沿预置高度和落点飞行，接球或传偏分别播放。',outcomes:[['accurate','传到接应点'],['misplaced','传偏']]},
 {id:'10',name:'边路传中',action:'cross',duration:2.2,description:'复用地面传球的迎球、出脚与收势，只按既定结果改变传球方向、高度和落点。',outcomes:[['accurate','传中到位'],['misplaced','传中偏出']]},
 {id:'11',name:'大脚解围',action:'clearance',duration:1.85,description:'仓促调整后大力出球；球飞向已定前场落点或边线。',outcomes:[['far','解围到前场'],['out','解围出界']]},
 {id:'12',name:'地面拦截',action:'intercept',duration:1.65,description:'防守者只接触实际经过所在格的地滚球；展示控制、弹开与漏过。',outcomes:[['control','拦下并控制'],['rebound','碰球弹开'],['miss','未碰到']]},
 {id:'13',name:'射门封堵',action:'block',duration:1.6,description:'先有射门球路，再播放封堵者的实际接触或漏过。',outcomes:[['blocked','封堵弹开'],['miss','封堵漏过']]},
 {id:'14',name:'松球抢先控制',action:'looseBall',duration:1.55,description:'无人控球时两人短促接近；预先确定谁先碰到，另一人及时停步。',outcomes:[['blue','蓝方先控制'],['red','红方先控制']]},
 {id:'15',name:'高球接球',action:'aerialReceive',duration:1.65,description:'迎接下落高球，以头身缓冲和球速变化表达接稳或漏球。',outcomes:[['controlled','接稳高球'],['miss','没有接到']]},
 {id:'16',name:'争顶头球',action:'header',duration:1.9,description:'攻守双方争同一高球；进攻顶门、防守解围和均未顶到有各自球路。',outcomes:[['attack','进攻头球'],['defend','防守解围'],['miss','双方未顶到']]},
 {id:'17',name:'滑铲',action:'slide',duration:1.8,description:'防守者贴地沿球路滑行；铲到、捅松与铲空分别演出。人物仍不画脚。',outcomes:[['win','铲到并控制'],['loose','捅成松球'],['miss','铲空']]},
 {id:'18',name:'凌空射门',action:'volley',duration:1.9,description:'球落向身体下缘外侧时起脚，仍处空中；触球与踢空沿各自预置球路播放。',outcomes:[['shot','凌空击中'],['miss','凌空踢空']]},
];

const COMMON={
 loftPass:[beat(.25,'迎球调整','控球=出球点','传球者:转向预定落点，原地','准备挑传'),beat(.53,'挑高离脚','触球即离脚，高球弧线前半段','传球者:出球并收势','球在空中'),beat(.84,'高球飞行','轨迹=既定弧线后半段','传球者:原地看向落点','抵达已定落点')],
 cross:[beat(.25,'边路转身','控球=边路出球点','传中者:侧身朝向禁区，原地','朝预定接应点'),beat(.53,'传中出球','触球即离脚，球向禁区升起','传中者:转体出球','球横向飞行'),beat(.80,'飞越禁区','轨迹=既定横向弧线','传中者:原地收势','抵达预定区域')],
 clearance:[beat(.23,'急促调整','控球=解围点','解围者:转向出球方向，短暂蓄势','准备大脚'),beat(.42,'大力解围','触球即高速离脚','解围者:明显前倾并收势','球飞离危险区'),beat(.80,'解围飞行','轨迹=既定远端或边线','解围者:原地站稳','接近落点')],
 intercept:[beat(.18,'看见球路','地面传球沿已定线路滚来','防守者:转向球经过的格子','等待接触'),beat(.55,'迎球接触','球抵达防守者所在格','防守者:侧身伸向球','到达接触点')],
 block:[beat(.26,'射门出脚','球从射手身前飞出','射手:出脚；封堵者:转向真实球路','球飞向封堵位置'),beat(.54,'封堵接触','球抵达封堵位置','封堵者:侧身拦球或赶到未碰到','结果已定')],
 looseBall:[beat(.22,'发现无人控球','球=停在空格','双方:短促启动，朝球接近','进入争抢距离'),beat(.50,'抢先触球','球留在预定接触点','赢家:首先触球；另一人:减速','赢家已定')],
 aerialReceive:[beat(.27,'面向来球','球=从画面左侧向接球者下降','接球者:头与躯干一同朝左，向球迎去','到达身体前'),beat(.52,'身体触球','球抵达接球点','接球者:保持朝向来球，缓冲或漏接','实际接触结果已定')],
 header:[beat(.27,'判断落点','球=朝攻守双方之间下降','进攻者、防守者:靠近各自争顶位置','准备起跳'),beat(.47,'争顶接触','球抵达预定头球点','双方:起跳；预定胜者先触球，另一人晚半拍','头球结果已定')],
 slide:[beat(.25,'降低重心','球=随原控球者前行','防守者:朝球路降低重心','准备滑铲'),beat(.48,'贴地滑行','球到达预定交汇点','防守者:身体横向贴地滑到接触处；控球者:维持原路线','实际接触已定')],
 volley:[beat(.24,'对准来球','球=尚未落地，向射手飞来','射手:迎球调整，准备起脚','准备凌空击球'),beat(.43,'迎球摆动','球=在身体下缘外侧仍高于地面','射手:复用射门身体动作，触球或踢空','实际接触已定')],
};
const END={
 loftPass:{accurate:[beat(1,'到位','球=落到预定接应点','接应者:迎球；传球者:收势','接应下一动作另算')],misplaced:[beat(1,'传偏','球=落到预定偏差位置','接应者:未碰到；传球者:收势','传偏结果') ]},
 cross:{accurate:[beat(1,'传中到位','球=到达既定禁区接应点','接应者:等待后续动作','不预演头球')],misplaced:[beat(1,'传中偏出','球=到达已定偏差位置','接应者:未碰到','结果已定')]},
 clearance:{far:[beat(1,'前场落点','球=到达已定前场位置','解围者:原地站稳','不预设谁拿球')],out:[beat(1,'越过边线','球=沿既定路线飞出边线','解围者:原地站稳','解围出界')]},
 intercept:{control:[beat(.77,'缓冲控制','球=被碰慢并留在身前','防守者:向球缓冲','获得预定球权'),beat(1,'停稳','球=防守者脚边','防守者:站稳','拦截完成')],rebound:[beat(.77,'触球弹开','球=从接触点沿既定方向弹出','防守者:触球后收势','形成预定弹球'),beat(1,'球继续运动','球=沿实际弹球线路飞离','防守者:站稳','球不自动归属')],miss:[beat(.77,'未碰到','球=继续原始传球线路','防守者:伸身未及','原球路不变'),beat(1,'漏过','球=继续飞向原落点','防守者:站稳','未拦截')]},
 block:{blocked:[beat(.78,'挡出','球=从实际接触点反弹','封堵者:挡球后恢复','反弹球另按预定结果处理'),beat(1,'球飞离','球=沿已定弹球线路运动','射手、封堵者:站稳','封堵完成')],miss:[beat(.78,'球通过','球=继续原射门线路','封堵者:伸身未及','射门结果不变'),beat(1,'到达结果','球=沿原线路飞向预定结果','双方:站稳','未封堵')]},
 looseBall:{blue:[beat(.76,'蓝方带离','球=蓝方触球后向空位推出','蓝方:追球；红方:制动','离开交汇处'),beat(1,'取得控制','球=蓝方身前','双方:各自站在已定位置','球权归蓝方')],red:[beat(.76,'红方带离','球=红方触球后向空位推出','红方:追球；蓝方:制动','离开交汇处'),beat(1,'取得控制','球=红方身前','双方:各自站在已定位置','球权归红方')]},
 aerialReceive:{controlled:[beat(.76,'转身领球','球=从身体前下降并减速','接球者:带着球沿短弧线转身，头与躯干同向','球落在身前'),beat(1,'停稳','球=预定控制位置','接球者:面向前进方向站稳','接球完成')],miss:[beat(.76,'漏球','球=未改变的下落轨迹','接球者:仍朝来球方向，未碰到球','球继续运动'),beat(1,'回看球','球=沿实际漏球轨迹离开','接球者:小步调整身体，转向离开的球','没有接到')]},
 header:{attack:[beat(.76,'顶向球门','球=沿既定头球攻门线路飞出','进攻者:顶球收势；防守者:落地','头球已出'),beat(1,'双方落地','球=继续沿既定球路运动','双方:返回已定位置','射门结果另算')],defend:[beat(.76,'防守解围','球=沿既定解围线路飞出','防守者:顶球收势；进攻者:落地','防守先碰到'),beat(1,'双方落地','球=继续沿解围线路运动','双方:返回已定位置','解围完成')],miss:[beat(.76,'均未顶到','球=沿原下落线路通过','双方:落地','无人触球'),beat(1,'球落下','球=继续既定线路','双方:返回已定位置','等待后续事件')]},
 slide:{win:[beat(.74,'铲到控制','球=防守者触球后留在身前','防守者:滑行结束；原持球者:停下','球权按结果转移'),beat(1,'起身','球=防守者控制','防守者:起身，停在已定终点','铲断成功')],loose:[beat(.74,'捅成松球','球=从接触点弹向既定空格','防守者:滑行结束','球无人控制'),beat(1,'起身','球=沿既定线路滚动','防守者:原地起身','松球另算')],miss:[beat(.74,'铲空','球=继续跟原持球者前行','防守者:滑过交汇点；持球者:继续推进','无人触球'),beat(1,'起身','球=原持球者控制','防守者:已定终点起身','铲空') ]},
 volley:{shot:[beat(.74,'触球即飞','球=立即改为既定射门轨迹','射手:明显随摆、收势','球已射出'),beat(1,'球飞向结果','球=沿预置球路飞行','射手:站稳','射门结果另算')],miss:[beat(.74,'踢空','球=继续原飞行轨迹','射手:摆动落空','未触球'),beat(1,'球飞离','球=沿原轨迹离开','射手:站稳','凌空失败')]},
};
export const isNewAction=action=>Object.hasOwn(COMMON,action);
export function newActionBeats(action,outcome){return [...(COMMON[action]||[]),...(END[action]?.[outcome]||[])];}

export function sampleNewScene(action,seconds,duration,outcome){
 const q=clamp(seconds/duration),f=(a,b)=>fraction(q,a,b),r=(key,x=f(0,1))=>pose(key,x);
 let actor=hold(55,34),defender=null,ball=hold(56,34),actorPose=still(),defenderPose=still(),target={x:1,y:0},defenderDirection={x:-1,y:0},extras=[],label='',ballOwner='flight',slideDefender=false;
 switch(action){
 case 'loftPass':{
  actor=hold(35,34);const good=outcome==='accurate',end=good?hold(77.2,32):hold(78,42);extras=good?[{point:q<.84?point(hold(80,33),hold(78,32),f(.42,.84)):hold(78,32),side:0,num:11,direction:{x:-1,y:0},pose:q<.84?r('receive_run',q):r('block_control',f(.84,1))}]:[];
  actorPose=sampleKickMotion(q,{contact:.25,end:.78,kind:'pass'});
  ball=q<.25?hold(36,34):q<.84?fly(hold(36,34),end,f(.25,.84),4.2):end;
  ballOwner=q<.25?'actor':q>=.84&&good?'receiver':'flight';label=good?'高球到达已定接应点':'高球传偏，接应者未碰到';break;
 }
 case 'cross':{
  actor=hold(76,49);target={x:1,y:-.65};const good=outcome==='accurate',end=good?hold(92,34):hold(100,47);
  extras=good?[{point:q<.8?point(hold(94,35),hold(92,34),f(.4,.8)):hold(92,34),side:0,num:11,direction:{x:-1,y:1},pose:q<.8?r('receive_run',q):r('block_control',f(.8,1))}]:[];
  actorPose=sampleKickMotion(q,{contact:.25,end:.77,kind:'pass'});
  ball=q<.25?hold(77,49):q<.8?fly(hold(77,49),end,f(.25,.8),3.4):end;
  ballOwner=q<.25?'actor':q>=.8&&good?'receiver':'flight';label=good?'传中到位；后续争顶另算':'传中偏离预定接应点';break;
 }
 case 'clearance':{
  actor=hold(28,34);defender=hold(23,34);defenderPose=r('double_press',.25);const end=outcome==='out'?hold(69,-2):hold(77,20);
  actorPose=sampleKickMotion(q,{contact:.23,end:.70,kind:'shoot'});
  ball=q<.23?hold(29,34):q<.8?fly(hold(29,34),end,f(.23,.8),4.2):end;
  ballOwner=q<.23?'actor':'flight';label=outcome==='out'?'解围飞出边线':'大脚解围到前场';break;
 }
 case 'intercept':{
  const defenderEnd=outcome==='miss'?hold(57,39):hold(54,34);
  actor=hold(33,34);defender=q<.55?point(hold(59,40),defenderEnd,f(.18,.55)):defenderEnd;actorPose=sampleKickMotion(q,{contact:.18,end:.67,kind:'pass'});
  defenderPose=q<.55?r('cut_lane_run',f(.18,.55)):outcome==='miss'?r('block_miss',f(.55,1)):contactPose(q,.55,{lean:26});
  ball=q<.18?hold(34,34):q<.55?roll(hold(34,34),hold(54,34),f(.18,.55)):outcome==='control'?roll(hold(54,34),hold(55,34),f(.55,.8)):outcome==='rebound'?roll(hold(54,34),hold(63,29),f(.55,.9)):roll(hold(54,34),hold(78,34),f(.55,.95));
  ball.z=0;ballOwner=q<.18?'actor':q>=.55&&outcome==='control'?'defender':'flight';label=outcome==='control'?'防守者拦截并控制':outcome==='rebound'?'碰球后弹向既定位置':'防守者没有碰到球';break;
 }
 case 'block':{
  const defenderEnd=outcome==='miss'?hold(91,39):hold(88,34);
  actor=hold(76,34);defender=q<.54?point(hold(93,42),defenderEnd,f(.26,.54)):defenderEnd;actorPose=sampleKickMotion(q,{contact:.26,end:.67,kind:'shoot'});
  defenderPose=q<.54?r('cover_run',f(.26,.54)):outcome==='miss'?r('block_miss',f(.54,1)):contactPose(q,.54,{lean:35,reverse:true});
  ball=q<.26?hold(77,34):q<.54?fly(hold(77,34),hold(88,34,1.0),f(.26,.54),.65):outcome==='blocked'?fly(hold(88,34,1),hold(82,40),f(.54,.95),.75):fly(hold(88,34,1),hold(105,34,1.6),f(.54,.95),.4);
  ballOwner=q<.26?'actor':'flight';label=outcome==='blocked'?'射门被封，球按既定结果弹开':'封堵者没有碰到射门';break;
 }
 case 'looseBall':{
  const blue=outcome==='blue',meet=q<.5?f(0,.5):1,go=f(.5,.82);
  actor=q<.5?point(hold(47,36),blue?hold(53,34.5):hold(52,35.5),meet):blue?point(hold(53,34.5),hold(58,38),go):point(hold(52,35.5),hold(52.8,35.7),f(.5,.68));
  defender=q<.5?point(hold(61,32),blue?hold(56,32.8):hold(54.5,34),meet):blue?point(hold(56,32.8),hold(55.2,32.5),f(.5,.68)):point(hold(54.5,34),hold(59,30),go);
  actorPose=q<.5?r('second_ball_run',f(0,.5)):r(blue?'forward_run':'mark_run',go);
  defenderPose=q<.5?r('second_ball_run',f(0,.5)):r(blue?'mark_run':'forward_run',go);
  ball=q<.5?hold(54,34):blue?roll(hold(54,34),hold(58.5,38),go):roll(hold(54,34),hold(59.5,30),go);
  ball.z=0;ballOwner=q<.5?'loose':blue?'actor':'defender';label=blue?'蓝方先碰球并带离':'红方先碰球并带离';break;
 }
 case 'aerialReceive':{
  actor=q<.52?point(hold(65,36),hold(63,34),f(0,.52)):outcome==='controlled'?point(hold(63,34),hold(66,34),f(.60,1)):q<.72?hold(63,34):point(hold(63,34),hold(63.7,34.5),f(.72,1));
  actorPose=q<.52?r('receive_run',f(0,.52)):contactPose(q,.52,{lean:outcome==='controlled'?17:8,reverse:true});
  ball=q<.52?fly(hold(49,34,3.2),hold(62.3,34,1.2),f(0,.52),.2):outcome==='controlled'?q<.68?roll(hold(62.3,34),hold(63,34),f(.52,.68)):roll(hold(63,34),hold(66.7,34),f(.68,1)):fly(hold(62.3,34,1.2),hold(74,34),f(.52,.9),.1);
  if(q>=.52&&outcome==='controlled')ball.z=lerp(1.2,0,ease(f(.52,.68)));
  ballOwner=q>=.68&&outcome==='controlled'?'actor':'flight';label=outcome==='controlled'?'身体缓冲后接稳高球':'球从接球者身旁漏过';break;
 }
 case 'header':{
  const attackWins=outcome==='attack',defendWins=outcome==='defend';
  const attackSpot=hold(78.6,32),defendSpot=hold(80.5,36.5);
  actor=q<.39?point(hold(76,32),attackSpot,f(0,.39)):attackSpot;
  defender=q<.39?point(hold(83,38),defendSpot,f(0,.39)):defendSpot;defenderDirection={x:-.8,y:-.3};
  const headPhase=won=>{const at=won?.45:.29;return q<.47?at*f(0,.47):at+(1-at)*f(.47,1);};
  actorPose=r(attackWins?'header_attack':'header_miss',headPhase(attackWins));
  defenderPose=r(defendWins?'header_defend':'header_miss',headPhase(defendWins));
  const contact=attackWins?hold(79.1,32,2.6):defendWins?hold(80.3,36.5,2.6):hold(79.5,34,2.6);
  ball=q<.47?fly(hold(68,contact.y,3.3),contact,f(0,.47),.3):attackWins?fly(contact,hold(104,34,1.3),f(.47,.92),.7):defendWins?fly(contact,hold(60,42,1.2),f(.47,.92),1.2):fly(contact,hold(87,34),f(.47,.92),.1);
  label=outcome==='attack'?'攻方先顶到；攻门结果另算':outcome==='defend'?'守方先顶到并解围':'双方均未碰到高球';break;
 }
 case 'slide':{
  actor=q<.48?hold(55,34):outcome==='miss'?point(hold(55,34),hold(65,34),f(.48,.84)):hold(55,34);
  defender=q<.48?hold(lerp(65,57,f(.12,.48)),34):point(hold(57,34),outcome==='miss'?hold(52,34):hold(54,33.5),f(.48,.73));
  actorPose=r(outcome==='miss'?'forward_run':'mark_run',q);defenderPose=r(outcome==='miss'?'slide_miss':outcome==='loose'?'slide_loose':'slide_win',q);
  slideDefender=q<.20?0:q<.3?ease(f(.20,.3)):q<.71?1:1-ease(f(.71,.92));
  ball=q<.48?hold(56,34):outcome==='win'?roll(hold(56,34),hold(53.3,33.5),f(.48,.79)):outcome==='loose'?roll(hold(56,34),hold(51,28),f(.48,.85)):roll(hold(56,34),hold(66,34),f(.48,.85));
  ball.z=0;ballOwner=q<.48||outcome==='miss'?'actor':outcome==='win'?'defender':'loose';label=outcome==='win'?'滑铲后防守者控制':outcome==='loose'?'球被捅向空格形成松球':'滑铲未触球，原控球者继续';break;
 }
 case 'volley':{
  const hit=outcome==='shot',finish=hit?hold(80,34):hold(78.5,36);
  actor=q<.34?point(hold(82,36),finish,f(0,.34)):hit?point(finish,hold(81.4,34),f(.48,.80)):finish;actorPose=sampleKickMotion(q,{contact:.43,end:.78,kind:'shoot',volley:true});
  const volleyContact=hit?hold(80.75,34,.3):hold(84,34,.7);
  ball=q<.43?fly(hold(66,34,3.2),volleyContact,f(0,.43),.15):hit?fly(volleyContact,hold(105,34,1.2),f(.43,.93),1.2):fly(volleyContact,hold(92,34),f(.43,.9),.15);
  ballOwner='flight';label=hit?'凌空触球后立即射出；结果另算':'凌空摆动落空，球仍按原路飞行';break;
 }
 default:throw Error(`Unknown animation scene: ${action}`);
 }
 // Face the actual incoming ball first, then the already decided exit. The
 // projected torso and head share this track; there is no head-only reversal.
 let actorFacing=1,defenderFacing=-1;
 if(action==='cross')actorFacing=.83;
 if(action==='clearance')defenderFacing=1;
 if(action==='aerialReceive')actorFacing=outcome==='controlled'?turn(q,-1,1,.54,.83):turn(q,-1,1,.72,1);
 if(action==='volley')actorFacing=outcome==='shot'?turn(q,-1,1,.25,.48):turn(q,-1,1,.62,.95);
 if(action==='header'){
  actorFacing=turn(q,-1,1,.36,.61);
  if(outcome==='attack')defenderFacing=turn(q,-1,1,.58,.9);
 }
 if(action==='intercept')defenderFacing=turn(q,-1,1,.61,.87);
 if(action==='block'&&outcome==='miss')defenderFacing=turn(q,-1,1,.59,.88);
 if(action==='looseBall'&&outcome==='red')defenderFacing=turn(q,-1,1,.51,.82);
 if(action==='slide'&&outcome==='miss')defenderFacing=turn(q,-1,1,.73,.98);
 actorPose=face(actorPose,actorFacing,actorFacing,Math.sign(target.y||1));
 if(defender)defenderPose=face(defenderPose,defenderFacing);
 target={x:actorFacing,y:target.y};defenderDirection={x:defenderFacing,y:defenderDirection.y};
 extras=extras.map(person=>{const d=person.direction||{x:-1,y:0},body=d.x/Math.hypot(d.x,d.y);return {...person,pose:face(person.pose,body,body,Math.sign(d.y||1))};});
 const cue={loftPass:[.25,hold(36,34),'pass'],cross:[.25,hold(77,49),'pass'],clearance:[.23,hold(29,34),'shoot'],intercept:[.18,hold(34,34),'pass'],block:[.26,hold(77,34),'shoot'],volley:[.43,hold(80.75,34,.3),'shoot']}[action];
 const kickCue=cue&&(action!=='volley'||outcome==='shot')?sampleKickCue(q,{contact:cue[0],point:cue[1],kind:cue[2]}):null;
 const slideTrail=action==='slide'&&slideDefender>.05?{point:defender,weight:slideDefender}:null;
 return {actor,defender,ball,actorPose,defenderPose,target,defenderDirection,extras,label,ballOwner,slideDefender,slideTrail,kickCue};
}
