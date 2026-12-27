import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
import {TACTICAL_POLICY} from './config/tactical-policy.default.js';
import {COACHING_DEFAULTS,COACHING_NUMBERS} from './config/coaching.default.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const FIVE_TIER_OBEDIENCE=Object.freeze({'-2':.15,'-1':.35,'0':.55,'1':.75,'2':.92});
export function coachResponse({settings=COACHING_DEFAULTS,side=0,order='attack',focus='balanced',roll=.5,personal=0,prestige=null,hasPersona=false,disciplineBonus=0}={}){
 const familiarity=settings.familiarity[side],discipline=settings.discipline[side],baseImpl=COACHING_NUMBERS.familiarity[familiarity];
 const baseTier=clamp(Math.round(Number(personal)||0),-2,2);
 // Career prestige is measured in tenths. It replaces the manual discipline setting.
 const obeyTier=clamp(baseTier+(prestige==null?0:(prestige-30)/50),-2,2);
 const lo=Math.floor(obeyTier),hi=Math.ceil(obeyTier);
 const chance=FIVE_TIER_OBEDIENCE[lo]+(obeyTier-lo)*(FIVE_TIER_OBEDIENCE[hi]-FIVE_TIER_OBEDIENCE[lo]);
 const teamShift=(COACHING_NUMBERS.discipline[discipline]-.6)*.45;
 const baseProb=prestige!=null?chance:hasPersona
  ?clamp((FIVE_TIER_OBEDIENCE[String(obeyTier)]??.55)+teamShift,.03,.98)
  :clamp(COACHING_NUMBERS.discipline[discipline]+.15*personal,.02,.98);
 const probability=clamp(baseProb+(Number(disciplineBonus)||0),.02,.98);
 const heard=roll<probability;
 const implementation=hasPersona&&baseImpl>0?clamp(baseImpl+Math.max(0,baseTier)*.12,0,1):baseImpl;
 return {order,focus,familiarity,discipline,personalDisciplineTier:obeyTier,probability,roll,heard,implementation,strength:heard?implementation:0,unit:'one response per player per action slot',personalObedienceUsed:true};
}
export function preferenceMultiplier(value,config){
 const v=clamp(value||0,-2,2),lo=Math.floor(v),hi=Math.ceil(v),table=config.preferenceMultipliers;
 return table[lo]+(table[hi]-table[lo])*(v-lo);
}
export function relativeLane(point,side){const lane=point.y<80.3636363636364/3?'left':point.y>160.727272727273/3?'right':'center';return side===0?lane:lane==='left'?'right':lane==='right'?'left':'center';}
export function laneInfluence(player,target,response,config,fit=1){
 const lane=relativeLane(target,player.side),personal=preferenceMultiplier(player.preferences?.[lane]||0,config);
 if(response.focus==='balanced')return {lane,personal,coach:1,alignment:0,approachMetres:0,multiplier:personal};
 const lateral=p=>player.side===0?p.y:80.3636363636364-p.y,aim=response.focus==='left'?80.3636363636364-TACTICAL_POLICY.deployment.innerLane:response.focus==='right'?TACTICAL_POLICY.deployment.innerLane:40.1818181818182;
 const gain=Number.isFinite(player.y)?Math.max(0,Math.abs(lateral(player)-aim)-Math.abs(lateral(target)-aim)):0;
 const alignment=lane===response.focus?1:Math.min(1,gain/(80.3636363636364/PITCH_ROWS))*TACTICAL_POLICY.laneApproachGain;
 const coach=1+TACTICAL_POLICY.laneGain*(response.strength||0)*fit*alignment;
 return {lane,personal,coach,alignment,approachMetres:gain,multiplier:personal*coach};
}
