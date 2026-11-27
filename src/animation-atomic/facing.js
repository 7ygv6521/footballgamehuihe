// Animation-only facing tracks. A turn changes the projected torso, head and
// travel path together; it never chooses a new match position or ball result.
export const clamp=x=>Math.max(0,Math.min(1,x));
export const smooth=x=>{const u=clamp(x);return u*u*(3-2*u);};
export const turn=(q,from,to,start,end)=>from+(to-from)*smooth((q-start)/(end-start));
export const face=(pose,body,head=body,side=1)=>({...pose,bodyFaceX:body,bodyFaceY:side,faceX:head});
