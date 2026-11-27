// Presentation only: close an already settled live action once no scheduled
// runner, ball flight or collection remains visible. No result is recalculated.
export function mayCloseQuietTail(event,lastMotionAt,time){
 if(!event||event.v434Preparation||event.rules?.verdict||event.result?.restart||event.result?.outcome==='goal')return false;
 if(event.type==='shoot'&&event.result?.outcome==='saved'&&event.result?.caught)return false;
 if(event.playbackTerminalCorrections?.size)return false;
 const latest=Math.max(event.impactTime||0,event.motion?.bufferEnd||0,event.v437Collection?.touchAt||0,event.v437Rebound?.end||0,
  event.v437Uncontrolled?.at||0,event.gridPickup?.time||0,
  event.motion?.recoveryDribble?.touches?.at(-1)||0,event.playbackSeam?.ball?.duration||0,
  Math.max(0,...[...(event.playbackSeam?.players?.values()||[])].map(x=>x.duration||0)),
  ...((event.trace?.movements||[]).map(m=>m.arrivalTime||0)));
 return time>=latest+.10&&time-lastMotionAt>=.16&&event.duration-time>.11;
}
