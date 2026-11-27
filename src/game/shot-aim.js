import {BALANCE} from './config/balance-config.js';
// Split the original missed-shot probability. No new goal roll or playback RNG.
export function chooseShotAim({goal,onTargetChance,roll,distance=20,technique=5,pressure=0,mode='foot'}){
 const chance=Math.max(0,Math.min(1,onTargetChance));
 const highShare=Math.max(BALANCE.shotAim.highMin,Math.min(BALANCE.shotAim.highMax,BALANCE.shotAim.highBase+Math.max(0,distance-BALANCE.shotAim.farDistance)*BALANCE.shotAim.distanceShare+pressure*BALANCE.shotAim.pressureShare-(technique-BALANCE.shotAim.techniqueReference)*BALANCE.shotAim.techniqueShare+(mode==='volley'?BALANCE.shotAim.volleyShare:0)));
 if(roll<chance)return {kind:'on_target',label:'打正',onTarget:true,target:{...goal,z:BALANCE.shotAim.onTargetHeight},highShare,conditionalMissRoll:null};
 const miss=Math.max(0,Math.min(.999999,(roll-chance)/(1-chance)));
 if(miss<highShare){const severity=miss/highShare;return {kind:'high',label:'打高',onTarget:false,target:{...goal,z:2.44+BALANCE.shotAim.highClearance+severity*(BALANCE.shotAim.highSeverity+distance*BALANCE.shotAim.highDistance)},highShare,conditionalMissRoll:miss};}
 const severity=(miss-highShare)/(1-highShare),sign=goal.y<40.1818181818182?-1:1;
 return {kind:'wide',label:'打偏',onTarget:false,target:{x:goal.x,y:40.1818181818182+sign*(3.66+BALANCE.shotAim.wideClearance+severity*(BALANCE.shotAim.wideSeverity+distance*BALANCE.shotAim.wideDistance)),z:BALANCE.shotAim.onTargetHeight},highShare,conditionalMissRoll:miss};
}
