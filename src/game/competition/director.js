import {isKeeper,shirtOf,strength} from './world.js';
import {club,scout,initPlayer,group,retiring,release,sign,roster,hash,link,memory,random,cleanPool,note,eventLog,rating,years,fairWage,breakthrough,skills} from './talent.js';
import {setup,stay} from './people.js';
import {remember} from './honours.js';
import {onPlayerSigned} from './life-game.js';
import {ensureJianghuWorld,evolveJianghuCareers,transitionRetiringPlayer,pruneJianghuFigures,hireFromStaffPool} from './legends.js';
import {pushBuzz} from './jianghu.js';
import {pruneShortlist,calcOffseasonDecline} from './progression.js';
import {applySeasonPreContracts} from './deals.js';
import {openTransferWindow} from './market-ai.js';
import {
 syncClubEconomyFields,clubBasePoolFixed,allocateDivisionMidPools,
 allocateAllDivisionPools,creditOpeningPoolAdvance,contractTier,
} from './economy.js';
import {
 DIV_SIZE,divOfClub,clubsInDiv,myDivOf,divPoolCfg,divLabel,allocateDivisionBasePools,
} from './pyramid.js';
const YOUTH_GROUPS=[0,1,2,2,3];
export function populateYouth(s,onlyClubs=null){
 const w=s.world;
 const targets=onlyClubs||w.clubs;
 for(const t of targets){
  const div=divOfClub(s,t.id);
  t.youth=[];
  for(const g of YOUTH_GROUPS){
   const p=scout(s,g,'youth',0,div);
   p.originYouthClub=t.id;
   w.contracts[p.id]={club:null,youthClub:t.id,job:'player',wageK:0,tier:3,until:s.season,signedSeason:s.season};
   t.youth.push(p.id);
  }
 }
}
export function toggleDraftWatch(s,uid){
 if(!uid||!s.world?.people?.[uid])return false;
 const youthSet=new Set([...s.world.clubs.flatMap(t=>t.youth||[]),...(s.draft?.pool||[])]);
 if(!youthSet.has(uid))return false;
 const list=s.draftWatch??=[];
 const i=list.indexOf(uid);
 if(i>=0)list.splice(i,1);else list.push(uid);
 return true;
}
function buildDivisionOrder(s,previous,div){
 const cids=clubsInDiv(s,div);
 if(!previous)return cids.slice().sort((a,b)=>s.strength[a]-s.strength[b]||b-a);
 const prevTables=s.history.at(-1)?.tables;
 const prevTable=Array.isArray(prevTables?.[div])?prevTables[div]:(div===0?s.history.at(-1)?.table:null);
 const prevRank=new Map((prevTable||[]).map((r,i)=>[r.club,i+1]));
 // Newly promoted clubs (came from a lower division) pick first to help them survive;
 // staying clubs follow in reverse finish order; relegated clubs pick last in their new division.
 const prevDivMap=new Map();
 if(Array.isArray(prevTables)){
  prevTables.forEach((rows,d)=>rows.forEach(r=>prevDivMap.set(r.club,d)));
 }
 return cids.slice().sort((a,b)=>{
  const pa=prevDivMap.get(a)??div,pb=prevDivMap.get(b)??div;
  const bandA=pa>div?0:pa===div?1:2;
  const bandB=pb>div?0:pb===div?1:2;
  if(bandA!==bandB)return bandA-bandB;
  if(bandA===1)return (prevRank.get(b)??5)-(prevRank.get(a)??5)||a-b;
  return (s.strength[a]??0)-(s.strength[b]??0)||a-b;
 });
}
function resolveDivisionEntrants(s,previous,div,divQueue){
 const w=s.world;
 const cids=clubsInDiv(s,div);
 const prevYouth=previous?cids.flatMap(cid=>w.clubs[cid]?.youth||[]):[];
 if(prevYouth.length===50){
  for(const uid of prevYouth){
   const a=w.contracts[uid],p=w.people[uid];
   if(a){a.club=null;delete a.youthClub;a.wageK=20;a.tier=3;a.until=s.season}
   const st=previous.stats?.[uid];
   if(p&&st?.games){
    const clubs=Object.keys(st.teams||{}).map(Number);
    p.youthCaps={season:previous.season,club:clubs[0]??p.originYouthClub??cids[0],games:st.games,goals:st.goals,assists:st.assists};
   }
  }
  return prevYouth;
 }
 // Clean any orphaned youth from non-50 legacy state
 for(const uid of prevYouth){
  const p=w.people[uid];
  if(p){delete w.people[uid];delete w.contracts[uid]}
 }
 const gks=divQueue.slice(0,50).filter(x=>x.keeper).length;
 const size=Math.max(gks,Math.min(10,50-divQueue.slice(0,50).length+gks));
 return Array.from({length:50},(_,i)=>{
  const p=scout(s,i<size?0:1+i%3,'draft',0,div);
  p.originYouthClub=cids[i%cids.length];
  return p.id;
 });
}
function autoRunDivisionDraft(s,div,queue,entrants){
 const w=s.world;
 let pool=[...entrants];
 const pickedIds=new Set();
 for(const k of queue){
  const opts=pool.filter(id=>(group(w.people[id])===0)===Boolean(k.keeper))
   .sort((a,b)=>rating(w.people[b])-rating(w.people[a]));
  let chosen=null,extra=false;
  if(opts.length){
   const preferred=group(w.people[k.out]);
   chosen=opts.slice(0,7).find(id=>group(w.people[id])===preferred)||opts[0];
   pool=pool.filter(id=>id!==chosen);
  }else{
   extra=true;
   chosen=w.free.find(id=>(group(w.people[id])===0)===Boolean(k.keeper)&&!retiring(s,w.people[id])&&!pickedIds.has(id))
    ||scout(s,k.keeper?0:1+(k.round%3),'market',0,div).id;
  }
  pickedIds.add(chosen);
  const t=club(s,k.c),p=w.people[chosen],old=w.people[k.out];
  const wasRetiring=retiring(s,old);
  const reason=wasRetiring?'退役':'合约结束';
  const oldNum=shirtOf(s,k.c,old.id);
  memory(s,old.id,t.name+' · '+reason);release(s,old,wasRetiring);
  sign(s,k.c,old.id,p,extra?fairWage(s,p):20,3,oldNum);
  p.draftYear=extra?null:s.season;
  if(wasRetiring)transitionRetiringPlayer(s,old,k.c);
 }
 // Keep top 8 undrafted prospects from background division in free pool, discard rest to keep save compact
 const sortedRem=pool.sort((a,b)=>rating(w.people[b])-rating(w.people[a]));
 for(const id of sortedRem.slice(0,8))w.free.push(id);
 for(const id of sortedRem.slice(8)){delete w.people[id];delete w.contracts[id]}
}
export function beginCareer(s,previous){
 const w=s.world;
 s.career63=true;w.free??=[];w.bonds??={};w.changes??=[];w.sequence??=0;w.alumni??={};w.parallel??=true;
 s.requests=[];s.arcs=[];s.news=[];s.points=s.allowance=Math.min(100,s.manager.prestige);
 // 0. On Season 1, snap all initial players to widened 3-tier fixed wages (15 / 7 / 2 万) BEFORE pool setup
 if(!previous){
  for(const t of w.clubs){
   const team=roster(s,t.id);
   for(const [i,p] of team.entries())initPlayer(s,p,t.id,i+1);
  }
 }
 // 1. Setup all clubs (Season 2+ runs fiscal-year closeout: opCash->0, salesCash<=2,500w)
 for(const t of w.clubs)setup(s,t);
 // 2. Assign conserved per-division Base Pool + Mid Pool across every division (zero inflation forever!)
 const divs=w.clubs.length>DIV_SIZE?[0,1,2]:[0];
 const mode=w.mode||'tiered';
 for(const d of divs){
  const cids=clubsInDiv(s,d);
  const divClubs=cids.map(id=>w.clubs[id]);
  const cfg=divPoolCfg(d);
  const baseMap=allocateDivisionBasePools(divClubs,d,mode);
  const minMid=Math.round(cfg.mid*cfg.minShare),maxMid=Math.round(cfg.mid*cfg.maxShare);
  const hasPrevMid=previous
   &&divClubs.every(t=>Number.isInteger(t.nextMidPool)&&t.nextMidPool>=minMid&&t.nextMidPool<=maxMid)
   &&divClubs.reduce((a,t)=>a+t.nextMidPool,0)===cfg.mid;
  const midMap=hasPrevMid?new Map(divClubs.map(t=>[t.id,t.nextMidPool])):allocateDivisionMidPools(s,d);
  for(const t of divClubs){
   t.basePool=baseMap.get(t.id);
   t.midPool=midMap.get(t.id);
   delete t.nextMidPool;
   t.basePaid=0;
   t.midPaid=0;
   creditOpeningPoolAdvance(s,t.id,40);
  }
 }
 // 3. Execute last season's winter Bosman pre-contracts BEFORE checking contract expiry draft holes!
 if(previous)applySeasonPreContracts(s,previous);
 const holes=new Map();
 for(const t of w.clubs){
  const c=t.id,missing=[];holes.set(c,missing);
  const team=roster(s,c);
  const clubCap=Math.round(((t.basePool||16000)+(t.midPool||12000)+(t.salesCash||0)*0.4)*0.94);
  let projAnnualPay=(t.staff||[]).reduce((sum,m)=>sum+((m.level>=7?50:m.level>=4?25:10)*18),0);
  if(previous){
   for(const p of team){
    const a=w.contracts[p.id];
    if(a&&a.until>=s.season&&!a.leaveAtEnd&&!retiring(s,p))projAnnualPay+=(a.wageK||0)*18;
   }
  }
  for(const [i,p] of team.entries()){
   const a=w.contracts[p.id];
   if(!previous){
    if(i>=16)missing.push({out:p.id,keeper:isKeeper(p),num:shirtOf(s,c,p.id)});
    continue;
   }
   const rng=random(s,'contract/'+p.id);
   let out=a.leaveAtEnd===true||retiring(s,p)||a.until<s.season&&rng()>stay(s,p,c).chance;
   if(!out&&a.until<s.season){
    const nextW=fairWage(s,p);
    // Fiscal discipline: AI clubs refuse to renew an expiring player if it pushes payroll over fixed pool capacity
    if(c!==s.club&&nextW>20&&projAnnualPay+nextW*18>clubCap){
     out=true;
    }else{
     a.until=s.season+1;
     a.wageK=nextW;
     a.tier=contractTier(nextW);
     a.signedSeason=s.season;
     delete a.wageUnhappy;delete a.wagePactSeason;
     projAnnualPay+=nextW*18;
     memory(s,p.id,'与'+t.name+'续约两年');
    }
   }
   if(out){missing.push({out:p.id,keeper:isKeeper(p),num:shirtOf(s,c,p.id)});continue}
   if(p.lc){
    if(p.lc.shieldYear!=null&&p.lc.shieldYear<s.season)delete p.lc.shieldYear;
    if(p.lc.halfShieldYear!=null&&p.lc.halfShieldYear<s.season)delete p.lc.halfShieldYear;
    if(p.lc.riskYear!=null&&p.lc.riskYear<s.season)delete p.lc.riskYear;
   }
   for(const j of calcOffseasonDecline(s,p,c,rng)){
    p.attributes[j]--;
    memory(s,p.id,'岁月留下痕迹，'+skills[j]+'降到 '+p.attributes[j]);
   }
  }
  if(!previous)for(const [i,j] of [[8,9],[1,2],[6,10],[5,8]])link(s,team[i].id,team[j].id,16+hash(team[i].id)%8,'曾一起踢过关键比赛');
 }
 ensureJianghuWorld(s);
 if(previous)evolveJianghuCareers(s);
 cleanPool(s);
 pruneJianghuFigures(s);

 // 4. Run independent 50-player youth drafts per division:
 //    - Other 2 divisions resolve silently in background (< 2ms)
 //    - Player's division runs the full interactive 50-player draft!
 const myDiv=myDivOf(s);
 const divQueues=new Map();
 const divOrders=new Map();
 const divEntrants=new Map();
 for(const d of divs){
  const ord=buildDivisionOrder(s,previous,d);
  const q=[];
  for(let i=0;i<18;i++)for(const c of ord)if(holes.get(c)?.[i]){
   const h=holes.get(c)[i];
   q.push({c,out:h.out,n:h.num,keeper:h.keeper,round:i+1});
  }
  divOrders.set(d,ord);
  divQueues.set(d,q);
  divEntrants.set(d,resolveDivisionEntrants(s,previous,d,q));
 }
 // Populate fresh youth squads for all 30 clubs AFTER extracting previous youth into division draft pools
 populateYouth(s);

 for(const d of divs){
  if(d===myDiv)continue;
  autoRunDivisionDraft(s,d,divQueues.get(d),divEntrants.get(d));
 }

 const myEntrants=divEntrants.get(myDiv);
 const myOrder=divOrders.get(myDiv);
 const myQueue=divQueues.get(myDiv);
 const entrantSet=new Set(myEntrants);
 s.draftWatch=(previous?.draftWatch||[]).filter(id=>entrantSet.has(id));
 s.draft={active:true,div:myDiv,queue:myQueue,order:myOrder,entrants:myEntrants,pool:[...myEntrants],picks:[]};
 stepDraft(s);
 rebalanceAiClubPayrolls(s);
 pruneJianghuFigures(s);
}
function rebalanceAiClubPayrolls(s){
 const w=s.world;
 for(const t of w.clubs){
  if(t.id===s.club)continue;
  const div=divOfClub(s,t.id);
  const totalPool=(t.basePool||0)+(t.midPool||0);
  const cap=Math.round(totalPool*0.88);
  const calcAnnual=()=>{
   const pw=t.shirts.reduce((a,uid)=>a+(w.contracts[uid]?.wageK||0),0);
   const sw=(t.staff||[]).reduce((a,m)=>{const lv=w.people[m.id]?.level??m.level??1;return a+(lv>=7?50:lv>=4?25:10)},0);
   return (pw+sw)*18;
  };
  // 1. Relegated/lower-div AI clubs downsize unaffordable high-tier staff first
  if(calcAnnual()>cap&&div>0){
   const maxLvl=div===2?3:6;
   for(let i=0;i<(t.staff||[]).length;i++){
    const m=w.people[t.staff[i]?.id]||t.staff[i];
    if(m&&m.level>maxLvl){
     hireFromStaffPool(s,t.id,i);
    }
    if(calcAnnual()<=cap)break;
   }
  }
  // 2. Apply realistic relegation/budget wage-drop clause (Tier 1->2, Tier 2->3) on over-budget AI squads
  if(calcAnnual()>cap){
   const ordered=t.shirts
    .map(uid=>({uid,ct:w.contracts[uid],r:rating(w.people[uid])}))
    .filter(x=>x.ct&&x.ct.wageK>20)
    .sort((a,b)=>b.ct.wageK-a.ct.wageK||a.r-b.r);
   for(const x of ordered){
    if(calcAnnual()<=cap)break;
    if(x.ct.wageK>=150){x.ct.wageK=70;x.ct.tier=2}
    else if(x.ct.wageK>=70){x.ct.wageK=20;x.ct.tier=3}
   }
   // Second pass if still over cap (e.g. Div 0 -> Div 1 -> Div 2 double drop)
   if(calcAnnual()>cap){
    for(const x of ordered){
     if(calcAnnual()<=cap)break;
     if(x.ct.wageK>20){x.ct.wageK=20;x.ct.tier=3}
    }
   }
  }
  syncClubEconomyFields(s,t.id);
 }
}
export function targets(s){
 const d=s.draft,k=d.queue[0];if(!k)return [];
 const watched=new Set(s.draftWatch||[]);
 return d.pool
  .filter(id=>(group(s.world.people[id])===0)===Boolean(k.keeper))
  .sort((a,b)=>(k.c===s.club?Number(watched.has(b))-Number(watched.has(a)):0)||rating(s.world.people[b])-rating(s.world.people[a]));
}
function register(s,id,extra=false){
 const d=s.draft,{c,out,keeper,round}=d.queue.shift(),t=club(s,c),p=s.world.people[id],old=s.world.people[out];
 const wasRetiring=retiring(s,old);
 const reason=wasRetiring?'退役':'合约结束';
 const oldNum=shirtOf(s,c,old.id);
 memory(s,old.id,t.name+' · '+reason);release(s,old,wasRetiring);
 const num=sign(s,c,old.id,p,extra?fairWage(s,p):20,3,oldNum);p.draftYear=extra?null:s.season;
 if(wasRetiring)transitionRetiringPlayer(s,old,c);
 if(c===s.club)onPlayerSigned(s,id);
 d.pool=d.pool.filter(k=>k!==id);d.picks.push({id,c,n:num,round,out:old.id,keeper,extra});
 const detail=(extra?'自由签约':'第 '+round+' 轮选中')+'，接替'+old.name+'（'+reason+'）';
 memory(s,id,t.name+detail,old.id);eventLog(s,c,extra?'签约':'选秀',id,detail);
}
function stepDraft(s){
 const d=s.draft,w=s.world;
 while(d.queue.length){
  const k=d.queue[0],options=targets(s);
  if(!options.length){
   const id=w.free.find(id=>(group(w.people[id])===0)===Boolean(k.keeper)&&!retiring(s,w.people[id])&&!d.picks.some(p=>p.id===id));
   register(s,id||scout(s,k.keeper?0:1+(k.round%3),'market',0,divOfClub(s,k.c)).id,true);continue;
  }
  if(k.c===s.club){
   note(s,'draft-'+d.picks.length,'第 '+k.round+' 轮 · 轮到我们选人','按缺口补入'+(k.keeper?'门将':'外场球员')+'（接替 '+w.people[k.out].name+'，默认 '+k.n+' 号，入队后可自由改 1–99 号）。每轮每队一人，选秀权不能交易。',options.map(id=>[id,w.people[id].name]),{story:'draft'});return;
  }
  const preferred=group(w.people[k.out]);
  register(s,options.slice(0,7).find(id=>group(w.people[id])===preferred)||options[0]);
 }
 for(const id of d.pool)w.free.push(id);
 d.active=false;d.pool=[];
 pruneJianghuFigures(s);
 pruneShortlist(s);
 const nextYouth=new Set(w.clubs.flatMap(t=>t.youth||[]));
 s.draftWatch=(s.draftWatch||[]).filter(id=>nextYouth.has(id));
 for(const t of w.clubs)syncClubEconomyFields(s,t.id);
 // Open live summer transfer window across all clubs!
 openTransferWindow(s,'summer');
 s.strength=w.clubs.map(t=>strength(s,t.id));
 note(s,'draft-end','选秀结束 · 夏窗已开启','本届'+divLabel(myDivOf(s))+' 50 名青年队新人已有 '+d.picks.filter(x=>!x.extra).length+' 人入选，落选者进入自由市场。夏季转会窗已开启（支持跨级一口价引援、挂牌套现与外队报价），请先在收件箱确认本季年度赞助商合约。');
}
export function choose(s,id){
 if(!s.draft.active||s.draft.queue[0]?.c!==s.club||!targets(s).includes(id))return false;
 register(s,id);stepDraft(s);return true;
}
export function experience(s,c,ids){
 const squad=c===s.club?club(s,c).shirts:null;
 for(const id of ids){
  const p=s.world.people[id],v=s.stats[id];if(!v)continue;
  if(v.goals&&!p.firstGoal){p.firstGoal=s.season;memory(s,id,'生涯首球 · '+club(s,c).name)}
  if(squad&&s.focusTraining?.[id]&&squad.includes(id)){
   s.focusTraining[id].apps=(s.focusTraining[id].apps||0)+1;
  }
 }
}
export function closeRound(s,w){
 for(const f of w.games){
  if(!f.result)continue;
  for(const c of [f.home,f.away]){
   if(c===s.club&&f.lineups[c].some(([id])=>s.world.people[id].breakYear===s.season&&rating(s.world.people[id])>=90))remember(s,'worldClass','在任内突破至位置评分 90 分');
  }
 }
}

