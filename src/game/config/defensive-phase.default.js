// Intent allocation only. Movement, contact and success remain with the
// existing grid solver and event resolution.
export const DEFENSIVE_PHASE=Object.freeze({
 dangerDepth:35,emergencyDepth:21,highBlockDepth:65.7631578947368,lateFraction:.75,
 closeOutletDistance:21,emergencyOutletDistance:28,
 normalOutletCount:1,maxOutletCount:2,
 scoreLatePressBonus:9,scoreLateProtectBonus:9,
 pressPriorityBase:72,markPriorityBase:52,coverPriorityBase:46,
 coachPressure:{attack:10,possession:1,wing:1,counter:-3,defend:-8},
 coachOutlet:{attack:-1,possession:0,wing:0,counter:1,defend:0}
});
