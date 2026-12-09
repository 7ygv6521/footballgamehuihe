// Match settlement owns the ball, possession, keeper path and contact clock.
import {KEEPER_SAVE_SPEED} from '../config/keeper-save-speed.js';
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>{const q=clamp(x);return q*q*(3-2*q);};
export function keeperContactMode(e,keeper,insideBox){
 if(!e||e.side===keeper.side||e.v434Preparation||!e.ballFlight)return null;
 const r=e.result,shot=e.type==='shoot'&&r.outcome==='saved';
 const claim=e.type==='pass'&&insideBox&&r.intercepter===keeper&&e.motion.owner===keeper;
 const block=e.type==='pass'&&insideBox&&r.passInterceptDeflected&&e.v444LongPassBlocker===keeper;
 if(!shot&&!claim&&!block)return null;
 if(claim||shot&&r.caught)return 'save';
 const hit=r.impactPoint||e.ballFlight.end;
 const z=hit.z??e.ballFlight.end.z??0;
 const distance=r.landing?Math.hypot(r.landing.x-hit.x,r.landing.y-hit.y):0;
 return z>=1.35&&distance>=4?'fist':'punch';
}
export function liveDive({mode,time,release,impact,end,origin,pivot,contact,live,r,facing}){
 const caught=mode==='save',single=!caught,after=time>=impact;
 const lateral=contact.x-origin.x,side=Math.abs(lateral)>r*.45?Math.sign(lateral):facing;
 const span=Math.max(.002,impact-release);
 const flight=clamp((time-release)/span);
 const approach=ease(1-Math.pow(1-flight,KEEPER_SAVE_SPEED));
 const gather=ease((time-impact)/Math.max(.08,end-impact));
 const recover=caught?gather:ease((time-impact)/Math.max(.08,Math.min(.52,end-impact)));
 const distant=clamp((Math.abs(lateral)/r-.65)/3.8);
 const angle=side*(8+(mode==='fist'?38:63)*distant)*approach*(1-recover);
 const theta=angle*Math.PI/180;
 // The last flight frames use the visible ball at the actual contact time.
 const lock=ease((time-impact+Math.min(.065,span*.25))/Math.max(.001,Math.min(.065,span*.25)));
 const aim=after&&single?contact:{x:contact.x+(live.x-contact.x)*lock,y:contact.y+(live.y-contact.y)*lock};
 const bodyWeight=approach*(1-recover);
 const shoulderX=Math.sin(theta)*1.68+(single?side*.66*Math.cos(theta):0);
 const shoulderY=-Math.cos(theta)*1.68+(single?side*.66*Math.sin(theta):0);
 const aimX=aim.x-r*(shoulderX+(single?side*1.22:0));
 const aimY=aim.y-r*(shoulderY+(mode==='fist'?-.75:.12));
 const dx=aimX-pivot.x,dy=aimY-pivot.y;
 // Root already follows the settled path. This is only the final push or spring.
 const budget=r*Math.min(5.0,span*18*KEEPER_SAVE_SPEED);
 const weight=bodyWeight*Math.min(1,budget/Math.max(.0001,Math.hypot(dx,dy)));
 const armStart=mode==='fist'?.62:.44;
 const reach=ease(((time-release)/span-armStart)/(1-armStart))*(caught?1:1-recover);
 return {mode,angle,x:dx*weight,y:dy*weight,motion:{target:aim,lead:side,reach}};
}
