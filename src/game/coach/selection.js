import {fit,assignRoles} from './squad.js';
import {fitness} from '../fitness.js';

// Rectangular assignment: one player per role, every remaining eligible player
// goes to the bench. The matching runs once at kickoff, never in the render loop.
function match(cost){
 const n=cost.length,m=cost[0].length;
 const zeros=()=>Array(m+1).fill(0);
 const u=zeros(),v=zeros(),owner=zeros(),previous=zeros();
 for(let i=1;i<=n;i++){
  owner[0]=i;
  let j=0;
  const seen=zeros(),dist=zeros().fill(Infinity);
  do{
   seen[j]=1;
   const row=owner[j];
   let delta=Infinity,next=0;
   for(let k=1;k<=m;k++)if(!seen[k]){
    const d=cost[row-1][k-1]-u[row]-v[k];
    if(d<dist[k]){dist[k]=d;previous[k]=j}
    if(dist[k]<delta){delta=dist[k];next=k}
   }
   if(!Number.isFinite(delta))return null;
   for(let k=0;k<=m;k++){
    if(seen[k]){u[owner[k]]+=delta;v[k]-=delta}
    else dist[k]-=delta;
   }
   j=next;
  }while(owner[j]);
  do{
   const next=previous[j];owner[j]=owner[next];j=next;
  }while(j);
 }
 const ids=[];
 for(let j=1;j<=m;j++)if(owner[j])ids[owner[j]-1]=j-1;
 return ids;
}
const keeper=p=>/门将/.test(p.role);
function rating(q,role,level,ctx){
 const wide=/前卫|边锋|翼卫|[左右]攻击中场/.test(role);
 const striker=!wide&&/锋/.test(role),back=/中卫|后卫/.test(role);
 const middle=!back&&!wide&&!striker;
 const ability=back?q.pressing*.56+q.strength*.29+q.running*.15:
  striker?q.shooting*.60+q.running*.25+q.control*.15:
  wide?q.dribbling*.4+q.carrying*.35+q.passing*.25:
  q.passing*.4+q.control*.3+q.pressing*.3;
 const f=fitness(q),ready=back?f.defence:middle?(f.attack+f.defence)/2:f.attack;
 let situational=0;
 if(level){
  if(ctx.aggressive) situational+=back?(q.running-5)*.22:middle?(q.control-5)*.2:(q.running-5)*.18;
  if(ctx.deep) situational+=striker?(q.heading-5)*.25:wide?(q.passing-5)*.2:0;
  if(ctx.wide&&back)situational+=(q.pressing-5)*.25;
  if(level===2&&ctx.fast&&back)situational+=(q.running-5)*.25;
  if(level===2&&wide&&ctx.order==='wing')situational+=(q.dribbling-5)*.2;
 }
 const reserve=ctx.soon&&!ctx.important?[0,.055,.10][level]*Math.max(0,93-q.currentStamina):0;
 const fatigue=level===0?Math.max(0,73-q.currentStamina)*.22:
  ability*(1-ready)+Math.max(0,82-q.currentStamina)*.105;
 return ability+situational-fatigue-reserve;
}
export function selectXI(field,bench,preset,level,context={}){
 if(field.length!==11||!keeper(field[0])||field.some(p=>p.sentOff||p.emergencyKeeper))return null;
 const pool=[...field,...bench.filter(p=>!p.sentOff)],roles=preset.roles;
 const cost=roles.map((role,slot)=>pool.map((q,i)=>{
  if((slot===0)!==keeper(q))return Infinity;
  const home=i<11&&(q.formationSlot??i)===slot;
  if(!slot)return -(q.goalkeeping*fitness(q).defence+(home?1.3:0));
  const suitability=fit(q,role);
  // Allow an emergency fill only where the squad has no natural solution.
  const penalty=[35,16,5,1.5,.48,0][suitability];
  return penalty-rating(q,role,level,context)-(home ? .52 : 0)-(i<11?[2.1,.85,.62][level]:0);
 }));
 const slots=match(cost);
 if(!slots)return null;
 return slots.map(i=>pool[i]);
}

// A formation change must be justified at this stoppage, never scheduled
// against a future result. Keep both sides' restart positions intact.
export function liveShape(p,view,field,presets){
 const {diff,time,under,threat,shortHanded,t,opp,defenders}=view;
 if(!p.level||field.length!==11||shortHanded||!diff||time<58||time>=89)return;
 const live=p.formations.filter(f=>f.dead);
 if(live.length>=p.level||live.length&&time-live.at(-1).time<15)return;
 const high=p.level===2,late=time>=78,urgent=diff<=-2;
 let index,reason;
 if(diff<0){
  if(time<(high?(urgent?58:65):72)||t.close>=1||t.shots>=3)return;
  if([6,7].includes(p.formation)||p.formation===1&&!urgent)return;
  if(high&&urgent&&late&&!under&&!threat){
   index=7;reason='落后两球以上，最后阶段增加前场人数';
  }else if(high&&(under||threat||defenders>=5)){
   index=6;reason='追分时用双后腰保护双前锋身后';
  }else{
   index=1;reason='近门机会不足，增加第二接应点';
  }
 }else{
  if(time<(high?71:78)||![1,2].includes(diff)||(!under&&!threat&&opp.close<2))return;
  if([4,5,9].includes(p.formation))return;
  index=5;reason='领先时连续受压，增加禁区保护';
 }
 if(index===p.formation)return;
 const ids=assignRoles(field,presets[index],true);
 if(!ids||ids.some((id,slot)=>fit(field[id],presets[index].roles[slot])<2))return;
 return {index,ids,reason};
}
