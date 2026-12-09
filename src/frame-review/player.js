import {decodeFixture} from './fixture.js';
import {restore} from '../game/routines/snapshot.js';
import {unpackPlaybackTransfer} from '../game/presentation/continuous-transfer.js';

const notify=(status,details={})=>parent.postMessage({kind:'frame-review',status,...details},location.origin);
try{
 const key=new URLSearchParams(location.search).get('clip');
 if(!/^[a-z_]+$/.test(key||''))throw Error('片段名称无效');
 const suffix=location.pathname.includes('/reference/')?'.json.gz':'.preview.json.gz';
 const response=await fetch(new URL('./fixtures/'+key+suffix,import.meta.url));
 if(!response.ok)throw Error('片段下载失败');
 const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
 const data=unpackPlaybackTransfer(decodeFixture(await new Response(stream).json()));
 const {game}=await import(document.querySelector('script[src*="main.js"]').src);
 restore(game,data.source);game.v453SyncConfiguration();game.importRoutineRuntime(data.routineState);
 const state=game.state,first=state.event,start=state.actionHistory.length;
 // Both independent players receive the seed sent by the original match.
 // The initial screen contains the same baked ball, contacts and player routes.
 let nextSeed=data.seed;
 const post=Worker.prototype.postMessage;
 Worker.prototype.postMessage=function(message,...args){
  if(message?.source){message={...message,seed:nextSeed};nextSeed=(Math.imul(nextSeed,1664525)+1013904223)>>>0;}
  return post.call(this,message,...args);
 };
 game.render();
 const plan={round:state.round,event:start+1,type:first.type,outcome:first.result.outcome,actor:first.actor.num,target:first.result.landing,contact:first.contact?.time??null};
 window.reviewCheck={plan,startedAt:performance.now()};notify('playing',{plan});
 const deadline=performance.now()+18000;
 function observe(){
  if(state.runtimeFailure){window.reviewFrozen=true;notify('error',{message:'片段运行出错'});return;}
  // Show this action and its handoff. Finish before discarding its evidence.
  if(state.actionHistory.length>=start+2||state.phase==='end'||performance.now()>deadline){
   window.reviewFrozen=true;
   const record=state.actionHistory[start];
   const result=record&&{action:record.action,outcome:record.result?.outcome,landing:record.result?.landing};
   window.reviewCheck.result=result;notify('ended',{result});return;
  }
  requestAnimationFrame(observe);
 }
 requestAnimationFrame(observe);
}catch(error){window.reviewFrozen=true;notify('error',{message:String(error.message||error)});}
