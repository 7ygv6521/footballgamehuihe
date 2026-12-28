import {world,roll,strike,target,advance,len,gap,DT,R} from './world.mjs';
const report={runs:20,frames:0,minGap:100,maxSpeed:0,maxBallStep:0};
for(let seed=1;seed<=report.runs;seed++){
 const w=world(seed),b=w.ball;
 strike(b,105,4+seed*3,10+seed,seed%3?8:0);
 for(let i=0;i<800;i++){
  if(!(i%125))for(const p of w.players)target(p,30+w.rand()*45,10+w.rand()*48,9,'test');
  const x=b.x,z=b.z,y=b.y;advance(w);roll(b);report.frames++;
  report.maxBallStep=Math.max(report.maxBallStep,len(b.x-x,b.z-z));
  if(!(b.y>=R&&Math.abs(b.y-y)<.3))throw Error("flight");
  for(const p of w.players){
    report.maxSpeed=Math.max(report.maxSpeed,len(p.vx,p.vz));
    for(const q of w.players)if(q.id<p.id)report.minGap=Math.min(report.minGap,gap(p,q))
  }
 }
 if(b.y!==R||len(b.vx,b.vz)>.001)throw Error("rolling ball did not settle")
}
report.ok=report.minGap>.48&&report.maxSpeed<=8.961&&report.maxBallStep<=.601;
console.log(JSON.stringify(report));
