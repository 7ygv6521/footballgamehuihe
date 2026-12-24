import {age,seeded,member,keep} from './world.js';
import {clubPlayer} from './roster.js';
export const clamp=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
export const grades=['门将','后卫','中场','前锋'];
export const skills=['跑动','带球','体能','传球','停球','盘带','射门','抢断','身体','精神','头球','守门'];
export const focusNames=['位置专长','速度与体能','控球与传递','终结与争顶','盯人与对抗'];
const keys=[[11,11,11,11,11,4,3,8],[7,8,0,7,10,3,2,4],[3,4,0,5,7,3,2,1],[6,1,5,4,0,6,10,2]];
export const group=p=>/门将/.test(p.primaryPos)?0:/卫/.test(p.primaryPos)?1:/锋/.test(p.primaryPos)?3:2;
export const rating=p=>Math.round(keys[group(p)].reduce((a,i)=>a+p.attributes[i],0)*10/8);
export const years=(s,p)=>age(p,s.season);
export const club=(s,n=s.club)=>s.world.clubs[n];
export const wage=(s,p)=>s.world.contracts[p.id].wageK;
export function hash(str){
 let v=2166136261;
 for(let i=0;i<str.length;i++)v=Math.imul(v^str.charCodeAt(i),16777619);
 return v>>>0;
}
export function random(s,key){return seeded(hash(s.world.seed+'/'+s.season+'/'+key))}
export const badge=p=>p.trust>=75?'信任':p.trust<35?'不满':'稳定';
export const mood=(p,add)=>p.trust=clamp(p.trust+add,0,100);
export function note(s,code,title,body,choices=null,meta={}){
 if(s.inbox.some(m=>m.id===code))return;
 s.inbox.unshift({day:s.day,id:code,title,body,choices,read:false,...meta});
}
export function pay(t,day,reason,amount){
 if(!Number.isInteger(amount))throw Error('无效金额');
 t.balance+=amount;t.ledger.push({day,reason,amount});
}
export function eventLog(s,c,what,uid,detail){
 s.news.unshift({day:s.day,c,what,uid,detail,name:s.world.people[uid]?.name||''});
}
const familyNames='张顾林高周孙范贺李赵池谷秦江廖杜徐任安莫陆程曹陈段姚祝王谭曾吴傅宋杨鲁金彭易许可白蓝魏余简郑谢董蒋黎';
const first='云远明绍思景启安宁文致轩予宏博松之其清家亦一浩辰卓星仲旭修兴正如锦寒方靖哲立骏成知俊';
const final='飞远洋宁海诚尧航文帆扬阳超岩松伦风晨云轩东川锐维清乐洲野恒光泽辉茂翰然昊元桐霖廷';
export function initPlayer(s,p,c,i){
 const contract=s.world.contracts[p.id],seed=hash(p.id+'/'+s.world.seed);
 p.trust??=50+seed%15;
 p.room??=clamp(92-rating(p),3,24);
 p.drive??=['求胜','忠诚','务实','好强'][seed%4];
 p.xp??=0;
 contract.until??=s.season+(i>16?1:(seed%3));
 contract.homegrown??=i>16;
}
export function scout(s,g,kind='market',bonus=0){
 const world=s.world,n=++world.sequence,rng=random(s,kind+'/'+n),y=kind==='academy';
 const num=[[1,16],[2,3,4,5,15],[6,7,8,13],[9,10,11,12,14]][g];
 const pick=a=>a[Math.floor(rng()*a.length)];
 const base=clubPlayer(Math.floor(rng()*10),pick(num));
 const ageNow=y?17+Math.floor(rng()*3):20+Math.floor(rng()*11);
 const ceiling=y?11+Math.floor(rng()*10)+bonus:4+Math.floor(rng()*8);
 let name;
 do{name=pick(familyNames)+pick(first)+pick(final)}while(Object.values(world.people).some(p=>p.name===name));
 const id='gen-'+n,attrs=base.attributes.map((x,i)=>{
  if(i===9)return clamp(x+pick([-1,0,0,1]),1,10);
  return clamp(x+pick([-1,-1,0,0,1])-(y?1:0)+(rng()<bonus*.1?1:0),1,10);
 });
 const style=Object.fromEntries(Object.entries(base.preferences).map(([k,x])=>[k,clamp(x+pick([-1,0,0,1]),-2,2)]));
 const p={...base,id,entityId:id,job:'player',name,born:(2025+s.season-ageNow)+'-01-01',nationality:'中国',attributes:attrs,preferences:style,
  portrait:[pick([0,1]),pick(num)],room:ceiling,trust:55,drive:pick(['求胜','忠诚','务实','好强']),xp:0,academy:y};
 p.primaryPos=p.primaryPos.replace('替补','');delete p.side;delete p.num;delete p.age;delete p.wageK;
 p.tendency={...p.tendency,coachability:[.15,.35,.55,.75,.92][style.xObey+2]};
 world.people[id]=p;
 world.contracts[id]={club:null,job:'player',wageK:y?22:fairWage(s,p),until:s.season};
 return p;
}
export function fairWage(s,p){
 return clamp(Math.round(48+(rating(p)-53)*2.4+(p.drive==='务实'?8:0)-(years(s,p)>=32?12:0)),26,162);
}
export const price=(s,p)=>Math.round(clamp((rating(p)-35)**2*3.4+75*p.room-240*Math.max(0,years(s,p)-28),450,16000)/10)*10;
export const retireAge=p=>34+(hash(p.id)%4)+(group(p)===0?2:0);
export const retiring=(s,p)=>years(s,p)>=retireAge(p);
export function improve(s,p,focus=0,count=1){
 const rng=random(s,'train/'+p.id+'/'+s.day+'/'+p.room);
 const pool=group(p)===0?[11,11,11,3,4,8]:[keys[group(p)],[0,1,2],[3,4,5],[6,10],[7,8]][focus];
 const lines=[];
 for(let step=0;step<count&&p.room>0;step++){
  const viable=pool.filter(i=>p.attributes[i]<10);
  if(!viable.length)break;
  const i=viable[Math.floor(rng()*viable.length)];p.attributes[i]++;p.room--;
  lines.push(skills[i]+' +1');
 }
 return lines;
}
export function release(s,p,retired){
 const a=s.world.contracts[p.id];
 a.club=null;a.until=s.season;
 if(retired){
  p.job='retired';p.retired=s.season;
  delete s.world.contracts[p.id];
 }else if(!s.world.free.includes(p.id))s.world.free.push(p.id);
}
export function sign(s,c,n,p,salary,term,homegrown=false){
 const t=club(s,c);
 t.shirts[n-1]=p.id;
 s.world.contracts[p.id]={job:'player',club:c,wageK:salary,until:s.season+term-1,homegrown};
 s.world.free=s.world.free.filter(k=>k!==p.id);
 p.trust=homegrown?68:55;
}
export function cleanPool(s){
 const w=s.world,active=new Set(w.clubs.flatMap(t=>t.shirts));
 w.free=[...new Set(w.free)].filter(k=>!active.has(k)&&w.people[k]?.job==='player'&&!retiring(s,w.people[k])).slice(-36);
 const preserve=new Set([...active,...w.free,...(s.prospects||[])]);
 for(const [id,p] of Object.entries(w.people)){
  if(p.job==='coach'||preserve.has(id))continue;
  if(p.retired||s.stats[id]||s.history.some(h=>h.stats?.some(a=>a[0]===id)))w.alumni[id]??={name:p.name,position:p.primaryPos,retired:p.retired||null};
  delete w.people[id];delete w.contracts[id];
 }
}
