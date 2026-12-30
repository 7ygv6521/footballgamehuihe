import {bearing,sine,cosine,wrap} from './world.mjs';
import {advance,roll,strike,note,clamp,len,gap,dir,depth,pos,target,recordAceTrigger,DT,R} from './world.mjs';
import {support,read,go,roles} from './support.mjs';
import {arrival,defend} from './defense.mjs';
import {gain,control,release,nearest,aimLine,offLine,passVisionProfile} from './onball.mjs';
export function spur(w){
 for(const p of w.players)p.next=Math.min(p.next,w.t+.035+w.rand()*.145);
 w.raceAt=0
}
function lose(w,p,stagger=false,winner=null){
 w.last=p;w.own=null;w.flight=null;w.off=null;p.pending=null;p.idea=null;p.scrumSince=0;
 if(stagger){
  p.lock=w.t+.32;p.ready=w.t+.52;p.tryAt=Math.max(p.tryAt||0,w.t+1.05);
  note(w,'stagger',p,{from:winner?.id||0});
 }else{
  p.ready=w.t+.24;
 }
 spur(w)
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
   const isFinalPass=f?.type==='pass'&&depth(w,f.s,last.x)>72;
   const cost=eta+(point.t||0)*.18-(old[s]===p.id?.13:0)-(f?.to===p.id?(isFinalPass?.26:.19):0);
   if(cost<best){best=cost;first=p}
   p.pursuit=point;p.cost=cost
  }
  if(!first)continue;
  out[s]=first.id;
  if(old[s]&&old[s]!==first.id)w.stats.relays=(w.stats.relays||0)+1;
  // Pick at most ONE nearby second-ball supporter on truly loose/deflected balls (never pulling CBs or 18m swarms!)
  let secondMan = null;
  if (!f || f.type === 'poke' || f.type === 'deflect' || f.type === 'nod') {
   let best2 = Infinity;
   for (const p of w.teams[s]) {
    if (!p.i || p.out || p.lock > w.t || p === first || (p.back && !p.wide)) continue;
    const dLast = gap(p, last);
    if (dLast > 9.5) continue;
    const c2 = dLast + (p.back ? 3.5 : 0);
    if (c2 < best2) { best2 = c2; secondMan = p; }
   }
  }
  const isPassFlight = f?.type === 'pass';
  const intendedCanReach = Boolean(intended && !intended.out && intended.s === s && arrival(intended, last) < (last.t || 0) + 0.55);
  for(const p of w.teams[s]){
   if(!p.i||p.out||p.lock>w.t||!p.pursuit)continue;
   const rec=p.id===f?.to;
   // During an active pass in flight:
   // - Attacking team: ONLY the intended receiver moves to collect (unless unreachable, then nearest 1 fallback).
   // - Defending team: ONLY the single closest plausible interceptor races; nobody else abandons defensive shape!
   let shouldRace = false;
   if (isPassFlight) {
    if (p.s === f.s) {
     shouldRace = rec || (!intendedCanReach && first === p);
    } else {
     shouldRace = first === p && (p.cost <= (last.t || 0) + 0.45 || gap(p, b) < 3.8);
    }
   } else {
    shouldRace = first === p || rec;
   }
   if(shouldRace){
    const a=p.pursuit;
    // Symmetric human reaction beat after pass release: neither receiver nor opposing defender telepathically bursts at t=0.00s!
    const isAcePass = Boolean(f?.aceId && ['through_pass', 'whipped_cross', 'set_piece'].includes(f.aceId));
    const passAge = isPassFlight ? (w.t - f.time) : 99;
    const isAttCross = isPassFlight && (f.cross || depth(w, f.s, last.x) > 78);
    const recLag = rec && isPassFlight && !isAcePass ? clamp(0.155 - 0.009 * (p.mental || 5.5), 0.08, 0.16) : 0;
    const defLag = !rec && isPassFlight && p.s !== f.s ? clamp(0.19 - 0.009 * (p.mental || 5.5) + (isAttCross ? 0.045 : 0), 0.11, 0.25) : 0;
    const reacting = (rec && passAge < recLag) || (!rec && defLag > 0 && passAge < defLag);
    const runPace = reacting ? clamp(len(p.vx, p.vz) + 1.15, 3.6, 5.2) : 8.95;
    // Aim slightly past the contact so the receiver need not plant on a spot.
    const m=clamp((gap(a,p)-1)/2)*.75,scale=m/Math.max(.2,gap(a,p));
    target(p,a.x+scale*(a.x-p.x),a.z+scale*(a.z-p.z),runPace,rec?'receive-run':'race');
    p.next=w.t+(reacting ? .075 : .15)
   }else if(p===secondMan&&p.next<=w.t){
    read(w,p,.26);
    const q=pos(w,s,clamp(depth(w,s,last.x)-4.5,4,98),clamp(last.z+(p.z<last.z?-1:1)*4.8,4,64));
    go(p,q,6.2,'second')
   }
  }
 }
}
function challenge(w,p){
 const b=w.ball;
 if(w.t<w.claimUntil||p.hands>w.t||b.y>.68)return;
 for(const q of w.teams[1-p.s]){
   if(q.out||q.lock>w.t||q.ready>w.t||q.tryAt>w.t||!q.i&&(!w.rules||depth(w,q.s,q.x)>16.5||Math.abs(q.z-34)>20))continue;
   const isIron = q.aceSkill === 'iron_wall';
   const standReach = isIron ? 0.87 : 0.82;
   const slideReach = isIron ? 1.18 : 1.13;
   const toBall=gap(q,b);if(toBall>slideReach)continue;
   const body=gap(p,q),ahead=((q.x-p.x)*sine(p.yaw)+(q.z-p.z)*cosine(p.yaw))/Math.max(.01,body);
   const rear=ahead<-.34;
   const exposed=gap(b,p)>.59||len(p.vx,p.vz)>5.1;
   const slide=rear||toBall>standReach&&exposed&&q.pref.xTough>=-1;
   if(toBall>(slide?slideReach:standReach)||rear&&body>1.3)continue;
   const fastMode = (w.halfSecs || 105) <= 140;
   const qOrder = w.orders?.[q.s] || 'balanced';
   const qDepth = depth(w, q.s, b.x);
   const calmActive = (w.calmUntil?.[q.s] || 0) > w.t;
   const agitateActive = (w.agitateUntil?.[q.s] || 0) > w.t;
   const orderPress = qOrder === 'attack' ? (qDepth > 56 ? 0.86 : 0.36)
     : qOrder === 'possession' ? (qDepth > 40 ? 1.04 : 0.98)
     : qOrder === 'defend' ? (qDepth < 46 ? 2.10 : 0.72)
     : qOrder === 'counter' ? (qDepth < 46 ? 1.24 : 0.82)
     : 1.0;
   const pressMult = orderPress * (agitateActive ? 1.12 : calmActive ? 0.94 : 1.0);
   q.tryAt=w.t+((fastMode?1.26:.84)+w.rand()*.50)/(((qOrder==='defend'||qOrder==='counter')&&qDepth<44)||isIron?1.16:1);
   const risk=(rear?.11:slide?.54:exposed?.52:.28)*(fastMode?.55:1)*pressMult*(isIron?1.08:1)*(qDepth<34&&exposed?1.10:1);
   const restraint=(q.book?.61:1)*(depth(w,q.s,p.x)<16.5?.40:1);
   if(w.rand()>risk*restraint*(1+.13*q.pref.xTough))continue;
   const foulBase=(rear?ahead<-.78?.40:.28:slide?.26:.135)+q.pref.xTough*.01+(agitateActive?.018:0);
   const foul=clamp(foulBase*(calmActive?.80:1)*(isIron?.55:1),.015,.52);
   const formDiff=clamp((q.formTier||0)-(p.formTier||0),-4,4);
   const defOwnBoxBonus = (qOrder === 'defend' && qDepth < 46) ? 0.13 : (qOrder === 'counter' && qDepth < 44) ? 0.045 : (qOrder === 'attack' && qDepth < 52) ? -0.14 : 0;
   const ironBonus = isIron ? 0.10 : 0;
   const win=clamp(.35+(slide?.082:0)+.036*(q.press-p.dribble)+.024*(q.strength-p.strength)
    +.16*(q.energy-p.energy)+.028*formDiff+defOwnBoxBonus+ironBonus+(gap(b,p)>.77?.26:0)-(fastMode?.06:0),.10,.94);
   q.lock=w.t+(slide?(isIron?.30:.55):(isIron?.12:.21));q.ready=q.lock+(isIron?.10:.17);q.tryAt=q.ready+.36;
   const n=w.rand(),type=slide?'slide':'tackle';
   note(w,type,q,{victim:p.id,rear});
   if(n<foul&&w.foul){w.foul(w,q,p,slide,rear);return}
   if(n<foul+win){
    if(w.teamStats?.[q.s])w.teamStats[q.s].tacklesWon++;
    if(w.counterWindowUntil)w.counterWindowUntil[q.s]=w.t+6.0;
    if(w.teamStats?.[q.s]&&depth(w,q.s,q.x)>56)w.teamStats[q.s].highRegains++;
    if(isIron)recordAceTrigger(w,q,'iron_wall','铁闸抢断');
    // If another opponent is already crowded within 2.5m of the tackle spot, cleanly poke the ball out of traffic instead of trapping in a pile!
    const crowdedDuel = w.teams[p.s].some(o => o !== p && !o.out && gap(o, b) < 2.6);
    const clean = !crowdedDuel && toBall < .78 && w.rand() < (isIron ? .72 : .58);
    lose(w,p,true,q);
    if(clean){
      q.lock=w.t;q.ready=w.t;gain(w,q,{fromTackle:true,loser:p});w.claimUntil=Math.max(w.claimUntil||0,w.t+.92);note(w,'won',q);return
    }
    // Crisp poke cleanly out of the duel zone (10.4-14.0 m/s under real grass drag -> clean separation into second-ball contest!)
    const outX=dir(w,q.s)*6.6+(b.x-p.x)*2.4;
    const outZ=(b.z<34?-1:1)*(2.8+w.rand()*4.2)+(w.rand()-.5)*4.0;
    w.last=q;q.ready=w.t+.34;
    strike(b,b.x+outX,b.z+outZ,10.8+3.6*w.rand(),.34+.35*w.rand());
    const pHit=note(w,'poke',q);
    w.flight={type:'poke',from:q.id,s:q.s,time:w.t,ignore:w.t+.44,hit:pHit};return
   }
 }
}
function headBall(w,p,b,contested=false){
 const goal=pos(w,p.s,105,34);
 const f=w.flight;
 if(f&&f.type==='pass'&&f.s===p.s&&f.from!==p.id){
  if(w.teamStats?.[p.s])w.teamStats[p.s].passesOk++;
  w.lastPassBy[p.s]={uid:f.fromUid,num:f.fromNum,toUid:p.uid,toId:p.id,t:w.t};
  note(w,'complete',p,{from:f.from});
 }
 const isAerial = p.aceSkill === 'aerial_king';
 const nearOpp = contested || w.teams[1-p.s].some(q=>!q.out&&gap(q,p)<(isAerial?4.8:3.6));
 if(gap(p,goal)<(isAerial?21.5:19.5)){
   const formAim=clamp(1-.07*(p.formTier||0),.82,1.18)*(isAerial?0.58:1);
   const corner=w.teams[1-p.s][0].z>34?-1:1;
   const aimZ=isAerial?(34+corner*2.55+(w.rand()-.5)*3.0*formAim):(34+corner*1.85+(w.rand()-.5)*7.4*formAim);
   const hSpeed=isAerial?((16.5+.90*p.head)*1.24):(13.5+.82*p.head);
   strike(b,goal.x,aimZ,hSpeed,isAerial?(0.72*(w.rand()-.45)):(1.25*(w.rand()-.50)));
   if(w.teamStats?.[p.s])w.teamStats[p.s].shots++;
   const ace = isAerial ? recordAceTrigger(w,p,'aerial_king','头球攻门') : null;
   const hit=note(w,'header',p,ace?{aceId:ace.aceId,aceName:ace.aceName}:{});
   w.flight={from:p.id,type:'shot',s:p.s,time:w.t,ignore:w.t+.19,hit,...(ace?{aceId:ace.aceId,aceName:ace.aceName,gkMod:-0.24}:{})};
 }else{
   if(isAerial&&(nearOpp||b.y>1.35))recordAceTrigger(w,p,'aerial_king','高空争顶');
   strike(b,b.x+dir(w,p.s)*15,34+(w.rand()-.5)*53,8+w.rand()*6+(isAerial?2.2:0),3.3);
   const hit=note(w,'nod',p);
   w.flight={from:p.id,type:'nod',s:p.s,time:w.t,ignore:w.t+.2,hit};
 }
 w.last=p;p.ready=w.t+.37;if(w.onRelease)w.onRelease(w,p,{type:'header'});spur(w)
}
function volleyShot(w,p,b){
 const goal=pos(w,p.s,105,34),d=dir(w,p.s);
 const f=w.flight;
 if(f&&f.type==='pass'&&f.s===p.s&&f.from!==p.id){
  if(w.teamStats?.[p.s])w.teamStats[p.s].passesOk++;
  w.lastPassBy[p.s]={uid:f.fromUid,num:f.fromNum,toUid:p.uid,toId:p.id,t:w.t};
  note(w,'complete',p,{from:f.from});
 }
 const isPoacher=p.aceSkill==='poacher';
 const formAim=clamp(1-.07*(p.formTier||0),.80,1.20)*(isPoacher?.48:1);
 const corner=w.teams[1-p.s][0].z>34?-1:1;
 const aimZ=34+corner*(isPoacher?2.85:2.55)+(w.rand()-.5)*(isPoacher?1.9:4.6)*formAim;
 const vSpeed=clamp((22.5+p.shoot*.82)*(isPoacher?1.16:1),20,34);
 const spinY=p.foot*d*(isPoacher?7.2:4.8);
 const spinTop=isPoacher?6.4:4.2;
 const tF=clamp(gap(b,{x:goal.x,z:aimZ})/Math.max(12,vSpeed),.18,1.1);
 const dist=Math.max(.5,gap(b,{x:goal.x,z:aimZ}));
 const fx=(goal.x-b.x)/dist,fz=(aimZ-b.z)/dist;
 const nx=-fz,nz=fx;
 const compLat=-0.38*spinY*vSpeed*0.0155*tF*tF;
 const vy=clamp(1.05+dist*.12+0.42*spinTop*vSpeed*0.0115*tF+(w.rand()-.5)*1.2,.4,7.8);
 strike(b,goal.x+nx*compLat,aimZ+nz*compLat,vSpeed,vy,spinY,spinTop);
 if(w.teamStats?.[p.s])w.teamStats[p.s].shots++;
 const ace=isPoacher?recordAceTrigger(w,p,'poacher','凌空抢点'):null;
 const hit=note(w,'shot',p,{volley:true,foot:p.foot,speed:vSpeed,spinY,spinTop,...(ace?{aceId:ace.aceId,aceName:ace.aceName}:{})});
 w.flight={from:p.id,type:'shot',s:p.s,time:w.t,ignore:w.t+.2,hit,...(ace?{aceId:ace.aceId,aceName:ace.aceName,gkMod:-0.42,aceShot:true}:{gkMod:-0.025})};
 w.last=p;p.ready=w.t+.32;p.lock=w.t+.18;if(w.onRelease)w.onRelease(w,p,{type:'shot',volley:true});spur(w)
}
function tryOneTouch(w,p,b,f,v){
 // Authentic first-time ground finish or one-touch layoff without magnetic dead-stop + windup!
 const aceDelivery=Boolean(f&&['through_pass','whipped_cross','set_piece'].includes(f.aceId));
 if(!p.i||!f||f.s!==p.s||f.type!=='pass'||b.y>0.44||v<3.6||v>(aceDelivery?29.5:24.5)||gap(p,b)>0.76)return false;
 const D=depth(w,p.s,p.x),d=dir(w,p.s),goal=pos(w,p.s,105,34);
 // 1. First-time box finish when square to goal strictly inside the 16.5m penalty box (D >= 88.5, or D >= 85.5 on breakaways vs high-press attack!)
 const oppOrd = w.orders?.[1 - p.s] || 'balanced';
 const boxFinishD = oppOrd === 'attack' ? 85.5 : p.aceSkill === 'poacher' ? 88.0 : 88.2;
 if(D>boxFinishD&&Math.abs(p.z-34)<18.5){
  const toGoalAng=Math.abs(wrap(bearing(goal.x-p.x,34-p.z)-p.yaw));
  if(toGoalAng<(p.aceSkill==='poacher'?1.62:1.72)){
   let defBusMult = 1.0;
   if (oppOrd === 'defend') {
    let blockers = 0;
    for (const q of w.teams[1 - p.s]) {
     if (!q.i || q.out) continue;
     const [u, h] = aimLine(p, goal, q);
     if (u > 0 && u < 1 && h < 1.85) blockers++;
    }
    defBusMult = blockers >= 2 ? 0.22 : blockers >= 1 ? 0.42 : 0.68;
   }
   const shotProb=clamp((0.86+0.045*p.shoot+(p.aceSkill==='poacher'?0.28:0)+(aceDelivery?0.24:0))*defBusMult,0.12,0.985);
   if(w.rand()<shotProb){
    if(w.teamStats?.[p.s])w.teamStats[p.s].passesOk++;
    w.lastPassBy[p.s]={uid:f.fromUid,num:f.fromNum,toUid:p.uid,toId:p.id,t:w.t};
    note(w,'complete',p,{from:f.from});
    const corner=w.teams[1-p.s][0].z>34?-1:1;
    const aimOff = (p.aceSkill === 'poacher' || aceDelivery) ? 2.86 : 2.22;
    const ok=release(w,p,{type:'shot',x:goal.x,z:34+corner*aimOff,oneTouch:true,aceAssist:aceDelivery});
    if(ok){w.stats.oneTouch=(w.stats.oneTouch||0)+1;p.ready=w.t+.24;return true}
   }
  }
 }
 // 2. First-time crisp pass (give-and-go / beating tight press / fast combo) — strictly gated by 3-tier human vision!
 const [,oppDist]=nearest(w,1-p.s,p);
 if(p.aceSkill==='long_shot'&&D>=66&&D<=88&&Math.abs(p.z-34)<18&&oppDist>3.2)return false;
 if(D>82&&Math.abs(p.z-34)<14)return false;
 const order=w.orders?.[p.s]||'balanced';
 const ft=clamp(p.formTier||0,-2,2);
 const vp=passVisionProfile(p);
 const passProb=clamp((0.14+0.022*p.control+0.018*p.pass+0.036*ft+(oppDist<3.2?0.15:0)+(order==='possession'?0.07:order==='counter'?0.05:0)-0.011*Math.max(0,v-13))*vp.oneTouchMult,0.02,0.52);
 if(w.rand()>passProb)return false;
 const line=offLine(w,p.s);
 const maxOneTouchDist=vp.tier==='rough'?12.0:vp.tier==='regular'?17.5:22.5;
 let best=null,bestScore=-1e4;
 for(const q of w.teams[p.s]){
  if(q===p||q.out||!q.i||q.id===f.from&&oppDist>3.4&&q.job!=='give-and-go')continue;
  const dist=gap(p,q);if(dist<4.5||dist>maxOneTouchDist)continue;
  if(depth(w,p.s,q.x)>line+0.05)continue;
  const ang=Math.abs(wrap(bearing(q.x-p.x,q.z-p.z)-p.yaw));
  if(ang>vp.oneTouchCone)continue;
  let blocked=false;
  for(const opp of w.teams[1-p.s]){
   if(opp.out)continue;
   const [u,h]=aimLine(b,q,opp);
   if(u>0.08&&u<0.94&&h<1.12){blocked=true;break}
  }
  if(blocked)continue;
  const [,qSpace]=nearest(w,1-p.s,q);
  if(qSpace<2.3)continue;
  const prog=d*(q.x-p.x);
  const sc=prog*0.24+Math.min(qSpace,7)*0.48-ang*0.95+(q.job==='give-and-go'?3.1:q.job==='pocket'?1.8:q.job==='triangle'?1.3:0);
  if(sc>bestScore){bestScore=sc;best=q}
 }
 if(!best||bestScore<1.25)return false;
 const eta=clamp(gap(p,best)/14.5,0.24,1.2);
 const tx=clamp(best.x+best.vx*eta*vp.leadSkill,1,104),tz=clamp(best.z+best.vz*eta*vp.leadSkill,1.2,66.8);
 if(w.teamStats?.[p.s])w.teamStats[p.s].passesOk++;
 w.lastPassBy[p.s]={uid:f.fromUid,num:f.fromNum,toUid:p.uid,toId:p.id,t:w.t};
 note(w,'complete',p,{from:f.from});
 const ok=release(w,p,{type:'pass',x:tx,z:tz,to:best.id,loft:false,oneTouch:true});
 if(ok){w.stats.oneTouch=(w.stats.oneTouch||0)+1;p.ready=w.t+.24;return true}
 return false;
}
export function freeContact(w){
 const b=w.ball,f=w.flight;
 if(b.y>2.52)return;
 const fastMode=(w.halfSecs||105)<=140;
 const eligible=[];
 for(const p of w.players){
  if(p.out||p.ready>w.t||p.lock>w.t||f&&f.from===p.id&&w.t<f.ignore)continue;
  const isAerialKing = p.aceSkill === 'aerial_king';
  if(Math.abs(p.x-b.x)>.88||Math.abs(p.z-b.z)>.88)continue;
  const h=b.y,d=gap(p,b);
  // Protect freshly poked/deflected balls from being instantaneously vacuumed inside the duel tangle!
  if(f&&(f.type==='poke'||f.type==='deflect')&&w.t-f.time<.44)continue;
  // Pro spatial awareness: non-target teammates along a crisp pass corridor step aside / dummy the ball cleanly
  // to the intended receiver instead of accidentally deflecting their own teammate's pass!
  if(f&&f.type==='pass'&&f.s===p.s&&f.to&&f.to!==p.id&&b.y<1.45){
   const toP=w.by[f.to];
   const bSpdNow=len(b.vx,b.vz);
   if(toP&&!toP.out&&bSpdNow>5.0&&w.t-f.time<1.45&&gap(p,toP)>1.35){
    // Only let it through if the ball is genuinely heading toward the intended receiver
    const toDx=toP.x-b.x,toDz=toP.z-b.z;
    if(toDx*b.vx+toDz*b.vz>0)continue;
   }
  }
  // The foot has a finite reach. A pass moving out of a defender's
  // reach cannot be collected merely because their circles overlap.
  if(f&&w.t-f.time<.16&&p.s!==f.s&&d>.24&&
    (b.x-p.x)*(b.vx-p.vx)+(b.z-p.z)*(b.vz-p.vz)>0)continue;
  const blockReachBonus = (f && p.s !== f.s && f.type === 'shot' && depth(w, p.s, b.x) < 36)
    ? (w.orders?.[p.s] === 'defend' ? 0.16 : w.orders?.[p.s] === 'counter' ? 0.06 : w.orders?.[p.s] === 'attack' ? -0.05 : 0)
    : 0;
  const ironReach = (f && p.s !== f.s && p.aceSkill === 'iron_wall') ? (f.type === 'shot' ? 0.08 : 0.06) : 0;
  const slicePenalty = (f && p.s !== f.s && f.slicePass) ? -0.18 : 0;
  const aceShotSlip = (f && p.s !== f.s && f.type === 'shot' && p.aceSkill !== 'iron_wall' && (f.aceShot || (f.gkMod || 0) < -0.15)) ? -0.14 : 0;
  const groundReach=clamp(((fastMode&&f&&p.s!==f.s&&f.type==='shot')?.38:(fastMode&&f&&p.s!==f.s)?.475:.777) + blockReachBonus + ironReach + slicePenalty + aceShotSlip, 0.24, 0.795);
  const headCeiling = 1.84 + p.head * .033 + (isAerialKing ? 0.38 : 0);
  if(h>headCeiling||d>(h>1.55?(isAerialKing?.77:.58):h>1?(isAerialKing?.77:.64):groundReach))continue;
  if(!p.i&&w.keeperTouch&&!(f?.s===p.s&&f.type==='pass')&&depth(w,p.s,p.x)<16.5&&Math.abs(p.z-34)<20.16)continue;
  eligible.push({p,d})
 }
 if(!eligible.length)return;
 const contested = eligible.length > 1;
 if(contested){
  for(const a of eligible){
   const aerialBoost = b.y > 1.15 && a.p.aceSkill === 'aerial_king' ? 2.4 : 0;
   const crossAttLeap = f && (f.cross || f.hit?.restart === 'corner') && a.p.s === f.s && depth(w, a.p.s, a.p.x) > 84 ? 1.65 : 0;
   const ironBoost = f && a.p.s !== f.s && a.p.aceSkill === 'iron_wall' ? 1.5 : 0;
   a.power=a.p.strength+a.p.control*.55+(a.p.formTier||0)*.65+aerialBoost+crossAttLeap+ironBoost+w.rand()*9-a.d*3;
  }
  eligible.sort((a,b)=>b.power-a.power);
  w.stats.ties=(w.stats.ties||0)+1
 }
 const {p,d}=eligible[0];
 if(w.off?.has(p.id)&&w.offside){w.offside(w,p);return}
 const v=len(b.vx,b.vz);
 // Friendly throw-in receivers chest/foot-control the ball cleanly instead of blindly nodding it 20m to an opponent!
 const friendlyThrowChest = f?.hit?.restart === 'throw' && f.s === p.s && !contested && b.y < 1.92;
 const inBoxHeadZone = depth(w, p.s, p.x) > 83 && Math.abs(p.z - 34) < 19.0;
 const aerialDelivery = Boolean(f?.loft || f?.cross || f?.hit?.restart === 'corner' || f?.aceId === 'whipped_cross' || f?.aceId === 'set_piece');
 // Close the 1.38-1.56m box header dead-zone on attacking crosses/corners while keeping Aerial King dominant from 1.20m!
 const attBoxCrossHead = inBoxHeadZone && aerialDelivery && p.s === f?.s && b.y > 1.38;
 if(!friendlyThrowChest && (b.y>1.56||attBoxCrossHead||(p.aceSkill==='aerial_king'&&((inBoxHeadZone&&b.y>1.20&&aerialDelivery)||(contested&&b.y>1.18))))){headBall(w,p,b,contested);return}
 // Authentic first-time box volley when meeting a knee-to-chest cross/bounce (0.40-1.38m) in shooting range
 if(p.i&&b.y>=0.40&&b.y<=1.38&&(!f||f.type!=='shot')&&depth(w,p.s,p.x)>85&&Math.abs(p.z-34)<18.5){
  const defVolleyMult = w.orders?.[1 - p.s] === 'defend' ? 0.45 : 1.0;
  const volleyChance=clamp((0.46+0.045*p.shoot+(p.aceSkill==='poacher'?0.26:0)+(f?.cross||f?.hit?.restart==='corner'||f?.aceId==='whipped_cross'?0.28:0))*defVolleyMult,0.16,0.95);
  if(w.rand()<volleyChance){volleyShot(w,p,b);return}
 }
 // Authentic one-touch ground pass or box finish before dead-stopping the ball
 if(!contested&&tryOneTouch(w,p,b,f,v))return;
 const opposing=f&&p.s!==f.s;
 // Pro ball-reception floor: routine uncontested ground passes from teammates NEVER ricochet 10m off shins!
 // Only opposing interceptions/blocks, contested battles, high aerial drops, or scorching bullets can trigger a miscontrol bounce.
 const friendlyHardDelivery = !opposing && (contested || b.y > 0.50 || v > 18.8 || (p.control <= 4.5 && v > 15.2));
 if(f&&v>6&&f.type!=='poke'&&f.type!=='deflect'&&!friendlyThrowChest&&(opposing||friendlyHardDelivery)){
  const shot=f.type==='shot';
  const ft=clamp(p.formTier||0,-2,2);
  const formTrap=.082*ft;
  const friendlyAceBonus=!opposing&&['through_pass','whipped_cross','set_piece'].includes(f.aceId)?.12:0;
  const poacherTrapBonus=!opposing&&p.aceSkill==='poacher'&&depth(w,p.s,p.x)>80?.08:0;
  const trapCap=opposing
    ? (ft<0?clamp(0.972+0.031*ft,0.905,0.972):clamp(0.972+0.011*ft,0.972,0.994))
    : (ft<0?clamp(0.985+0.022*ft,0.935,0.985):clamp(0.988+0.006*ft,0.988,0.997));
  const speedPen=(opposing?.026:.015)*Math.max(0,v-(opposing?6:15.2));
  const trap=clamp((opposing?0.965:0.985)+.050*p.control+formTrap+friendlyAceBonus+poacherTrapBonus-speedPen-(opposing?.24:0)-(shot?.40:0)-(b.y>.75?.24:b.y>.50?.11:0)-(contested?.14:0),.06,trapCap);
  if(w.rand()>trap){
   const side=w.rand()-.5;
   const ironBlock=opposing&&shot&&p.aceSkill==='iron_wall';
   const defDepth = depth(w, p.s, b.x);
   const nearEndlineBlock = opposing && !ironBlock && defDepth < 19.0 && (shot || f.cross || f.hit?.cross);
   const glancing=opposing&&((shot&&!ironBlock)||f.cross||f.hit?.cross)&&(d>.34 || nearEndlineBlock);
   const h=glancing?clamp(.40+(d-.34)*.75, .40, .82):0;
   let vx=ironBlock?dir(w,p.s)*18:(h*b.vx+dir(w,p.s)*(opposing?3.6:1.8)*(1-h));
   let vz=ironBlock?(side*6.5):(h*b.vz+side*(glancing?22:opposing?14:7.5));
   // Realistic blocked shot / cut-out cross inside own box: ~65% deflects wide past endline for a corner (never into own net!)
   if (nearEndlineBlock && w.rand() < 0.65) {
    const awayPost = b.z >= 34 ? 1 : -1;
    vx = -dir(w, p.s) * (defDepth + 4.5);
    vz = awayPost * (8.5 + w.rand() * 7.5);
   }
   // Iron Wall blocks clear decisively upfield; opposing deflections bounce cleanly; rare friendly miscontrol is a realistic bobble (never a 17m pinball rocket!)
   const defSpd=ironBlock?clamp(13.5+w.rand()*4.5,13.5,18.0)
     : opposing?clamp(v*(glancing?.58+w.rand()*.24:.34+w.rand()*.28),7.2,17.5)
     : clamp(v*(.22+w.rand()*.14),3.8,7.4);
   const defLoft=ironBlock?(2.6+w.rand()*1.1):opposing?(b.y>.45?1.9+w.rand()*.8:.52+w.rand()*.45):(b.y>.50?.85+w.rand()*.45:.24+w.rand()*.24);
   strike(b,b.x+vx,b.z+vz,defSpd,defLoft);
   if(shot&&opposing)w.deflected=w.by[f.from];
   if(opposing&&p.aceSkill==='iron_wall')recordAceTrigger(w,p,'iron_wall',shot?'门前封堵':'铁闸拦截');
   const dHit=note(w,shot?'block':'deflect',p,{from:f.from});
   if(!opposing)w.onRelease?.(w,p,{type:'deflect'});
   p.ready=w.t+(opposing?.42:.34);w.last=p;
   w.flight={type:'deflect',from:p.id,s:p.s,time:w.t,ignore:w.t+(opposing?.38:.30),hit:dHit};
   spur(w);return
  }
 }
 if(f){
   if(f.type==='pass'&&p.s===f.s)note(w,'complete',p,{from:f.from});
   if(opposing&&f.type!=='poke'){
    if(p.aceSkill==='iron_wall')recordAceTrigger(w,p,'iron_wall','铁闸拦截');
    note(w,'intercept',p,{from:f.from});
   }
   p.prev=f.from
 }else note(w,'recover',p);
 // If contested 50/50 loose ball, put all runner-ups into clear recovery so they don't immediately re-tangle
 if(contested&&eligible[1]){
  for(let k=1;k<eligible.length;k++){
   const rUp=eligible[k].p;
   rUp.ready=Math.max(rUp.ready,w.t+.55);
   rUp.lock=Math.max(rUp.lock,w.t+.32);
  }
 }
 gain(w,p);
 if(contested||opposing||!f)w.claimUntil=Math.max(w.claimUntil||0,w.t+.85);
 w.off=null;spur(w)
}
function gkCarryInHands(w, p) {
 // Authentic goalkeeper ball-in-hands walk/jog: carries 2-4 steps toward clean box edge away from pressing striker!
 const d = dir(w, p.s);
 let frontBlocker = null, minFrontD = 99;
 let nearOpp = null, nearOppD = 99;
 for (const opp of w.teams[1 - p.s]) {
  if (opp.out) continue;
  const dist = gap(p, opp);
  if (dist < nearOppD) { nearOppD = dist; nearOpp = opp; }
  const dx = (opp.x - p.x) * d, dz = Math.abs(opp.z - p.z);
  if (dx > -1.0 && dx < 8.5 && dz < 3.8 && dist < minFrontD) {
   minFrontD = dist; frontBlocker = opp;
  }
 }
 // If an opponent is standing in front as GK is about to drop the ball, hold slightly longer and sidestep cleanly away!
 const heldDur = w.t - (p.handsStart || w.t);
 if (frontBlocker && (p.hands - w.t) <= 0.18 && heldDur < 2.85) {
  p.hands = w.t + 0.55;
  p.next = p.hands;
  p.touch = p.hands;
 }
 if (w.t >= (p.handsMoveAt || 0)) {
  p.handsMoveAt = w.t + 0.22;
  const curD = depth(w, p.s, p.x);
  let aimD = clamp(curD + 1.6, 6.2, 12.2);
  if (frontBlocker) {
   const blkD = depth(w, p.s, frontBlocker.x);
   // Never walk straight into a striker blocking our front lane: hold depth or step slightly back while moving laterally!
   if (blkD > curD - 0.5 && blkD < curD + 6.5) {
    aimD = clamp(curD - 0.4, 5.2, 11.2);
   }
  }
  const dodgeOpp = frontBlocker || (nearOppD < 10.5 ? nearOpp : null);
  let aimZ = p.z;
  if (dodgeOpp) {
   const away = p.z >= dodgeOpp.z ? 1 : -1;
   const stepZ = frontBlocker ? 4.4 : 3.2;
   const alt = (p.z + away * stepZ > 48.5 || p.z + away * stepZ < 19.5) ? -away : away;
   aimZ = clamp(p.z + alt * stepZ, 19.5, 48.5);
  } else {
   aimZ = clamp(p.z + (34 - p.z) * 0.18, 21, 47);
  }
  const dest = pos(w, p.s, aimD, aimZ);
  const distToDest = gap(p, dest);
  target(p, dest.x, dest.z, distToDest > 1.0 ? 2.55 : 1.05, 'hands');
  p.face = bearing(d, (34 - p.z) * 0.04);
  p.faceUntil = w.t + 0.24;
 }
}
export function liveStep(w){
 const p=w.own;
 if(p&&p.lock<=w.t){
  if(p.hands>w.t)gkCarryInHands(w,p);
  else control(w,p);
 }
 const center=w.center||={x:w.ball.x,z:w.ball.z};
 center.x+=DT*1.45*(w.ball.x-center.x);center.z+=DT*1.45*(w.ball.z-center.z);
 const side=w.own?.s??w.flight?.s??w.last?.s;
 if(side!=null){support(w,side);defend(w,1-side)}
 if(!w.own)compete(w);
 if(w.keepers)w.keepers(w);
 const b=w.ball,ox=b.x,oz=b.z,oy=b.y;
 advance(w);
 if(p&&p.hands>w.t){
   const t=p.hands-w.t,a=0.34;
   b.x+=(p.x+sine(p.yaw)*.36-b.x)*a;b.z+=(p.z+cosine(p.yaw)*.36-b.z)*a;
   b.y+=(R+1.02*clamp((t-.06)/.27)-b.y)*a;
   b.vx=b.vz=b.vy=0
 }else roll(b);
 if(w.outside&&w.outside(w,ox,oz,oy))return;
 if(w.own){
  const carrier=w.own;
  const lead=gap(carrier,b),age=w.t-(carrier.lastContact??w.t);
  const inGrace=w.t<(carrier.graceUntil||0);
  const isComposed=carrier.job==='scan'||carrier.job==='windup'||carrier.job==='shield';
  const maxLead=(inGrace||carrier.job==='windup')?2.68:2.18;
  const closing=((b.x-carrier.x)*(carrier.vx-b.vx)+(b.z-carrier.z)*(carrier.vz-b.vz))/Math.max(.01,lead);
  const beyond=!inGrace&&!isComposed&&lead>1.36&&age>1.25&&len(b.vx,b.vz)<1.35&&closing<.30;
  // Only auto-steal on genuinely exposed heavy touches (>1.06m from carrier while defender reaches <0.62m first!)
  const stealer=w.t>=(w.claimUntil||0)&&lead>1.06&&age>(inGrace?.46:.38)
    ? w.teams[1-carrier.s].find(q=>!q.out&&q.ready<=w.t&&q.lock<=w.t&&gap(q,b)<.62&&gap(q,b)<lead-.22)
    : null;
  if(stealer){
   // Decisive dispossession on exposed heavy touch: beat carrier staggers 0.52s, stealer cleanly takes & breaks away!
   lose(w,carrier,true,stealer);
   carrier.ready=w.t+.56;
   stealer.lock=w.t;stealer.ready=w.t;
   gain(w,stealer,{fromTackle:true,loser:carrier});
   note(w,'won',stealer);
  }else if(lead>maxLead||beyond){
   note(w,'loose',carrier);lose(w,carrier,false);
   carrier.lock=Math.max(carrier.lock,w.t+.26);
   carrier.ready=Math.max(carrier.ready,w.t+.56);
   if(len(b.vx,b.vz)<4.5){
    const crowdQ=w.teams[1-carrier.s].find(q=>!q.out&&gap(q,b)<2.6);
    if(crowdQ){
     const awayEnd = b.x < 8 ? 5.5 : b.x > 97 ? -5.5 : dir(w, 1 - carrier.s) * 4.5;
     const ax=awayEnd+(b.x-crowdQ.x)*2.0,az=(b.z<34?-1:1)*(3.8+w.rand()*2.4)+(b.z-crowdQ.z)*1.2;
     strike(b,b.x+ax,b.z+az,9.2+2.6*w.rand(),.28);
     w.flight={type:'poke',from:carrier.id,s:carrier.s,time:w.t,ignore:w.t+.42};
    }
   }
  }else challenge(w,carrier)
 }else if(!w.keeperTouch||!w.keeperTouch(w))freeContact(w);
}
