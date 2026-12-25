// The club's own fixtures determine where people can meet. Pure date queries
// never inspect results, lineups or a forecast of future match outcomes.
import {matchDay,ban} from './calendar.js';
export function timetable(s,club,d){
 let before=null,after=null,today=null;
 for(const w of s.weeks){
  const g=w.games.find(x=>x.away!=null&&(x.home===club||x.away===club));
  if(!g)continue;
  const day=matchDay(w),m={day,id:g.id,away:g.away===club,kind:w.kind,op:g.home===club?g.away:g.home};
  if(day<d)before=m;
  else if(day===d)today=m;
  else {after=m;break}
 }
 const since=before?d-before.day:Infinity,until=after?after.day-d:Infinity;
 const tight=since+until<=4;
 const kind=today?'比赛':until===1?(after.away?'客场报到':'赛前准备'):
   since===1?(before.away?'返程恢复':'赛后恢复'):
   tight?'短恢复':since===2&&until>=3&&!tight?'休息':'训练';
 return {d,kind,today,before,after,tight,free:kind==='休息',road:kind==='客场报到',
    recovery:kind.includes('恢复'),training:kind==='训练',protected:!!today||until===1};
}
export function reserved(L,y,d,a){
 return !!L.dates?.[y+'/'+d]?.includes(a);
}
export function reserve(L,y,d,ids){
 L.dates??={};
 const list=L.dates[y+'/'+d]??=[];
 for(const a of ids)if(a&&!list.includes(a))list.push(a);
}
export function available(L,s,c,q,a,optional=false){
 const n=s.world.clubs[c].shirts.indexOf(a)+1;
 const p=L.people[a];
 if(!n||!p||p.out||reserved(L,s.season,q.d,a))return false;
 if(optional&&(p.rest||energyAt(s,q.d,a,c,n)<65))return false;
 if(q.road&&ban(s,q.after.kind,c,n))return false;
 return true;
}
function energyAt(s,d,a,c,n){
 const last=s.energy?.[a]??s.energy?.[c+'/'+n];
 return last?Math.min(100,last.value+7.5*Math.max(0,d-last.day)):100;
}
// Players unavailable for selection do not share a room with the traveling team.
// A pair may stay together next trip, but a falling-out can change the grouping.
export function roomList(L,s,c,q,ids,rel,random){
 if(!q.road)return [];
 const past=L.roommates??={},pairs=[],left=ids.filter(a=>available(L,s,c,q,a));
 while(left.length>=2){
   const a=left.shift();
   const score=b=>random('room'+a+b)+.23*rel(a,b)+(past[a]===b&&rel(a,b)>=0?.67:0);
   const b=left.reduce((x,y)=>score(x)>score(y)?x:y);
   left.splice(left.indexOf(b),1);
   pairs.push([a,b]);past[a]=b;past[b]=a;
 }
 L.roommates=past;
 return pairs;
}
export function locations(q,z,all){
 if(q.road)return ({餐:['酒店餐厅'],旅:['酒店大堂','酒店电梯口','大巴行李舱旁'],室:['酒店会议室'],训:['酒店健身房']})[z]||[];
 if(z==='旅')return [];
 return all.filter(v=>!v.includes('酒店')&&!v.includes('主场更衣室'));
}
