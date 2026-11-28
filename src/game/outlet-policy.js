import {CALIBRATION,technicalPass} from './calibration-model.js';
import {PITCH_CW,PITCH_CH} from './config/pitch.default.js';
import {BALANCE} from './config/balance-config.js';

const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const cell=point=>({col:Math.floor(point.x/PITCH_CW),row:Math.floor(point.y/PITCH_CH)});

// An opponent behind the ball carrier is not active pressure on this kick.
export function adjacentKickPressure(point,opponents,side){
 const origin=cell(point),direction=side===0?1:-1;
 return opponents.some(opponent=>{
  const other=cell(opponent),dx=other.col-origin.col,dy=other.row-origin.row;
  return Math.max(Math.abs(dx),Math.abs(dy))<=1&&direction*dx>=0;
 })?1:0;
}

export function passRangeForRating(passing,{keeper=false}={}){const r=clamp(passing??5,1,10);return keeper?38+4.2*r:BALANCE.main.ranges.passBase+BALANCE.main.ranges.passAbility*10*r;}

// This is an estimate for choosing an intention, not a second execution roll.
export function intendedPassChance({passing,control,distance,pressure=0,loft=false,points=0}){
 const upper=(.8*clamp(passing??5,1,10)+.2*clamp(control??5,1,10))*10;
 const chance=technicalPass({upper,distance,pressure,loft,points}).chance;
 return clamp(chance,0,1);
}

export function outletIntent({ownDepth,ownBox,pressure,nearThreat=false}){
 return ownBox&&(pressure>0||nearThreat)&&ownDepth<=21?'clearance':'long-kick';
}

export const OUTLET_POLICY=Object.freeze({
 preciseFailureCost:{back:32,middle:17,front:8},
 zoneIntent:{back:'protect-own-goal',middle:'balanced-development',front:'create-chance'},
 technicalAccuracy:CALIBRATION.pass,
});
