// Presentation only: close an already settled live action once no scheduled
// runner, ball flight or collection remains visible. No result is recalculated.
export function mayCloseQuietTail(event,lastMotionAt,time){
 if(!event||event.v434Preparation||event.rules?.verdict||event.result?.restart||event.result?.outcome==='goal')return false;
 if(event.type==='shoot'&&event.result?.outcome==='saved'&&event.result?.caught)return false;
 if(event.specialMoves?.length)return false;
 if(event.playbackTerminalCorrections?.size){
  let maxRem=0;
  const span=Math.min(.48,event.duration*.42),left=Math.max(0,Math.min(1,(event.duration-time)/Math.max(.05,span)));
  for(const {dx,dy} of event.playbackTerminalCorrections.values())maxRem=Math.max(maxRem,Math.hypot(dx,dy)*left);
  if(maxRem>.42)return false;
 }
 const latest=Math.max(event.impactTime||0,event.motion?.bufferEnd||0,event.v437Collection?.touchAt||0,event.v437Rebound?.end||0,
  event.v437Uncontrolled?.at||0,event.gridPickup?.time||0,
  event.motion?.recoveryDribble?.touches?.at(-1)||0,event.playbackSeam?.ball?.duration||0,
  Math.max(0,...[...(event.playbackSeam?.players?.values()||[])].map(x=>x.duration||0)));
 return time>=latest+.04&&time-lastMotionAt>=.065&&event.duration-time>.06;
}
