import {PITCH_CH,PITCH_ROWS} from '../config/pitch.default.js';

// The second row from either touchline is wide enough to offer an outlet
// without pinning a player to the line itself.
export const WIDTH_ROWS=Object.freeze([1,PITCH_ROWS-2]);
export const widthTargetY=flank=>(WIDTH_ROWS[flank]+.5)*PITCH_CH;
export const widthFlank=point=>point.y<PITCH_CH*PITCH_ROWS/2?0:1;
export const isOuterWidth=point=>point.y<PITCH_CH*2||point.y>=PITCH_CH*(PITCH_ROWS-2);

// The current formation, not the player's number, determines who is suited
// to hold width. Personal preferences still enter the ordinary duty score.
export function formationWidthRank(player,flank){
 if(widthFlank({y:player.hy??player.y})!==flank)return 0;
 const role=player.role||'';
 if(/边锋/.test(role))return 5;
 if(/前卫/.test(role))return 4;
 if(/翼卫/.test(role))return 4;
 if(/攻击中场/.test(role))return 3;
 if(/边后卫|左后卫|右后卫/.test(role))return 2;
 return 0;
}
