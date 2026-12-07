import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from './config/pitch.default.js';
import {TACTICAL_POLICY} from './config/tactical-policy.default.js';
import {COACHING_DEFAULTS,COACHING_NUMBERS} from './config/coaching.default.js';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const PERSONAL_DISCIPLINE_CURVE=Object.freeze([0,.08,.15,.24,.35,.50,.62,.74,.84,.92,.97]);
export function coachResponse({settings=COACHING_DEFAULTS,side=0,order='attack',focus='balanced',roll=.5,personal=0,disciplineRating=null}={}){
 const familiarity=settings.familiarity[side],discipline=settings.discipline[side],baseImpl=COACHING_NUMBERS.familiarity[familiarity];
 const hasPersonal=Number.isFinite(disciplineRating);
 const teamShift=(COACHING_NUMBERS.discipline[discipline]-.6)*.45;
 const probability=hasPersonal
  ?clamp(PERSONAL_DISCIPLINE_CURVE[clamp(Math.round(disciplineRating),1,10)]+teamShift,.03,.98)
  :clamp(COACHING_NUMBERS.discipline[discipline]+.15*personal,.02,.98);
 const heard=roll<probability;
 const implementation=hasPersonal&&baseImpl>0?clamp(baseImpl+Math.max(0,disciplineRating-6)*.08,0,1):baseImpl;
 return {order,focus,familiarity,discipline,disciplineRating:hasPersonal?disciplineRating:null,probability,roll,heard,implementation,strength:heard?implementation:0,unit:'one response per player per action slot',personalObedienceUsed:true};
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
