import {fmt} from './honours.js';
import {isKeeper,shirtOf} from './world.js';
import {club,price,fairWage,clamp,eventLog,pay,sign,release,group,roster,random,years,bond,memory,link,retiring,note,rating,friends,scout} from './talent.js';
import {staffMember,staffRoles,stay} from './people.js';
import {onPlayerSigned,onPlayerDeparted} from './life-game.js';
import {ensureJianghu,pushBuzz} from './jianghu.js';
import {hireFromStaffPool} from './legends.js';
export {roster};
export const marketOpen=s=>!s.draft.active&&(s.day<0||s.day===56&&s.weeks[10].games.every(f=>f.result));
export const budget=s=>club(s).budget-club(s).spent;
const labels={buy:'引进',sell:'送走',keep:'留住',replace:'换人',upgrade:'升级',retain:'留任'};
const rel5=(s,a,b)=>clamp(Math.round((bond(s,a,b)-50)/20),-2,2)||0;
export function preview(s,action,id,points=0,out='',opts={}){
 const ignoreWindow=Boolean(opts?.ignoreWindow);
 const t=club(s),w=s.world,p=w.people[id],staff=['upgrade','replace','retain'].includes(action);
 if(!p||!Object.hasOwn(labels,action)||s.draft.active||!Number.isInteger(points)||points<0||points>s.points)return {reason:'申请或点数无效'};
 if(!ignoreWindow&&s.requests.some(q=>q.id===id&&q.action===action&&q.window===(s.day<0?1:2)))return {reason:'本期已申请过'};
 if(s.cover?.length||s.weeks.at(-1).games[0]?.result)return {reason:'暂不能办理'};
 const outId=action==='buy'?out:id;
 const inSquad=t.shirts.includes(outId);
 const outPlayer=w.people[outId];
 const a=w.contracts[id],other=a?.club;
 if(staff){
  if(!t.staff.some(m=>m.id===id))return {reason:'已离任'};
  if(action==='retain'&&p.retained===s.season)return {reason:'已确认留任'};
  if(action==='upgrade'&&p.level>=10)return {reason:'已达最高水平'};
 }else{
  if(!inSquad||p.job!=='player'||retiring(s,p)&&action!=='sell')return {reason:'人选无效或即将退役'};
  if(action!=='keep'&&!ignoreWindow&&!marketOpen(s))return {reason:'季前与第九轮结束后办理转会'};
  if(action==='buy'&&s.requests.some(r=>r.ok&&(r.out===id||r.id===id&&r.action==='sell')))return {reason:'本季刚离队，不会立即回签'};
  if(action==='buy'&&(other===s.club||other==null&&!w.free.includes(id)||isKeeper(p)!==isKeeper(outPlayer)))return {reason:'请选择相同门将资格的离队人选'};
  if(action==='keep'&&a?.leaveAtEnd===true)return {reason:'该球员已在谈话中定下季末离队，无法强留'};
  if(action==='keep'&&retiring({season:s.season+1},p))return {reason:'该球员下赛季初即将退役'};
  if(action==='keep'&&a.until>=s.season+2)return {reason:'至少还有两个完整赛季'};
 }
 const rel=staff?0:rel5(s,id,w.managerId);
 const myAllies=staff?0:friends(s,id,s.club).length;
 if(!staff&&action==='buy'&&rel<=-2)return {reason:p.name+'与你结有深怨（交情 −2），明确拒绝加盟'};
 const floor=staff?(action==='retain'?80:450+p.level*75):action==='buy'?(other==null?0:price(s,p)):0;
 const baseWage=staff?0:fairWage(s,p);
 const relDiscount=action==='buy'?(rel>=2?0.84:rel===1?0.92:1):1;
 const feeMult=1.0+Math.min(0.45,points*0.015);
 const wageMult=rel>=1?relDiscount:1.0+Math.min(0.22,points*0.007);
 let offerFee=(!staff&&action==='buy'&&other!=null)?Math.round(floor*feeMult):floor;
 const offerWage=staff?0:clamp(Math.round(baseWage*wageMult),22,175);
 const oldWage=staff?0:(action==='keep'?a.wageK:w.contracts[outId]?.wageK||0);
 const wageCost=staff||action==='sell'?0:Math.max(0,offerWage-oldWage)*18;
 const wageSaved=staff?0:Math.max(0,oldWage-offerWage)*18;
 if(!staff&&action==='buy'&&other!=null&&offerFee+wageCost>budget(s)&&floor+wageCost<=budget(s)){
  offerFee=budget(s)-wageCost;
 }
 const totalCost=staff?floor:action==='sell'?0:offerFee+wageCost;
 const reason=totalCost>budget(s)?'本季剩余活钱不足（需 '+(totalCost/10).toFixed(1)+' 万）':'';
 const dir=t.staff[1];
 const dirHit=!staff&&action==='buy'&&dir?.trait==='network'&&((other!=null&&dir.formerClubs?.includes(other))||bond(s,id,dir.id)>=65);
 const exStaff=(!staff&&action==='buy'&&other!=null)?t.staff.find(m=>m.trait==='exclub'&&m.formerClubs?.includes(other)):null;
 const staffPlayerBoost=(dirHit?0.12:0)+(!dirHit&&exStaff?0.10:0);
 const staffSellerBoost=dirHit&&other!=null?0.06:0;
 const staffBoostNote=dirHit?'转会主管'+dir.name+'动用江湖人脉游说（球员意愿 +12%'+(other!=null?' · 卖方 +6%':'')+'）':exStaff?exStaff.name+'曾任职'+club(s,other).name+'，熟人牵线（球员意愿 +10%）':'';
 const boardBase=staff?0.58:action==='buy'?clamp(0.56+(rating(p)-rating(outPlayer))*0.012,0.25,0.84):action==='sell'?0.62:0.68;
 const boardChance=clamp(boardBase+points*0.032+(rel>=1&&action==='buy'?0.08:0),0.20,1.0);
 const sellerChance=(staff||action!=='buy'||other==null)?null:clamp(0.55+(offerFee-floor)/Math.max(1,floor)*1.2-(rating(p)>=78?0.22:rating(p)>=73?0.10:0)+staffSellerBoost,0.15,0.96);
 const otherTarget=other==null?9:club(s,other).target;
 const playerChance=staff||action==='sell'?null:action==='keep'
  ?clamp(stay(s,p,s.club).chance+(offerWage-baseWage)*0.009,0.12,0.99)
  :clamp(0.60+(otherTarget-t.target)*p.aim*0.022+(offerWage-baseWage)*(5-p.aim)*0.007+rel*0.22+myAllies*0.08-0.04*(other==null?0:friends(s,id,other).length)+staffPlayerBoost,0.05,0.99);
 return {reason,priority:boardChance,boardChance,sellerChance,playerChance,floor,offerFee,offerWage,baseWage,totalCost,wageSaved,rel,myAllies,outId,other,staff,staffBoostNote};
}
export function request(s,action,id,points=0,out=''){
 const q=preview(s,action,id,points,out);
 if(q.reason)return false;
 const {boardChance,sellerChance,playerChance,floor,offerFee,offerWage,totalCost,outId,other,staff,rel}=q;
 const w=s.world,t=club(s),p=w.people[id];
 const rng=random(s,'ask/'+action+'/'+id+'/'+(s.day<0?1:2));
 const row={id,action,points,out,window:s.day<0?1:2,day:s.day,title:labels[action]+' · '+p.name,ok:false,amount:0};
 s.points-=points;s.requests.push(row);
 function releaseWageSpace(saved){
  if(saved>0){
   t.budget=clamp(t.budget+saved,t.spent,60000);
   t.wageBill=Math.max(0,(t.wageBill||0)-saved);
   pay(t,s.day,'腾出本季薪资空间',saved);
   return '，并腾出 '+(saved/10).toFixed(1)+' 万本季活钱';
  }
  return '';
 }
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
 if(rng()>boardChance)return end('董事会未把这件事列为优先事项（建议提高威望投入说服董事会全力出手）');
 if(staff){
  if(action==='retain'){p.retained=s.season;t.staff[p.role]=p;return end('续留至下赛季，董事会负责合同',floor,true)}
  if(action==='upgrade'){
   const oldLvl=p.level,level=Math.min(10,p.level+1+Math.floor(rng()*2));
   p.level=level;p.fame=(p.fame||30)+(level-oldLvl)*4;t.staff[p.role]=p;
   memory(s,id,'经俱乐部送往深造进修，'+staffRoles[p.role][0]+'水平升至 '+level);
   return end(p.name+' 完成业务深造，'+staffRoles[p.role][0]+'水平 '+oldLvl+' → '+level,floor,true);
  }
  const {cand}=hireFromStaffPool(s,s.club,p.role);
  memory(s,id,'董事会同意调整，由'+cand.name+'接替');
  return end(cand.name+' 由江湖待聘池接任'+staffRoles[p.role][0]+'（水平 '+cand.level+'），'+p.name+'进入待聘池',floor,true);
 }
 if(action==='sell'){
  if(rng()>0.76)return end('董事会已挂牌，但球员没谈拢下家');
  const next=w.free.map(k=>w.people[k]).filter(v=>group(v)===group(p)&&!retiring(s,v)).sort((x,y)=>rating(y)-rating(x))[0];
  if(!next)return end('没有合适的替补，董事会暂停放人');
  const oldWage=w.contracts[id].wageK;
  const salary=fairWage(s,next);
  const cost=Math.max(0,salary-oldWage)*18;
  const saved=Math.max(0,oldWage-salary)*18;
  if(cost>budget(s))return end('替代人选的工资超过本季活钱，暂停办理');
  const oldNum=shirtOf(s,s.club,p.id);
  release(s,p);sign(s,s.club,outId,next,salary,2,oldNum);
  const spaceMsg=releaseWageSpace(saved);
  memory(s,id,'协商离开'+t.name);memory(s,next.id,'接替'+p.name+'加入'+t.name);
  pushBuzz(s,{kind:'media',author:'体坛风向标',tag:'转会动态',uid:id,club:null,text:'【官宣】'+t.name+'与'+p.name+'协商离队，自由签入'+next.name+'填补空缺。'});
  return end('双方同意解约，'+next.name+' 自由加盟补缺'+spaceMsg,cost,true);
 }
 const a=w.contracts[id];
 const oldOutWage=action==='keep'?a.wageK:(w.contracts[out]?.wageK||0);
 const cost=totalCost;
 if(cost>budget(s))return end('董事会估算薪资差额后超出本季活钱，停止谈判');
 if(action==='keep'){
  const z=stay(s,p,s.club);
  if(rng()>playerChance)return end('未达成续约。效力 '+z.tenure+' 季，队内好友 '+z.close+' 人，师生关系 '+z.relation);
  a.until=Math.max(s.season+2,a.until+1);a.wageK=offerWage;
  const spaceMsg=releaseWageSpace(Math.max(0,oldOutWage-offerWage)*18);
  memory(s,id,'教练点名留队，签下新合同');
  return end('续约至第 '+a.until+' 季，周薪 '+(offerWage/10).toFixed(1)+' 万'+spaceMsg,cost,true);
 }
 if(other!=null&&sellerChance!=null&&rng()>sellerChance)return end(club(s,other).name+' 拒绝了 '+((offerFee/10).toFixed(1))+' 万报价，暂不放人（可投入更多威望点让董事会溢价强砸）');
 if(playerChance!=null&&rng()>playerChance)return end(p.name+' 拒绝了合同，'+(rel<0?'此前与你存有芥蒂':p.aim>2?'他更看重争冠前景':'薪资和去向没让他心动'));
 const old=w.people[out];
 if(other!=null){
  const seller=club(s,other),sellerNum=shirtOf(s,other,id);
  const fill=w.free.map(k=>w.people[k]).find(v=>group(v)===group(p)&&!retiring(s,v));
  if(!fill)return end('卖方没找到替代人选，谈判告终');
  sign(s,other,id,fill,Math.min(a.wageK,fairWage(s,fill)),2,sellerNum);pay(seller,s.day,'转出 '+p.name,offerFee);memory(s,fill.id,'加盟'+seller.name+'接替'+p.name);
  if(Array.isArray(s.shortlist)&&s.shortlist.includes(fill.id)){
   note(s,'sl-taken-'+s.season+'-'+fill.id,'引援目标动态 · '+fill.name,'你引援目标清单中的自由球员 '+fill.name+' 已被 '+seller.name+' 签下作为替代人选（仍保留在清单中）。',null,{uid:fill.id});
   eventLog(s,other,'签约',fill.id,'签下你关注的自由球员 '+fill.name);
  }
 }
 const oldNum=shirtOf(s,s.club,old.id);
 release(s,old);sign(s,s.club,outId,p,offerWage,3,oldNum);
 if(Array.isArray(s.shortlist))s.shortlist=s.shortlist.filter(x=>x!==id);
 if(offerWage>oldOutWage)t.wageBill=(t.wageBill||0)+(offerWage-oldOutWage)*18;
 const spaceMsg=releaseWageSpace(Math.max(0,oldOutWage-offerWage)*18);
 const L=ensureJianghu(s);
 if(L&&!L.everCoached.includes(id))L.everCoached.push(id);
 onPlayerSigned(s,id);
 memory(s,out,'为'+p.name+'腾出名额，离开'+t.name,id);
 memory(s,id,rel>=1?'念及与主教练的交情降薪加盟'+t.name:'主教练点名引进，加盟'+t.name);
 pushBuzz(s,{kind:'media',author:'足坛风向标',tag:'重磅转会',uid:id,club:s.club,text:'【官宣】'+t.name+'签下'+p.name+(rel>=1?'！据称双方交情深厚，球员主动降薪来投。':'，'+old.name+'离队腾出名额。')});
 return end('签下'+p.name+'，转会费 '+(offerFee/10).toFixed(1)+' 万，周薪 '+(offerWage/10).toFixed(1)+' 万'+(rel>=1?'（交情降薪生效）':'')+'。'+old.name+' 进入自由市场'+spaceMsg,cost,true);
}
