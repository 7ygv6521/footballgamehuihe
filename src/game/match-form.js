import {inGridPenaltyArea as box} from './pitch-zones.js';
import {shiftPlayerForm} from './mental-form.js';

// Percentages in mental-rating order. Canceled lifts turn into holds.
const up=[0,5,5,7,8,10,15,20,25,32.5,40];
const down=[0,70,65,55,45,35,28,21,15,10,5];
const rally=[0,.2,.25,.3,.4,.5,.6,.8,1.5,18,28];
const minutes=[30,35,0,30,25];
const labels={scorer:'进球',assist:'助攻',mate:'队友进球',concede:'失球',error:'重大失误',save:'关键扑救',
  openLane:'阻止单刀',last:'最后一人解围',pair:'连续防守',clear:'禁区解围',cross:'化解传中',headClear:'争顶解围',
  block:'封堵',line:'门线封堵',miss:'错失机会',intercept:'关键拦截',giveaway:'危险传球被断',stop:'关键抢断',
  lost:'危险区域丢球',beat:'突破',beaten:'被突破'};
const extra=new Set(['openLane','last','line','pair','clear','cross','headClear','error']);
const key=p=>p&&p.side*100+p.num;
const mental=p=>Math.max(1,Math.min(10,Math.round(p.mental||5)));
const keeper=p=>p?.role?.includes('门将');
function arm(p,now){
  p.formUntil=p.formTier?now+Math.ceil(minutes[p.formTier+2]*80/90):0;
}

// Keep both random streams and all history inside the transferable match graph.
export function startForm(state,teams,random){
  state.matchForm={seed:Math.floor(random()*4294967296),extra:Math.floor(random()*4294967296),
    trailed:[false,false],runs:{},error:null,feed:null,lastTick:0};
  for(const p of teams.flat())arm(p,0);
}
function draw(mem,kind){
  const k=extra.has(kind)?'extra':'seed';
  mem[k]=(Math.imul(1664525,mem[k])+1013904223)>>>0;
  return mem[k]*100/4294967296;
}
export function response(m,first,behind){
  return {rise:behind?rally[m]*(first?1:.25):0,drop:down[m]};
}
export function formDelta(tier,kind,pUp,pDown,roll,dropStart=pUp){
  const rise=tier===1&&kind!=='scorer'?pUp*.60:pUp;
  return roll<rise?1:roll>=dropStart&&roll<dropStart+pDown?-1:0;
}

const dis=(p,s)=>p?Math.hypot((s===0?116.052631578947-p.x:p.x)/5.52631579,(p.y-40.18181818)/6.18181818):999;
 const homeDepth=(side,q)=>(side===0?q.x:116.052631578947-q.x)/5.52631579;
 function shotStop(game,e){
   const t=e.v437TackleResult,p=t?.winner,q=t?.point;
   if(!p||!q||keeper(p)||dis(q,1-p.side)>7)return '';
   const depth=homeDepth(p.side,q);
   if(depth<.1)return '';
   let deeper=0,cover=0;
   for(const other of game.teams[p.side]){
     if(other===p||keeper(other)||other.sentOff)continue;
     const b=game.samplePlayerMotion(e,other,Math.min(e.duration,e.impactTime??e.duration)).point;
     const dx=homeDepth(p.side,b);
     if(dx<0||dx>depth+.15)continue;
     deeper++;
     const y=40.18181818+(q.y-40.18181818)*Math.min(1,dx/depth);
     if(Math.abs(b.y-y)<=1.35*6.18181818)cover++;
   }
   const central=Math.abs(q.y-40.18181818)<2.3*6.18181818;
   if(!cover&&central)return 'openLane';
   if(!deeper)return 'last';
   return '';
 }


