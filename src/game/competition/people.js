import {clamp,random,hash,eventLog,roster,club,friends,bond,rating,years,memory,link,retiring,note} from './talent.js';
import {powerRank} from './honours.js';
export const staffRoles=[['助教','提供适合本轮的首发建议，水平越高越能兼顾体能和位置'],['转会主管','协助洽谈转会与薪资评估（全联盟球员名单默认完全公开）'],['培养师','重要经历更容易带来突破'],['队医','疲惫球员更容易在休整事件中恢复'],['体能教练','降低连续作战后出现额外疲劳的风险']];
export function staffMember(s,c,i,level){
 const id='staff-'+c+'-'+i+'-'+s.season+'-'+(s.requests?.length||0),h=hash(id+s.world.seed);
 const names=new Set(Object.values(s.world.people).map(p=>p.name));
 let name;
 for(let n=0;!name||names.has(name);n++){
  const k=h+n;
  name='徐吕吴殷谢郑陈童马刘杜钱沈周齐'[k%15]+['立','雨新','韦','琪','康','舟','毅','天宇','雨','乐','妍','向北','小松'][Math.floor(k/15)%13]+(n>=195?String(n):'');
 }
 const p={id,name,level,role:i,job:'staff'};
 s.world.people[id]=p;
 return p;
}
export function setup(s,t){
 if(!t.staff.length)t.staff=staffRoles.map((_,i)=>staffMember(s,t.id,i,2+hash(t.id+'s'+i+s.world.seed)%3));
 t.staff=t.staff.map((m,i)=>{
  const current=s.world.people[m.id];
  if(s.season===1||current.retained===s.season-1||random(s,'staff-turn/'+m.id)()>.17)return current;
  const next=staffMember(s,t.id,i,clamp(current.level+(hash(m.id)%3)-1,1,10));
  current.job='former';eventLog(s,t.id,'职员',next.id,staffRoles[i][0]+' '+current.name+' 合约到期，由'+next.name+'接任');
  return next;
 });
 t.budget=clamp(Math.floor(t.balance*.36),0,15000);t.spent=0;
}
export function stay(s,p,c){
 const t=club(s,c),a=s.world.contracts[p.id];
 const tenure=s.season-a.since,close=friends(s,p.id,c).length,relation=bond(s,p.id,t.boss);
 const appeal=(5-t.target)*(p.aim-2)*.022;
 return {tenure,close,relation,chance:clamp(.65+.04*Math.min(6,tenure)+.07*close+.006*(relation-50)+appeal,.12,.98)};
}
export function teamCare(s,c,ids){
 for(const id of ids){
  const p=s.world.people[id];if(!p||p.debut)continue;
  p.debut=s.season;memory(s,id,'首次代表'+club(s,c).name+'出战本生涯的正式比赛');
 }
}
export function seasonEnd(s,rows,cupChamp=null){
 const all=s.world.clubs;
 const dismissed=new Set();
 for(const [i,r] of rows.entries()){
  const t=all[r.club];if(t.id===s.club||i+1<t.target+3)continue;
  const old=s.world.people[t.boss];
  if(random(s,'dismiss'+r.club)()>.55)continue;
  const id='coach-'+s.season+'-'+t.id+'-new';
  const rng=random(s,id),name='廖欧雷梁陆洪康丁田熊'[t.id]+['知行','乐安','季平','少锋','卓','皓','滨','新宇'][Math.floor(rng()*8)];
  const profile={...old.profile,style:(old.profile.style+1+Math.floor(rng()*5))%6};
  s.world.people[id]={...old,id,name,born:(1984+s.season)+'-01-01',profile};
  s.world.contracts[id]={...s.world.contracts[t.boss]};
  old.job='retired';delete s.world.contracts[t.boss];
  t.boss=id;
  dismissed.add(t.id);
  s.world.changes.push({season:s.season,c:t.id,prior:old.id,name:old.name,detail:t.name+' 由'+name+'接替'+old.name});
  s.world.changes=s.world.changes.slice(-30);
  eventLog(s,t.id,'换帅',null,'联赛第 '+(i+1)+' 名，'+name+' 接替 '+old.name);
 }
 const self=s.club,t=all[self];
 const place=rows.findIndex(r=>r.club===self)+1;
 const wonLeague=rows[0].club===self,wonCup=cupChamp===self;
 const stance=t.operations||'safe',met=place<=t.target,gap=place-t.target;
 let delta;
 if(met){
  const base=stance==='title'?18:stance==='push'?12:6;
  delta=base+Math.min(10,Math.max(0,-gap)*3)+(wonLeague?8:0)+(wonCup?8:0);
 }else{
  const base=stance==='title'?-22:stance==='push'?-14:-8;
  delta=base-Math.min(18,Math.max(0,gap-1)*5)-(place===10?8:place===9?4:0)+(wonCup?10:0);
 }
 const trustBefore=s.manager.trust??65;
 s.manager.trust=clamp(trustBefore+delta,0,100);
 s.manager.failStreak=(met||wonCup)?0:(s.manager.failStreak||0)+1;
 let fired=s.manager.trust<=20||(s.manager.failStreak>=2&&place>=8)||(place===10&&t.target<=5);
 if(wonLeague||wonCup)fired=false;
 const makeOffer=(cid,reason)=>({
  club:cid,reason,
  rank:rows.findIndex(r=>r.club===cid)+1,
  power:powerRank(s,cid),
  budget:clamp(Math.floor(all[cid].balance*0.36),0,15000),
 });
 const others=rows.map(r=>r.club).filter(cid=>cid!==self);
 if(fired){
  const ranked=others.slice().sort((a,b)=>{
   const ra=rows.findIndex(r=>r.club===a)+1,rb=rows.findIndex(r=>r.club===b)+1;
   return ((dismissed.has(b)?200:0)+rb*10)-((dismissed.has(a)?200:0)+ra*10);
  });
  const offers=ranked.slice(0,3).map(cid=>makeOffer(cid,dismissed.has(cid)?'球队刚经历换帅，急需有经验的主教练稳住局面':'球队愿提供重新证明自己的机会'));
  s.offseason={
   status:'fired',canStay:false,place,target:t.target,stance,trustBefore,trustAfter:s.manager.trust,delta,
   summary:'战绩持续未达董事会底线，俱乐部决定解除你的执教合同。请从邀约俱乐部中选择下家继续生涯。',
   offers,
  };
  eventLog(s,self,'下课',null,'联赛第 '+place+' 名，董事会解除主教练合同');
  note(s,'end','董事会决议 · 解除执教合同','本季联赛第 '+place+' 名（目标前 '+t.target+' 名），董事会信任降至 '+s.manager.trust+'，决定终止合作。已有 '+offers.length+' 家俱乐部递来新合同，请前往办公室选择下家。');
 }else if(wonLeague||wonCup||place<=3||(t.target-place)>=2||s.best===self){
  const ranked=others.slice().sort((a,b)=>{
   const sa=(dismissed.has(a)?180:0)+(s.strength[a]>s.strength[self]?130:0)+s.strength[a];
   const sb=(dismissed.has(b)?180:0)+(s.strength[b]>s.strength[self]?130:0)+s.strength[b];
   return sb-sa;
  });
  const offers=ranked.slice(0,2).map(cid=>{
   const reason=powerRank(s,cid)<=3?'联赛顶尖豪门，诚邀你执掌争冠班底':dismissed.has(cid)?'刚刚换帅，希望由你带队重整旗鼓':'高度认可你本季带队表现，开出正式主帅邀约';
   return makeOffer(cid,reason);
  });
  s.offseason={
   status:'offers',canStay:true,place,target:t.target,stance,trustBefore,trustAfter:s.manager.trust,delta,
   summary:'你本季的执教表现引起足坛瞩目，收到 '+offers.length+' 份执教邀约。可选择留队，或接受邀约开启新篇章。',
   offers,
  };
  note(s,'end','本赛季结束 · 收到执教邀约','本季联赛第 '+place+' 名，董事会信任 '+trustBefore+' → '+s.manager.trust+'。收到 '+offers.map(o=>all[o.club].name).join('、')+' 的执教邀约，请回办公室决定留队或跳槽。');
 }else{
  s.offseason={
   status:'stay',canStay:true,place,target:t.target,stance,trustBefore,trustAfter:s.manager.trust,delta,
   summary:met?'达成赛季目标，董事会对你表示肯定，邀请你继续带队征战下赛季。':'虽未完全达标，董事会仍愿再给你一个赛季调整阵容。',
   offers:[],
  };
  note(s,'end','本赛季结束 · 董事会续任','成绩与收支已结算，联赛第 '+place+' 名，董事会信任 '+trustBefore+' → '+s.manager.trust+'。可前往办公室进入新赛季。');
 }
}
