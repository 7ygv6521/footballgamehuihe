import {fmt} from './honours.js';
import {isKeeper,shirtOf} from './world.js';
import {club,price,fairWage,clamp,eventLog,pay,sign,release,group,roster,random,years,bond,memory,link,retiring,note,rating,friends,scout} from './talent.js';
import {staffMember,staffRoles,stay} from './people.js';
import {onPlayerSigned,onPlayerDeparted} from './life-game.js';
export {roster};
export const marketOpen=s=>!s.draft.active&&(s.day<0||s.day===56&&s.weeks[10].games.every(f=>f.result));
export const budget=s=>club(s).budget-club(s).spent;
const labels={buy:'引进',sell:'送走',keep:'留住',replace:'换人',upgrade:'升级',retain:'留任'};
export function preview(s,action,id,points=0,out=''){
 const t=club(s),p=s.world.people[id],staff=['upgrade','replace','retain'].includes(action);
 if(!p||!Object.hasOwn(labels,action)||s.draft.active||!Number.isInteger(points)||points<0||points>s.points)return {reason:'申请或点数无效'};
 if(s.requests.some(q=>q.id===id&&q.action===action&&q.window===(s.day<0?1:2)))return {reason:'本期已申请过'};
 if(s.cover?.length||s.weeks.at(-1).games[0]?.result)return {reason:'暂不能办理'};
 const outId=action==='buy'?out:id;
 const inSquad=t.shirts.includes(outId);
 const outPlayer=s.world.people[outId];
 const a=s.world.contracts[id],other=a?.club;
 if(staff){
  if(!t.staff.some(m=>m.id===id))return {reason:'已离任'};
  if(action==='retain'&&p.retained===s.season)return {reason:'已确认留任'};
  if(action==='upgrade'&&p.level>=10)return {reason:'已达最高水平'};
 }else{
  if(!inSquad||p.job!=='player'||retiring(s,p)&&action!=='sell')return {reason:'人选无效或即将退役'};
  if(action!=='keep'&&!marketOpen(s))return {reason:'季前与第九轮结束后办理转会'};
  if(action==='buy'&&s.requests.some(r=>r.ok&&(r.out===id||r.id===id&&r.action==='sell')))return {reason:'本季刚离队，不会立即回签'};
  if(action==='buy'&&(other===s.club||other==null&&!s.world.free.includes(id)||isKeeper(p)!==isKeeper(outPlayer)))return {reason:'请选择相同门将资格的离队人选'};
  if(action==='keep'&&a?.leaveAtEnd===true)return {reason:'该球员已在谈话中定下季末离队，无法强留'};
  if(action==='keep'&&retiring({season:s.season+1},p))return {reason:'该球员下赛季初即将退役'};
  if(action==='keep'&&a.until>=s.season+2)return {reason:'至少还有两个完整赛季'};
 }
 const floor=staff?(action==='retain'?80:450+p.level*75):action==='buy'?(other==null?0:price(s,p)):0;
 const reason=floor>budget(s)?'剩余预算不足':'';
 const priority=staff ? .55:action==='buy'?clamp(.60+(rating(p)-rating(s.world.people[out]))*.012,.23,.82):action==='sell' ? .56 : .64;
 return {reason,priority:Math.min(1,priority+points*.025),floor,outId,other,staff};
}
export function request(s,action,id,points=0,out=''){
 const q=preview(s,action,id,points,out);
 if(q.reason)return false;
 const {priority,floor,outId,other,staff}=q,w=s.world,t=club(s),p=w.people[id];
 const rng=random(s,'ask/'+action+'/'+id+'/'+(s.day<0?1:2));
 const row={id,action,points,out,window:s.day<0?1:2,day:s.day,title:labels[action]+' · '+p.name,ok:false,amount:0};
 s.points-=points;s.requests.push(row);
 function end(detail,cost=0,ok=false){
  row.detail=detail;row.ok=ok;row.amount=cost;
  if(cost){t.spent+=cost;pay(t,s.day,row.title,-cost)}
  if(ok&&['sell','buy'].includes(action)){
   const leaving=action==='buy'?out:id;
   if(s.focusTraining)delete s.focusTraining[leaving];
   onPlayerDeparted(s,leaving);
   for(const arc of s.arcs.filter(q=>!q.done&&q.ids.includes(leaving))){
    arc.left=leaving;arc.leftName=w.people[leaving].name;
    memory(s,leaving,'转会打断了当时的约定');
   }
  }
  note(s,'request-'+s.requests.length,row.title,detail+'。本次使用 '+fmt(points)+' 点，本季剩余 '+fmt(s.points)+' 点。',null,{uid:id});
  eventLog(s,s.club,'董事会',id,detail);return row;
 }
 if(rng()>priority)return end('董事会未把这件事列为优先事项');
 if(staff){
  if(action==='retain'){p.retained=s.season;t.staff[p.role]=p;return end('续留至下赛季，董事会负责合同',floor,true)}
  const level=action==='upgrade'?Math.min(10,p.level+1+Math.floor(rng()*3)):clamp(p.level+Math.floor(rng()*4)-1,1,10);
  const next=staffMember(s,s.club,p.role,level);
  t.staff[p.role]=next;p.job='former';memory(s,id,'董事会同意主教练的调整请求');
  return end(next.name+' 接任'+staffRoles[p.role][0]+'，水平 '+p.level+' → '+level,floor,true);
 }
 if(action==='sell'){
  if(rng()>.74)return end('董事会已挂牌，但球员没谈拢下家');
  const next=w.free.map(k=>w.people[k]).filter(v=>group(v)===group(p)&&!retiring(s,v)).sort((x,y)=>rating(y)-rating(x))[0];
  if(!next)return end('没有合适的替补，董事会暂停放人');
  const salary=fairWage(s,next);
  const cost=Math.max(0,salary-w.contracts[id].wageK)*18;
  if(cost>budget(s))return end('替代人选的工资超过预算，暂停办理');
  const oldNum=shirtOf(s,s.club,p.id);
  release(s,p);sign(s,s.club,outId,next,salary,2,oldNum);memory(s,id,'协商离开'+t.name);memory(s,next.id,'接替'+p.name+'加入'+t.name);
  return end('双方同意解约，'+next.name+' 自由加盟补缺',cost,true);
 }
 const a=w.contracts[id],amount=Math.min(budget(s),Math.round(floor*(1.02+Math.min(.25,points*.01))));
 const salary=Math.min(165,Math.round(fairWage(s,p)*(1+Math.min(.18,points*.009))));
 const cost=amount+Math.max(0,salary-(action==='keep'?a:w.contracts[out]).wageK)*18;
 if(cost>budget(s))return end('董事会估算薪资差额后超出本年预算，停止谈判');
 if(action==='keep'){
  const z=stay(s,p,s.club);
  if(rng()>clamp(z.chance+(salary-fairWage(s,p))*.009,0,.99))return end('未达成续约。效力 '+z.tenure+' 季，队内好友 '+z.close+' 人，师生关系 '+z.relation);
  a.until=Math.max(s.season+2,a.until+1);a.wageK=salary;
  memory(s,id,'教练点名留队，签下新合同');return end('续约至第 '+a.until+' 季，周薪 '+(salary/10).toFixed(1)+' 万',cost,true);
 }
 if(other!=null&&rng()>clamp(.65+(amount-floor)/Math.max(1,floor)-(rating(p)>75 ? .2 : 0),.1,.93))return end(club(s,other).name+' 拒绝放人');
 const target=other==null?9:club(s,other).target;
 const desire=clamp(.65+(target-t.target)*p.aim*.023+(salary-fairWage(s,p))*(5-p.aim)*.006-.045*(other==null?0:friends(s,id,other).length),.10,.96);
 if(rng()>desire)return end(p.name+' 拒绝了合同，'+(p.aim>2?'他更看重争冠前景':'薪资和去向没让他心动'));
 const old=w.people[out];
 if(other!=null){
  const seller=club(s,other),sellerNum=shirtOf(s,other,id);
  const fill=w.free.map(k=>w.people[k]).find(v=>group(v)===group(p)&&!retiring(s,v));
  if(!fill)return end('卖方没找到替代人选，谈判告终');
  sign(s,other,id,fill,Math.min(a.wageK,fairWage(s,fill)),2,sellerNum);pay(seller,s.day,'转出 '+p.name,amount);memory(s,fill.id,'加盟'+seller.name+'接替'+p.name);
 }
 const oldNum=shirtOf(s,s.club,old.id);
 release(s,old);sign(s,s.club,outId,p,salary,3,oldNum);
 onPlayerSigned(s,id);
 memory(s,out,'为'+p.name+'腾出名额，离开'+t.name,id);memory(s,id,'主教练点名引进，加盟'+t.name);
 return end('签下'+p.name+'，转会费 '+(amount/10).toFixed(1)+' 万，周薪 '+(salary/10).toFixed(1)+' 万。'+old.name+' 进入自由市场',cost,true);
}
