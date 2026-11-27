import {WALL_PASS} from './config/wall-pass.default.js';
import {PITCH_CW as CW,PITCH_CH as CH} from './config/pitch.default.js';
const D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),dir=s=>s?-1:1;
export function wallRunProposal(s,start,receiver,findPath){
 const a=s.players.find(p=>p.id===s.actorId);if(!a||a.keeper||!receiver||receiver.keeper)return null;const ds=dir(a.side),enemies=s.players.filter(p=>p.side!==a.side&&!p.keeper&&Math.max(Math.abs(p.x-start.x)/CW,Math.abs(p.y-start.y)/CH)<=2.01&&ds*(p.x-start.x)>=-CW*.15).sort((a,b)=>D(a,start)-D(b,start)),options=[];
 for(const d of enemies.slice(0,2))for(const sign of [-1,1]){
  const target={x:d.x+ds*CW,y:d.y+sign*CH};if(target.x<=0||target.x>=116.052631578947||target.y<=0||target.y>=80.3636363636364||D(receiver,target)>WALL_PASS.maxReceiverDistance||ds*(target.x-start.x)<CW*WALL_PASS.minimumRunProgress)continue;
  const path=findPath(start,target,s.players,{side:a.side,maxSteps:WALL_PASS.normalRunSteps});if(path)options.push({target,defenderId:d.id,defenderFrom:{x:d.x,y:d.y},score:D(receiver,target)+path.length});
 }return options.sort((a,b)=>a.score-b.score)[0]||null;
}
export function wallReturnValue(s,actor,receiver,target,hits=[]){
 const pair=s.pair;if(!pair||actor.keeper||receiver.keeper||pair.aId!==receiver.id||pair.bId!==actor.id||hits.length||!pair.sourcePoint||!pair.defenderFrom)return 0;const ds=dir(actor.side),net=ds*(target.x-pair.sourcePoint.x),currentDefender=s.players.find(p=>p.id===pair.defenderId)||pair.defenderFrom,bypass=ds*(target.x-currentDefender.x),distance=D(actor,target);
 return net>=CW*WALL_PASS.minimumRunProgress&&bypass>=CW*WALL_PASS.minimumBypass&&distance<=WALL_PASS.maxReceiverDistance?WALL_PASS.usefulReturnBonus:0;
}
