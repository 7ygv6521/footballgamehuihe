import {clamp,random,hash,eventLog,roster,club,friends,bond,rating,years,memory,link,retiring} from './talent.js';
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
export function seasonEnd(s,rows){
 const all=s.world.clubs;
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
  s.world.changes.push({season:s.season,c:t.id,prior:old.id,name:old.name,detail:t.name+' 由'+name+'接替'+old.name});
  s.world.changes=s.world.changes.slice(-30);
  eventLog(s,t.id,'换帅',null,'联赛第 '+(i+1)+' 名，'+name+' 接替 '+old.name);
 }
}
