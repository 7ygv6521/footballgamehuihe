// Suggestions do not change jersey numbers or player preferences.
import {isKeeper} from './world.js';
import {availableEnergyById,banById} from './calendar.js';
import {club,group,rating,random} from './talent.js';
import {PLAYER_DATA} from '../data/player-data.js';
export function suggestion(s,w){
 if(!w||s.draft.active)return null;
 const t=club(s),staff0=t.staff[0],level=Math.min(10,(staff0?.level||1)+(staff0?.trait==='academy'?1:0));
 const covers=(s.cover||[]).filter(x=>x.c===s.club).map(x=>x.uid);
 const pool=[...t.shirts,...covers].filter(uid=>!banById(s,w.kind,uid));
 const starters=[],roles=PLAYER_DATA.formations[s.matchday?.key===w.kind+'-'+w.round?s.matchday.formation:s.plan.formation].roles;
 const rng=random(s,'lineup'+w.kind+w.round+level);
 const scores=new Map(pool.map(uid=>{
  const p=s.world.people[uid];
  return [uid,rating(p)+(availableEnergyById(s,w,uid)-100)*(.08+.024*level)+(rng()-.5)*(11-level)];
 }));
 for(let i=0;i<11;i++){
  const g=i===0?0:/卫/.test(roles[i])?1:/锋/.test(roles[i])?3:2;
  const options=pool.filter(uid=>isKeeper(s.world.people[uid])===(i===0)&&!starters.includes(uid));
  const fit=uid=>scores.get(uid)+(group(s.world.people[uid])===g?7+level:0);
  options.sort((a,b)=>fit(b)-fit(a));
  if(!options.length)return null;
  starters.push(options[0]);
 }
 return starters;
}
