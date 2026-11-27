// Numerical policy only. Player/coach settings remain independent.
export const EXECUTION_DICE=Object.freeze({version:'v4.56-single-execution-dice',scale:10,fatigueEnabled:false});
export const EXECUTION_WEIGHTS=Object.freeze({pass:{passing:.8,control:.2},keeperIntercept:{goalkeeping:.8,control:.2},shot:{shooting:.8,control:.2},headerShot:{heading:.8,strength:.2},block:{pressing:.8,awareness:.2},keeper:{goalkeeping:.8,control:.2},intercept:{pressing:.8,awareness:.2},dribble:{dribbling:.8,control:.2},tackle:{pressing:.8,strength:.1,awareness:.1}});
export const EXECUTION_BALANCE=Object.freeze({groundAccuracy:3,longAccuracy:5,passContest:1.15,adjacentBlock:.55,keeper:1.10});
export const CALIBRATION=Object.freeze({pass:{base:2.5,freeMetres:10,perMetre:.35,pressure:8,loft:2.5,insideBase:.08,insideShare:.85,missBase:.15,missRange:10},block:{sameCell:1,adjacent:.55},reference:50});
