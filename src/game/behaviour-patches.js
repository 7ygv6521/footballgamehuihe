import {inGridPenaltyArea} from './pitch-zones.js';
import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
// Observable scene patches. No player ability, stamina, animation time or movement budget.
import {tacticalPressure} from './decision/pressure.js';
export const PATCH_LEVELS={always:1,veryLikely:.96,likely:.85};
export const PATCH_DEFINITIONS=[
 {id:1,key:'boxClearance',name:'本方禁区受压解围',level:'always',scope:'控球',condition:'本方5×3禁区，正面或侧面邻格有本回合可主动抢断的对方外场球员',action:'尝试大脚解围'},
 {id:2,key:'boxFinish',name:'禁区单刀优先射门',level:'veryLikely',scope:'控球',condition:'对方禁区、正面射门窗口开放、没有外场球员封住球门通道',action:'射门；极小角度不触发'},
 {id:5,key:'avoidLongBackpass',name:'前场避免无收益长回传',level:'veryLikely',scope:'控球',condition:'前场有后退超过两格的传球候选，未获得解压、新出口、转移或领先控局收益',action:'选择其他进攻行动'},
 {id:6,key:'openShotDirection',name:'换到开放射门方向',level:'veryLikely',scope:'控球',condition:'本次准备射门的方向被封，另有无封堵的射门方向',action:'换方向射门'},
 {id:7,key:'loftOverBlock',name:'高球越过地面封线',level:'likely',scope:'控球',condition:'本次准备地面传球的线路被封，同一接应者有合法且落点可用的高球候选',action:'使用高球'},
 {id:8,key:'pressureSupport',name:'受压时提供短接应',level:'veryLikely',scope:'无球',condition:'持球者受压，21米内没有清晰短出口，附近有可承担接应的队友',action:'一名队友选择短接应；不保证本槽跑到'},
 {id:9,key:'crossReception',name:'下底时进入禁区接应',level:'likely',scope:'无球',condition:'边路下底/传中意图，禁区内接应不足',action:'一名队友前插到合法禁区接应区域'},
 {id:10,key:'keepLastCover',name:'保留唯一后场保护',level:'veryLikely',scope:'无球',condition:'进攻时前插会放弃唯一实际盯人或中央保护，尚无人实际替代',action:'排除这次离位候选，保留保护'},
 {id:11,key:'emergencyBlock',name:'即将射门优先封堵',level:'veryLikely',scope:'封堵',condition:'真实射门触球事件，防守外场队员具备八邻格、高度等合法封堵资格',action:'参与本次封堵；不改变成功率、不赠移动'},
 {id:12,key:'secondCover',name:'已有施压者时优先协防',level:'veryLikely',scope:'无球',condition:'已有本方球员承担接近/施压，另一名球员重复接近没有明显收益',action:'选择协防、盯人或保护线路，保留既定合法接触规则'},
 {id:13,key:'transitionForward',name:'夺回球权后向前发展',level:'likely',scope:'控球',condition:'上次实际控制者属对方、本次刚夺回，存在清晰向前传球或带球候选',action:'向前传球或带球'},
 {id:14,key:'lateForward',name:'末段落后向前发展',level:'veryLikely',scope:'控球/无球',condition:'最后10%计分回合落后且存在向前发展机会',action:'更多向前传球/带球和前插，不直接增加射门'}
];
export function patchDefaults(){return Object.fromEntries(PATCH_DEFINITIONS.map(d=>[d.key,{enabled:[true,true],level:[d.level,d.level]}]));}
export function patchDecision(config,key,side,roll){const rule=config.behaviourRules?.[key],enabled=rule?.enabled?.[side]===true,level=rule?.level?.[side],probability=PATCH_LEVELS[level]??0;return {rule:key,side,enabled,level,probability,roll,selected:enabled&&roll<probability,abilityUsed:false};}
export function partitionPatch({key,side,preferred,others,original,roll,targetRoll,config,evidence={}}){
 if(!preferred.length)return null;const row=patchDecision(config,key,side,roll);if(!row.enabled)return null;
 if(!row.selected)return {selected:original?{...original}:null,probabilities:null,decision:{...row,applicable:true,forced:false,keptBase:true,preferredCount:preferred.length,otherCount:others.length,pool:[],targetRoll,evidence,reason:'补丁未命中，保留原始决策'}};
 const total=preferred.reduce((n,a)=>n+(a.weight??1),0);let draw=targetRoll*total,selected=preferred.at(-1);for(const a of preferred){draw-=a.weight??1;if(draw<0){selected=a;break;}}
 const pool=preferred.map(a=>({id:a.id,category:a.category,weight:a.weight??1,conditionalProbability:total?(a.weight??1)/total:0}));
 return {selected:{...selected},probabilities:null,decision:{...row,applicable:true,forced:true,keptBase:false,preferredCount:preferred.length,otherCount:others.length,onlyLegalPreferred:!others.length,pool,targetRoll,evidence,reason:'仅在基础动作不满足场景要求时纠正；目标沿用原随机数'}};
}
export function choosePossessionPatch({built,selected,config,draws}){
 const {actor,scene:s,start,shotScene,zone,pressure}=built,all=built.candidates,side=actor.side,dir=side===0?1:-1,c=p=>({x:Math.floor(p.x/PITCH_CW),y:Math.floor(p.y/(80.3636363636364/PITCH_ROWS))}),neighbour=(a,b)=>Math.max(Math.abs(c(a).x-c(b).x),Math.abs(c(a).y-c(b).y))<=1;
 const opponents=s.players.filter(p=>p.side!==side&&!p.keeper),front=a=>dir*(a.target.x-start.x)>3.5,passSafe=a=>a.type==='pass'&&!a.clearanceKind&&(a.passRisk?.risk??Infinity)<.65&&(a.pressure??0)<=1&&(a.passRisk?.outlet.hasExit??((a.passRisk?.outlet.openExits||0)>0||a.passRisk?.outlet.directShot)),usable=a=>passSafe(a)||a.type==='carry'&&a.category!=='protect'&&front(a)&&(a.keeperEncounter||0)===0&&(a.routeRisk||0)<.65;
 const ownBox=inGridPenaltyArea(side,start),oppBox=inGridPenaltyArea(1-side,start),late=s.round/s.totalRounds>=config.lateFraction;
 const isBadBack=a=>a.type==='pass'&&!a.clearanceKind&&(a.backpass?.retreatMetres??0)>14&&!(a.backpass?.reasons||[]).length&&!(late&&s.score[side]>s.score[1-side])&&!a.oneOnOneChoice?.benefits?.length;
 const rules=[
 ['boxClearance',selected.clearanceKind!=='long'&&ownBox&&tacticalPressure(start,opponents.filter(p=>p.activeTackleAvailable!==false),side).count>0&&!(actor.keeper&&built.safeKeeperOutletIds?.length),a=>a.clearanceKind==='long'],
 ['boxFinish',!(selected.type==='shoot'&&!selected.blockers?.length)&&oppBox&&shotScene.oneOnOne&&(shotScene.centralWindow||Math.abs(start.y-40.1818181818182)>3.66)&&Math.abs(start.y-40.1818181818182)<=80.3636363636364/PITCH_ROWS+.01,a=>a.type==='shoot'&&!a.blockers.length],
 ['openShotDirection',selected.type==='shoot'&&selected.blockers?.length&&all.some(a=>a.type==='shoot'&&!a.blockers.length),a=>a.type==='shoot'&&!a.blockers.length],
 ['loftOverBlock',selected.type==='pass'&&!selected.loft&&selected.blockers?.length&&all.some(a=>a.type==='pass'&&a.loft&&a.receiverId===selected.receiverId&&(a.pressure??0)<=1&&(a.passRisk?.risk??0)<.65),a=>a.type==='pass'&&a.loft&&a.receiverId===selected.receiverId&&(a.pressure??0)<=1&&(a.passRisk?.risk??0)<.65],
 ['transitionForward',selected.type!=='shoot'&&!(usable(selected)&&front(selected))&&s.justWonPossession===true&&all.some(a=>usable(a)&&front(a)),a=>usable(a)&&front(a)],
 ['lateForward',selected.type!=='shoot'&&!(usable(selected)&&front(selected))&&late&&s.score[side]<s.score[1-side]&&all.some(a=>usable(a)&&front(a)),a=>usable(a)&&front(a)],
 ['avoidLongBackpass',zone==='front'&&isBadBack(selected),a=>!isBadBack(a)],
 ];
 for(const[key,condition,preferred]of rules){if(!condition)continue;const row=partitionPatch({key,side,preferred:all.filter(preferred),others:all.filter(a=>!preferred(a)),original:selected,roll:draws.behaviour??.5,targetRoll:draws.target??.5,config,evidence:{pressure,zone,ownBox,oppBox,oneOnOne:shotScene.oneOnOne,late,justWonPossession:!!s.justWonPossession}});if(row)return row;}
 return null;
}
