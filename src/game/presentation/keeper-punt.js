const clamp=n=>Math.max(0,Math.min(1,n));
// The existing flight starts at contact. Only a quick kick directly from the hands uses this lead-in.
export function puntTiming(elapsed,contact){
 const start=Math.max(0,contact-.65),span=Math.max(.001,contact-start);
 const q=clamp((elapsed-start)/span);
 return {extend:clamp(q/.47),drop:clamp((q-.47)/.53),swing:clamp((q-.60)/.40),follow:clamp((elapsed-contact)/.28)};
}
export function puntBall(release,t){
 const ext=t.extend*t.extend*(3-2*t.extend),dx=release.to.x-release.from.x,dy=release.to.y-release.from.y;
 const fraction=.58*ext+.42*t.drop;
 const height=release.from.z+.14*ext;
 return {x:release.from.x+dx*fraction,y:release.from.y+dy*fraction,z:height+(release.to.z-height)*t.drop*t.drop};
}
