import {match,setup,tick} from './rules.mjs';
import {R,depth,dir,gap} from './world.mjs';
const report={restarts:0,goals:0,posts:0,saves:0,off:0,penalties:0,cards:0,full:0,unresolved:0,mostQuiet:0};
function expect(ok,msg){if(!ok)throw Error(msg)}
for(let k=0;k<20;k++){
 const s=k%2,w=match(300+k,{halfSecs:120}),p=w.teams[s][9],b=w.ball,d=dir(w,s);
 for(const [kind,x,z] of [['kickoff',52.5,34],['corner',105,0],['corner',105,68],['throw',37,68],['throw',91,0],['free',72,20],['free',85,33],['goalKick',5.5,34],['penalty',94,34]]){
   setup(w,{kind,s,x:depth(w,s,x),z});const before=w.log.length;
   for(let j=0;j<46&&w.phase==='set';j++)tick(w);
   expect(w.log.length>before&&w.phase==='open'&&w.flight?.s===s,'restart '+kind);
   report.restarts++
 }
 w.last=p;w.attacker=p;Object.assign(b,{x:depth(w,s,105.2),z:34,y:1.1});
 w.outside(w,depth(w,s,104.9),34,1.1);
 expect(w.score[s]===1&&w.resume.kind==='kickoff','goal');report.goals++;
 w.phase='open';w.off=new Set([p.id]);b.y=1;b.z=37.67;b.vx=d*20;b.x=depth(w,s,105.18);
 w.outside(w,depth(w,s,104.9),37.67,1);
 expect(b.vx*d<0&&w.score[s]===1&&w.off?.has(p.id),'post');report.posts++;
 const keeper=w.teams[1-s][0];Object.assign(b,{x:keeper.x,z:keeper.z+.45,y:R,vx:0,vz:0});
 w.flight={s:keeper.s,type:'pass',from:w.teams[keeper.s][3].id};
 expect(!w.keeperTouch(w),'handled a deliberate backpass');
 w.flight=null;expect(w.keeperTouch(w)&&w.own===keeper,'catch');report.saves++;
 b.x=depth(w,s,65);p.x=depth(w,s,104.9);
 w.onRelease(w,w.teams[s][6],{type:'pass'});
 expect(w.off.has(p.id),'offside line');w.offside(w,p);expect(w.resume.s!==s&&w.resume.kind==='free','offside');report.off++;
 const loser=w.teams[1-s][2];w.rand=()=>.055;
 for(let j=0;j<2;j++){b.x=depth(w,s,96);b.z=36;w.foul(w,loser,p,true,true)}
 expect(w.resume.kind==='penalty'&&loser.out&&w.stats.yellow===1&&w.stats.red===1,'penalty and second yellow');report.penalties++;report.cards++
}
for(let k=0;k<16;k++){
 const w=match(500+k,{halfSecs:70,shapes:[k%10,(k+2)%10]});let at=0,last=-1;
 while(w.phase!=='end'){
  tick(w);
  if(w.log.length!==last){at=w.t;last=w.log.length}
  report.mostQuiet=Math.max(report.mostQuiet,w.t-at);
  if(w.t-at>9){report.unresolved++;break}
  if(!Number.isFinite(w.ball.x+w.ball.z+w.ball.y))throw Error("invalid world");
 }
 if(w.phase==='end'&&w.half===2&&w.n===7000&&w.stats.half===1)report.full++
}
report.ok=report.full===16&&report.unresolved===0;
console.log(JSON.stringify(report));