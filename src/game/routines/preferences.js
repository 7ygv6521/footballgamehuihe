// Team-wide requests change which legal routine is attempted, never its result.
export const ROUTINE_CHOICES=Object.freeze([
 {id:'CA07',name:'内切射门',hint:'前场边侧持球，内切一格后出现真实射门窗口'},
 {id:'CA03',name:'墙式过人',hint:'身前有防守者，近处队友能够做墙回传'},
 {id:'CA01',name:'边路传中争顶',hint:'边路有人接应，禁区内有争顶者'},
 {id:'CA04',name:'第三人斜插',hint:'回接点与向前跑的第三人均有合法位置'},
]);
const known=new Set(ROUTINE_CHOICES.map(choice=>choice.id));
export function normaliseRoutinePreferences(value){
 return [0,1].map(side=>[...new Set((Array.isArray(value?.[side])?value[side]:[]).filter(id=>known.has(id)))]);
}
export function prefersRoutine(state,side,id){return !!state.routinePreferences?.[side]?.includes(id);}
export function setRoutinePreference(state,side,id,enabled){
 if(![0,1].includes(side)||!known.has(id))throw Error('未知配合偏好');
 const next=normaliseRoutinePreferences(state.routinePreferences),selected=new Set(next[side]);
 if(enabled)selected.add(id);else selected.delete(id);
 next[side]=ROUTINE_CHOICES.map(choice=>choice.id).filter(key=>selected.has(key));
 state.routinePreferences=next;
 state.routinePreferenceChanges??=[];
 state.routinePreferenceChanges.push({round:state.round,slot:state.actionsInRound+1,side,id,enabled:!!enabled,effective:'next unplanned normal action slot'});
 return next;
}
