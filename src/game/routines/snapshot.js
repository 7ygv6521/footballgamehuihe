export const id=p=>p.side+'-'+p.num;
const rosters=new WeakMap();
export function hash(...args){let h=2166136261;for(const c of args.join('|'))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;return h/4294967296;}
export function deepClone(v,seen=new Map()){
 if(v===null||typeof v!=='object')return v;if(seen.has(v))return seen.get(v);
 const out=v instanceof Map?new Map():v instanceof Set?new Set():Array.isArray(v)?[]:{};seen.set(v,out);
 if(v instanceof Map)for(const[k,q]of v)out.set(deepClone(k,seen),deepClone(q,seen));
 else if(v instanceof Set)for(const q of v)out.add(deepClone(q,seen));
 else if(Array.isArray(v)){for(let i=0;i<v.length;i++)if(i in v)out[i]=deepClone(v[i],seen);}
 else for(const k in v)if(Object.hasOwn(v,k))out[k]=deepClone(v[k],seen);return out;
}
export function checkpoint(g,clone=deepClone,omitState=[]){
 const state={...g.state,actionHistory:[]};
 for(const key of omitState)delete state[key];
 return {graph:clone({state,teams:g.teams,benches:g.benches}),history:g.state.actionHistory.slice()};
}
// Restore across native instances while preserving their own player, team and state identities.
export function restore(g,cp,{history=cp.history,preserve=[]}={}){
 const saved=Object.fromEntries(preserve.map(k=>[k,g.state[k]])),a=cp.graph,players=rosters.get(g)||new Map(),roots=[[a.state,g.state],[a.teams,g.teams],[a.benches,g.benches]];
 for(const p of [...g.teams.flat(),...g.benches.flat()])players.set(id(p),p);rosters.set(g,players);
 for(let side=0;side<2;side++)for(const group of ['teams','benches']){roots.push([a[group][side],g[group][side]]);for(const p of a[group][side]){const key=id(p);let original=players.get(key);if(!original){original={};players.set(key,original);}roots.push([p,original]);}}
 const map=new Map(roots),filled=new Set();
 function copy(v){if(v===null||typeof v!=='object')return v;if(map.has(v)){if(filled.has(v))return map.get(v);}else map.set(v,v instanceof Map?new Map():v instanceof Set?new Set():Array.isArray(v)?[]:{});filled.add(v);const out=map.get(v);
  if(v instanceof Map){out.clear();for(const[k,q]of v)out.set(copy(k),copy(q));}else if(v instanceof Set){out.clear();for(const q of v)out.add(copy(q));}else{for(const k of Object.keys(out))if(!(k in v))delete out[k];for(const k in v)if(Object.hasOwn(v,k))out[k]=copy(v[k]);if(Array.isArray(v))out.length=v.length;}return out;
 }
 for(const[v]of roots)copy(v);g.state.actionHistory=history.slice();Object.assign(g.state,saved);
}
