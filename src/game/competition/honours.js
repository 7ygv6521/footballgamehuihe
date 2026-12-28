import {clubsInDiv,divOfClub} from './pyramid.js';
// Tenths are integers in saves. Events are a timeline. Awards are once per career.
export const events={
 cup:['杯赛冠军',3],champ:['联赛冠军',5],double:['双冠王',5],promote:['率队冲级成功',5],
 dark:['带领弱队夺冠',10],unbeaten:['不败夺冠',10],turnaround:['史诗级逆转',5],
 recovery:['走出危机',5],dressingRoom:['化解更衣室危机',3],
 worldClass:['培养出世界级球员',5],best:['年度最佳教练',5],loyalty:['坚守一城',4]
};
export const fmt=n=>(n/10).toFixed(1);
export function initCoach(previous){
 return {
  prestige:30,
  trust:65,
  failStreak:0,
  clubStreak:0,
  ...previous,
  awards:(previous?.awards||[]).map(a=>({...a})),
  journal:(previous?.journal||[]).map(e=>({...e})),
  stints:(previous?.stints||[]).map(x=>({...x})),
 };
}
export function remember(s,id,detail='',fixture=''){
 if(!Object.hasOwn(events,id))throw Error('未知的教练事件');
 const {manager:c,season}=s;
 if(c.journal.some(e=>e.season===season&&e.id===id&&e.fixture===fixture))return false;
 const first=!c.awards.some(a=>a.id===id);
 c.journal.push({season,id,detail,fixture,first});
 if(first){
  const amount=events[id][1];
  c.prestige+=amount;c.awards.push({season,id,amount,choice:'prestige'});
  if(s.world?.people?.[s.world.managerId])s.world.people[s.world.managerId].fame=c.prestige;
 }
 return true;
}
export const powerRank=(s,club)=>{
 const peers=s?.world?.clubs?.length>10?clubsInDiv(s,divOfClub(s,club)):s.strength.map((_,i)=>i);
 const myStr=s.strength[club]??0;
 return 1+peers.filter(cid=>(s.strength[cid]??0)>myStr).length;
};
export function coachOfYear(s,rows){
 // Highest finish above the preseason expectation among the podium finishers.
 // Standings order settles equal improvements.
 const finalists=rows.slice(0,3).map((r,i)=>({club:r.club,gain:powerRank(s,r.club)-i-1}));
 return finalists.reduce((best,r)=>r.gain>best.gain?r:best).club;
}