function observe(game,e,scored,tag,now){
   const mem=game.state.matchForm, runs=mem.runs;
   const err=mem.error;mem.error=null;
   const feed=mem.feed;
   function change(p,kind,pUp,pDown){
     if(!p?.num||p.sentOff)return;
     const start=kind==='concede'?Math.max(pUp,up[mental(p)]):pUp;
     const delta=formDelta(p.formTier,kind,pUp,pDown,draw(mem,kind),start);
     if(!delta)return;
     const reason=kind==='concede'&&delta>0?'逆境振作':labels[kind];
     shiftPlayerForm(p,delta,reason);
     arm(p,now);
   }
   const clock=game.state.round;
   const claimed=new Set();
   function reward(p,k,prob,q){
     if(!p||p.sentOff||keeper(p)||claimed.has(p))return;
     claimed.add(p);
     const own=q&&homeDepth(p.side,q)<=10.5;
     const pair=own&&runs[key(p)]!=null&&clock-runs[key(p)]<=12;
     if(own){if(pair)delete runs[key(p)];else runs[key(p)]=clock}
     if(pair&&!k){k='pair';prob=48}
     if(k){good(p,k,prob)}
   }


   const r=e.result,a=e.actor,o=r.outcome;
   const dist=dis;
   function good(p,kind,chance){if(!p)return;change(p,kind,chance,0)}
   function bad(p,kind,k){if(!p)return;change(p,kind,up[mental(p)]*k*.4,down[mental(p)]*k)}
   if(scored>=0){
    const side=1-scored,diff=game.state.score[scored]-game.state.score[side];
    const first=diff===1&&!mem.trailed[side];
    if(first)mem.trailed[side]=true;
    for(const p of game.teams.flat()){
      const m=mental(p);
      if(p.side!==scored){
        if(err?.player===key(p)&&e.type==='shoot'&&a.side===scored){
          if(!err.dropped)change(p,'error',0,Math.min(95,40+down[m]));
        }else{
          const {rise,drop}=response(m,first,diff>0);
          const cap=game.teams[p.side]?.find(q=>q.isCaptain&&!q.sentOff);
          const capShield=cap?Math.round(5+Math.max(0,mental(cap)-5)*2):0;
          const capRally=cap&&first&&mental(cap)>=8?3:0;
          const agitateExtra=p.side===0&&m<=4&&(game.state.coachLedger?.agitateRiskUntilRound||0)>=clock?15:0;
          change(p,'concede',rise+capRally,Math.max(4,Math.min(95,drop-capShield+agitateExtra)));
        }
      }
      else if(p===a)good(p,'scorer',p.formTier===1?55:100);
      else if(key(p)===feed?.passer&&key(a)===feed?.receiver&&p.side===scored)good(p,'assist',40);
      else change(p,'mate',6,0);
    }
    mem.runs={};mem.feed=null;return;
   }
   if(e.type==='pass'&&!['foul','offside','second_touch'].includes(e.rules?.verdict?.kind)&&!r.restart&&box(e.side,e.start)&&(r.clearanceKind==='touchline'||r.outletIntent==='clearance')){
     const dest=r.impactPoint||r.landing||e.end, out=e.rules?.verdict?.kind==='out'&&e.rules?.verdict?.restart==='throw_in';
     if(out||(dest&&!box(e.side,dest)&&homeDepth(e.side,dest)>5&&!e.rules?.verdict))reward(a,'clear',38,e.start);
   }
   if(e.rules?.verdict&&!(e.type==='shoot'&&['high','wide','saved'].includes(o)&&e.rules.verdict.kind==='out')){mem.feed=null;return}
   if(e.type==='shoot'){
     const close=dist(e.initialPositions.get(a),e.side)<=3.5||r.restart?.kind==='penalty';
     if(close&&o==='saved')good(game.teams[1-e.side].find(p=>p.role.includes('门将')),'save',16);
     if(o==='blocked'&&r.blocker){
       const line=r.onTarget&&r.impactPoint&&homeDepth(r.blocker.side,r.impactPoint)<=1&&Math.abs(r.impactPoint.y-40.18181818)<6.18181818;
       reward(r.blocker,line?'line':close?'block':'',line?95:50,r.impactPoint);
     }
     if(o==='aerial_defended'&&box(1-e.side,r.aerial?.contactPoint)&&r.landing&&!box(1-e.side,r.landing)){
       const winner=game.teams[1-e.side].find(p=>(p.side===0?'我方':'对手')+p.num+'号'+p.role===r.aerialAttempt?.winner);
       reward(winner,'headClear',44,r.aerial.contactPoint);
     }
     if(close&&['high','wide','saved'].includes(o))bad(a,'miss',1.1);
     mem.feed=null;return;
   }
   if(e.type==='pass'){
     mem.feed=o==='complete'?{passer:key(a),receiver:key(r.winner||r.receiver)}:null;
     if(o==='intercept'&&r.intercepter){
       const pos=r.impactPoint||e.initialPositions.get(r.intercepter);
       const cross=r.tacticalIntent==='cross'&&(box(1-e.side,pos)||box(1-e.side,e.target));
       if(keeper(r.intercepter)){if(dist(pos,e.side)<=4)good(r.intercepter,'intercept',38)}
       else reward(r.intercepter,cross?'cross':dist(pos,e.side)<=4?'intercept':'',cross?55:38,pos);
       if(dist(pos,1-e.side)<=4){const prior=a.formTier;bad(a,'giveaway',1);if(game.state.carrier?.side===1-e.side)mem.error={player:key(a),dropped:a.formTier<prior}}
     }else if(r.tacticalIntent==='cross'&&r.passInterceptDeflected&&e.v444LongPassBlocker&&r.landing&&!box(1-e.side,r.landing)&&box(1-e.side,r.impactPoint)){
       reward(e.v444LongPassBlocker,'cross',55,r.impactPoint)
     }
     return;
   }
   if(['carry','duel','tackle'].includes(e.type)){
     const carrier=e.contact?.carrier||r.carrier||r.opponent||a,def=e.contact?.challenger||r.challenger;
     if(!carrier)return;
     if(feed?.receiver!==key(carrier)||o==='won'||o==='tackled'||o==='loose')mem.feed=null;
     const t=e.v437TackleResult;
     const point=t?.point||r.contactPoint||e.contact?.point;
     const near=dist(point,carrier.side)<=4;
     if(r.contactOccurred&&t?.winner&&t.winner.side!==carrier.side){
       mem.feed=null;
       if(tag)reward(t.winner,tag,tag==='openLane'?85:75,point);
       else if(keeper(t.winner)){if(near)good(t.winner,'stop',48)}
       else reward(t.winner,near?'stop':'',48,point);
       if(dist(e.initialPositions.get(carrier),carrier.side)<=4&&['won','tackled'].includes(o))bad(carrier,'lost',.8);
       if(box(carrier.side,point)&&t.branch==='control'&&game.state.carrier?.side===t.winner.side)mem.error={player:key(carrier),dropped:false};
     }else if(o==='beaten'||(o==='kept'&&r.contactOccurred&&def)){
       delete runs[key(def)];
       if(dist(e.initialPositions.get(carrier),carrier.side)<=4){good(carrier,'beat',28);bad(def,'beaten',.8)}
     }
   }else mem.feed=null;
 }

