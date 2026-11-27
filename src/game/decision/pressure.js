import {PITCH_COLS,PITCH_ROWS,PITCH_CW,PITCH_CH} from '../config/pitch.default.js';
// Tactical pressure is directional and grid based. Physical contact/interception
// eligibility is deliberately independent and retains its existing rules.
export function tacticalPressure(point,opponents,side,radius=1){
 const cell=p=>({col:Math.max(0,Math.min(PITCH_COLS-1,Math.floor(p.x/PITCH_CW))),row:Math.max(0,Math.min(PITCH_ROWS-1,Math.floor(p.y/(80.3636363636364/PITCH_ROWS))))}),a=cell(point),dir=side===0?1:-1,active=[],behind=[];
 for(const p of opponents){const b=cell(p);if(Math.max(Math.abs(b.col-a.col),Math.abs(b.row-a.row))>radius)continue;(dir*(b.col-a.col)<0?behind:active).push(p);}
 return {count:active.length,active,behind,reference:'team-attack-direction; grid columns; rear ignored for tactical pressure only'};
}
