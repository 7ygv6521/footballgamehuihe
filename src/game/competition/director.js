import {isKeeper,shirtOf,strength} from './world.js';
import {club,scout,initPlayer,group,retiring,release,sign,roster,hash,link,memory,random,cleanPool,note,eventLog,rating,years,fairWage,breakthrough,skills,TRAINING_TRACKS,focusRule} from './talent.js';
import {setup,stay} from './people.js';
import {remember} from './honours.js';
import {onPlayerSigned} from './life-game.js';
const YOUTH_GROUPS=[0,1,2,2,3];
export function populateYouth(s){
 const w=s.world;
 for(const t of w.clubs){
  t.youth=[];
  for(const g of YOUTH_GROUPS){
   const p=scout(s,g,'youth');
   p.originYouthClub=t.id;
   w.contracts[p.id]={club:null,youthClub:t.id,job:'player',wageK:0,until:s.season};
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
 s.requests=[];s.arcs=[];s.news=[];s.points=s.allowance=s.manager.prestige;
 const holes=[];
 for(const t of w.clubs){
  const c=t.id,missing=[];holes.push(missing);
  setup(s,t);
  const team=roster(s,c);
  for(const [i,p] of team.entries()){
   const a=w.contracts[p.id];
   if(!previous){
    initPlayer(s,p,c,i+1);
    if(i>=16)missing.push({out:p.id,keeper:isKeeper(p),num:shirtOf(s,c,p.id)});
    continue;
   }
   const rng=random(s,'contract/'+p.id);
   const out=a.leaveAtEnd===true||retiring(s,p)||a.until<s.season&&rng()>stay(s,p,c).chance;
   if(out){missing.push({out:p.id,keeper:isKeeper(p),num:shirtOf(s,c,p.id)});continue}
   if(a.until<s.season){a.until=s.season+1;a.wageK=fairWage(s,p);memory(s,p.id,'与'+t.name+'续约两年')}
   if(years(s,p)>=32&&rng()<.56){
    const j=[0,1,2,8].filter(k=>p.attributes[k]>1)[0];
    if(j!=null){p.attributes[j]--;memory(s,p.id,'岁月留下痕迹，'+skills[j]+'降到 '+p.attributes[j])}
   }
  }
  if(!previous)for(const [i,j] of [[8,9],[1,2],[6,10],[5,8]])link(s,team[i].id,team[j].id,16+hash(team[i].id)%8,'曾一起踢过关键比赛');
 }
 cleanPool(s);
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
   if(a){a.club=null;delete a.youthClub;a.wageK=22;a.until=s.season}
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
 const reason=retiring(s,old)?'退役':'合约结束';
 const oldNum=shirtOf(s,c,old.id);
 memory(s,old.id,t.name+' · '+reason);release(s,old,retiring(s,old));
 const num=sign(s,c,old.id,p,extra?fairWage(s,p):22,3,oldNum);p.draftYear=extra?null:s.season;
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
 const nextYouth=new Set(w.clubs.flatMap(t=>t.youth||[]));
 s.draftWatch=(s.draftWatch||[]).filter(id=>nextYouth.has(id));
 if(s.season>1)rebuildOpponents(s);
 s.strength=w.clubs.map(t=>strength(s,t.id));
 note(s,'draft-end','选秀结束 · 管理层来信','本届 50 名青年队新人已有 '+d.picks.filter(x=>!x.extra).length+' 人入选，未被选中的进入自由市场；新一批 50 人青年队（每队 1 门将 + 4 外场）已就位，可随时在「选秀」页提前考察与关注。请在收件箱向董事会确认本季目标策略。');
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
  const mark=v.goals>=7?'单季打入七球':v.assists>=5?'单季五次助攻':null;
  if(mark&&p.mark!==s.season){p.mark=s.season;breakthrough(s,p,c,mark)}
  if(squad&&s.focusTraining?.[id]&&squad.includes(id)){
   const slot=s.focusTraining[id],cfg=TRAINING_TRACKS[slot.track];
   if(!cfg)continue;
   slot.apps=(slot.apps||0)+1;
   const {maxGains,stepMatches}=focusRule(s,p);
   if((slot.gains||0)<maxGains&&slot.apps>=((slot.gains||0)+1)*stepMatches){
    const avail=cfg.attrs.filter(i=>p.attributes[i]<(p.special===i?9:10)).sort((a,b)=>p.attributes[a]-p.attributes[b]);
    if(avail.length){
     const idx=avail[0];
     p.attributes[idx]++;
     slot.gains=(slot.gains||0)+1;
     memory(s,id,'重点培养（'+cfg.label+'）见效，'+skills[idx]+'提升到 '+p.attributes[idx]);
     eventLog(s,c,'培养',id,cfg.label+'见效，'+skills[idx]+'升至 '+p.attributes[idx]);
     note(s,'focus-'+id+'-'+slot.gains,p.name+' · 重点培养见效','本季出场已达 '+slot.apps+' 场，在「'+cfg.label+'」方向取得突破，'+skills[idx]+'提升到 '+p.attributes[idx]+'。',null,{uid:id});
     if(rating(p)>=90)remember(s,'worldClass','通过重点培养达到位置评分 90 分');
    }
   }
  }
 }
}
export function closeRound(s,w){
 for(const f of w.games){
  if(!f.result)continue;
  for(const c of [f.home,f.away]){
   if(!(f.home===c?f.result.away:f.result.home)){
    for(const [id] of f.lineups[c]){
     const p=s.world.people[id];if(group(p)>1)continue;
     if(p.cleanYear!==s.season){p.cleanYear=s.season;p.clean=0}
     if(++p.clean===4)breakthrough(s,p,c,'四次参与零封');
    }
   }
   if(c===s.club&&f.lineups[c].some(([id])=>s.world.people[id].breakYear===s.season&&rating(s.world.people[id])>=90))remember(s,'worldClass','在任内突破至位置评分 90 分');
  }
 }
}

// Returning clubs reassess after the draft. Teams cannot take a registered player from the user.
function rebuildOpponents(s){
 const w=s.world;
 for(const c of s.draft.order){
  if(c===s.club)continue;
  const t=club(s,c),rng=random(s,'recruit/'+c);
  if(rng()>.62)continue;
  const incumbents=roster(s,c).filter(p=>w.contracts[p.id].since<s.season&&stay(s,p,c).close<2).sort((a,b)=>rating(a)-rating(b));
  for(const old of incumbents){
   const p=w.free.map(id=>w.people[id]).filter(p=>group(p)===group(old)&&!retiring(s,p)&&rating(p)>rating(old)+5).sort((a,b)=>rating(b)-rating(a))[0];
   if(!p)continue;
   const salary=fairWage(s,p);
   const cost=Math.max(0,salary-w.contracts[old.id].wageK)*18;
   if(cost>t.budget-t.spent||rng()>.76-.013*p.aim*(t.target-4))break;
   const oldNum=shirtOf(s,c,old.id);
   release(s,old);sign(s,c,old.id,p,salary,2,oldNum);t.spent+=cost;
   memory(s,old.id,'与'+t.name+'协商离队');memory(s,p.id,'自由加盟'+t.name,old.id);
   eventLog(s,c,'签约',p.id,'自由加盟，接替'+old.name);
   break;
  }
 }
}
