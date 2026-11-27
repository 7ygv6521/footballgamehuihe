// Intent geometry and admission values; execution probabilities stay in balance config.
export const ROUTINE_POLICY=Object.freeze({
 version:'v453-relative-routines',normalDensity:.8,highDensity:1,maximumProbability:.96,
 maximumSteps:3,maximumCandidates:5,repeatWindow:24,repeatPenalty:.5,
 releaseRates:Object.freeze({}), // Optional per-template multiplier after the probability cap; default 1.
 finishing:{maximumDepth:23,maximumOffset:15,minimumGrid:.58,minimumProbability:.90,preferenceStep:.025,maximumProbability:.98,materialAdvanceGain:.20},
});
