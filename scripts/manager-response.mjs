// Sweep every starting XI, using a shared stratified grid of 10000 rolls for each player.
import {clubPlayer} from '../src/game/competition/roster.js';
import {coachResponse} from '../src/game/coach-influence.js';
import {motivatedChances,formDelta,response} from '../src/game/match-form.js';
const rows=[];
for(const value of [30,35,50,70,100]){
 let n=0,heard=0,up=0,down=0;
 for(let club=0;club<10;club++)for(let num=1;num<=11;num++){
  const p=clubPlayer(club,num);
  const baseline=response(9,true,true);
  const [rise,fall]=motivatedChances(value,baseline.rise,baseline.drop);
  for(let i=0;i<10000;i++){
   const roll=(i+.5)/10000;
   heard+=coachResponse({hasPersona:true,personal:p.preferences.xObey,prestige:value,roll}).heard;
   const delta=formDelta(0,'concede',rise,fall,roll*100,32.5);
   up+=delta>0;down+=delta<0;n++;
  }
 }
 const pc=x=>+(100*x/n).toFixed(2);
 rows.push({value:value/10,n,responsePct:pc(heard),exampleRise:pc(up),exampleDrop:pc(down)});
}
console.log(JSON.stringify(rows,null,2));
