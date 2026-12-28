import {bearing,sine,cosine} from './world.mjs';
import {DT,R,clamp,world,pos,gap,depth,len,note,dir,strike,advance,roll,target} from './world.mjs';
import {gain,release,offLine,nearest,aimLine} from './onball.mjs';
import {liveStep,spur} from './contest.mjs';
import {roles,go,read} from './support.mjs';
const inbox=(w,s,o)=>depth(w,s,o.x)<16.5&&Math.abs(o.z-34)<20.16;
const end=(w,s)=>dir(w,s)===1?105:0;
function onRelease(w,p,a){
 w.off=null;
 if(['throw','corner','goalKick','kickoff'].includes(a.restart))return;
 const line=offLine(w,p.s);
 w.off=new Set(w.teams[p.s].filter(q=>!q.out&&q!==p&&depth(w,p.s,q.x)>line+.015).map(q=>q.id))
}
export function stop(w,kind,s,x,z,delay=.86){
 // Real stoppage time stays on the match clock. The broadcast will cut out
 // the empty part of long restarts. Short friendlies use quick restarts.
 if(w.halfSecs>=1200)delay+=({throw:13,goalKick:19,free:21,penalty:42,corner:23,kickoff:36}[kind]||12)*(.68+w.rand()*.64);
 w.phase='dead';w.resume={kind,s,x:clamp(x,0,105),z:clamp(z,0,68),at:w.t+delay};
 w.off=null;w.own=null;w.flight=null;w.race=null;
 for(const p of w.players){p.pending=null;p.idea=null;target(p,p.x,p.z,0,'watch')}
}
function offside(w,p){
 note(w,'offside',p);stop(w,'free',1-p.s,p.x,p.z)
}
function foul(w,p,v,slide,rear){
 const penalty=inbox(w,p.s,w.ball);
 note(w,'foul',p,{victim:v.id,penalty});
 const r=w.rand();
 if(r<(slide&&rear?.173:slide?.133:.09)){
  if(r<(rear?.005:.0010)||++p.book>=2){
    if(w.teams[p.s].filter(q=>!q.out).length>7){p.out=true;note(w,'red',p);
     if(!p.i){
      const team=w.teams[p.s],q=team.filter(a=>!a.out).sort((a,b)=>b.keep-a.keep)[0];
      const j=team.indexOf(q);team[j]=p;team[0]=q;p.i=q.i;q.i=0;
      note(w,'emergencyKeeper',q)
     }}
  }else note(w,'yellow',p)
 }
 stop(w,penalty?'penalty':'free',v.s,penalty?depth(w,v.s,94):w.ball.x,penalty?34:w.ball.z,1.2)
 // Only the two participants separate after the whistle. Never change a live challenge.
 const d=Math.max(.01,gap(p,v)),dx=(p.x-v.x)/d,dz=(p.z-v.z)/d;
 if(!p.out)target(p,p.x+dx*1.55+dz*.69,p.z+dz*1.55-dx*.69,1.73,'withdraw');
 target(v,v.x-dx*.58-dz*.34,v.z-dz*.58+dx*.34,1.22,'balance')
}
function outside(w,x,z,y){
 const b=w.ball;
 if(b.x>=-R&&b.x<=105+R&&b.z>=-R&&b.z<=68+R)return false;
 const dx=b.x-x,dz=b.z-z;
 const ex=b.x<-R?-R:b.x>105+R?105+R:null,ez=b.z<-R?-R:b.z>68+R?68+R:null;
 const tx=ex==null?Infinity:(ex-x)/dx,tz=ez==null?Infinity:(ez-z)/dz;
 const last=w.last?.s??0;
 if(tz<tx){
  note(w,'touchline',w.last);stop(w,'throw',1-last,x+dx*tz,ez);return true
 }
 const s=ex===105+R?(w.orientation>0?0:1):(w.orientation>0?1:0);
 const cross=z+tx*dz,h=y+tx*(b.y-y),width=Math.abs(cross-34);
 if(width<3.66-R&&h<2.44-R&&w.flight?.hit?.restart!=='throw'&&!(w.flight?.hit?.restart&&last!==s)){
   const id=w.last?.s===s?w.last:w.deflected?.s===s?w.deflected:null;
   w.score[s]++;note(w,'goal',id,{team:s,ownGoal:!id,score:[...w.score]});
   stop(w,'kickoff',1-s,52.5,34,3.15);w.celebrate=w.t;
   // Small recovery walks only after the goal. Kickoff resets both teams.
   for(const q of w.teams[1-s])if(q.i&&!q.out&&q.i%3!==0){
    target(q,q.x-dir(w,s)*(1.7+(q.i%4)*.83),q.z+(34-q.z)*.13,.62+.14*(q.i%5),'reset')
   }
   if(id){
    const to=pos(w,s,99,id.z>34?58:10);target(id,to.x,to.z,5.8,'celebrate');
    for(const q of w.teams[s])if(q!==id&&!q.out&&q.i&&gap(q,id)<26)
      target(q,to.x+(q.i%3-1)*1.8,to.z+(q.z>34?-3:3),4.9+.28*(q.i%5),'celebrate')
   }
   return true
 }
 if(width<3.84&&h<2.59&&(Math.abs(width-3.66)<.16||width<3.66&&Math.abs(h-2.44)<.16)){
   b.x=clamp(b.x,.01,104.99);b.vx*=-.69;b.vz*=.83;b.vy*=.82;
   w.flight=null;note(w,'post',w.last);spur(w);return true
 }
 note(w,'behind',w.last);
 if(s===last)stop(w,'goalKick',1-s,depth(w,1-s,5.5),cross<34?28:40);
 else stop(w,'corner',s,ex,clamp(cross<34?0:68,0,68));
 return true
}
function keepers(w){
 for(const squad of w.teams){
  const g=squad.find(p=>!p.out&&!p.i);if(!g||g===w.own||w.t<g.lock||w.t<g.next)continue;
  const b=w.ball,s=g.s,d=dir(w,s),x=depth(w,s,b.x),dist=gap(g,b);
  read(w,g,x<30?.11:.25);
  if(x<31){g.face=bearing(b.x-g.x,b.z-g.z);g.faceUntil=w.t+.26}
  let to=pos(w,s,clamp(x*.155,1.45,12),34+clamp((b.z-34)*Math.min(.21,5/Math.max(8,x)),-4.2,4.2));
  let job='keeper';
  if(!w.own&&w.flight?.to===g.id){
   const t=clamp(((g.x-b.x)*b.vx+(g.z-b.z)*b.vz)/Math.max(1,b.vx*b.vx+b.vz*b.vz),0,2.8);
   go(g,{x:b.x+b.vx*t,z:b.z+b.vz*t},8.1,'receive-run');g.next=w.t+.056;continue
  }
  if(!w.own&&w.flight?.s!==s&&b.vx*d<-.5){
   const t=(g.x-b.x)/b.vx;
   if(t>0&&t<1.65){
    const meet=b.z+b.vz*t;
    if(Math.abs(meet-34)<6.4){to={x:g.x,z:clamp(meet,29.7,38.3)};job='save'}
   }
  }
  if(!w.own&&inbox(w,s,b)&&dist<9&&len(b.vx,b.vz)<11&&w.flight?.from!==g.id){
    to={x:b.x+b.vx*.18,z:b.z+b.vz*.18};job='collect'
  }else if(w.own&&w.own.s!==s&&dist<13&&Math.abs(b.z-34)<12){
    to=pos(w,s,clamp(x*.65,1,7),34+(b.z-34)*.63);job='rush'
  }
  go(g,to,job==='save'?8:job==='keeper'?4.6:7.35,job)
 }
}
function keeperTouch(w){
 const b=w.ball;
 for(const team of w.teams){
  const g=team[0];if(w.flight?.s===g.s&&w.flight.type==="pass")continue;
  if(g.out||!inbox(w,g.s,b)||g.ready>w.t||w.flight?.from===g.id&&w.t<w.flight.ignore)continue;
  const dist=gap(g,b),v=len(b.vx,b.vz);
  // A cross drifting into the goal is just as real as a declared shot.
  const incoming=-b.vx*dir(w,g.s),inLine=incoming>3&&Math.abs(b.z+b.vz*depth(w,g.s,b.x)/incoming-34)<4.25;
  const shot=w.flight?.type==='shot'||!!w.flight&&inLine,reach=shot?1.48+.046*g.keep:1.02;
  if(dist>reach||b.y>2.36+.042*g.keep)continue;
  if(dist>.79&&v<6)continue;
  if(shot){
   const dx=b.x-g.x,dz=b.z-g.z,rvx=b.vx-g.vx,rvz=b.vz-g.vz;
   const speed=Math.max(1,len(rvx,rvz)),along=-(dx*rvx+dz*rvz)/speed;
   // Let the ball reach the plane of the moving hands. A wide dive
   // requires the body to travel laterally and cannot also reach the bar.
   if(along>.27+speed*DT*.68&&depth(w,g.s,b.x)>speed*DT)continue;
   const lateral=Math.abs(dx*rvz-dz*rvx)/speed;
   if(lateral>reach-.66*Math.max(0,b.y-1.57)-.12*Math.max(0,.6-b.y)||b.y>2.46)continue
  }
  if(shot&&dist>.59&&g.testShot!==w.flight){
    g.testShot=w.flight;
    g.missed=w.rand()>clamp(.82+.044*g.keep-.25*dist-.017*Math.max(0,v-16),.16,.96)
  }
  if(shot&&g.testShot===w.flight&&g.missed&&dist>.59){
   if(g.didDive!==w.flight){g.didDive=w.flight;note(w,'dive',g,{dist,dx:b.x-g.x,dz:b.z-g.z})}
   continue
  }
  const take=dist<.788&&b.y<1.95&&(!shot||w.rand()<.48);
  note(w,take?'catch':'save',g,{dist,shot,dx:b.x-g.x,dz:b.z-g.z});
  if(take){
   w.off=null;
   gain(w,g);g.hands=w.t+1.1+1.1*w.rand();g.next=g.hands;g.touch=g.next;
   target(g,g.x,g.z,0,'hands');g.vx=g.vz=0;
   b.vx=b.vz=0
  }else{
   // A glancing touch retains some of the incoming velocity. A square
   // palm can push it clear of the six-yard area.
   if(w.flight?.type==="shot")w.deflected=w.by[w.flight.from];
   const side=b.z<g.z?-1:1;
   const stretch=clamp(Math.abs(b.z-g.z)/1.55+.17*Math.abs(b.y-1.15)+.035*Math.max(0,v-18));
   const edge=shot&&w.rand()<.21+.71*stretch;
   const forward=edge?-(.38+stretch*.57):(.36+w.rand()*.63);
   const away=clamp(v*(edge?.62:.36),4,17);
   strike(b,b.x+dir(w,g.s)*forward,b.z+side,away,edge?1.15+w.rand()*1.85:1+w.rand()*2);
   w.flight=null;w.last=g;g.ready=w.t+.75;g.lock=w.t+.62
  }
  spur(w);if(take)g.next=g.hands;
  return true
 }
 return false
}
function moveTo(p,q){
 p.x=clamp(q.x,.18,104.82);p.z=clamp(q.z,.18,67.82);p.tx=p.x;p.tz=p.z;
 p.vx=p.vz=0;p.ready=p.hands=p.lock=p.faceUntil=0;p.job='restart';p.pending=p.idea=null
}
export function setup(w,r){
 const {kind,s,x,z}=r,d=dir(w,s),X=depth(w,s,x);
 const b=w.ball;Object.assign(b,{x,z,y:R,vx:0,vz:0,vy:0});
 const a=w.teams[s].filter(p=>!p.out),def=w.teams[1-s].filter(p=>!p.out);
 const pick=kind==='goalKick'?a[0]:kind==='kickoff'?a.find(p=>p.i===9)||a.at(-1):
   a.filter(p=>p.i).sort((p,q)=>kind==='penalty'?q.shoot-p.shoot:gap(p,b)-gap(q,b))[0];
 if(kind==='kickoff'){
   for(const p of w.players){
    const xx=p.i?24+21*p.band:3,zz=p.i?34+p.lane*(p.wide?23:15):34;
    moveTo(p,pos(w,p.s,xx,zz))
   }
   const mate=a.find(p=>p.i===6)||a[2];
   if(mate!==pick)moveTo(mate,pos(w,s,47,36))
 }else if(kind==='goalKick'){
   for(const p of w.players){
    const far=p.s!==s;
    if(!p.i){moveTo(p,pos(w,p.s,4,34));continue}
    const xx=far?80-p.band*48:19+p.band*41;
    moveTo(p,pos(w,s,xx,34+p.lane*23+(w.rand()-.5)*4))
   }
 }else if(kind==='corner'||kind==='penalty'||kind==='free'&&X>76){
   const penalty=kind==='penalty',freekick=kind==='free',edge=penalty?82:89;
   for(const [i,p] of a.entries()){
    if(!p.i||p===pick)continue;
    moveTo(p,pos(w,s,p.back?56+1.6*i:edge+(penalty?-w.rand()*4:w.rand()*10),34+p.lane*13+(w.rand()-.5)*4))
   }
   for(const [i,p] of def.entries()){
    if(!p.i)moveTo(p,pos(w,s,penalty?104.84:103.5,34));
    else if(freekick&&i<=3){
     const t=9.3/Math.max(1,len(105-X,34-z));
     moveTo(p,pos(w,s,X+(105-X)*t,z+(34-z)*t+(i-2)*.95))
    }else moveTo(p,pos(w,s,p.front?62:penalty?81-w.rand()*4:92+w.rand()*9,34+p.lane*14+(w.rand()-.5)*4))
   }
 }else if(kind==='throw'){
   const mate=a.filter(p=>p!==pick&&p.i).sort((p,q)=>gap(p,b)-gap(q,b))[0];
   moveTo(mate,pos(w,s,clamp(X-4,4,101),z<34?6:62))
 }
 moveTo(pick,{x:x-d*.49,z});
 if(kind==='throw'||kind==='corner')moveTo(pick,{x:clamp(x,.42,104.58),z:z<34?.45:67.55});
 for(const p of w.players){
  if(p===pick||p.out)continue;
  const radius=p.s===s?2:kind==='throw'?2.5:kind==='goalKick'?11:kind==='penalty'&&!p.i?0:9.15;
  const sep=gap(p,b);
  if(sep<radius){
    const u=bearing(p.z-b.z,p.x-b.x);moveTo(p,{x:b.x+cosine(u)*radius,z:b.z+sine(u)*radius});
    if(gap(p,b)<radius-.2)moveTo(p,{x:b.x+(x>52.5?-radius:radius),z:b.z+(p.i-5)*1.1})
  }
  p.yaw=bearing(x-p.x,z-p.z);p.lock=p.ready=p.faceUntil=0;p.vx=p.vz=0;
  target(p,p.x,p.z,0,'restart')
 }
 pick.yaw=kind==='throw'?(z<34?0:Math.PI):bearing(d,0);
 w.deflected=null;w.last=pick;w.own=null;w.phase='set';w.resume={...r,pick,at:w.t+.8};w.flight=null;
 w.center={x,z};w.cut=w.t;note(w,'setup',pick,{kind})
}
function restart(w){
 const a=w.resume,p=a.pick,{kind,s}=a,d=dir(w,s),b=w.ball;
 const teammates=w.teams[s].filter(q=>q!==p&&!q.out&&q.i),D=gap(b,pos(w,s,105,34));
 let chosen;
 if(kind==='penalty'||kind==='free'&&D<28&&w.rand()<.64){
  chosen={type:'shot',x:end(w,s),z:34+(w.rand()<.5?-2.6:2.6),penalty:kind==='penalty'}
 }else{
  let best=-1e4,q=null;
  for(const m of teammates){
   const l=gap(b,m),space=nearest(w,1-s,m)[1];
   let risk=0;
   for(const opp of w.teams[1-s])if(!opp.out){
    const [t,g]=aimLine(b,m,opp);
    if(t>.03&&t<1)risk+=Math.max(0,2.4-g)
   }
   const score=(kind==='corner'?-gap(m,pos(w,s,96,34))*.58:-.42*l)+Math.min(space,8)-risk*4+w.rand()*1.6;
   if(score>best){best=score;q=m}
  }
  chosen={type:'pass',x:q.x,z:q.z,to:q.id,loft:kind==='corner'||gap(q,b)>25||kind==='throw'}
  if(kind==='throw')chosen.throw=true
 }
 w.phase='open';w.resume=null;
 if(!release(w,p,{...chosen,restart:kind}))throw Error('invalid restart '+kind+' '+gap(b,p));
 w.stats[kind]=(w.stats[kind]||0)+1;
 w.attacker=p;spur(w)
}
export function match(seed=1,options={}){
 const w=world(seed,options);roles(w);
 Object.assign(w,{rules:true,onRelease:(w,p,a)=>{w.attacker=p;onRelease(w,p,a)},outside,offside,keepers,keeperTouch,foul,
  halfSecs:options.halfSecs||2700,celebrate:-100,cut:0});
 setup(w,{kind:'kickoff',s:0,x:52.5,z:34});return w
}
export function tick(w){
 if(w.phase==='end')return;
 if(w.phase==='interval'){
   advance(w);w.half=2;w.orientation=-1;w.off=null;w.race=null;w.celebrate=-100;
   for(const p of w.players)p.energy=Math.min(1,p.energy+.16);
   setup(w,{kind:'kickoff',s:1,x:52.5,z:34});return
 }
 if(w.phase==='open')liveStep(w);
 else{
  advance(w);
  if(w.phase==='dead'){
   const b=w.ball;roll(b);
   if(w.t-w.celebrate<3.25){
    if(b.x<-1.65||b.x>106.65){b.vx*=-.12;b.x=clamp(b.x,-1.65,106.65)}
    b.z=clamp(b.z,30.46,37.54);b.vz*=.89;
    if(w.t-w.celebrate>.4)b.vx*=.78
   }else{b.vx*=.87;b.vz*=.87}
   if(w.t>=w.resume.at)setup(w,w.resume)
  }else{
   if(w.resume.kind==='throw')w.ball.y=R+(2.15-R)*clamp((w.t-w.cut)/.55);
   if(w.t>=w.resume.at)restart(w)
  }
 }
 if(w.n>=Math.round(w.halfSecs*w.half/DT)+(w.extra||0)){
   if(w.resume?.kind==='penalty'||w.flight?.hit?.restart==='penalty'){
    w.extra=(w.extra||0)+1;return
   }
   if(w.half===2){w.phase='end';note(w,'end');return}
   note(w,'half');w.phase='interval'
 }
}
