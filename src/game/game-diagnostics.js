export function createDiagnostics(options={}){
// Memory diagnostics; included in project records. No game random draws.
const limits={errors:30,events:120,frames:12};
const data={sessionId:globalThis.crypto?.randomUUID?.()||`local-${Date.now().toString(36)}`,startedAt:new Date().toISOString(),errors:[],events:[],frames:[],dropped:{errors:0,events:0,frames:0}};
let version='v3.3-legacy-entry',context=()=>({}),failureSaver=()=>{};
const copy=value=>JSON.parse(JSON.stringify(value));
const clean=text=>String(text||'').replace(/([?&](?:token|bearer|authorization|sig|key)=)[^&#\s]+/gi,'$1[redacted]').slice(0,5000);
function append(kind,value){const list=data[kind];list.push(copy(value));if(list.length>limits[kind]){list.shift();data.dropped[kind]++;}}
function current(){try{return copy(context());}catch{return {contextUnavailable:true};}}
function record(kind,details={}){append('events',{at:new Date().toISOString(),kind,context:current(),details});}
function error(err,kind='runtime-error'){append('errors',{at:new Date().toISOString(),kind,message:clean(err?.message||err),stack:clean(err?.stack),context:current()});}
function environment(){return {userAgent:globalThis.navigator?.userAgent||'unknown',viewport:{width:globalThis.innerWidth||0,height:globalThis.innerHeight||0,dpr:globalThis.devicePixelRatio||1},visibility:globalThis.document?.visibilityState||'unknown',online:globalThis.navigator?.onLine??null,protocol:globalThis.location?.protocol||'unknown'};}
const diagnostics={
 reset(){data.sessionId=crypto.randomUUID();data.startedAt=new Date().toISOString();data.errors=[];data.events=[];data.frames=[];data.dropped={errors:0,events:0,frames:0};record('session-ready');},
 configure(options){version=options.version;context=options.getContext||context;record('session-ready');},
 record,error,
 frame(snapshot){append('frames',snapshot);},
 snapshot(){return copy({...data,gameVersion:version,environment:environment(),limits,storage:'bounded live upload buffer; durable match records in cloud'});},
 watchAsset(asset,path){asset.addEventListener?.('error',()=>{error(new Error(`资源加载失败：${path}`),'asset-error');});},
 setFailureSaver(fn){failureSaver=fn;},
 saveFailure(){failureSaver();},
};
if(options.listen!==false){
globalThis.addEventListener?.('error',event=>{if(event.error||event.message)error(event.error||event.message,'uncaught-error');});
globalThis.addEventListener?.('unhandledrejection',event=>error(event.reason,'unhandled-rejection'));
globalThis.addEventListener?.('resize',()=>record('viewport-change',environment().viewport));
globalThis.document?.addEventListener?.('visibilitychange',()=>record('visibility-change',{visibility:document.visibilityState}));

}
return diagnostics;
}
