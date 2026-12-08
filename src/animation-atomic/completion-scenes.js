import {controlScanWeight} from './control-scan.js';
import {sampleFootballPose} from '../game/football-actions.js';
import {sampleKickMotion,sampleKickCue} from './kick-motion.js';
import {face,turn} from './facing.js';

// Predetermined review scenes only. The match decides all endpoints and owners.
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp(x);return x*x*(3-2*x);};
const lerp=(a,b,u)=>a+(b-a)*clamp(u);
const at=(a,b,u)=>({x:lerp(a.x,b.x,ease(u)),y:lerp(a.y,b.y,ease(u)),z:lerp(a.z||0,b.z||0,ease(u))});
const fly=(a,b,u,arc=0)=>{const t=clamp(u);return {x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),z:lerp(a.z||0,b.z||0,t)+4*arc*t*(1-t)};};
const f=(q,a,b)=>clamp((q-a)/(b-a));
const beat=(until,atom,ball,people,end)=>({until,atom,ball,people,end});
const p=(x,y,z=0)=>({x,y,z});

export const COMPLETION_SCENES=[
 {id:'19',name:'一脚出球',action:'oneTouch',duration:1.65,description:'来球不完全停稳，接应者只调整重心便直接传出或起脚射门；复用传球／射门的触球姿态。',triggers:{pass:'接应者在本次预置行动中选择不停球直接传球，且来球与出球点相接。',shot:'接应者在本次预置行动中选择不停球直接射门，且来球仍可触及。'},outcomes:[['pass','一脚传出'],['shot','一脚射门']]},
 {id:'20',name:'减速弧线转向',action:'turn',duration:1.75,description:'沿原方向减速、多走半步，以小弧线转过身后朝反方向启动；头与躯干同向连续改变。',triggers:{left:'球员本次预置跑位需从向右变为向左；已有合法的小弧线转向路径。',right:'球员本次预置跑位需从向左变为向右；已有合法的小弧线转向路径。'},outcomes:[['left','向左转身'],['right','向右转身']]},
 {id:'21',name:'顺势领球',action:'leadReceive',duration:1.9,description:'接球缓冲后不原地站住，向已定前方或侧方推球并追上；漏接时球按原路线通过。',triggers:{forward:'来球可控、预置下一落点在身前，接球者选择向前领走。',side:'来球可控、预置下一落点在侧方，接球者选择侧向领走。',miss:'本次接球结果预先确定为停球失败；球不受控地继续运动。'},outcomes:[['forward','向前领走'],['side','侧向领走'],['miss','停球失败']]},
 {id:'22',name:'站立捅球与封线收步',action:'poke',duration:1.45,description:'防守者站立接近，短促伸身触球或收步；夺球、捅松、未触球分别播放，不增加硬直。',triggers:{win:'预置站立抢断成功且抢断者控制球。',loose:'预置站立抢断接触成功，但球弹到无人控制的格子。',miss:'预置逼抢只封住路线或主动抢断失败，防守者未碰到球。'},outcomes:[['win','抢先夺球'],['loose','捅成松球'],['miss','封线后收步']]},
 {id:'23',name:'门将扑救与单拳击出',action:'keeperHands',duration:1.65,description:'门将侧身扑向来球并伸出双臂；单拳分支先扑向球，再在实际接触点击球并收拳，球在接触瞬间改变方向。',triggers:{open:'对方进入射门威胁区域，门将已站到预置防守点，张臂准备。',save:'预置射门被门将扑到；门将双臂向球方向伸出并控制／挡出。',punch:'预置来球被门将拳击；单拳在实际触球点击出，球沿已定路线飞离。'},outcomes:[['open','张臂准备'],['save','双臂扑救'],['punch','单拳击出']]},
 {id:'24',name:'控球抬头观察',action:'controlScan',duration:1.20,description:'球员向前领球，同时抬眼观察，再自然收回视线。',triggers:'普通控球有空间、附近有接应时，与原动作同时播放。',outcomes:[['kept','继续控球']]},
];
const BEATS={
 controlScan:{kept:[beat(.20,'领球','球在脚边','沿原方向移动','进入控球'),beat(.38,'抬头','球继续移动','下颌贴着肩部抬起','看向前场'),beat(.56,'观察','保持控制','短暂维持视线','继续前进'),beat(1,'继续带球','球留在身前','自然收回视线','保持控球')]},
 oneTouch:{pass:[beat(.32,'迎球','来球沿既定线路到脚边','接应者:先看球，再调整重心','接近触球'),beat(.48,'不停球传出','球在触球瞬间改变为预定传球线路','接应者:复用传球触球姿态','球立即离开'),beat(.78,'球飞向队友','球沿预定地面线路滚动','接应者:跟随收势','接近落点'),beat(1,'结束','球到预定接应位置','接应者:站稳','不预设下一动作')],shot:[beat(.32,'迎球','来球沿既定线路到射门脚边','射手:看球并调整重心','接近触球'),beat(.48,'直接起脚','球在触球瞬间改走预定射门线路','射手:复用射门触球姿态','球立即射出'),beat(.78,'射门飞行','球沿预定射门线路飞行','射手:前倾随摆','接近结果'),beat(1,'结束','球到已定射门结果','射手:站稳','射门结果不由动画决定')]},
 turn:{left:[beat(.26,'向右减速','无球','球员:身体朝右跑，逐渐减速','到达转身处'),beat(.45,'多走半步','无球','球员:仍向右跨出半步，头与肩开始共同转向','走出弧线'),beat(.69,'弧线回身','无球','球员:沿地面短弧线转身，头与躯干都朝左','完成转向'),beat(1,'向左启动','无球','球员:沿已定左侧路线加速','到达预置位置')],right:[beat(.26,'向左减速','无球','球员:身体朝左跑，逐渐减速','到达转身处'),beat(.45,'多走半步','无球','球员:仍向左跨出半步，头与肩开始共同转向','走出弧线'),beat(.69,'弧线回身','无球','球员:沿地面短弧线转身，头与躯干都朝右','完成转向'),beat(1,'向右启动','无球','球员:沿已定右侧路线加速','到达预置位置')]},
 leadReceive:{forward:[beat(.37,'迎球','来球滚向接球者','接球者:整个身体朝向来球接近','到达球旁'),beat(.55,'缓冲领出','球从来向转到身体前侧','接球者:触球后沿短弧线转身','球未停死'),beat(.83,'推球追上','球沿已定前方路线滚动','接球者:头身同向，向球跑去','继续控球'),beat(1,'收在身前','球在预定终点脚边','接球者:减速','接球完成')],side:[beat(.37,'迎球','来球滚向接球者','接球者:整个身体朝向来球接近','到达球旁'),beat(.55,'缓冲领出','球沿身体近侧转向侧方','接球者:触球后沿短弧线转向侧方','球未停死'),beat(.83,'侧向追球','球沿已定侧向路线滚动','接球者:头身同向，向侧方跑去','继续控球'),beat(1,'收在身前','球在预定侧方终点脚边','接球者:减速','接球完成')],miss:[beat(.37,'迎球','来球滚向接球者','接球者:头身面向来球接近','准备停球'),beat(.55,'停球失败','球从预定接触点旁继续滚动','接球者:伸身未触及或未停稳','球未受控'),beat(.83,'球滚远','球沿已定漏球线路运动','接球者:停步后再转身回看','没有取得球权'),beat(1,'结束','球到预定漏球位置','接球者:站稳','后续另算')]},
 poke:{win:[beat(.28,'封线接近','球随原控球者移动','防守者:面向球减速靠近','进入触球范围'),beat(.48,'短促触球','防守者先碰到球','防守者:站立前探','球权转移'),beat(.76,'带球离开','球随新控球者移动','防守者:收步并带离；原控球者:停住','脱离接触'),beat(1,'结束','新控球者脚边','双方:站稳','抢断成功')],loose:[beat(.28,'封线接近','球随原控球者移动','防守者:面向球减速靠近','进入触球范围'),beat(.48,'捅球','防守者碰到球','防守者:站立前探','球变松'),beat(.76,'球弹开','球滚向已定空格','双方:收步，不自动控球','松球'),beat(1,'结束','球停在预置无人位置','双方:站稳','后续争抢另算')],miss:[beat(.28,'封线接近','球随原控球者移动','防守者:面向球减速靠近','进入封线位置'),beat(.48,'收步','未碰球','防守者:封住路线，及时收身','原控球者仍控球'),beat(.76,'原人带离','球随原控球者离开','防守者:重心恢复','双方分开'),beat(1,'结束','原控球者脚边','双方:站稳','不附加硬直')]},
 keeperHands:{open:[beat(.30,'站位','球在进攻者身前','门将:看向球，双臂自然打开','准备'),beat(.62,'张臂','球仍由进攻者控制','门将:双臂张开，手端小拳头','扩大防守姿态'),beat(1,'保持','球仍在远处','门将:保持张臂','等候已定射门')],save:[beat(.30,'识别球路','球飞向门将','门将:头转向来球，双臂抬起','准备扑救'),beat(.62,'双臂扑救','球在既定接触点被门将碰到','门将:侧身扑向球，两臂向来球伸出','预置扑救成功'),beat(1,'收球','球被门将控制','门将:双臂收回','保持球权')],punch:[beat(.27,'识别高球','球飞向门将','门将:看球并张臂','准备扑救'),beat(.54,'侧扑迎球','球继续接近预定接触点','门将:侧身跨步扑向球，出拳手蓄势','接近球路'),beat(.70,'单拳击中','球在既定接触点被单拳击中并立即飞离','门将:单臂完全伸出，拳头正好碰球；另一臂平衡','球改走既定解围路线'),beat(1,'收拳落位','球沿已定路线飞离','门将:收拳回到预定格心','不预设下一次球权')]},
};
export const isCompletionAction=action=>Object.hasOwn(BEATS,action);
export const completionBeats=(action,outcome)=>BEATS[action]?.[outcome]||[];
export function sampleCompletionScene(action,seconds,duration,outcome){
 const q=clamp(seconds/duration);let actor=p(55,34),defender=null,ball=null,actorPose=sampleFootballPose('mark_run',0),defenderPose=null,target={x:1,y:0},defenderDirection={x:-1,y:0},ballOwner='flight',label='',kickCue=null,actorGoalkeeper=false,actorHands=null,keeperMotion=null;
 switch(action){
 case 'controlScan':{
  actor=at(p(49,34),p(56,34),q);ball=p(actor.x+.8,actor.y);
  actorPose=face(sampleFootballPose('forward_run',q/3),1);
  actorPose.controlScan=controlScanWeight(seconds-.23);
  ballOwner='actor';label='领球同时观察前场';break;
 }
 case 'oneTouch':{
  const shot=outcome==='shot',contact=p(56,34),end=shot?p(105,34,1.2):p(78,34);
  actor=p(55,34);actorPose=q<.3?sampleFootballPose('receive_run',f(q,0,.3)):sampleKickMotion(q,{contact:.46,end:.82,kind:shot?'shoot':'pass',windup:.16});
  actorPose=face(actorPose,turn(q,.4,1,.37,.64),turn(q,-1,1,.31,.59));ball=q<.46?fly(p(40,34),contact,f(q,0,.46)):fly(contact,end,f(q,.46,.96),shot?1.25:0);
  ballOwner=q<.46?'flight':'flight';kickCue=sampleKickCue(q,{contact:.46,point:contact,kind:shot?'shoot':'pass'});label=shot?'不停球直接起脚射门':'不停球直接传出';break;
 }
 case 'turn':{
  const left=outcome==='left',initial=left?1:-1,finish=-initial,start=p(55-4*initial,34),mid=p(55,34),overshoot=p(55+1.4*initial,34.4),curve=p(55-.7*initial,35.3),end=p(55-10*initial,34);
  actor=q<.26?at(start,mid,f(q,0,.26)):q<.45?at(mid,overshoot,f(q,.26,.45)):q<.69?at(overshoot,curve,f(q,.45,.69)):at(curve,end,f(q,.69,1));
  const body=turn(q,initial,finish,.36,.69),head=turn(q,initial,finish,.32,.65);
  target={x:body,y:q>.30&&q<.72?1:0};actorPose=q<.26?sampleFootballPose('forward_run',f(q,0,.26)/3):q<.69?sampleFootballPose('mark_run',0):sampleFootballPose('forward_run',f(q,.69,1)/3);
  actorPose=face({...actorPose,lean:body*(q<.69?4:10)},body,head,1);label=left?'减速走弧线后向左启动':'减速走弧线后向右启动';break;
 }
 case 'leadReceive':{
  const miss=outcome==='miss',side=outcome==='side',contact=p(55,34),end=side?p(59,27):p(66,34);
  actor=q<.39?at(p(57,36),p(55,34),f(q,0,.39)):q<.55?contact:miss?contact:at(contact,end,f(q,.55,.97));
  actorPose=q<.55?sampleFootballPose('receive_run',f(q,0,.55)):sampleFootballPose(miss?'block_miss':'forward_run',f(q,.55,1)/3);
  const destination=side?.5:1,body=miss?turn(q,-1,1,.72,1):turn(q,-1,destination,.53,.84),head=miss?turn(q,-1,1,.68,.96):turn(q,-1,destination,.50,.81);
  actorPose=face(actorPose,body,head,side?-1:1);target={x:body,y:side?-.5:0};
  ball=q<.52?fly(p(37,34),contact,f(q,0,.52)):miss?fly(contact,p(74,34),f(q,.52,.98)):fly(contact,side?p(59.8,27):p(66.8,34),f(q,.52,.98));ballOwner=miss?'flight':q>=.55?'actor':'flight';label=miss?'停球失败，球继续滚动':side?'接球后向侧方领走':'接球后顺势向前领走';break;
 }
 case 'poke':{
  actor=q<.48?p(54,34):outcome==='miss'?at(p(54,34),p(62,34),f(q,.48,.95)):p(54,34);
  defender=q<.48?at(p(61,34),p(56,34),f(q,.05,.48)):outcome==='win'?at(p(56,34),p(52,38),f(q,.48,.9)):p(56,34);
  actorPose=sampleFootballPose(outcome==='miss'?'forward_run':'mark_run',f(q,.48,1)/3);defenderPose=q<.48?sampleFootballPose('cut_lane_run',f(q,.05,.48)/3):sampleFootballPose(outcome==='miss'?'block_miss':'block_control',f(q,.48,1)/3);
  const defenderFace=outcome==='miss'?turn(q,-1,1,.62,.94):-1;
  actorPose=face(actorPose,1);defenderPose=face(defenderPose,defenderFace);defenderDirection={x:defenderFace,y:0};ball=q<.48?p(55,34):outcome==='win'?fly(p(55,34),p(52.7,38),f(q,.48,.9)):outcome==='loose'?fly(p(55,34),p(49,29),f(q,.48,.88)):fly(p(55,34),p(62.8,34),f(q,.48,.92));
  ballOwner=q<.48||outcome==='miss'?'actor':outcome==='win'?'defender':'loose';label=outcome==='win'?'站立捅球后控制并带离':outcome==='loose'?'短促触球，球弹向空格':'封住路线但未碰球，及时收步';break;
 }
 case 'keeperHands':{
  actorGoalkeeper=true;target={x:-1,y:0};const open=outcome==='open',save=outcome==='save';
  const reach=open?0:ease(f(q,.27,.62))*(1-ease(f(q,.72,.96)));
  actor=p(96-(save?3.3:2.2)*reach,34-(save?1:.7)*reach);
  actorHands=open?'open':save?'save':'punch';actorPose=sampleFootballPose(open?'mark_run':save?'keeper_second_claim':'keeper_release',f(q,.2,.8));
  actorPose=face(actorPose,-1);actorPose.lean=open?0:(save?-32:-24)*reach;
  if(!open)actorPose.lift=(actorPose.lift||0)+(save?.45:.22)*reach;
  ball=open?p(80,34):q<.62?fly(p(76,34,save?1:2.7),p(save?91.8:92.2,34,save?.7:2.2),f(q,0,.62),save?.4:.2):save?at(p(91.8,34,.7),p(95,34),f(q,.62,.85)):fly(p(92.2,34,2.2),p(70,27,3),f(q,.62,.98),2.2);
  keeperMotion=open?null:{mode:save?'save':'punch',target:p(save?91.8:92.2,34,save?.7:2.2),reach,impact:Math.max(0,1-Math.abs(q-.62)/.055)};
  ballOwner=save&&q>.84?'actor':'flight';label=open?'门将张开双臂，等待预定射门':save?'门将双臂扑救并控制':'门将单拳在接触点击球，球即刻飞离';break;
 }
 }
 return {actor,defender,ball,actorPose,defenderPose,target,defenderDirection,ballOwner,label,kickCue,actorGoalkeeper,actorHands,keeperMotion};
}
