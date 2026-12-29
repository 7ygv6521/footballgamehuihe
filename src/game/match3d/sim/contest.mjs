import {bearing,sine,cosine} from './world.mjs';
import {advance,roll,strike,note,clamp,len,gap,dir,depth,pos,target,DT,R} from './world.mjs';
import {support,read,go,roles} from './support.mjs';
import {arrival,defend} from './defense.mjs';
import {gain,control,release} from './onball.mjs';
export function spur(w){
 for(const p of w.players)p.next=Math.min(p.next,w.t+.035+w.rand()*.145);
 w.raceAt=0
}
function lose(w,p){
 w.last=p;w.own=null;w.flight=null;w.off=null;p.pending=null;p.ready=w.t+.11;spur(w)
}
function forecast(w){
 const path=[],b={...w.ball};
 for(let i=0;i<32;i++){
  for(let j=0;j<5;j++)roll(b);
  if(b.x<0||b.x>105||b.z<0||b.z>68)break;
  if(b.y<2.09)path.push({x:b.x,z:b.z,y:b.y,t:(i+1)*.1});
  if(len(b.vx,b.vz)<.06&&b.y===R)break
 }
 return path
}
export function compete(w){
 if(w.t<w.raceAt)return;
 w.raceAt=w.t+.105;
 const b=w.ball,f=w.flight,old=w.race||[],out=w.race=[];
 const track=forecast(w);
 // When a receiver can arrive, do not chase a hypothetical ball 30 m beyond their feet.
 const intended=w.by[f?.to];
 if(intended&&!intended.out){
   const n=track.findIndex(a=>arrival(intended,a)<a.t+.12);
   if(n>=0)track.length=n+1
 }
 const last=track.at(-1)||b;
 for(const s of [0,1]){
  let best=Infinity,first=null;
  for(const p of w.teams[s]){
   if(p.out||!p.i||p.lock>w.t||f&&p.id===f.from&&f.ignore>w.t)continue;
   const lag=Math.max(0,p.ready-w.t)+(f&&p.s!==f.s?.12:0);
   let point=last;
   for(const a of track)if(arrival(p,a)+lag<a.t+.085){point=a;break}
   const eta=arrival(p,point)+lag;
   const cost=eta+(point.t||0)*.18-(old[s]===p.id?.13:0)-(f?.to===p.id?.19:0);
   if(cost<best){best=cost;first=p}
   p.pursuit=point;p.cost=cost
  }
  if(!first)continue;
  out[s]=first.id;
  if(old[s]&&old[s]!==first.id)w.stats.relays=(w.stats.relays||0)+1;
  for(const p of w.teams[s]){
   if(!p.i||p.out||p.lock>w.t||!p.pursuit)continue;
   const rec=p.id===f?.to;
   if(f&&intended&&p.s!==f.s&&p.cost>(last.t||0)+.7&&gap(p,b)>3.2)continue;
   if(first===p||rec||gap(b,p)<5&&p.cost<best+.49){
    const a=p.pursuit;
    // Aim slightly past the contact so the receiver need not plant on a spot.
    const m=clamp((gap(a,p)-1)/2)*.75,scale=m/Math.max(.2,gap(a,p));
    target(p,a.x+scale*(a.x-p.x),a.z+scale*(a.z-p.z),8.95,rec?'receive-run':'race');
    p.next=w.t+.15
   }else if(!f&&p.next<=w.t){
    read(w,p,.27);const q=pos(w,s,clamp(depth(w,s,last.x)-5,2,100),last.z+(p.z<last.z?-1:1)*6);
    if(gap(p,last)<18)go(p,q,5.6,'second')
   }
  }
 }
}
function challenge(w,p){
 const b=w.ball;
 if(w.t<w.claimUntil||p.hands>w.t||b.y>.68)return;
 for(const q of w.teams[1-p.s]){
   if(q.out||q.lock>w.t||q.ready>w.t||q.tryAt>w.t||!q.i&&(!w.rules||depth(w,q.s,q.x)>16.5||Math.abs(q.z-34)>20))continue;
   const toBall=gap(q,b);if(toBall>1.13)continue;
   const body=gap(p,q),ahead=((q.x-p.x)*sine(p.yaw)+(q.z-p.z)*cosine(p.yaw))/Math.max(.01,body);
   const rear=ahead<-.34;
   const exposed=gap(b,p)>.68||len(p.vx,p.vz)>5.7;
   const slide=rear||toBall>.82&&exposed&&q.pref.xTough>=0;
   if(toBall>(slide?1.13:.82)||rear&&body>1.3)continue;
   const fastMode = (w.halfSecs || 105) <= 140;
   const qOrder = w.orders?.[q.s] || 'balanced';
   const qDepth = depth(w, q.s, b.x);
   const calmActive = (w.calmUntil?.[q.s] || 0) > w.t;
   const agitateActive = (w.agitateUntil?.[q.s] || 0) > w.t;
   const orderPress = qOrder === 'attack' ? (qDepth > 42 ? 1.18 : 0.84)
     : qOrder === 'possession' ? (qDepth > 40 ? 1.12 : 1.0)
     : qOrder === 'defend' ? (qDepth < 46 ? 1.26 : 0.78)
     : qOrder === 'counter' ? (qDepth < 46 ? 1.22 : 0.85)
     : 1.0;
   const pressMult = orderPress * (agitateActive ? 1.12 : calmActive ? 0.94 : 1.0);
   q.tryAt=w.t+((fastMode?1.18:.84)+w.rand()*.53)/(qOrder==='attack'&&qDepth>42||((qOrder==='defend'||qOrder==='counter')&&qDepth<44)?1.14:1);
   const risk=(rear?.058:slide?.145:exposed?.65:.32)*(fastMode?.78:1)*pressMult;
   const restraint=(q.book?.61:1)*(depth(w,q.s,p.x)<16.5?.62:1);
   if(w.rand()>risk*restraint*(1+.13*q.pref.xTough))continue;
   const foulBase=(rear?ahead<-.78?.34:.235:slide?.16:.055)+q.pref.xTough*.01+(agitateActive?.018:0);
   const foul=clamp(foulBase*(calmActive?.80:1),.02,.52);
   const formDiff=clamp((q.formTier||0)-(p.formTier||0),-4,4);
   const defOwnBoxBonus = (qOrder === 'defend' && qDepth < 44) ? 0.045 : (qOrder === 'counter' && qDepth < 44) ? 0.04 : (qOrder === 'attack' && qDepth > 52) ? 0.04 : (qOrder === 'attack' && qDepth < 36) ? -0.04 : 0;
   const win=clamp(.35+(slide?.082:0)+.036*(q.press-p.dribble)+.024*(q.strength-p.strength)
    +.16*(q.energy-p.energy)+.028*formDiff+defOwnBoxBonus+(gap(b,p)>.77?.26:0)-(fastMode?.06:0),.10,.84);
   q.lock=w.t+(slide?.55:.21);q.ready=q.lock+.17;q.tryAt=q.ready+.38;
   const n=w.rand(),type=slide?'slide':'tackle';
   note(w,type,q,{victim:p.id,rear});
   if(n<foul&&w.foul){w.foul(w,q,p,slide,rear);return}
   if(n<foul+win){
    if(w.teamStats?.[q.s])w.teamStats[q.s].tacklesWon++;
    if(w.counterWindowUntil)w.counterWindowUntil[q.s]=w.t+4.5;
    if(w.teamStats?.[q.s]&&depth(w,q.s,q.x)>56)w.teamStats[q.s].highRegains++;
    const clean=toBall<.78&&w.rand()<.58;
    lose(w,p);p.lock=w.t+.21;
    if(clean){
      q.lock=w.t;gain(w,q);note(w,'won',q);return
    }
    w.last=q;strike(b,q.x+dir(w,q.s)*4,b.z+(w.rand()-.5)*11,2+5*w.rand(),.25);
    note(w,'poke',q);return
   }
 }
}
function headBall(w,p,b){
 const goal=pos(w,p.s,105,34);
 if(gap(p,goal)<16){
   const formAim=clamp(1-.07*(p.formTier||0),.82,1.18);
   strike(b,goal.x,34+(w.rand()-.5)*11*formAim,10+.7*p.head,1.6*(w.rand()-.53));
   if(w.teamStats?.[p.s])w.teamStats[p.s].shots++;
   const hit=note(w,'header',p);
   w.flight={from:p.id,type:'shot',s:p.s,time:w.t,ignore:w.t+.19,hit};
 }else{
   strike(b,b.x+dir(w,p.s)*15,34+(w.rand()-.5)*53,8+w.rand()*6,3.3);
   const hit=note(w,'nod',p);
   w.flight={from:p.id,type:'nod',s:p.s,time:w.t,ignore:w.t+.2,hit};
 }
 w.last=p;p.ready=w.t+.37;if(w.onRelease)w.onRelease(w,p,{type:'header'});spur(w)
}
export function freeContact(w){
 const b=w.ball,f=w.flight;
 if(b.y>2.15)return;
 const fastMode=(w.halfSecs||105)<=140;
 const eligible=[];
 for(const p of w.players){
  if(p.out||p.ready>w.t||p.lock>w.t||f&&f.from===p.id&&w.t<f.ignore)continue;
  if(Math.abs(p.x-b.x)>.81||Math.abs(p.z-b.z)>.81)continue;
  const h=b.y,d=gap(p,b);
  // The foot has a finite reach. A pass moving out of a defender's
  // reach cannot be collected merely because their circles overlap.
  if(f&&w.t-f.time<.16&&p.s!==f.s&&d>.24&&
    (b.x-p.x)*(b.vx-p.vx)+(b.z-p.z)*(b.vz-p.vz)>0)continue;
  const blockReachBonus = (f && p.s !== f.s && f.type === 'shot' && depth(w, p.s, b.x) < 36)
    ? (w.orders?.[p.s] === 'defend' ? 0.08 : w.orders?.[p.s] === 'counter' ? 0.06 : 0)
    : 0;
  const groundReach=((fastMode&&f&&p.s!==f.s&&f.type==='shot')?.46:(fastMode&&f&&p.s!==f.s)?.62:.777) + blockReachBonus;
  if(h>1.84+p.head*.033||d>(h>1.55?.39:h>1?.48:groundReach))continue;
  if(!p.i&&w.keeperTouch&&!(f?.s===p.s&&f.type==='pass')&&depth(w,p.s,p.x)<16.5&&Math.abs(p.z-34)<20.16)continue;
  eligible.push({p,d})
 }
 if(!eligible.length)return;
 if(eligible.length>1){
  for(const a of eligible)a.power=a.p.strength+a.p.control*.55+(a.p.formTier||0)*.65+w.rand()*9-a.d*3;
  eligible.sort((a,b)=>b.power-a.power);
  w.stats.ties=(w.stats.ties||0)+1
 }
 const {p,d}=eligible[0];
 if(w.off?.has(p.id)&&w.offside){w.offside(w,p);return}
 const v=len(b.vx,b.vz);
 if(b.y>1.56){headBall(w,p,b);return}
 const opposing=f&&p.s!==f.s;
 if(f&&v>6){
  const shot=f.type==='shot';
  const formTrap=.032*clamp(p.formTier||0,-2,2);
  const trap=clamp(1.065+.051*p.control+formTrap-.020*v-(opposing?.22:0)-(shot?.39:0)-.23*(b.y>.8),.06,.985);
  if(w.rand()>trap){
   const side=w.rand()-.5;
   const glancing=opposing&&(shot||f.cross||f.hit?.cross)&&d>.38;
   const h=glancing?clamp(.35+(d-.38)*.75):0;
   const vx=h*b.vx+dir(w,p.s)*(opposing?3:1)*(1-h);
   const vz=h*b.vz+side*(glancing?23:12);
   strike(b,b.x+vx,b.z+vz,v*(glancing?.51+w.rand()*.25:.14+w.rand()*.34),b.y>.5?2:.38);
   if(shot&&opposing)w.deflected=w.by[f.from];
   note(w,shot?'block':'deflect',p,{from:f.from});
   if(!opposing)w.onRelease?.(w,p,{type:'deflect'});
   p.ready=w.t+.19;w.last=p;w.flight=null;spur(w);return
  }
 }
 if(f){
   if(f.type==='pass'&&p.s===f.s)note(w,'complete',p,{from:f.from});
   if(opposing)note(w,'intercept',p,{from:f.from});
   p.prev=f.from
 }else note(w,'recover',p);
 gain(w,p);w.off=null;spur(w)
}
export function liveStep(w){
 const p=w.own;
 if(p&&p.lock<=w.t&&!(p.hands>w.t))control(w,p);
 const center=w.center||={x:w.ball.x,z:w.ball.z};
 center.x+=DT*.62*(w.ball.x-center.x);center.z+=DT*.62*(w.ball.z-center.z);
 const side=w.own?.s??w.flight?.s??w.last?.s;
 if(side!=null){support(w,side);defend(w,1-side)}
 if(!w.own)compete(w);
 if(w.keepers)w.keepers(w);
 const b=w.ball,ox=b.x,oz=b.z,oy=b.y;
 advance(w);
 if(p&&p.hands>w.t){
   const t=p.hands-w.t,a=0.24421625854427453;
   b.x+=(p.x+dir(w,p.s)*.39-b.x)*a;b.z+=(p.z-b.z)*a;
   b.y+=(R+1.02*clamp((t-.06)/.27)-b.y)*a;
   b.vx=b.vz=b.vy=0
 }else roll(b);
 if(w.outside&&w.outside(w,ox,oz,oy))return;
 if(w.own){
  const lead=gap(w.own,b),age=w.t-(w.own.lastContact??w.t);
  const closing=((b.x-w.own.x)*(w.own.vx-b.vx)+(b.z-w.own.z)*(w.own.vz-b.vz))/Math.max(.01,lead);
  const beyond=lead>.78&&age>.95&&len(b.vx,b.vz)<1.5&&closing<.45;
  const challenged=lead>.83&&age>.34&&w.teams[1-w.own.s].some(q=>!q.out&&gap(q,b)<.68);
  if(lead>1.63||beyond||challenged){
   note(w,'loose',w.own);lose(w,w.own)
  }else challenge(w,w.own)
 }else if(!w.keeperTouch||!w.keeperTouch(w))freeContact(w);
}
