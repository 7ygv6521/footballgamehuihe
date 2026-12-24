// Suggestions do not change the permanent registration or the player's preferences.
import {member,keep} from './world.js';
import {availableEnergy,ban} from './calendar.js';
import {club,group,rating,random} from './talent.js';
import {PLAYER_DATA} from '../data/player-data.js';
export function suggestion(s,w){
 if(!w||s.draft.active)return null;
 const level=club(s).staff[0].level;
 const pool=Array.from({length:16},(_,i)=>i+1).filter(n=>!ban(s,w.kind,s.club,n));
 const starters=[],roles=PLAYER_DATA.formations[s.plan.formation].roles;
 const rng=random(s,'lineup'+w.kind+w.round+level);
 const scores=new Map(pool.map(n=>{
  const p=member(s,s.club,n);
  return [n,rating(p)+(availableEnergy(s,w,s.club,n)-100)*(.08+.024*level)+(rng()-.5)*(11-level)];
 }));
 for(let i=0;i<11;i++){
  const g=i===0?0:/卫/.test(roles[i])?1:/锋/.test(roles[i])?3:2;
  const options=pool.filter(n=>keep(n)===(i===0)&&!starters.includes(n));
  const fit=n=>scores.get(n)+(group(member(s,s.club,n))===g?7+level:0);
  options.sort((a,b)=>fit(b)-fit(a));
  if(!options.length)return null;
  starters.push(options[0]);
 }
 return starters;
}
