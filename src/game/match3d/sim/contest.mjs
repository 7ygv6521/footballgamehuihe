import {bearing,sine,cosine,wrap} from './world.mjs';
import {advance,roll,strike,note,clamp,len,gap,dir,depth,pos,target,recordAceTrigger,hasSkill,DT,R} from './world.mjs';
import {support,read,go,roles} from './support.mjs';
import {arrival,defend} from './defense.mjs';
import {gain,control,release,nearest,aimLine,offLine,passVisionProfile} from './onball.mjs';
import {getCohesion} from './team-brain.mjs';
import {goalAccess} from './spatial.mjs';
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
  let midInterceptor = null;
  if (isPassFlight && !f.loft && s !== f.s) {
   let bestMid = Infinity;
   for (const p of w.teams[s]) {
    if (!p.i || p.out || p.lock > w.t || p === first || !p.pursuit || p.pursuit === last) continue;
    const dStep = gap(p, p.pursuit);
    if (dStep > 2.15 || (p.back && !p.wide && dStep > 1.65)) continue;
    const lagM = Math.max(0, p.ready - w.t) + 0.14;
    const margin = (arrival(p, p.pursuit) + lagM) - (p.pursuit.t || 0);
    if (margin <= 0.04 && dStep < bestMid) { bestMid = dStep; midInterceptor = p; }
   }
  }
  for(const p of w.teams[s]){
   if(!p.i||p.out||p.lock>w.t||!p.pursuit)continue;
   const rec=p.id===f?.to;
   // During an active pass in flight:
   // - Attacking team: ONLY the intended receiver moves to collect (unless unreachable, then nearest 1 fallback).
   // - Defending team: closest target defender + at most 1 mid-corridor ground interceptor within immediate stride reach!
   let shouldRace = false;
   if (isPassFlight) {
    if (p.s === f.s) {
     shouldRace = rec || (!intendedCanReach && first === p);
    } else {
     shouldRace = (first === p && (p.cost <= (last.t || 0) + 0.52 || gap(p, b) < 4.2)) || p === midInterceptor;
    }
   } else {
    shouldRace = first === p || rec;
   }
   if(shouldRace){
    const a=p.pursuit;
    // Symmetric human reaction beat after pass release: neither receiver nor opposing defender telepathically bursts at t=0.00s!
    const isAcePass = Boolean(f?.aceId && ['through_pass', 'whipped_cross', 'set_piece', 'trivela_switch'].includes(f.aceId));
    const passAge = isPassFlight ? (w.t - f.time) : 99;
    const isAttCross = isPassFlight && (f.cross || depth(w, f.s, last.x) > 78);
    const pCoh = getCohesion(w, p.s);
    const recLag = rec && isPassFlight && !isAcePass ? clamp(0.155 - 0.009 * (p.mental || 5.5) - 0.065 * pCoh.elite + 0.040 * pCoh.rust, 0.035, 0.20) : 0;
    const defLag = !rec && isPassFlight && p.s !== f.s ? clamp(0.19 - 0.009 * (p.mental || 5.5) + (isAttCross ? 0.045 : 0) - 0.050 * pCoh.elite + 0.035 * pCoh.rust, 0.075, 0.28) : 0;
    const reacting = (rec && passAge < recLag) || (!rec && defLag > 0 && passAge < defLag);
    const runPace = reacting ? clamp(len(p.vx, p.vz) + 1.15, 3.6, 5.2) : 8.95;
    const aDepth = depth(w, s, a.x);
    const cantBeatReceiver = isPassFlight && p.s !== f.s && aDepth < 33 && Math.abs(a.z - 34) < 15.5
      && (arrival(p, a) + Math.max(0, p.ready - w.t) + 0.12 >= (a.t || 0) + 0.04);
    const lastCentralMan = cantBeatReceiver
      && !w.teams[s].some(o => o !== p && o.i && !o.out && depth(w, s, o.x) < aDepth - 1.2 && Math.abs(o.z - a.z) < 8.8);
    if (lastCentralMan) {
     const cushionPt = pos(w, s, Math.max(2.4, aDepth - 1.55), clamp(a.z + (34 - a.z) * 0.14, 15, 53));
     target(p, cushionPt.x, cushionPt.z, runPace, 'cover');
    } else {
     // Aim slightly past the contact so the receiver need not plant on a spot.
     const m=clamp((gap(a,p)-1)/2)*.75,scale=m/Math.max(.2,gap(a,p));
     target(p,a.x+scale*(a.x-p.x),a.z+scale*(a.z-p.z),runPace,rec?'receive-run':'race');
     // Pre-Scan Half-Turn IQ: in the final 0.45s before receiving a pass, high-IQ receivers check space ahead & open body toward opp goal!
     if (rec && isPassFlight && !reacting && (a.t || 0) <= 0.48 && (p.mental || 5.5) >= 4.2) {
      const pD = depth(w, s, a.x);
      if (pD >= 22 && pD <= 86) {
       let minAheadOpp = 99;
       for (const o of w.teams[1 - s]) {
        if (!o.i || o.out) continue;
        if (depth(w, s, o.x) >= pD - 1.5) minAheadOpp = Math.min(minAheadOpp, gap(a, o));
       }
       if (minAheadOpp >= 4.2) {
        p.face = bearing(dir(w, s), (34 - a.z) * 0.035);
        p.faceUntil = w.t + 0.22;
       }
      }
     }
    }
    p.next=w.t+(reacting ? .075 : .15)
   }else if(p===secondMan&&p.next<=w.t){
    read(w,p,.26);
    const q=pos(w,s,clamp(depth(w,s,last.x)-4.5,4,98),clamp(last.z+(p.z<last.z?-1:1)*4.8,4,64));
    go(p,q,6.2,'second')
   }
  }
  // V5.3 Shot-Rebound Anticipation: 2-3 attacking forwards/mids sprint into the 6-yard box immediately when a shot is struck!
  if (f?.type === 'shot' && s === f.s) {
   const goalBox = pos(w, s, 99.0, 34);
   const crashers = w.teams[s]
    .filter(p => p.i && !p.out && p.lock <= w.t && p.id !== f.from && depth(w, s, p.x) > 68 && gap(p, goalBox) < 28)
    .sort((a, b) => gap(a, goalBox) - gap(b, goalBox))
    .slice(0, 3);
   for (let ci = 0; ci < crashers.length; ci++) {
    const cp = crashers[ci];
    const zOff = ci === 0 ? -3.4 : ci === 1 ? 3.4 : 0;
    const dest = pos(w, s, ci === 2 ? 94.5 : 99.0, 34 + zOff);
    target(cp, dest.x, dest.z, 8.65, 'follow-shot');
    cp.next = w.t + 0.14;
   }
  }
 }
}
function challenge(w,p){
 const b=w.ball;
 if(w.t<w.claimUntil||p.hands>w.t||b.y>.68)return;
 for(const q of w.teams[1-p.s]){
   if(q.out||q.lock>w.t||q.ready>w.t||q.tryAt>w.t||!q.i&&(!w.rules||depth(w,q.s,q.x)>16.5||Math.abs(q.z-34)>20))continue;
   // V6.2.6 + V1.1: Dedicated Goalkeeper 1v1 Box Dive-Smother (uses q.keep + hand reach + sweeper_gk skill inside own penalty area!)
   if(!q.i){
     const toBallGk=gap(q,b);
     const isSweeperSkill = hasSkill(q, 'sweeper_gk');
     const isMiracleGk = hasSkill(q, 'miracle_save');
     const gkSmotherReach = 1.62 + (q.styleTag === '清道夫门将' ? 0.12 : 0) + (isSweeperSkill ? 0.12 : 0) + (isMiracleGk ? 0.10 : 0);
     if(toBallGk > gkSmotherReach) continue;
     q.tryAt = w.t + 0.24;
     const gkWin = clamp(0.46 + 0.048*(q.keep - p.dribble) + 0.02*(q.mental - p.run) + (gap(b,p) > 0.52 ? 0.16 : 0) + (isMiracleGk ? 0.10 : 0) + (isSweeperSkill ? 0.09 : 0), 0.22, 0.90);
     const gkFoul = clamp(0.068 + (p.dribble > q.keep ? 0.032 : 0) + (hasSkill(p, 'ankle_breaker') ? 0.025 : 0) - (isSweeperSkill ? 0.022 : 0), 0.035, 0.14);
     const roll = w.rand();
     note(w, 'dive', q, { dist: +toBallGk.toFixed(2), dx: b.x - q.x, dz: b.z - q.z, y: +b.y.toFixed(2), smother: true });
     if(roll < gkFoul && w.foul){ q.lock = w.t + 0.42; q.ready = w.t + 0.58; w.foul(w, q, p, true, false); return; }
     if(roll < gkFoul + gkWin){
       if(w.teamStats?.[q.s]) w.teamStats[q.s].saves++;
       if(isSweeperSkill) recordAceTrigger(w, q, 'sweeper_gk', '出击封堵');
       const cleanGrab = toBallGk < 1.32 && w.rand() < 0.62;
       lose(w, p, true, q);
       if(cleanGrab){
         q.lock = w.t; q.ready = w.t;
         gain(w, q, { catchHands: true });
         q.handsStart = w.t; q.hands = w.t + 1.2 + 0.45 * w.rand(); q.next = q.hands; q.touch = q.hands;
         b.vx = b.vz = b.vy = 0;
         note(w, 'catch', q, { dist: +toBallGk.toFixed(2), shot: false, smother: true });
       } else {
         const awayZ = (b.z >= 34 ? 1 : -1) * (6.5 + w.rand() * 5.0);
         strike(b, b.x + dir(w, q.s) * (8.5 + w.rand() * 4.5), b.z + awayZ, 11.5 + w.rand() * 3.5, 0.8 + w.rand() * 0.7);
         w.last = q; q.lock = w.t + 0.30; q.ready = w.t + 0.40;
         note(w, 'save', q, { dist: +toBallGk.toFixed(2), shot: false, smother: true });
       }
       spur(w); return;
     }
     q.lock = w.t + 0.34; q.ready = w.t + 0.48;
     continue;
   }
   const isIron = hasSkill(q, 'iron_wall');
   const isSlideReaper = hasSkill(q, 'slide_reaper');
   const pPressResist = hasSkill(p, 'press_resist');
   const ta = w.tuning?.tackleAggro ?? 1;
   const taReach = ta === 1 ? 0 : clamp((ta - 1) * 0.16, -0.16, 0.24);
   // V6.2.2 + V1.1: Realistic 1v1 standing & slide tackle reach with slide_reaper clean extension!
   const standReach = (isIron ? 1.10 : 1.04) + taReach;
   const slideReach = (isSlideReaper ? 1.40 : isIron ? 1.30 : 1.24) + taReach;
   const toBall=gap(q,b);
   const qDepth = depth(w, q.s, b.x);
   const pAttD = depth(w, p.s, p.x);
   const inOwnBox = qDepth < 16.5 && Math.abs(b.z - 34) <= 20.16;
   const maxChallengeReach = inOwnBox ? Math.max(slideReach, 1.48) : slideReach;
   if(toBall>maxChallengeReach)continue;
   const body=gap(p,q),ahead=((q.x-p.x)*sine(p.yaw)+(q.z-p.z)*cosine(p.yaw))/Math.max(.01,body);
   const rear=ahead<-.34;
   const pSpd=len(p.vx,p.vz);
   const exposed=gap(b,p)>.56||pSpd>4.55;
   const inDangerFK = !inOwnBox && pAttD >= 64.0 && pAttD < 88.5 && Math.abs(p.z - 34) <= 23.5;
   const inBoringMid = pAttD < 62.0;
   let slide = false;
   if (toBall > standReach) {
     // Outer stretched band: occasional slide lunge; inside box desperate last-ditch lunges against shots/drives happen realistically!
     const boxDesperateLunge = inOwnBox && (p.pending?.type === 'shot' || exposed || toBall <= 1.42);
     const canSlide = (exposed || isSlideReaper || boxDesperateLunge) && q.pref.xTough >= -1 && (!rear || body <= 1.45);
     const slideProb = (boxDesperateLunge ? 0.36 : qDepth < 34 ? 0.15 : 0.10) + (isSlideReaper ? 0.18 : 0) + (q.pref.xTough >= 1 ? 0.045 : 0) + (rear ? -0.025 : 0);
     if (!canSlide || w.rand() > slideProb) { q.tryAt = Math.max(q.tryAt, w.t + 0.10); continue; }
     slide = true;
   } else if (rear) {
     if (body > 1.38) continue;
     slide = (q.pref.xTough >= 0 || isSlideReaper) && w.rand() < (isSlideReaper ? 0.20 : 0.12);
   } else {
     // Inside standing tackle range: stay on feet unless slide_reaper or tough-tackler in high-speed duel
     slide = exposed && pSpd > 4.9 && (isSlideReaper || q.pref.xTough >= 1) && w.rand() < (isSlideReaper ? 0.14 : 0.06);
   }
   const qOrder = w.orders?.[q.s] || 'balanced';
   const calmActive = (w.calmUntil?.[q.s] || 0) > w.t;
   const agitateActive = (w.agitateUntil?.[q.s] || 0) > w.t;
   const orderPress = qOrder === 'attack' ? (qDepth > 56 ? 1.06 : 1.00)
     : qOrder === 'possession' ? (qDepth > 40 ? 1.03 : 0.98)
     : qOrder === 'defend' ? (qDepth < 46 ? 1.38 : 0.92)
     : qOrder === 'counter' ? (qDepth < 46 ? 1.18 : 0.96)
     : 1.02;
   const pressMult = orderPress * (agitateActive ? 1.12 : calmActive ? 0.94 : 1.0);
   const taCd = ta === 1 ? 1 : clamp(Math.sqrt(ta), 0.55, 1.50);
   q.tryAt=w.t+(0.33+w.rand()*.18)/((((qOrder==='defend'||qOrder==='counter')&&qDepth<44)||isIron||isSlideReaper?1.15:1)*taCd);
   // V1.1: Balanced box challenge caution (cautious on reckless slides, NOT frozen inside own box!)
   const boxSlideCaution = (slide && qDepth < 18) ? (isSlideReaper ? 0.90 : 0.78) : 1.0;
   const risk=(rear?.38:slide?(isSlideReaper?.76:.68):exposed?.80:.66)*pressMult*(isIron?1.08:1)*boxSlideCaution*ta;
   const restraint=(q.book?.74:1)*(slide && qDepth<16.5?(isSlideReaper?.90:.80):1);
   if(w.rand()>risk*restraint*(1+.13*q.pref.xTough))continue;

   // V1.1 Personality × Opponent-Position Foul & Penalty Ecology:
   // Cut boring midfield whistles (~60%), raise exciting dangerous-FK & genuine penalty-box drama!
   const stMark = q.style?.markTightness ?? 0.5;
   const defTough = clamp(q.pref.xTough || 0, -2, 2);
   const defFatigueRash = Math.max(0, 0.72 - q.energy) * 0.28 + Math.max(0, 6.4 - (q.mental || 5.5)) * 0.032;
   const attFlairDraw = (hasSkill(p, 'ankle_breaker') ? 0.060 : 0) + (hasSkill(p, 'turbo_surge') && pSpd > 5.4 ? 0.040 : 0) + clamp((p.dribble - 7.0) * 0.015, 0, 0.045);
   const isShieldingBarge = p.idea?.type === 'shield' && qDepth >= 16.5;
   const cynicalCounter = rear && (w.counterWindowUntil?.[p.s] || 0) > w.t && pAttD >= 44;
   const zoneFoulMult = inOwnBox
     ? ((rear || slide) ? 1.25 : 0.96)
     : inDangerFK
       ? 1.58
       : inBoringMid
         ? (cynicalCounter ? 0.85 : (defTough >= 1 && stMark > 0.66) ? 0.52 : 0.30)
         : 0.74;
   const cleanSkillMult = (slide && isSlideReaper) ? 0.55 : isIron ? 0.74 : 1.0;
   const foulBase = (rear ? (ahead < -.78 ? .42 : .33) : slide ? .34 : .20)
     + (isShieldingBarge ? .12 : 0)
     + defTough * .026
     + (stMark - .5) * .085
     + defFatigueRash
     + (inDangerFK || inOwnBox ? attFlairDraw : 0)
     + (agitateActive ? .030 : 0);
   const foul = clamp(foulBase * zoneFoulMult * (calmActive ? .78 : 1) * cleanSkillMult, .018, .56);
   const formDiff=clamp((q.formTier||0)-(p.formTier||0),-4,4);
   const defOwnBoxBonus = (qOrder === 'defend' && qDepth < 46) ? 0.08 : (qOrder === 'counter' && qDepth < 44) ? 0.04 : 0;
   const ironBonus = isIron ? 0.10 : 0;
   const slideSkillBonus = (slide && isSlideReaper) ? 0.14 : 0;
   const pressResistPen = (pPressResist && !slide) ? -0.10 : (pPressResist && slide) ? -0.05 : 0;
   const win=clamp(.41*(0.75+0.25*ta)+(slide?.08:0)+.036*(q.press-p.dribble)+.024*(q.strength-p.strength)
    +.16*(q.energy-p.energy)+.028*formDiff+defOwnBoxBonus+ironBonus+slideSkillBonus+pressResistPen+(gap(b,p)>.72?.24:0),.14,.94);
   q.lock=w.t+(slide?(isSlideReaper?.26:isIron?.30:.52):(isIron?.16:.27));q.ready=q.lock+(isSlideReaper?.10:isIron?.12:.18);q.tryAt=q.ready+.38;
   const n=w.rand(),type=slide?'slide':'tackle';
   note(w,type,q,{victim:p.id,rear});
   if(n<foul&&w.foul){w.foul(w,q,p,slide,rear);return}
   if(n<foul+win){
    if(w.teamStats?.[q.s])w.teamStats[q.s].tacklesWon++;
    if(w.counterWindowUntil)w.counterWindowUntil[q.s]=w.t+(isSlideReaper?7.0:6.0);
    if(w.teamStats?.[q.s]&&depth(w,q.s,q.x)>56)w.teamStats[q.s].highRegains++;
    if(slide&&isSlideReaper)recordAceTrigger(w,q,'slide_reaper','精准放铲');
    else if(isIron)recordAceTrigger(w,q,'iron_wall','铁闸抢断');
    // If another opponent is already crowded within 2.5m of the tackle spot, cleanly poke the ball out of traffic instead of trapping in a pile!
    const crowdedDuel = w.teams[p.s].some(o => o !== p && !o.out && gap(o, b) < 2.6);
    const clean = !crowdedDuel && toBall < .78 && w.rand() < (isSlideReaper ? .74 : isIron ? .72 : .60);
    lose(w,p,true,q);
    if(clean){
      q.lock=w.t;q.ready=w.t;gain(w,q,{fromTackle:true,loser:p});w.claimUntil=Math.max(w.claimUntil||0,w.t+.92);note(w,'won',q);return
    }
    // Crisp poke cleanly out of the duel zone (near own byline, desperate tackles knock wide behind endline for a real-football corner!)
    const bylinePokeCorner = qDepth < 15.5 && (slide || Math.abs(b.z - 34) > 10.5) && w.rand() < 0.62;
    const awayPostZ = b.z >= 34 ? 1 : -1;
    const outX = bylinePokeCorner ? -dir(w, q.s) * (qDepth + 5.0) : (dir(w, q.s) * 6.6 + (b.x - p.x) * 2.4);
    const outZ = bylinePokeCorner ? (awayPostZ * (7.5 + w.rand() * 5.5)) : ((b.z < 34 ? -1 : 1) * (2.8 + w.rand() * 4.2) + (w.rand() - .5) * 4.0);
    w.last=q;q.ready=w.t+.34;
    strike(b,b.x+outX,b.z+outZ,bylinePokeCorner?(14.5+3.5*w.rand()):(11.4+3.6*w.rand()),bylinePokeCorner?(1.8+1.2*w.rand()):(.34+.35*w.rand()));
    const pHit=note(w,'poke',q);
    w.flight={type:'poke',from:q.id,s:q.s,time:w.t,ignore:w.t+.44,hit:pHit};return
   } else if (pPressResist && !slide && w.rand() < 0.55) {
    // Press-resistant carrier rides the standing challenge cleanly!
    recordAceTrigger(w, p, 'press_resist', '背身抗压');
   }
 }
}
function headBall(w,p,b,contested=false){
 const goal=pos(w,p.s,105,34), d=dir(w,p.s);
 const f=w.flight;
 if(f&&f.type==='pass'&&f.s===p.s&&f.from!==p.id){
  if(w.teamStats?.[p.s])w.teamStats[p.s].passesOk++;
  w.lastPassBy[p.s]={uid:f.fromUid,num:f.fromNum,name:f.fromName||w.names[f.from]||'',toUid:p.uid,toId:p.id,t:w.t};
  note(w,'complete',p,{from:f.from});
 }
 const isAerial = hasSkill(p, 'aerial_king');
 const nearOpp = contested || w.teams[1-p.s].some(q=>!q.out&&gap(q,p)<(isAerial?4.8:3.6));
 const oppLowBlock = w.orders?.[1-p.s] === 'defend';
 const maxHeadShotDist = isAerial ? (oppLowBlock ? 15.5 : 21.5) : oppLowBlock ? (nearOpp ? 11.4 : 13.8) : 19.5;
 if(gap(p,goal)<maxHeadShotDist){
   const formAim=clamp(1-.07*(p.formTier||0),.82,1.18)*(isAerial?0.58:1);
   const farSign=w.teams[1-p.s][0].z>34?-1:1;
   // V1.1 Authentic Premier League Headers: crisp far-post / near-post glancing & diving headers with realistic frame accuracy!
   const aimSign = w.rand() < 0.30 ? -farSign : farSign;
   const isCornerHead = f?.hit?.restart === 'corner';
   const headSkillAcc = clamp(1.16 - (p.head || 6.0) * 0.045, 0.72, 1.08);
   const cornerJostle = isCornerHead ? (isAerial ? 1.8 : 3.4) : 0;
   const aimOffH = isCornerHead ? (isAerial ? 2.45 : 2.05) : (isAerial ? 2.65 : 2.20);
   const aimZ = 34 + aimSign * aimOffH + (w.rand() - .5) * ((isAerial ? 2.6 : 4.8) + cornerJostle) * formAim * headSkillAcc;
   const hSpeed = isCornerHead
     ? (isAerial ? (15.4 + .76 * p.head) : (13.2 + .70 * p.head))
     : (isAerial ? ((16.8 + .92 * p.head) * 1.18) : (14.6 + .86 * p.head));
   const divingHead = b.y < 1.38;
   const hVy = isAerial ? (-0.75 + 0.98 * w.rand()) : divingHead ? (-0.65 + 0.85 * w.rand()) : (-0.58 + 1.18 * w.rand());
   strike(b,goal.x,aimZ,hSpeed,hVy);
   if(w.teamStats?.[p.s])w.teamStats[p.s].shots++;
   const ace = isAerial ? recordAceTrigger(w,p,'aerial_king','头球攻门') : null;
   const hit=note(w,'header',p,{contested:!!contested,diving:divingHead,...(ace?{aceId:ace.aceId,aceName:ace.aceName}:{})});
   const hGkMod = isCornerHead ? (ace ? -0.14 : 0.04) : (ace ? -0.26 : -0.06);
   w.flight={from:p.id,type:'shot',s:p.s,time:w.t,ignore:w.t+.19,hit,shotDist:+gap(p,goal).toFixed(1),shotCombo:true,...(ace?{aceId:ace.aceId,aceName:ace.aceName}:{}),...(hGkMod?{gkMod:hGkMod}:{})};
 }else{
   if(isAerial&&(nearOpp||b.y>1.35))recordAceTrigger(w,p,'aerial_king','高空争顶');
   const myD = depth(w, p.s, p.x);
   if (myD < 30) {
     // V8.4-C.10 #18: Defensive box headers either clear decisively upfield/wide OR, under tight cross pressure near the 6-yard box, nod safely over the own byline for a corner!
     const wideSign = b.z < 34 ? -1 : 1;
     const crossBehind = myD < 14.5 && (f?.cross || f?.hit?.cross || f?.hit?.restart === 'corner') && (contested || nearOpp) && w.rand() < (w.orders?.[p.s] === 'defend' ? 0.18 : 0.48);
     if (crossBehind) {
       const endX = pos(w, p.s, -2.5, 34).x;
       const endZ = 34 + wideSign * (7.2 + w.rand() * 7.5);
       strike(b, endX, endZ, 13.8 + w.rand() * 3.8, 3.8 + w.rand() * 1.6);
     } else {
       const clrX = clamp(b.x + d * (16 + w.rand() * 7), 2, 103);
       const clrZ = clamp(b.z + wideSign * (9 + w.rand() * 8), 3, 65);
       strike(b, clrX, clrZ, 11.2 + w.rand() * 3.4 + (isAerial ? 1.8 : 0), 3.4 + w.rand() * 1.1);
     }
     const hit = note(w, 'nod', p, { contested: !!contested, clearHead: true });
     w.flight = { from: p.id, type: 'nod', s: p.s, time: w.t, ignore: w.t + 0.22, hit };
   } else {
     // V8.4-C.10 #18: Midfield / attacking nod intentionally lays off to an open nearby teammate when available!
     let bestMate = null, bestSc = -1e4;
     for (const m of w.teams[p.s]) {
       if (m === p || m.out || !m.i) continue;
       const dm = gap(p, m);
       if (dm < 4.5 || dm > 21) continue;
       const [, mSp] = nearest(w, 1 - p.s, m);
       const prog = d * (m.x - p.x);
       const sc = Math.min(mSp, 7) * 1.2 + prog * 0.28 - dm * 0.18;
       if (sc > bestSc) { bestSc = sc; bestMate = m; }
     }
     if (bestMate && bestSc > 1.2) {
       const dm = gap(p, bestMate);
       const tx = clamp(bestMate.x + bestMate.vx * 0.45, 2, 103);
       const tz = clamp(bestMate.z + bestMate.vz * 0.45, 2, 66);
       strike(b, tx, tz, clamp(dm * 0.66 + 5.2, 8.8, 15.8), -0.15 + w.rand() * 0.85);
       const hit = note(w, 'nod', p, { contested: !!contested, diving: b.y < 1.44, directed: true, to: bestMate.id });
       w.flight = { from: p.id, type: 'nod', s: p.s, to: bestMate.id, time: w.t, ignore: w.t + 0.2, hit };
     } else {
       strike(b, clamp(b.x + d * 18, 2, 103), clamp(b.z + (w.rand() - 0.5) * 24, 4, 64), 9.5 + w.rand() * 5.2 + (isAerial ? 2.2 : 0), 1.15 + w.rand() * 0.95);
       const hit = note(w, 'nod', p, { contested: !!contested, diving: b.y < 1.44 });
       w.flight = { from: p.id, type: 'nod', s: p.s, time: w.t, ignore: w.t + 0.2, hit };
     }
   }
 }
 w.last=p;p.ready=w.t+.37;if(w.onRelease)w.onRelease(w,p,{type:'header'});spur(w)
}
function torsoKickTransfer(theta){
 return clamp(0.24 + 0.76 * Math.pow((1 + Math.cos(theta)) * 0.5, 1.40), 0.24, 1.0);
}
function volleyShot(w,p,b){
 const goal=pos(w,p.s,105,34),d=dir(w,p.s);
 const toGoalAng = Math.abs(wrap(bearing(goal.x - p.x, 34 - p.z) - p.yaw));
 if (toGoalAng > 1.15) return false;
 const etaPow = torsoKickTransfer(toGoalAng);
 const f=w.flight;
 if(f&&f.type==='pass'&&f.s===p.s&&f.from!==p.id){
  if(w.teamStats?.[p.s])w.teamStats[p.s].passesOk++;
  w.lastPassBy[p.s]={uid:f.fromUid,num:f.fromNum,name:f.fromName||w.names[f.from]||'',toUid:p.uid,toId:p.id,t:w.t};
  note(w,'complete',p,{from:f.from});
 }
 const isPoacher=hasSkill(p,'poacher');
 const isCornerVol=f?.hit?.restart==='corner';
 const angErrScale = 1 + Math.pow(1 - Math.cos(toGoalAng), 1.5) * 1.45;
 const formAim=clamp(1-.07*(p.formTier||0),.80,1.20)*(isPoacher?.48:1)*angErrScale;
 const farSign=w.teams[1-p.s][0].z>34?-1:1;
 const aimSign=w.rand()<0.28?-farSign:farSign;
 const aimOff=isCornerVol?(isPoacher?2.05:1.55):(isPoacher?2.85:2.55);
 const aimSpread=(isPoacher?1.9:4.6)+(isCornerVol?5.4:0);
 const aimZ=34+aimSign*aimOff+(w.rand()-.5)*aimSpread*formAim;
 const vSpeed=clamp((22.5+p.shoot*.82)*(isPoacher?1.16:1)*(isCornerVol?0.78:1)*(0.52+0.48*etaPow),14.5,33.5);
 const spinY=p.foot*d*(isPoacher?7.2:4.8);
 const spinTop=isPoacher?6.4:4.2;
 const tF=clamp(gap(b,{x:goal.x,z:aimZ})/Math.max(12,vSpeed),.18,1.1);
 const dist=Math.max(.5,gap(b,{x:goal.x,z:aimZ}));
 const fx=(goal.x-b.x)/dist,fz=(aimZ-b.z)/dist;
 const nx=-fz,nz=fx;
 const compLat=-0.38*spinY*vSpeed*0.0155*tF*tF;
 // V8.4-C.10 #7: Ballistic volley elevation with top-bin threat & natural over-bar misses!
 const targetH = 0.72 + w.rand() * 1.48;
 const vyBase = (targetH - b.y + 4.905 * tF * tF) / tF;
 const vyNoise = (w.rand() + w.rand() - 1) * (isPoacher ? 0.55 : 1.55) * angErrScale;
 const vy=clamp(vyBase + 0.42*spinTop*vSpeed*0.0115*tF + vyNoise, .35, 9.2);
 let vxTgt = goal.x + nx * compLat, vzTgt = aimZ + nz * compLat;
 const vAimDist = Math.max(0.5, len(vxTgt - b.x, vzTgt - b.z));
 const vExitYaw = bearing(vxTgt - b.x, vzTgt - b.z);
 const vYawOff = wrap(vExitYaw - p.yaw);
 if (Math.abs(vYawOff) > 1.10) {
  const cYaw = p.yaw + Math.sign(vYawOff) * 1.10;
  vxTgt = b.x + sine(cYaw) * vAimDist;
  vzTgt = b.z + cosine(cYaw) * vAimDist;
 }
 strike(b,vxTgt,vzTgt,vSpeed,vy,spinY,spinTop);
 if(w.teamStats?.[p.s])w.teamStats[p.s].shots++;
 const ace=isPoacher?recordAceTrigger(w,p,'poacher','凌空抢点'):null;
 const hit=note(w,'shot',p,{volley:true,foot:p.foot,kickStyle:'power',shotStyle:aimSign!==farSign?'nearPost':'power',speed:vSpeed,vx:+b.vx.toFixed(2),vz:+b.vz.toFixed(2),spinY,spinTop,...(ace?{aceId:ace.aceId,aceName:ace.aceName}:{})});
 const vGkMod=isCornerVol?(ace?0.02:0.22):(ace?-0.42:-0.025);
 w.flight={from:p.id,type:'shot',s:p.s,time:w.t,ignore:w.t+.2,hit,shotDist:+dist.toFixed(1),shotCombo:!isCornerVol,...(ace?{aceId:ace.aceId,aceName:ace.aceName,gkMod:vGkMod,aceShot:!isCornerVol}:{gkMod:vGkMod})};
 w.last=p;p.ready=w.t+.32;p.lock=w.t+.18;if(w.onRelease)w.onRelease(w,p,{type:'shot',volley:true});spur(w);
 return true;
}
function tryOneTouch(w,p,b,f,v,contested=false){
 // Authentic first-time ground finish or one-touch layoff governed by continuous torso biomechanics!
 const aceDelivery=Boolean(f&&['through_pass','whipped_cross','set_piece','trivela_switch'].includes(f.aceId));
 const D=depth(w,p.s,p.x),d=dir(w,p.s),goal=pos(w,p.s,105,34);
 const oppOrd = w.orders?.[1 - p.s] || 'balanced';
 const isPoacherOT = hasSkill(p, 'poacher');
 const boxFinishD = contested ? 88.5 : (isPoacherOT ? 88.0 : 88.5);
 const inBoxShotZone = D > boxFinishD && Math.abs(p.z - 34) < 19.6;
 const isLiveBoxRebound = inBoxShotZone && (!f || f.type === 'deflect' || f.type === 'poke') && b.y <= 0.56 && gap(p, b) <= 0.85;
 const isFriendlyPass = Boolean(f && f.s === p.s && f.type === 'pass' && b.y <= 0.52 && v >= (inBoxShotZone ? 1.0 : 3.6) && v <= (aceDelivery ? 29.5 : inBoxShotZone ? 27.5 : 24.5) && gap(p, b) <= (inBoxShotZone ? 0.84 : 0.77));
 if(!p.i || (!isFriendlyPass && !isLiveBoxRebound))return false;
 // 1. First-time box finish when body posture physically permits a forward/diagonal hip redirect toward goal!
 if(inBoxShotZone){
  const toGoalAng=Math.abs(wrap(bearing(goal.x-p.x,34-p.z)-p.yaw));
  const etaShot = torsoKickTransfer(toGoalAng);
  const gDist = gap(p, goal);
  const maxShotAng = gDist < 8.5 && isPoacherOT ? 1.25 : 1.20;
  if(toGoalAng <= maxShotAng){
   let defBusMult = f?.hit?.restart === 'corner' ? 0.28 : 1.0;
   if (oppOrd === 'defend') {
    let blockers = 0;
    for (const q of w.teams[1 - p.s]) {
     if (!q.i || q.out) continue;
     const [u, h] = aimLine(p, goal, q);
     if (u > 0 && u < 1 && h < 1.95) blockers++;
    }
    defBusMult *= (blockers >= 2 ? 0.24 : blockers >= 1 ? 0.38 : 0.58);
   }
   const shotProb=clamp((0.92+0.045*p.shoot+(isPoacherOT?0.26:0)+(aceDelivery?0.22:0)+(f?.lowCross?0.20:0)+(isLiveBoxRebound?0.20:0))*etaShot*defBusMult,0.08,0.98);
   if(w.rand()<shotProb){
    if(isFriendlyPass){
     if(w.teamStats?.[p.s])w.teamStats[p.s].passesOk++;
     w.lastPassBy[p.s]={uid:f.fromUid,num:f.fromNum,name:f.fromName||w.names[f.from]||'',toUid:p.uid,toId:p.id,t:w.t};
     note(w,'complete',p,{from:f.from});
    }
    const farSign=w.teams[1-p.s][0].z>34?-1:1;
    const rSt = w.rand();
    const sStyle = rSt < 0.26 ? 'nearPost' : rSt < 0.62 ? 'low' : rSt < 0.84 ? 'finesse' : 'power';
    const aimSign = sStyle === 'nearPost' ? -farSign : farSign;
    const aimOff = (isPoacherOT || aceDelivery) ? 2.86 : 2.38;
    const aimShotAng = Math.abs(wrap(bearing(goal.x - p.x, (34 + aimSign * aimOff) - p.z) - p.yaw));
    if (aimShotAng <= 1.26) {
     const ok=release(w,p,{type:'shot',x:goal.x,z:34+aimSign*aimOff,oneTouch:true,aceAssist:aceDelivery,shotStyle:sStyle});
     if(ok){w.stats.oneTouch=(w.stats.oneTouch||0)+1;p.ready=w.t+.24;return true}
    }
   }
  }
 }
 if(contested||!isFriendlyPass)return false;
 // V1.1: Never one-touch away a clean near-1v1 breakaway runway when carrier is willing to carry straight at goal!
 const otAcc = D >= 50 ? goalAccess(w, p.s, p) : null;
 const otSt = p.style || { dribbleDrive: 0.4, surgeDrive: 0.35 };
 const otCarryWilling = otSt.dribbleDrive >= 0.24 || otSt.surgeDrive >= 0.28 || (p.dribble || 5) >= 6.5 || hasSkill(p, 'turbo_surge') || hasSkill(p, 'ankle_breaker') || hasSkill(p, 'poacher');
 if (otAcc && otCarryWilling && otAcc.clearRunM >= 7.5 && otAcc.blockers <= 1.25 && otAcc.access >= 0.14) return false;
 // 2. Pre-Scanned First-Time Pass (2-Ply Up-Back-Through / wall-pass / beating tight press) — bounded by continuous biomechanical range!
 const { elite: cohElite } = getCohesion(w, p.s);
 const vp=passVisionProfile(p);
 const line=offLine(w,p.s);
 const visionIQ = clamp(((p.pass || 5) * 0.45 + (p.mental || 5.5) * 0.55 - 3.8) / 5.2 + ((hasSkill(p,'through_pass') || hasSkill(p,'whipped_cross') || hasSkill(p,'trivela_switch')) ? 0.15 : 0), 0, 1);
 const inBackAng = bearing(-b.vx, -b.vz);
 // True wall-bounce requires the incoming ball to arrive into the receiver's front hemisphere (facing the passer), NEVER behind their back!
 const facingIncomingBall = Math.abs(wrap(inBackAng - p.yaw)) <= 1.08;
 if (cohElite > 0.15 && f.planNextId && w.rand() < clamp(0.45 + 0.45 * cohElite, 0.45, 0.90)) {
  const r = w.by[f.planNextId];
  if (r && r !== p && r.i && !r.out && r.s === p.s) {
   const distR = gap(p, r);
   const etaR = clamp(distR / 13.5, 0.22, 1.35);
   const leadR = (r.job === 'break' || r.job === 'third-man') ? d * 1.8 : 0;
   const txR = clamp(r.x + r.vx * etaR * vp.leadSkill + leadR, 1, 104);
   const tzR = clamp(r.z + r.vz * etaR * vp.leadSkill, 1.4, 66.6);
   const aimDistR = Math.hypot(txR - p.x, tzR - p.z);
   const toRAng = bearing(txR - p.x, tzR - p.z);
   const angR = Math.abs(wrap(toRAng - p.yaw));
   const etaR_pow = torsoKickTransfer(angR);
   const maxBioDistR = 4.6 + 22.5 * Math.pow(etaR_pow, 1.75);
   const isWallBackR = facingIncomingBall && aimDistR <= Math.min(10.5, maxBioDistR) && Math.abs(wrap(toRAng - inBackAng)) <= 0.85 && angR <= 1.25;
   const canSeeR = (angR <= (0.98 + visionIQ * 0.26) && aimDistR <= maxBioDistR) || isWallBackR;
   if (canSeeR && aimDistR >= 4.0 && aimDistR <= maxBioDistR && !(aimDistR > 7.4 && angR > 1.25) && depth(w, p.s, r.x) <= line + 1.0) {
    let blkR = false;
    for (const opp of w.teams[1 - p.s]) {
     if (opp.out) continue;
     const [u, h] = aimLine(b, { x: txR, z: tzR }, opp);
     if (u > 0.08 && u < 0.94 && h < 1.35) { blkR = true; break; }
    }
    const [, rSp] = nearest(w, 1 - p.s, r);
    if (!blkR && rSp >= 2.0) {
     if (w.teamStats?.[p.s]) w.teamStats[p.s].passesOk++;
     w.lastPassBy[p.s] = { uid: f.fromUid, num: f.fromNum, name: f.fromName || w.names[f.from] || '', toUid: p.uid, toId: p.id, t: w.t };
     note(w, 'complete', p, { from: f.from });
     const okR = release(w, p, { type: 'pass', x: txR, z: tzR, to: r.id, loft: false, oneTouch: true, comboKind: 'up-back-through' });
     if (okR) { w.stats.oneTouch = (w.stats.oneTouch || 0) + 1; w.stats.upBackThrough = (w.stats.upBackThrough || 0) + 1; p.ready = w.t + 0.24; return true; }
    }
   }
  }
 }
 const [,oppDist]=nearest(w,1-p.s,p);
 const myAcc = goalAccess(w, p.s, p);
 if((hasSkill(p,'long_shot')||hasSkill(p,'finesse_curler'))&&D>=66&&D<=88&&Math.abs(p.z-34)<18&&oppDist>3.2)return false;
 if(D>84&&Math.abs(p.z-34)<13&&oppDist>2.6)return false;
 const needStrictUpgrade = myAcc.access >= 0.34 && oppDist > 2.2;
 const order=w.orders?.[p.s]||'balanced';
 const ft=clamp(p.formTier||0,-2,2);
 const mentalIQ = clamp(((p.mental || 5.5) - 3.5) / 5.5, 0.15, 1.0);
 const stOt = p.style || { tempoIQ: 0.5, dribbleDrive: 0.4 };
 const underTightPress = oppDist < 3.5;
 const hasGiveGoRunner = w.teams[p.s].some(q => q !== p && !q.out && (q.job === 'give-and-go' || w.t < (q.giveGoUntil || 0)));
 const styleOtMult = underTightPress
   ? clamp(0.62 + stOt.tempoIQ * 0.55, 0.58, 1.15)
   : clamp(0.24 + stOt.tempoIQ * 0.96 - Math.max(0, stOt.dribbleDrive - 0.52) * 0.55, 0.14, 1.12);
 const pressOneTouchBoost = underTightPress ? (0.30 + 0.28 * mentalIQ) : 0;
 const passProb=clamp((0.10+0.018*p.control+0.016*p.pass+0.032*ft+pressOneTouchBoost+(hasGiveGoRunner?0.16:0)+(order==='possession'?0.05:order==='counter'?0.04:0)-0.011*Math.max(0,v-13.5))*(underTightPress ? clamp(vp.oneTouchMult + 0.30, 0.44, 0.92) : vp.oneTouchMult)*styleOtMult,0.02,0.72);
 if(!needStrictUpgrade && w.rand()>passProb)return false;
 const maxOneTouchDist=vp.tier==='rough'?14.5:vp.tier==='regular'?19.5:25.0;
 const baseOtCone = 0.80 + visionIQ * 0.34 + (underTightPress ? 0.06 : 0);
 let best=null,bestScore=-1e4,bestTx=0,bestTz=0;
 for(const q of w.teams[p.s]){
  const isGiveGo = q.job === 'give-and-go' || w.t < (q.giveGoUntil || 0);
  if(q===p||q.out||!q.i||(q.id===f.from&&!underTightPress&&!isGiveGo))continue;
  const dist=gap(p,q);if(dist<3.8||dist>maxOneTouchDist)continue;
  if(depth(w,p.s,q.x)>line+1.35)continue;
  const etaQ=clamp(dist/13.2,0.24,1.3);
  const candTx=clamp(q.x+q.vx*etaQ*vp.leadSkill,1,104),candTz=clamp(q.z+q.vz*etaQ*vp.leadSkill,1.2,66.8);
  const aimDist=Math.hypot(candTx-p.x,candTz-p.z);
  const toQAng=bearing(candTx-p.x,candTz-p.z);
  const ang=Math.abs(wrap(toQAng-p.yaw));
  const etaP = torsoKickTransfer(ang);
  const maxBioDist = 4.6 + 21.0 * Math.pow(etaP, 1.75); // >95° behind hip -> <=6.8m short heel flick ONLY!
  if(aimDist > maxBioDist) continue;
  if(aimDist > 7.3 && ang > 1.24) continue;
  const isWallBack = facingIncomingBall && aimDist <= Math.min(10.5, maxBioDist) && Math.abs(wrap(toQAng - inBackAng)) <= 0.85 && ang <= 1.24;
  const isShortHeelFlick = visionIQ >= 0.62 && aimDist <= 6.8 && underTightPress;
  const maxAng = isGiveGo ? Math.min(1.22, baseOtCone + 0.10) : Math.min(1.20, baseOtCone);
  if(ang > maxAng && !isWallBack && !isShortHeelFlick)continue;
  if (needStrictUpgrade) {
   const qAcc = goalAccess(w, p.s, q);
   const qU = Math.abs(q.z - 34), pU = Math.abs(p.z - 34);
   if (qAcc.access < myAcc.access + 0.16 || (qU + 2.0 >= pU && depth(w, p.s, q.x) < D + 6.0)) continue;
  }
  let blocked=false;
  for(const opp of w.teams[1-p.s]){
   if(opp.out)continue;
   const [u,h]=aimLine(b,{x:candTx,z:candTz},opp);
   if(u>0.08&&u<0.94&&h<1.12){blocked=true;break}
  }
  if(blocked)continue;
  const [,qSpace]=nearest(w,1-p.s,q);
  if(qSpace<(underTightPress ? 2.4 : 2.1))continue;
  const prog=d*(candTx-p.x);
  const wallLayoffBonus = (underTightPress && qSpace >= 3.2 && prog >= -10 && prog <= 6) ? 2.6 : 0;
  const blindPen = ang > maxAng ? (isWallBack ? 0.65 : 2.15) : 0;
  const sc=(prog*(underTightPress ? 0.14 : 0.24)+Math.min(qSpace,7)*0.56)*etaP-ang*0.95-blindPen+wallLayoffBonus+(isGiveGo?4.2:q.job==='third-man'?3.4:q.job==='pocket'?2.2:q.job==='triangle'?1.8:0);
  if(sc>bestScore){bestScore=sc;best=q;bestTx=candTx;bestTz=candTz}
 }
 if(!best||bestScore<(underTightPress ? 0.85 : 1.25))return false;
 if(w.teamStats?.[p.s])w.teamStats[p.s].passesOk++;
 w.lastPassBy[p.s]={uid:f.fromUid,num:f.fromNum,name:f.fromName||w.names[f.from]||'',toUid:p.uid,toId:p.id,t:w.t};
 note(w,'complete',p,{from:f.from});
 const bestCombo = (best.job === 'give-and-go' || w.t < (best.giveGoUntil || 0)) ? 'give-and-go' : null;
 const ok=release(w,p,{type:'pass',x:bestTx,z:bestTz,to:best.id,loft:false,oneTouch:true,comboKind:bestCombo});
 if(ok){w.stats.oneTouch=(w.stats.oneTouch||0)+1;p.ready=w.t+.24;return true}
 return false;
}
export function freeContact(w, ox = w.ball.x, oz = w.ball.z, oy = w.ball.y){
 const b=w.ball,f=w.flight;
 if(Math.min(b.y, oy)>2.78)return;
 const sdx = b.x - ox, sdz = b.z - oz, segLen2 = sdx * sdx + sdz * sdz;
 const segHalfX = Math.abs(sdx) + 1.25, segHalfZ = Math.abs(sdz) + 1.25;
 const midX = (ox + b.x) * 0.5, midZ = (oz + b.z) * 0.5;
 const bSpdCur = len(b.vx, b.vz);
 const eligible=[];
 for(const p of w.players){
  if(p.out||p.ready>w.t||p.lock>w.t||f&&f.from===p.id&&w.t<f.ignore)continue;
  const isAerialKing = hasSkill(p, 'aerial_king');
  const pIronWall = hasSkill(p, 'iron_wall');
  // V8.4-C.10 #18 & #20: Wide aerial contest box + active FK wall jump block height!
  const inWallJump = Boolean(w.wallJumpWindow && w.t <= w.wallJumpWindow.until && w.wallJumpWindow.ids.has(p.id));
  if(Math.abs(p.x-midX)>segHalfX||Math.abs(p.z-midZ)>segHalfZ)continue;
  // Swept segment-to-player closest point along (ox,oz,oy)->(b.x,b.z,b.y) so fast balls never tunnel through feet!
  const segU = segLen2 > 1e-6 ? clamp(((p.x - ox) * sdx + (p.z - oz) * sdz) / segLen2, 0, 1) : 1;
  const cx = ox + sdx * segU, cz = oz + sdz * segU, h = oy + (b.y - oy) * segU;
  const d = Math.hypot(p.x - cx, p.z - cz);
  // Individual limb recovery ONLY: only the actor who just poked/deflected has a 0.20s anti-double-touch; the other 21 players interact physically!
  if(f&&(f.type==='poke'||f.type==='deflect')&&p.id===f.from&&w.t-f.time<.22)continue;
  // Pro spatial awareness: non-target teammates along a crisp pass corridor let the ball travel cleanly to the intended target!
  if(f&&f.type==='pass'&&f.s===p.s&&f.to&&f.to!==p.id){
   const toP=w.by[f.to];
   if(toP&&!toP.out&&bSpdCur>5.0&&w.t-f.time<1.65&&gap(p,toP)>1.35){
    const toDx=toP.x-b.x,toDz=toP.z-b.z;
    if(toDx*b.vx+toDz*b.vz>0)continue;
   }
  }
  // Freshly struck pass leaving kicker's foot: only skip opposing presser if genuinely outside close boot block (>0.50m) in first 0.08s
  if(f&&w.t-f.time<.08&&p.s!==f.s&&d>.50&&!inWallJump&&
    (cx-p.x)*(b.vx-p.vx)+(cz-p.z)*(b.vz-p.vz)>0)continue;
  const pOrd = w.orders?.[p.s] || 'balanced';
  const pDefDepth = depth(w, p.s, cx);
  const blockReachBonus = (f && p.s !== f.s && f.type === 'shot' && pDefDepth < 36)
    ? (pOrd === 'defend' ? 0.14 : pOrd === 'counter' ? 0.08 : pOrd === 'attack' ? 0.0 : 0.05)
    : 0;
  const ironReach = (f && p.s !== f.s && pIronWall) ? 0.08 : 0;
  const aceShotSlip = (f && p.s !== f.s && f.type === 'shot' && !pIronWall && (f.aceShot || (f.gkMod || 0) < -0.15)) ? -0.04 : 0;
  const cornerScrumBlock = (f && p.s !== f.s && f.type === 'shot' && pDefDepth < 24 && (w.t - (w.lastCornerAt ?? -99)) < 4.5) ? 0.12 : 0;
  const defAnticIQ = clamp((((p.mental || 5.5) + (p.def || 5.5)) * 0.5 - 3.8) / 5.2, 0, 1);
  // Authentic physical leg reach (NO artificial leg-shrinking slicePenalty/ftPassPen! Passes beat defenders via trajectory/curve/arc, not ghost boots!)
  const isOpp = Boolean(f && p.s !== f.s);
  const isOppShot = Boolean(isOpp && f.type === 'shot');
  const passAge = f ? Math.max(0, w.t - (f.time || 0)) : 1.0;
  // Core boot reach (0.56m) NEVER ignores a ball at the defender's foot; outer lunge beyond 0.56m depends physically on reaction time vs pass speed & Magnus curve!
  const lungeReact = isOpp && !isOppShot
    ? clamp((passAge - 0.16) / 0.32, 0.15, 1.0) * clamp(1 - Math.abs(b.spinY || 0) * 0.055 - Math.max(0, bSpdCur - 12.5) * 0.045 - (f?.slicePass ? 0.25 : 0), 0.12, 1.0)
    : 1.0;
  const baseReach = isOppShot ? 0.54 : isOpp ? (0.56 + defAnticIQ * 0.08 * lungeReact) : 0.86;
  const minReach = isOppShot ? 0.46 : isOpp ? 0.55 : 0.80;
  let groundReach = clamp(baseReach + blockReachBonus + cornerScrumBlock + ironReach * lungeReact + aceShotSlip, minReach, 0.88);
  const defBallAng = (isOpp && !inWallJump && d > 0.05) ? Math.abs(wrap(bearing(cx - p.x, cz - p.z) - p.yaw)) : 0;
  const fastRearBlind = isOpp && !inWallJump && defBallAng > 2.25 && bSpdCur > 13.5;
  const blindBackInter = Boolean(isOpp && !inWallJump && defBallAng > 2.10 && bSpdCur > 11.0);
  if (fastRearBlind) {
    groundReach = Math.min(groundReach, 0.48 + defAnticIQ * 0.08 + (pIronWall ? 0.04 : 0));
  } else if (blindBackInter) {
    groundReach = Math.min(groundReach, 0.55 + defAnticIQ * 0.06 + (pIronWall ? 0.04 : 0));
  }
  const isAscendingLoft = Boolean(isOpp && !isOppShot && f?.loft && !inWallJump && b.vy > 0.85 && passAge < 0.52);
  const headCeiling = isAscendingLoft
    ? (1.72 + (isAerialKing ? 0.16 : 0))
    : (1.92 + p.head * .040 + (isAerialKing ? 0.36 : 0) + (inWallJump ? 0.48 : 0));
  const isBoxAttAerial = Boolean(f && p.s === f.s && (f.loft || f.cross || f.hit?.restart === 'corner' || f.aceId === 'whipped_cross' || f.aceId === 'set_piece') && depth(w, p.s, p.x) > 83 && Math.abs(p.z - 34) < 19.5);
  const isAerialHeaderH = !isOppShot && !isAscendingLoft && (h > 1.38 || (isBoxAttAerial && h > 0.98) || (isAerialKing && h > 0.96 && depth(w, p.s, p.x) > 83));
  const aerialReach = isOppShot ? (inWallJump ? 0.72 : groundReach)
    : isAscendingLoft ? 0.48
    : isAerialHeaderH ? (isAerialKing ? 1.02 : inWallJump ? 0.72 : 0.86)
    : h > 0.88 ? (inWallJump ? 0.70 : isOpp ? 0.64 : (isAerialKing ? 0.86 : 0.78))
    : (inWallJump ? Math.max(groundReach, 0.68) : groundReach);
  if(h>headCeiling||d>aerialReach)continue;
  if(!p.i&&w.keeperTouch&&!(f?.s===p.s&&f.type==='pass')&&depth(w,p.s,p.x)<16.5&&Math.abs(p.z-34)<20.16)continue;
  eligible.push({p,d,inWallJump,blindBackInter})
 }
 if(!eligible.length)return;
 const contested = eligible.length > 1;
 if(contested){
  for(const a of eligible){
   const isAir = b.y > 0.92;
   const aerialBoost = isAir && hasSkill(a.p, 'aerial_king') ? 3.2 : 0;
   const crossAttLeap = f && f.hit?.restart === 'corner' && a.p.s === f.s && depth(w, a.p.s, a.p.x) > 84 ? -0.85
     : f && f.cross && a.p.s === f.s && depth(w, a.p.s, a.p.x) > 84 ? (w.orders?.[1 - f.s] === 'defend' ? -0.55 : 2.65) : 0;
   const ironBoost = f && a.p.s !== f.s && hasSkill(a.p, 'iron_wall') ? 1.5 : 0;
   const lowBlockBoxBoost = (w.orders?.[a.p.s] === 'defend' && f && a.p.s !== f.s && depth(w, a.p.s, a.p.x) < 24) ? 2.05 : 0;
   const baseSkill = isAir
     ? (a.p.head * 1.18 + a.p.strength * 0.82 + a.p.control * 0.25)
     : (a.p.strength + a.p.control * 0.55);
   a.power=baseSkill+(a.p.formTier||0)*.65+aerialBoost+crossAttLeap+ironBoost+lowBlockBoxBoost+w.rand()*8.5-a.d*2.8-(a.blindBackInter?2.4:0);
  }
  eligible.sort((a,b)=>b.power-a.power);
  w.stats.ties=(w.stats.ties||0)+1;
  if (w.foul && eligible.length >= 2) {
    const side0 = eligible.find(x => x.p.s === 0 && x.p.i);
    const side1 = eligible.find(x => x.p.s === 1 && x.p.i);
    if (side0 && side1) {
      const attSide = depth(w, 0, b.x) > 88.5 ? 0 : depth(w, 1, b.x) > 88.5 ? 1 : -1;
      if (attSide >= 0 && Math.abs(b.z - 34) <= 20.16) {
        const attE = attSide === 0 ? side0 : side1;
        const defE = attSide === 0 ? side1 : side0;
        const defP = defE.p, attP = attE.p;
        const defBite = defP.style?.markTightness ?? 0.5;
        const defTough = clamp(defP.pref?.xTough || 0, -2, 2);
        const defFatigue = Math.max(0, 0.72 - defP.energy);
        const defLowMental = Math.max(0, 6.2 - (defP.mental || 5.5));
        const calmD = (w.calmUntil?.[defP.s] || 0) > w.t;
        const agitateD = (w.agitateUntil?.[defP.s] || 0) > w.t;
        const ironCalm = hasSkill(defP, 'iron_wall') ? 0.58 : 1.0;
        const attDraw = (hasSkill(attP, 'poacher') || hasSkill(attP, 'ankle_breaker') || hasSkill(attP, 'aerial_king')) ? 1.24 : 1.0;
        const boxDuelFoulProb = clamp(
          (0.024 + Math.max(0, defBite - 0.44) * 0.045 + defTough * 0.012 + defFatigue * 0.06 + defLowMental * 0.008)
          * ironCalm * attDraw * (calmD ? 0.70 : agitateD ? 1.35 : 1.0),
          0.008, 0.085
        );
        if (w.rand() < boxDuelFoulProb) {
          note(w, 'tackle', defP, { victim: attP.id, rear: true, boxDuel: true });
          w.foul(w, defP, attP, false, true, { boxDuel: true });
          return;
        }
      }
    }
  }
 }
 const {p,d,inWallJump,blindBackInter}=eligible[0];
 if(w.off?.has(p.id)&&w.offside){w.offside(w,p);return}
 const v=len(b.vx,b.vz);
 if (inWallJump && f?.type === 'shot' && p.s !== f.s) {
   const wallDir = dir(w, p.s);
   const wallSide = (w.rand() - 0.5) * 14;
   strike(b, b.x + wallDir * 10, b.z + wallSide, clamp(v * 0.42, 7.5, 14.5), 2.4 + w.rand() * 1.6);
   w.deflected = w.by[f.from];
   const wHit = note(w, 'block', p, { from: f.from, wallBlock: true });
   p.ready = w.t + 0.42; w.last = p;
   w.flight = { type: 'deflect', from: p.id, s: p.s, time: w.t, ignore: w.t + 0.36, hit: wHit };
   spur(w); return;
 }
 // Continuous 3D Anatomical Height Matching (ZERO 0.92-1.54m chest-duel deadzone & ZERO uncontested waist-high nod head-tennis!):
 //  - Uncontested torso/chest band (0.78-1.58m, up to 1.84m on friendly passes) -> Chest Cushion (`chestTrap`, bringing ball cleanly to grass!)
 //  - Attacking box knee-to-hip delivery (0.40-1.02m) -> First-Time Volley (`volleyShot`)
 //  - Contested aerial duel (>=0.90m), goalward box cross (>=0.90m), or high ball (>1.58m) -> Stooping/Diving or Leaping Header (`headBall`)
 const friendlyThrowChest = f?.hit?.restart === 'throw' && !f?.hit?.longThrow && f.s === p.s && !contested && b.y >= 0.72 && b.y < 1.92;
 const pAttD = depth(w, p.s, p.x);
 const inBoxHeadZone = pAttD > 83 && Math.abs(p.z - 34) < 19.0;
 const aerialDelivery = Boolean(f?.loft || f?.cross || f?.hit?.restart === 'corner' || f?.hit?.longThrow || f?.aceId === 'whipped_cross' || f?.aceId === 'set_piece' || f?.aceId === 'trivela_switch');
 const isAttBoxAerialCross = Boolean(inBoxHeadZone && aerialDelivery && p.s === f?.s && (f?.cross || f?.hit?.restart === 'corner' || f?.hit?.restart === 'free' || f?.aceId === 'whipped_cross'));
 const isFriendlyPassFlight = Boolean(f && f.s === p.s && f.type === 'pass' && !isAttBoxAerialCross);
 const [, nearOppChest] = nearest(w, 1 - p.s, p, true);
 const pHoldStyle = p.style?.holdUpPower ?? 0.45;
 const isDefBoxEmergency = pAttD < 16.5 && nearOppChest < 2.2 && !isFriendlyPassFlight;
 const maxChestY = (isFriendlyPassFlight && !contested) ? 1.84 : 1.58;
 const rhoContest = contested ? 1.0 : clamp(1 - (nearOppChest - 0.60) / (isFriendlyPassFlight ? 0.95 : 1.15), 0, 1);
 const chestSkill = clamp(0.32 + (p.control || 5.5) * 0.075 + pHoldStyle * 0.42, 0.42, 1.25);
 const chestUtility = (!p.i || (f && f.type === 'shot') || contested || isDefBoxEmergency || isAttBoxAerialCross || b.y < 0.78 || b.y > maxChestY)
   ? 0
   : Math.pow(1 - rhoContest, 1.15) * chestSkill * ((inBoxHeadZone && !isFriendlyPassFlight) ? 0.68 : 1.0);
 const wantChestTrap = Boolean(friendlyThrowChest || chestUtility >= 0.22);

 // First-time attacking box volley in knee-to-hip band (0.40-1.02m) when posture permits forward swing
 if(!wantChestTrap&&p.i&&b.y>=0.40&&b.y<=1.02&&(!f||f.type!=='shot')&&pAttD>86.5&&Math.abs(p.z-34)<19.2){
  const isCornerVolley = f?.hit?.restart === 'corner';
  const defVolleyMult = w.orders?.[1 - p.s] === 'defend' ? 0.16 : 1.0;
  const cornerVolleyMult = isCornerVolley ? 0.22 : 1.0;
  const volleyChance=clamp((0.68+0.048*p.shoot+(hasSkill(p,'poacher')?0.26:0)+((f?.cross&&!isCornerVolley)||f?.aceId==='whipped_cross'?0.28:0))*defVolleyMult*cornerVolleyMult,0.06,0.97);
  if(w.rand()<volleyChance && volleyShot(w,p,b)) return;
 }
 // Seamless Stooping/Diving Header (0.90-1.46m when contested/cross) & Leaping Header (>1.46m): ZERO unflagged chest-height foot traps!
 if(!wantChestTrap && b.y >= 0.90 && (!f || f.type !== 'shot')){headBall(w,p,b,contested);return}
 // Authentic one-touch ground pass (uncontested, low ball <=0.56m) OR first-time in-box snap-shot
 if(!wantChestTrap&&b.y<=0.62&&(!contested||(pAttD>88.5&&Math.abs(p.z-34)<19.6))&&tryOneTouch(w,p,b,f,v,contested))return;
 const opposing=f&&p.s!==f.s;
 const effectiveChest = Boolean(wantChestTrap || (p.i && b.y >= 0.90));
 // Pro ball-reception floor: routine uncontested ground passes from teammates NEVER ricochet 10m off shins!
 const friendlyHardDelivery = !opposing && !effectiveChest && (contested || b.y > 0.50 || v > 18.8 || (p.control <= 4.5 && v > 15.2));
 if(f&&v>6&&f.type!=='poke'&&f.type!=='deflect'&&!effectiveChest&&(opposing||friendlyHardDelivery)){
  const shot=f.type==='shot';
  const ft=clamp(p.formTier||0,-2,2);
  const formTrap=.082*ft;
  const friendlyAceBonus=!opposing&&['through_pass','whipped_cross','set_piece','trivela_switch'].includes(f.aceId)?.12:0;
  const poacherTrapBonus=!opposing&&hasSkill(p,'poacher')&&depth(w,p.s,p.x)>80?.08:0;
  const pressResistTrap=!opposing&&hasSkill(p,'press_resist')?.08:0;
  const trapCap=opposing
    ? (ft<0?clamp(0.972+0.031*ft,0.905,0.972):clamp(0.972+0.011*ft,0.972,0.994))
    : (ft<0?clamp(0.985+0.022*ft,0.935,0.985):clamp(0.988+0.006*ft,0.988,0.997));
  const speedPen=(opposing?.026:.015)*Math.max(0,v-(opposing?6:15.2));
  const oppBoxCrossCut = opposing && (f.cross || f.hit?.cross) && depth(w, p.s, b.x) < 22.0;
  const trapCoh = getCohesion(w, p.s);
  const cohTrapBonus = opposing ? (0.055 * trapCoh.elite - 0.040 * trapCoh.rust) : (0.030 * trapCoh.elite - 0.030 * trapCoh.rust);
  // V6.2.2 Low-Tier Defender Differentiation + V6.2.3 Blind-Back Spill: unseen balls clipping heel/back bounce loose instead of magically sticking!
  const lowCtrlInterPen = opposing ? Math.max(0, 6.8 - (p.control || 5.5)) * 0.085 : 0;
  const blindTrapPen = blindBackInter ? 0.36 : 0;
  const trap=clamp((opposing?0.965:0.985)+.050*p.control+formTrap+friendlyAceBonus+poacherTrapBonus+pressResistTrap+cohTrapBonus-lowCtrlInterPen-blindTrapPen-speedPen-(opposing?.24:0)-(shot?.40:0)-(oppBoxCrossCut?.48:0)-(b.y>.75?.24:b.y>.50?.11:0)-(contested?.14:0),.06,trapCap);
  if(w.rand()>trap){
   const side=w.rand()-.5;
   const ironBlock=opposing&&shot&&hasSkill(p,'iron_wall');
   const defDepth = depth(w, p.s, b.x);
   const nearEndlineBlock = opposing && !ironBlock && defDepth < 24.5 && (shot || f.cross || f.hit?.cross);
   const glancing=opposing&&((shot&&!ironBlock)||f.cross||f.hit?.cross)&&(d>.34 || nearEndlineBlock);
   const h=glancing?clamp(.40+(d-.34)*.75, .40, .82):0;
   let vx=ironBlock?dir(w,p.s)*18:(h*b.vx+dir(w,p.s)*(opposing?3.6:1.8)*(1-h));
   let vz=ironBlock?(side*6.5):(h*b.vz+side*(glancing?22:opposing?14:7.5));
   // Realistic blocked shot / cut-out cross inside own box: deflects with enough loop & pace to clear endline for a corner under U3 turf drag (never into own net!)
   let cornerLoop = false;
   if (nearEndlineBlock && w.rand() < (w.orders?.[p.s] === 'defend' ? 0.56 : 0.94)) {
    cornerLoop = true;
    const awayPost = b.z >= 34 ? 1 : -1;
    vx = -dir(w, p.s) * (defDepth + 5.5);
    vz = awayPost * (8.2 + w.rand() * 7.2);
   }
   // Iron Wall blocks clear decisively upfield; opposing deflections bounce cleanly; rare friendly miscontrol is a realistic bobble (never a 17m pinball rocket!)
   const defSpd=ironBlock?clamp(13.5+w.rand()*4.5,13.5,18.0)
     : cornerLoop?clamp(v*(0.72+w.rand()*0.22),15.0,22.5)
     : opposing?clamp(v*(glancing?.58+w.rand()*.24:.34+w.rand()*.28),7.2,17.5)
     : clamp(v*(.22+w.rand()*.14),3.8,7.4);
   const defLoft=ironBlock?(2.6+w.rand()*1.1):cornerLoop?(3.2+w.rand()*2.4):opposing?(b.y>.45?1.9+w.rand()*.8:.52+w.rand()*.45):(b.y>.50?.85+w.rand()*.45:.24+w.rand()*.24);
   strike(b,b.x+vx,b.z+vz,defSpd,defLoft);
   if(shot&&opposing)w.deflected=w.by[f.from];
   if(opposing&&hasSkill(p,'iron_wall'))recordAceTrigger(w,p,'iron_wall',shot?'门前封堵':'铁闸拦截');
   const dHit=note(w,shot?'block':'deflect',p,{from:f.from,y:+b.y.toFixed(2)});
   if(!opposing)w.onRelease?.(w,p,{type:'deflect'});
   p.ready=w.t+(opposing?.42:.34);w.last=p;
   w.flight={type:'deflect',from:p.id,s:p.s,time:w.t,ignore:w.t+(opposing?.38:.30),hit:dHit};
   spur(w);return
  }
 }
 if(gap(p,b)>(effectiveChest ? 0.88 : 0.79))return;
 if(f){
   if(f.type==='pass'&&p.s===f.s)note(w,'complete',p,{from:f.from});
   if(opposing&&f.type!=='poke'){
    if(hasSkill(p,'iron_wall'))recordAceTrigger(w,p,'iron_wall','铁闸拦截');
    note(w,'intercept',p,{from:f.from,...(effectiveChest?{chest:true}:{})});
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
 gain(w,p,{chestTrap:effectiveChest});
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
 const heldDur = w.t - (p.handsStart || w.t);
 const oppHighCounter = w.teams[1 - p.s].filter(o => o.i && !o.out && depth(w, p.s, o.x) < 56).length >= 5;
 const minHoldThrow = oppHighCounter ? 0.68 : 1.15;
 // V5.3 GK Fast Counter Distribution: release quickly into open break when opponent is caught upfield!
 if (heldDur >= minHoldThrow && heldDur <= 2.05 && nearOppD > 4.0 && w.t >= (p.gkThrowCheckAt || 0)) {
  p.gkThrowCheckAt = w.t + 0.24;
  const ord = w.orders?.[p.s] || 'balanced';
  const baseThrowProb = (ord === 'counter' || ord === 'possession' || ord === 'wing') ? 0.48 : ord === 'defend' ? 0.28 : 0.40;
  const throwProb = oppHighCounter ? Math.min(0.84, baseThrowProb + 0.34) : baseThrowProb;
  if (w.rand() < throwProb) {
   let bestMate = null, bestSc = -1e4, bestTx = 0, bestTz = 0, bestRoll = false;
   for (const m of w.teams[p.s]) {
    if (!m.i || m.out) continue;
    const distM = gap(p, m);
    const progX = (m.x - p.x) * d;
    if (distM < 8.4 || distM > 37 || progX < 1.8) continue;
    const [, mSp] = nearest(w, 1 - p.s, m);
    if (mSp < 3.0) continue;
    const gkRoll = distM < 17.5 && nearOppD > 6.0 && !frontBlocker;
    const eta = clamp(distM / (gkRoll ? 13 : 16.5), 0.45, 1.6);
    const tx = clamp(m.x + m.vx * eta * 0.65, 2, 103);
    const tz = clamp(m.z + m.vz * eta * 0.65, 2, 66);
    const tgt = { x: tx, z: tz };
    let laneBad = false;
    for (const opp of w.teams[1 - p.s]) {
     if (opp.out) continue;
     const dOpp = gap(p, opp);
     const [u1, h1] = aimLine(p, tgt, opp);
     const oppPred = { x: opp.x + opp.vx * 0.36, z: opp.z + opp.vz * 0.36 };
     const [u2, h2] = aimLine(p, tgt, oppPred);
     const oppPred2 = { x: opp.x + opp.vx * 0.75, z: opp.z + opp.vz * 0.75 };
     const [u3, h3] = aimLine(p, tgt, oppPred2);
     const closeClear = dOpp < 12.8 ? (gkRoll ? 3.9 : 3.15) : 2.40;
     if ((u1 > -0.04 && u1 < 1.02 && h1 < closeClear) || (u2 > -0.04 && u2 < 1.02 && h2 < closeClear) || (u3 > -0.04 && u3 < 1.02 && h3 < closeClear)) {
      laneBad = true; break;
     }
    }
    if (laneBad) continue;
    const sc = progX * 0.45 + Math.min(mSp, 9) * 1.1 + (ord === 'counter' && progX > 15 ? 4.5 : 0) + (m.wide ? 1.8 : 0);
    if (sc > bestSc) { bestSc = sc; bestMate = m; bestTx = tx; bestTz = tz; bestRoll = gkRoll; }
   }
   if (bestMate) {
    p.hands = 0;
    const ok = release(w, p, { type: 'pass', x: bestTx, z: bestTz, to: bestMate.id, gkThrow: true, gkRoll: bestRoll, loft: false });
    if (ok) {
     target(bestMate, bestTx, bestTz, 6.6, 'receive-run');
     bestMate.next = w.t + 0.14;
     spur(w);
     return;
    }
   }
  }
 }
 // If an opponent is standing in front as GK is about to drop the ball, hold slightly longer and sidestep cleanly away!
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
 // V8.4-C.10 #23: Resolve active Advantage window (realize on shot/expiry, or pull back if fouled team loses ball!)
 if (w.pendingAdvantage) {
  const adv = w.pendingAdvantage;
  if (w.flight?.type === 'shot' && w.flight.s === adv.team) {
   w.pendingAdvantage = null;
  } else if (w.own && w.own.s === adv.foulSide) {
   w.pendingAdvantage = null;
   if (w.pullBackAdvantage) { w.pullBackAdvantage(w, adv); return; }
  } else if (w.t >= adv.until) {
   w.pendingAdvantage = null;
  }
 }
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
 }else{
   roll(b);
   if(!w.own && w.flight && w.t - (w.flight.time || 0) > 1.25 && len(b.vx, b.vz) < 1.85 && b.y <= R + 0.12){
     w.flight = null;
   }
 }
 if(w.outside&&w.outside(w,ox,oz,oy))return;
 if(w.own){
  const carrier=w.own;
  const lead=gap(carrier,b),age=w.t-(carrier.lastContact??w.t);
  const inGrace=w.t<(carrier.graceUntil||0);
  const isComposed=carrier.job==='scan'||carrier.job==='windup'||carrier.job==='shield';
  const recentHeavy=Boolean(carrier.lastTrapHeavy && (w.t-(carrier.lastTrapAt??-99))<1.15);
  const maxLead=(inGrace||carrier.job==='windup')?2.85:2.48;
  const closing=((b.x-carrier.x)*(carrier.vx-b.vx)+(b.z-carrier.z)*(carrier.vz-b.vz))/Math.max(.01,lead);
  const beyond=!inGrace&&!isComposed&&lead>1.52&&age>1.40&&len(b.vx,b.vz)<1.15&&closing<.20;
  // V8.4-C.10.1: Only contest exposed-touch steals when ball is genuinely loose ahead (>1.38m, or >1.16m after a real heavy trap)
  // AND gate through real press+run vs dribble+strength+control duel instead of 100% deterministic auto-steal + stagger!
  const exposedDist = recentHeavy ? 1.16 : 1.38;
  const stealer=w.t>=(w.claimUntil||0)&&lead>exposedDist&&age>(inGrace?.52:.42)
    ? w.teams[1-carrier.s].find(q=>!q.out&&q.ready<=w.t&&q.lock<=w.t&&q.tryAt<=w.t&&gap(q,b)<.58&&gap(q,b)<lead-.30)
    : null;
  if(stealer){
   const winProb = clamp(
     (recentHeavy ? 0.62 : 0.44)
     + 0.045 * ((stealer.press || 5) - (carrier.dribble || 5))
     + 0.025 * ((stealer.strength || 5) - (carrier.strength || 5))
     + 0.020 * ((stealer.run || 5) - (carrier.control || 5))
     + (lead > 1.75 ? 0.18 : 0),
     0.18, 0.86
   );
   stealer.tryAt = w.t + 0.55;
   if (w.rand() < winProb) {
    // Trigger stagger on genuine exposed-touch dispossessions (already gated by exposedDist + winProb, ~1-2/match)
    const shouldStagger = true;
    lose(w,carrier,shouldStagger,stealer);
    carrier.ready=w.t+(shouldStagger?.48:.34);
    stealer.lock=w.t;stealer.ready=w.t;
    gain(w,stealer,{fromTackle:true,loser:carrier});
    note(w,'won',stealer);
   } else {
    // Carrier shields and retains control; presser bounces off briefly
    stealer.ready = w.t + 0.30;
    carrier.graceUntil = Math.max(carrier.graceUntil || 0, w.t + 0.32);
   }
  }else if(lead>maxLead||beyond){
   const nearOppLoose=w.teams[1-carrier.s].some(q=>!q.out&&gap(q,b)<3.4);
   if (!nearOppLoose && lead < 2.95) {
    // No opponent nearby: carrier simply jogs onto their own touch instead of artificially dropping possession!
    carrier.graceUntil = Math.max(carrier.graceUntil || 0, w.t + 0.30);
   } else {
    note(w,'loose',carrier);lose(w,carrier,false);
    carrier.lock=Math.max(carrier.lock,w.t+.24);
    carrier.ready=Math.max(carrier.ready,w.t+.48);
    if(len(b.vx,b.vz)<4.5){
     const crowdQ=w.teams[1-carrier.s].find(q=>!q.out&&gap(q,b)<2.6);
     if(crowdQ){
      const awayEnd = b.x < 8 ? 5.5 : b.x > 97 ? -5.5 : dir(w, 1 - carrier.s) * 4.5;
      const ax=awayEnd+(b.x-crowdQ.x)*2.0,az=(b.z<34?-1:1)*(3.8+w.rand()*2.4)+(b.z-crowdQ.z)*1.2;
      strike(b,b.x+ax,b.z+az,9.8+2.6*w.rand(),.28);
      w.flight={type:'poke',from:carrier.id,s:carrier.s,time:w.t,ignore:w.t+.42};
     }
    }
   }
  }else challenge(w,carrier)
 }else if(!w.keeperTouch||!w.keeperTouch(w))freeContact(w,ox,oz,oy);
}
