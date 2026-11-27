export const PLAYER_SETTING_OPTIONS=Object.freeze({rounds:Object.freeze([80]),coachOrders:Object.freeze(['attack','possession','wing','counter','defend']),focusLane:Object.freeze(['balanced','left','center','right']),formationIndex:Object.freeze([0,1,2,3,4,5,6,7,8,9])});
export const PLAYER_SETTING_DEFAULTS=Object.freeze({rounds:80,coachOrders:Object.freeze(['attack','counter']),focusLane:Object.freeze(['balanced','balanced']),formationIndex:0,autoPlay:true});
export function validatePlayerSetting(key,value){
 if(!Object.hasOwn(PLAYER_SETTING_DEFAULTS,key))throw new TypeError('未知玩家设置: '+key);
 if(key==='autoPlay'){if(typeof value!=='boolean')throw new TypeError('自动播放须为布尔值');return;}
 if(key==='coachOrders'||key==='focusLane'){if(!Array.isArray(value)||value.length!==2||value.some(v=>!PLAYER_SETTING_OPTIONS[key].includes(v)))throw new TypeError(key+': 需提供双方合法选项');return;}
 if(!PLAYER_SETTING_OPTIONS[key].includes(value))throw new TypeError(key+': 非法选项');
}
// The store owns settings; these accessors adapt the historical engine during phase 1.
export function bindPlayerSettings(state,onChange=()=>{}){
 const alias={rounds:'matchRounds',coachOrders:'coachOrders',focusLane:'focusLane',formationIndex:'formationIndex',autoPlay:'autoPlay'},values={},listeners=[onChange];
 const clone=v=>Array.isArray(v)?[...v]:v;
 function notify(key,before,value){if(JSON.stringify(before)!==JSON.stringify(value))for(const fn of listeners)fn({key,before:clone(before),value:clone(value)});}
 function paired(key,value){return new Proxy([...value],{set(target,property,next){if(property==='0'||property==='1'){const before=[...target],test=[...target];test[property]=next;validatePlayerSetting(key,test);target[property]=next;notify(key,before,test);return true;}throw new TypeError('双方设置只允许修改索引0或1');},deleteProperty(){throw new TypeError('不能删除双方设置');},defineProperty(){throw new TypeError('不能重定义双方设置');}});}
 for(const [key,field]of Object.entries(alias)){const value=state[field]??PLAYER_SETTING_DEFAULTS[key];validatePlayerSetting(key,value);values[key]=Array.isArray(value)?paired(key,value):value;Object.defineProperty(state,field,{enumerable:true,configurable:true,get:()=>values[key],set:value=>{validatePlayerSetting(key,value);if(key==='rounds'&&state.phase!=='setup'&&value!==values[key])throw new TypeError('开赛后不能更改回合数');const before=clone(values[key]);values[key]=Array.isArray(value)?paired(key,value):value;notify(key,before,value);}});}
 return {snapshot:()=>Object.fromEntries(Object.keys(alias).map(key=>[key,clone(values[key])])),onChange:fn=>listeners.push(fn)};
}
