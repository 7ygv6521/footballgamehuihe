import {isKeeper,shirtOf,strength} from './world.js';
import {club,scout,initPlayer,group,retiring,release,sign,roster,hash,link,memory,random,cleanPool,note,eventLog,rating,years,fairWage,breakthrough,skills} from './talent.js';
import {setup,stay} from './people.js';
import {remember} from './honours.js';
import {onPlayerSigned} from './life-game.js';
import {ensureJianghuWorld,evolveJianghuCareers,transitionRetiringPlayer,pruneJianghuFigures} from './legends.js';
import {pushBuzz} from './jianghu.js';
import {pruneShortlist,calcOffseasonDecline} from './progression.js';
import {applySeasonPreContracts} from './deals.js';
import {openTransferWindow} from './market-ai.js';
import {
 syncClubEconomyFields,clubBasePoolFixed,computeMidPoolWeights,allocateMidPool,
 LEAGUE_MID_POOL,creditOpeningPoolAdvance,contractTier,
} from './economy.js';
const YOUTH_GROUPS=[0,1,2,2,3];
export function populateYouth(s){
 const w=s.world;
 for(const t of w.clubs){
  t.youth=[];
  for(const g of YOUTH_GROUPS){
   const p=scout(s,g,'youth');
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
export function beginCareer(s,previous){
 const w=s.world;
 s.career63=true;w.free??=[];w.bonds??={};w.changes??=[];w.sequence??=0;w.alumni??={};w.parallel??=true;
 s.requests=[];s.arcs=[];s.news=[];s.points=s.allowance=Math.min(100,s.manager.prestige);
 // 0. On Season 1, snap all 180 initial players to widened 3-tier fixed wages (15 / 7 / 2 万) BEFORE pool setup
 if(!previous){
  for(const t of w.clubs){
   const team=roster(s,t.id);
   for(const [i,p] of team.entries())initPlayer(s,p,t.id,i+1);
  }
 }
 // 1. Setup all 10 clubs (Season 2+ runs fiscal-year closeout: opCash->0, salesCash<=2,500w)
 for(const t of w.clubs)setup(s,t);
 // 2. Assign FIXED 16,000w Base Pool + FIXED 12,000w Mid Pool (exact sum 28,000w, zero inflation!)
 const hasPrevMid=previous&&w.clubs.every(t=>Number.isInteger(t.nextMidPool)&&t.nextMidPool>=4800&&t.nextMidPool<=21600)&&w.clubs.reduce((a,t)=>a+t.nextMidPool,0)===LEAGUE_MID_POOL;
 const midAllocs=hasPrevMid?w.clubs.map(t=>t.nextMidPool):allocateMidPool(computeMidPoolWeights(s));
 for(const t of w.clubs){
  t.basePool=clubBasePoolFixed(t);
  t.midPool=midAllocs[t.id];
  delete t.nextMidPool;
  t.basePaid=0;
  t.midPaid=0;
  // Credit 40% opening liquidity tranche from each club's own fixed pool (0 thin-air money)
  creditOpeningPoolAdvance(s,t.id,40);
 }
 // 3. Execute last season's winter Bosman pre-contracts BEFORE checking contract expiry draft holes!
 if(previous)applySeasonPreContracts(s,previous);
 const holes=[];
 for(const t of w.clubs){
  const c=t.id,missing=[];holes.push(missing);
  const team=roster(s,c);
  // Track projected annual payroll so AI clubs naturally let unaffordable expiring stars walk into free/draft!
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
 const order=previous?s.history.at(-1).table.map(r=>r.club).reverse():w.clubs.map(t=>t.id).sort((a,b)=>s.strength[a]-s.strength[b]||b-a);
 const queue=[];
 for(let i=0;i<18;i++)for(const c of order)if(holes[c][i]){
  const h=holes[c][i];
  queue.push({c,out:h.out,n:h.num,keeper:h.keeper,round:i+1});
 }
 let entrants;
 const prevYouth=previous?w.clubs.flatMap(t=>t.youth||[]):[];
 if(prevYouth.length===50){
  entrants=prevYouth;
  for(const uid of entrants){
   const a=w.contracts[uid],p=w.people[uid];
   if(a){a.club=null;delete a.youthClub;a.wageK=20;a.tier=3;a.until=s.season}
   const st=previous.stats?.[uid];
   if(p&&st?.games){
    const clubs=Object.keys(st.teams||{}).map(Number);
    p.youthCaps={season:previous.season,club:clubs[0]??p.originYouthClub??0,games:st.games,goals:st.goals,assists:st.assists};
   }
  }
 }else{
  const gks=queue.slice(0,50).filter(x=>x.keeper).length;
  const size=Math.max(gks,Math.min(10,50-queue.slice(0,50).length+gks));
  entrants=Array.from({length:50},(_,i)=>{
   const p=scout(s,i<size?0:1+i%3,'draft');
   p.originYouthClub=i%10;
   return p.id;
  });
 }
 populateYouth(s);
 const entrantSet=new Set(entrants);
 s.draftWatch=(previous?.draftWatch||[]).filter(id=>entrantSet.has(id));
 s.draft={active:true,queue,order,entrants,pool:[...entrants],picks:[]};
 stepDraft(s);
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
   register(s,id||scout(s,k.keeper?0:1+(k.round%3)).id,true);continue;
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
 // Open live summer transfer window across all 10 clubs!
 openTransferWindow(s,'summer');
 s.strength=w.clubs.map(t=>strength(s,t.id));
 note(s,'draft-end','选秀结束 · 夏窗已开启','本届 50 名青年队新人已有 '+d.picks.filter(x=>!x.extra).length+' 人入选，落选者进入自由市场。夏季转会窗已开启（支持一口价引援、挂牌套现与外队报价），请先在收件箱确认本季年度赞助商合约。');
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

