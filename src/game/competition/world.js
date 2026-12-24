import {clubPlayer} from './roster.js';
import {profile} from '../coach/policy.js';
export const id=()=>globalThis.crypto?.randomUUID?.()??Date.now().toString(36)+'-'+Math.floor(performance.now()*1000);
export const keep=n=>n===1||n===16;
export function seeded(seed){
 let v=seed>>>0;
 return ()=>((v=(Math.imul(v,1664525)+1013904223)>>>0)/4294967296);
}
const surnames='陶魏秦潘唐高熊曹许姜',given=['森','浩晨','泽','清源','子谦','彦霖','晟'];
export const personId=(s,club,num)=>s.world.clubs[club].shirts[Number(num)-1];
export const member=(s,club,num)=>s.world.people[personId(s,club,num)];
export const age=(person,season)=>2025+season-Number(person.born.slice(0,4));
export function strength(s,club){
 const slots=s.world.clubs[club].shirts;
 const rank=goalie=>slots.flatMap((id,i)=>{
  if(keep(i+1)!==goalie)return [];
  const a=s.world.people[id].attributes;
  return [goalie?a[11]*10:a.slice(0,9).reduce((v,x)=>v+x,0)+a[10]];
 }).sort((a,b)=>b-a);
 return rank(true)[0]+rank(false).slice(0,10).reduce((a,b)=>a+b,0);
}
export function buildWorld(names,club,{coach='林教练',seed=12345,mode='classic',worldId=id()}={}){
 const rng=seeded(seed),people={},contracts={},clubs=[],random=mode==='random';
 const levels=[-1,0,0,-1,1,0,1,-1,0,1];
 if(random)for(let i=9;i;i--){const j=Math.floor(rng()*(i+1));[levels[i],levels[j]]=[levels[j],levels[i]]}
 for(let c=0;c<names.length;c++){
  const boss='coach-'+c,shirts=[];
  people[boss]={id:boss,job:'coach',name:c===club?coach.trim().slice(0,18)||'林教练':['顾锋','蒋桐','陆宁','沈毅','邱雨','庄铭','宋凡','郭睿','汪浩','方哲'][c],born:(1980-c)+'-01-01',nationality:'中国',profile:profile(c),human:c===club};
  contracts[boss]={club:c,wageK:0,job:'coach'};
  const team={id:c,name:names[c],boss,shirts,balance:30000,ledger:[],staff:[],target:5,operations:'normal'};
  clubs.push(team);
  for(let n=1;n<=18;n++){
   const reserve=n>16,src=clubPlayer(c,reserve?[2,4,6,7,9,10,16][n-17]:n);
   const {side,num,wageK,age:years,...raw}=src;
   const uid=reserve?'reserve-'+c+'-'+n:src.entityId;
   const attributes=src.attributes.map((x,i)=>{
    if(i===9)return x;
    const variation=random?levels[c]+Math.floor(rng()*3)-1:0;
    return Math.max(1,Math.min(10,x+variation-(reserve?1:0)));
   });
   const birth=2026-(reserve?18+(n+c)%4:years);
   people[uid]={...raw,id:uid,entityId:uid,job:'player',born:birth+'-01-01',nationality:'中国',attributes,
    preferences:{...src.preferences},tendency:{...src.tendency},portrait:[c%2,num],
    name:reserve?surnames[c]+given[n-17]:src.name};
   contracts[uid]={club:c,wageK:reserve?Math.round(wageK*.4):wageK,job:'player'};
   shirts.push(uid);
  }
 }
 return {id:worldId,mode,seed,people,contracts,clubs,managerId:clubs[club].boss};
}
export function matchEntity(s,club,num){
 const p=member(s,club,num);
 const attributes=p.attributes.slice();
 if(p.special!=null)attributes[p.special]=Math.min(10,attributes[p.special]+1);
 return {...p,attributes,num,age:age(p,s.season),wageK:s.world.contracts[p.id].wageK};
}
// Changes the registration, never a player's identity. Trading is an internal test seam.
export function exchange(s,c,n,d,m){
 if(![c,d].every(x=>Number.isInteger(x)&&x>=0&&x<10)||![n,m].every(x=>Number.isInteger(x)&&x>=1&&x<=18)||keep(n)!==keep(m)||c===d&&n===m)return false;
 const a=personId(s,c,n),b=personId(s,d,m);
 const {clubs,contracts}=s.world;
 clubs[c].shirts[n-1]=b;clubs[d].shirts[m-1]=a;
 if(c!==d){contracts[a].club=d;contracts[b].club=c}
 if(c===d&&c===s.club&&n<=16&&m<=16)s.plan.starters=s.plan.starters.map(k=>k===n?m:k===m?n:k);
 return true;
}
export function validateWorld(s){
 const {clubs,people,contracts,managerId}=s.world,known=new Set();
 if(clubs.length!==10||clubs[s.club]?.boss!==managerId||!people[managerId]?.human)throw Error('执教关系无效');
 for(const [i,t] of clubs.entries()){
  if(t.id!==i||t.shirts.length!==18||!Number.isFinite(t.balance))throw Error('球队资料无效');
  for(const [j,uid] of [t.boss,...t.shirts].entries()){
   const p=people[uid],contract=contracts[uid];
   if(!p||p.id!==uid||known.has(uid)||contract?.club!==i||p.job!==(j?'player':'coach')||typeof p.name!=='string')throw Error('人员或合同冲突');
   if(j&&(p.attributes?.length!==12||p.attributes.some(v=>!Number.isFinite(v)||v<1||v>10)||!p.preferences||!Number.isFinite(contract.wageK)))throw Error('球员资料无效');
   known.add(uid);
  }
 }
 return true;
}
