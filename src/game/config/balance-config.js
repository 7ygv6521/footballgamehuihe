import {BALANCE_DEFAULTS,BALANCE_VERSION} from './balance.default.js';
import {BALANCE_SCHEMA} from './balance-schema.js';
export {BALANCE_VERSION};
export function deepFreeze(value){if(value&&typeof value==='object'){for(const child of Object.values(value))deepFreeze(child);Object.freeze(value);}return value;}
function copy(value){return JSON.parse(JSON.stringify(value));}
export function validateBalanceConfig(config){
 const errors=[];
 function visit(reference,value,path=''){
  if(typeof reference==='number'){const rule=BALANCE_SCHEMA[path];if(typeof value!=='number'||!Number.isFinite(value))errors.push(path+': 必须是有限数值');else if(value<rule.min||value>rule.max)errors.push(path+': 超出合法范围 '+rule.min+'–'+rule.max);return;}
  if(!value||typeof value!=='object'||Array.isArray(value)){errors.push(path+': 必须是参数对象');return;}
  for(const key of Object.keys(value))if(!Object.hasOwn(reference,key))errors.push((path?path+'.':'')+key+': 未知参数');
  for(const key of Object.keys(reference))visit(reference[key],value[key],path?path+'.'+key:key);
  if(typeof value.min==='number'&&typeof value.max==='number'&&value.min>value.max)errors.push(path+': min 不得大于 max');
  if(Object.values(reference).every(x=>typeof x==='number')&&(path.endsWith('Weights')||path.includes('.weights.'))&&Math.abs(Object.values(value).reduce((a,b)=>a+b,0)-1)>1e-9)errors.push(path+': 能力权重之和必须为1');
 }
 visit(BALANCE_DEFAULTS,config);
 if(config?.tackle?.minProbability>config?.tackle?.maxProbability)errors.push('tackle: 最小概率大于最大概率');
 if(config?.ability?.movement?.minChance>config?.ability?.movement?.maxChance)errors.push('ability.movement: 最小概率大于最大概率');
 if(config?.shooting?.location?.minOnTarget>config?.shooting?.location?.maxOnTarget)errors.push('shooting.location: 射正概率上下限颠倒');
 if(config?.shotAim?.highMin>config?.shotAim?.highMax)errors.push('shotAim: 打高概率上下限颠倒');
 const d=config?.deflection;if(d&&(!(d.backShare<d.lateralUpper)||Math.abs(d.lateralUpper-d.backShare-d.lateralShare)>1e-9||Math.abs(1-d.lateralUpper-d.glancingShare)>1e-9))errors.push('deflection: 反弹区间与占比不一致');
 if(config?.fatigue?.minStamina>config?.fatigue?.maxStamina)errors.push('fatigue: 体力上下限颠倒');
 return {valid:errors.length===0,errors};
}
export function createBalanceConfig(overrides={}){
 const config=copy(BALANCE_DEFAULTS);
 function merge(target,patch,path=''){if(!patch||typeof patch!=='object'||Array.isArray(patch))throw new TypeError(path+': 参数覆盖必须是对象');for(const [key,value]of Object.entries(patch)){if(!Object.hasOwn(target,key))throw new TypeError(path+'.'+key+': 未知参数');if(target[key]&&typeof target[key]==='object')merge(target[key],value,path?path+'.'+key:key);else target[key]=value;}}
 merge(config,overrides);const result=validateBalanceConfig(config);if(!result.valid)throw new TypeError(result.errors.join('; '));return deepFreeze(config);
}
// Stable content identity for diagnostics, not a cryptographic integrity claim.
export function balanceFingerprint(config){let h=2166136261;for(const c of JSON.stringify(config)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return 'fnv1a32:'+ (h>>>0).toString(16).padStart(8,'0');}
deepFreeze(BALANCE_DEFAULTS);
export const BALANCE=createBalanceConfig();
