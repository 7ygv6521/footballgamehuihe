// A formation assigns a role, not an action. These small biases are mixed with
// the player's persistent preferences only when the player hears the coach.
import {projectAxes,roleAxes} from '../data/preferences.js';
const PROFILES={
 keeper:{title:'门将',withBall:'控制后寻找出球点；受压优先开大脚',withoutBall:'守门、处理禁区来球',bias:{}},
 centerBack:{title:'中卫',withBall:'短传组织；门前危险时解围',withoutBall:'盯住前锋、保护身后、封射门线',bias:{pass:1,cover:1,forwardRun:-1,dribble:-1}},
 fullBack:{title:'边后卫',withBall:'沿边路出球，空间合适再推进',withoutBall:'盯边路接应者，内收保护中卫',bias:{width:1,pass:.5,support:.5,cover:1,forwardRun:.5}},
 outerBack:{title:'五后卫边后卫',withBall:'边路接应，得到保护时前插传中',withoutBall:'盯边路、回撤组成五人防线',bias:{width:1,pass:.5,support:.5,cover:1,forwardRun:1}},
 wingBack:{title:'翼卫',withBall:'沿边线推进并寻找传中',withoutBall:'回到边路防线，协防中路',bias:{width:1,carry:.5,pass:.5,forwardRun:1,support:1,cover:.5}},
 holdingMid:{title:'后腰',withBall:'接后卫短传，转移或直塞',withoutBall:'保护中路，拦截对手向前的线路',bias:{pass:1,support:1,cover:1,shoot:-.5,forwardRun:-.5}},
 centralMid:{title:'中场',withBall:'接应传球，合适时向前输送',withoutBall:'在两线间补位和施压',bias:{pass:1,support:1,forwardRun:.5,press:.5,cover:.5}},
 wideMid:{title:'边前卫',withBall:'拉宽接球，下底或回传组织',withoutBall:'协防边路，保留反击出口',bias:{width:1,pass:1,support:1,forwardRun:.5,cover:.5}},
 attackingMid:{title:'前腰',withBall:'在中路接球，直塞或寻找射门窗口',withoutBall:'前场接应，适度施压',bias:{pass:1,support:1,dribble:.5,shoot:.5,forwardRun:.5}},
 insideMid:{title:'边攻击中场',withBall:'进入肋部接球，直塞、内切或射门',withoutBall:'向前接应，回收时保护边路',bias:{pass:1,support:.5,dribble:.5,shoot:.5,forwardRun:1,width:.5}},
 winger:{title:'边锋',withBall:'边路带球突破，传中或内切',withoutBall:'拉开宽度，冲刺接应',bias:{width:1,carry:1,dribble:1,forwardRun:1,shoot:.5}},
 striker:{title:'前锋',withBall:'接球攻门，也可突破或做球',withoutBall:'跑向防线身后，争取射门点',bias:{shoot:1,forwardRun:1,dribble:.5,support:.5,cover:-.5}},
 linkingStriker:{title:'回接前锋',withBall:'回接做球，转身突破或直接攻门',withoutBall:'与另一前锋错位跑动',bias:{shoot:.5,pass:1,support:1,forwardRun:.5,dribble:.5}},
 loneCounterStriker:{title:'反击单前锋',withBall:'接长球后护住球、分给插上的队友或射门',withoutBall:'留在前场作为反击出口',bias:{shoot:.5,pass:.5,protect:.5,forwardRun:1,support:.5,cover:-1}},
};
const clone=entry=>({title:entry.title,withBall:entry.withBall,withoutBall:entry.withoutBall,bias:roleAxes(entry.bias)});
export function positionInstructionFor(preset,slot){
 const role=preset.roles[slot],backs=Number(preset.name.split('-')[0]),front=Number(preset.name.split('-').at(-1));
 if(slot===0)return clone(PROFILES.keeper);
 if(/中卫/.test(role))return clone(PROFILES.centerBack);
 if(/翼卫/.test(role))return clone(PROFILES.wingBack);
 if(/后卫/.test(role))return clone(backs===5&&(slot===1||slot===backs)?PROFILES.outerBack:PROFILES.fullBack);
 if(/后腰/.test(role))return clone(PROFILES.holdingMid);
 if(/攻击中场/.test(role))return clone(PROFILES.insideMid);
 if(/前腰/.test(role))return clone(PROFILES.attackingMid);
 if(/边锋/.test(role))return clone(PROFILES.winger);
 if(/锋/.test(role))return clone(preset.name==='5-4-1'?PROFILES.loneCounterStriker:front===2&&slot===10?PROFILES.linkingStriker:PROFILES.striker);
 if(/前卫/.test(role))return clone(PROFILES.wideMid);
 return clone(PROFILES.centralMid);
}

// Team-level tactical targets: only applied when a player hears the coach (governed by personal Discipline).
// Individual positions no longer force-overwrite personal preferences ("拒绝工具人化").
export const TEAM_ORDER_PREFERENCE_TARGETS=Object.freeze({
 attack:Object.freeze({xRun:1.5,xDefense:1.8,xRisk:.8,xFinish:.6}),
 possession:Object.freeze({xBall:-1.7,xRisk:-.9,xFinish:-1.3,xRun:-1.1,xDefense:-.4}),
 defend:Object.freeze({xRun:-1.9,xDefense:-1.7,xRisk:-1.5,xBall:-1,xFinish:-.6}),
 wing:Object.freeze({xWidth:1.9,xFinish:-1.1,xRun:1}),
 counter:Object.freeze({xRun:1.7,xRisk:1.2,xDefense:-.9}),
});

export function blendPositionPreferences(personal,instruction,{heard=false,strength=0,order=null,hasPersona=false}={}){
 const result={...(personal||{})};
 if(!heard||!strength)return projectAxes(result);
 // Synthetic test fixtures without persona metadata keep neutral preferences untouched.
 if(!hasPersona){
  const response=Math.max(0,Math.min(1,strength))*.85;
  for(const [key,bias]of Object.entries(instruction?.bias||{}))result[key]=Math.max(-2,Math.min(2,(result[key]||0)+bias*response));
  return projectAxes(result);
 }
 const targets=TEAM_ORDER_PREFERENCE_TARGETS[order];
 if(!targets)return projectAxes(result);
 const xObey=Math.max(-2,Math.min(2,Number(result.xObey)||0));
 const obeyShare=Math.max(.22,Math.min(.78,strength*(.52+.12*xObey)));
 for(const [key,targetVal]of Object.entries(targets)){
  const cur=Number(result[key])||0;
  result[key]=Math.max(-2,Math.min(2,cur+(targetVal-cur)*obeyShare));
 }
 return projectAxes(result);
}
