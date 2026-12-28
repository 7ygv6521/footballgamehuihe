// Paired presentation check only. Do not count the mirrored record as a match.
// Reflect all measured points and swap the attack direction. An identical
// incoming header cannot take several extra seconds at one end of the pitch.
export function reversed(r){
 const rev=([x,z,...tail])=>[105-x,68-z,...tail];
 const squad=p=>Object.fromEntries(Object.entries(p).map(([id,q])=>[id,rev(q)]));
 return {...r,list:r.list.map(a=>({
  ...a,side:1-a.side,score:a.score.slice().reverse(),scoreAfter:a.scoreAfter.slice().reverse(),
  keepers:a.keepers?.slice().reverse(),previous:squad(a.previous),end:squad(a.end),after:squad(a.after),
  start:a.start&&rev(a.start),target:a.target&&rev(a.target),ball:rev(a.ball),
  curve:a.curve?.map(rev),
  samples:a.samples.map(f=>({players:squad(f.players),ball:rev(f.ball)}))
 }))}
}
