// Portable structured data for a saved worker request. Maps can have player
// objects as keys, and those must be the same objects as the roster entries.
export function encodeFixture(root){
 const nodes=[],seen=new Map();
 function ref(v){
  if(v===undefined)return ['undefined'];
  if(typeof v==='number'&&!Number.isFinite(v))return [String(v)];
  if(v===null||typeof v!=='object')return v;
  if(seen.has(v))return [seen.get(v)];
  const i=nodes.length;seen.set(v,i);nodes.push(null);
  if(v instanceof Map)nodes[i]=['map',Array.from(v,([k,x])=>[ref(k),ref(x)])];
  else if(v instanceof Set)nodes[i]=['set',Array.from(v,ref)];
  else if(Array.isArray(v))nodes[i]=['array',v.map(ref)];
  else nodes[i]=['object',Object.entries(v).map(([k,x])=>[k,ref(x)])];
  return [i];
 }
 return {root:ref(root),nodes};
}
export function decodeFixture(data){
 const values=data.nodes.map(([t])=>t==='map'?new Map():t==='set'?new Set():t==='array'?[]:{});
 const value=x=>!Array.isArray(x)?x:typeof x[0]==='number'?values[x[0]]:x[0]==='undefined'?undefined:Number(x[0]);
 data.nodes.forEach(([t,rows],i)=>{
  const target=values[i];
  if(t==='map')for(const [k,v] of rows)target.set(value(k),value(v));
  else if(t==='set')for(const x of rows)target.add(value(x));
  else if(t==='array')for(const x of rows)target.push(value(x));
  else for(const [k,v] of rows)Object.defineProperty(target,k,{value:value(v),enumerable:true,writable:true,configurable:true});
 });
 return value(data.root);
}