// Sample contacts before settlement moves players. Commit only confirmed outcomes.
export function settleForm(game,settle){
  const {state,teams}=game,e=state.event,mem=state.matchForm;
  // Candidate routines are speculative. A playback worker, in contrast, must
  // settle the confirmed action in its own independent copy of the match.
  if(!e||!mem||state.wholeFlowRehearsal)return settle();
  const now=state.round,score=[...state.score];
  const half=now===40?new Map(teams.flat().map(p=>[p,p.formTier])):null;
  const tag=e.v437TackleResult?shotStop(game,e):'';
  const result=settle();
  if(half&&state.phase==='halftime'){
    for(const p of teams.flat())if(half.get(p)!==p.formTier)arm(p,now);
  }
  const scored=state.score.findIndex((n,i)=>n>score[i]);
  if(!e.v434Preparation&&!e.v513FormationReset&&!e.v445Static&&e.type!=='preparation')
    observe(game,e,scored,tag,now);
  if(now>mem.lastTick&&(state.round>now||state.phase==='end'||state.phase==='halftime')){
    mem.lastTick=now;
    for(const p of teams.flat()){
      if(!p.formTier||!(p.formUntil>0&&p.formUntil<=now))continue;
      shiftPlayerForm(p,-Math.sign(p.formTier),'状态自然回落');
      arm(p,now);
    }
  }
  if(state.phase==='halftime'){mem.error=null;mem.feed=null;mem.runs={};}
  return result;
}
