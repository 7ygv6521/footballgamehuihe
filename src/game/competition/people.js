import {hash,random,club,rating,years,group,clamp,eventLog,pay,mood,grades,scout} from './talent.js';
// Stable traits are independent of the mental attribute and match RNG.
export function traits(s,p){
 const roll=key=>1+hash(String(s.world.seed)+'/'+p.id+'/'+key)%5;
 return {ambition:p.drive==='求胜'?5:roll('aim'),loyalty:p.drive==='忠诚'?5:roll('loyal'),
   money:p.drive==='务实'?5:roll('wage'),work:roll('practice')};
}
export function influence(s,p){
 const games=s.stats[p.id]?.games||0;
 const last=s.history.at(-1)?.stats?.filter(x=>x[0]===p.id).reduce((v,x)=>v+x[3],0)||0;
 return clamp(Math.floor((rating(p)-48)/10)+Math.floor((games+last*.6)/9)+(years(s,p)>=29?1:0),1,5);
}
export const cultures=[
 ['争冠豪门','重视即战力和名将，愿意支付更高转会费',2,0,1,0],
 ['青训基地','优先栽培新人，重视成长空间',0,2,0,1],
 ['传统劲旅','保留成熟主力，重视老将续约',1,0,2,0],
 ['精打细算','主动削减高薪支出，预留现金',0,0,0,2],
 ['新锐资本','优先补强薄弱位置，较早扩建',2,1,0,0],
 ['社区俱乐部','重视内部提拔和球场收入',0,1,1,1]
];
export const culture=c=>cultures[[0,1,2,3,4,5,2,1,5,3][c]];
export const ambition=(s,p)=>traits(s,p).ambition;
export function salaryFactor(s,p,c){
 const a=traits(s,p),t=club(s,c);
 const fame=t.reputation??50;
 return Math.round((a.money-3)*2-(a.loyalty-3)*2+(a.ambition-3)*(55-fame)/16);
}
export function restoreBond(s,p,boss,base){
 const x=p.contacts?.[boss];
 p.trust=x==null?base:Math.round((x*2+base)/3);
}
export function rememberBond(s,p,c){
 (p.contacts??={})[club(s,c).boss]=p.trust;
}
export const staffRoles=[
 ['助理教练','每场为信任最低的未出场队员恢复 1～3 点信任，最多恢复到 60。'],
 ['球探','签约时按指定位置带回 1～3 名额外候选，冬窗再寻找一次。'],
 ['培养师','每个训练阶段，专项组每人额外积累 4～12 点。'],
 ['队医','每场照护体能最低的 1～3 名出场者，每人赛后恢复 8 点。'],
 ['体能教练','每场为所有出场者额外恢复 1～3 点体能。']
];
export const level=(t,i)=>t.crew?.[i]?.level||0;
export function applicant(s,c,i,tier){
 const roll=hash([s.world.seed,s.season,c,i,tier].join('/'));
 const name='严钟柴阮贾彭孙文卢包贺葛梁伍郭康'[roll%16]+['晓风','达','春生','衍','若平','闻舟','沐青','峥','玮','知远','灿','文清','祺','知宁','成','思扬','岳','嘉禾'][(roll>>>6)%18];
 return {name,level:tier,fee:[0,280,570,990][tier]+roll%80,season:s.season};
}
export function discover(s,t){
 const count=level(t,1);
 if(!count||t.id!==s.club||t.lastSearch===s.windowNo||!s.windowNo)return;
 for(let i=0;i<count;i++){
  const p=scout(s,t.scoutGroup,'market',i===0&&count===3?1:0);
  s.world.free.push(p.id);s.discovered.push(p.id);
  eventLog(s,t.id,'考察',p.id,'球探 '+t.crew[1].name+' 推荐了这名'+grades[t.scoutGroup]);
 }
 t.lastSearch=s.windowNo;
}
export function unavailable(s,i,c=s.club){
 const t=club(s,c);
 if(level(t,i))return '本季已签约';
 const weeks=s.weeks.filter(w=>w.games.some(f=>f.away!==null&&!f.result&&[f.home,f.away].includes(c)));
 if(!weeks.length)return '本队本季比赛已结束';
 if(i===1&&!s.windowNo&&s.day>=56)return '已过本季最后一次考察时间';
 if(i===2&&!weeks.some(w=>w.kind==='league'))return '本季训练已结算';
 return '';
}
export function hire(s,i,tier,c=s.club){
 const t=club(s,c);
 if(!Number.isInteger(i)||i<0||i>=5||![1,2,3].includes(tier)||unavailable(s,i,c))return false;
 const a=applicant(s,c,i,tier);
 if(t.balance-a.fee<1500)return false;
 pay(t,s.day,staffRoles[i][0]+' · '+a.name,-a.fee);t.crew[i]=a;
 eventLog(s,c,'聘任',null,a.name+' 担任'+staffRoles[i][0]+'至赛季结束');
 if(i===1)discover(s,t);
 return true;
}
export function teamCare(s,c,played){
 const t=club(s,c),ranked=played.filter(id=>s.energy?.[id]).sort((a,b)=>s.energy[a].value-s.energy[b].value);
 for(const [i,id] of ranked.entries()){
  const d=s.energy[id],before=d.value;
  d.value=Math.min(100,d.value+level(t,4)+(i<level(t,3)?8:0));
  t.recovered+=d.value-before;
 }
 const reserve=t.shirts.map(k=>s.world.people[k]).filter(p=>!played.includes(p.id)&&p.trust<60).sort((a,b)=>a.trust-b.trust)[0];
 if(reserve&&level(t,0))mood(reserve,Math.min(60-reserve.trust,level(t,0)));
}
export function createOffice(s,previous=null,migrated=false){
 if(s.career62)return;
 if(!migrated)s.world.parallel??=true;
 s.career62=1;s.discovered=[];s.windowNo=s.day<0?1:s.day===56?2:0;s.bids={};s.lost=[];s.arcs=[];s.featured=[];
 s.world.press??={};s.world.changes??=[];
 for(const t of s.world.clubs){
  const [,,win,youth,loyal,frugal]=culture(t.id);
  t.scoutGroup??=2;t.crew=[null,null,null,null,null];t.recovered=0;t.lastSearch=0;
  
  t.reputation??=clamp(48+win*7-frugal*5+loyal*3,30,85);
  if(previous){
   const last=s.history.at(-1)?.table?.findIndex(x=>x.club===t.id);
   if(last>=0)t.reputation=clamp(Math.round(.78*t.reputation+.22*(86-7*last)),18,96);
  }
  if(t.id===s.club||migrated)continue;
  if(t.balance>12000+frugal*2600){
   const which=youth?2:win===2?4:loyal?0:3;
   hire(s,which,t.balance>22000?2:1,t.id);
   if(t.balance>24000&&!frugal)hire(s,which===3?2:3,1,t.id);
  }
 }
}
export function seasonEnd(s,rows){
 const all=s.world.clubs;
 for(const [i,r] of rows.entries()){
  const t=all[r.club];if(t.id===s.club||i+1<t.target+3)continue;
  const old=s.world.people[t.boss];
  if(random(s,'dismiss'+r.club)()>.38+.12*culture(t.id)[2])continue;
  const id='coach-'+s.season+'-'+t.id+'-new';
  const rng=random(s,id),name='廖欧雷梁陆洪康丁田熊'[t.id]+['知行','乐安','季平','少锋','卓','皓','滨','新宇'][Math.floor(rng()*8)];
  const profile={...old.profile,style:(old.profile.style+1+Math.floor(rng()*5))%6};
  s.world.people[id]={...old,id,name,born:(1984+s.season)+'-01-01',profile};
  s.world.contracts[id]={...s.world.contracts[t.boss]};
  old.job='retired';delete s.world.contracts[t.boss];
  for(const uid of t.shirts){
   const p=s.world.people[uid];rememberBond(s,p,t.id);restoreBond(s,p,id,55);
  }
  t.boss=id;
  s.world.changes.push({season:s.season,c:t.id,prior:old.id,name:old.name,detail:t.name+' 由'+name+'接替'+old.name});
  s.world.changes=s.world.changes.slice(-30);
  eventLog(s,t.id,'换帅',null,'联赛第 '+(i+1)+' 名，'+name+' 接替 '+old.name);
 }
}
