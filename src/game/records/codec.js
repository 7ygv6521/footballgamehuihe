// The browser and Worker use the same bounded, lossless record codec.
export const RECORD_CODEC='gzip-base64-v1';
export const CHUNK_CHARACTERS=3072;
export async function sha256(bytes){return [...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(n=>n.toString(16).padStart(2,'0')).join('');}
export function toBase64(bytes){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s);}
export function fromBase64(s){return Uint8Array.from(atob(s),c=>c.charCodeAt(0));}
async function readBounded(stream,maxBytes){const r=stream.getReader(),parts=[];let size=0;for(;;){const {value,done}=await r.read();if(done)break;size+=value.length;if(size>maxBytes){await r.cancel();throw Error('解压记录超过限制');}parts.push(value);}const all=new Uint8Array(size);let at=0;for(const p of parts){all.set(p,at);at+=p.length;}return all;}
export async function encodeRecord(value){const bytes=new TextEncoder().encode(JSON.stringify(value)),compressed=await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();return {encoding:RECORD_CODEC,data:toBase64(new Uint8Array(compressed)),digest:await sha256(bytes),rawBytes:bytes.length};}
export async function decodeRecord(unit,maxBytes=3000000){if(unit.encoding!==RECORD_CODEC||typeof unit.data!=='string'||unit.data.length>1200000||!/^[A-Za-z0-9+/]*={0,2}$/.test(unit.data))throw Error('记录编码无效');const bytes=await readBounded(new Blob([fromBase64(unit.data)]).stream().pipeThrough(new DecompressionStream('gzip')),maxBytes);if(await sha256(bytes)!==unit.digest)throw Error('记录校验不一致');return JSON.parse(new TextDecoder().decode(bytes));}
export function splitText(text,max=CHUNK_CHARACTERS){const parts=[];let part='',size=0;for(const c of text){const point=c.codePointAt(0),n=point<=0x7f?1:point<=0x7ff?2:point<=0xffff?3:4;if(size+n>max){parts.push(part);part='';size=0;}part+=c;size+=n;}if(part||!parts.length)parts.push(part);return parts;}
