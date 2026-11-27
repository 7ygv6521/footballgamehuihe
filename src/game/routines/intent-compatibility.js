import {PITCH_CW} from '../config/pitch.default.js';
const dir=s=>s===0?1:-1;
export function protectQuickAttack({order,response,selection,side}){
 const action=selection?.selected,progress=action?.target&&selection?.actorPoint?dir(side)*(action.target.x-selection.actorPoint.x):action?.progress;
 return order==='attack'&&response?.heard&&response.strength>0&&action?.type==='pass'&&!action.clearanceKind&&(progress??0)>=PITCH_CW;
}
export function quickAttackCompatible({active,candidate,preview,start,side}){
 if(!active)return {allowed:true,reason:'no-quick-forward-intent'};
 if(preview.terminal?.actualShot||preview.steps?.some(s=>s.action==='shoot'&&(s.actualShot??s.aerial?.actualShot)!==false))return {allowed:true,reason:'creates-actual-finishing-action'};
 const last=preview.steps?.at(-1),landing=last?.landing||candidate.step?.target;
 const progress=landing?dir(side)*(landing.x-start.x):-Infinity;
 return {allowed:progress>=PITCH_CW*.5,reason:progress>=PITCH_CW*.5?'preserves-forward-purpose':'lateral-special-would-delay-forward-intent',progress};
}
