import {PITCH,PITCH_CW,PITCH_CH} from '../game/config/pitch.default.js';
import {penaltySpot} from '../game/pitch-zones.js';
export function makeScenario(kind,seed,teams){
 let x=Number(seed)>>>0;const rand=()=>((x=(Math.imul(x,1664525)+1013904223)>>>0)/4294967296),pick=n=>Math.floor(rand()*n),side=pick(2),W=PITCH.width,H=PITCH.height;let point;
 switch(kind){case 'kickoff':point={x:W/2,y:H/2};break;case 'goal_kick':point={x:side===0?3.5:W-3.5,y:H/2+(pick(3)-1)*3};break;case 'corner':point={x:side===0?W:0,y:pick(2)?0:H};break;case 'throw_in':point={x:W*(.2+pick(7)*.1),y:pick(2)?0:H};break;case 'direct_free':case 'stadium_incident':point={x:W*(.2+pick(7)*.1),y:H*(.2+pick(7)*.1)};break;case 'penalty':point=penaltySpot(1-side);break;default:throw Error('不支持的事件');}
 const used=new Set(),players=[];for(const p of teams.flat()){const c0=Math.floor(p.hx/PITCH_CW),r0=Math.floor(p.hy/PITCH_CH),candidates=[];for(let r=0;r<PITCH.rows;r++)for(let c=0;c<PITCH.columns;c++){const dc=Math.abs(c-c0),dr=Math.abs(r-r0);if(dc<=2&&dr<=2)candidates.push({c,r,score:dc+dr+rand()*2.5});}candidates.sort((a,b)=>a.score-b.score);const q=candidates.find(q=>!used.has(q.c+','+q.r));if(!q)throw Error('验收场景无法安排初始球员');used.add(q.c+','+q.r);players.push({id:p.side+'-'+p.num,x:(q.c+.5)*PITCH_CW,y:(q.r+.5)*PITCH_CH});}return {kind,side,point,players,seed:Number(seed)>>>0};
}
