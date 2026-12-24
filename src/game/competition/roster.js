import {PLAYER_ENTITIES} from '../data/player-entities.js';
// Fixed profiles for the eight generated squads, keyed by permanent entity ID.
const mentalById=new Map([
  [8,5,9,6,5,10,8,7,7,8,4,8,8,8,9,6],
  [6,6,8,5,6,7,6,6,3,7,6,5,3,2,8,6],
  [7,4,9,6,7,8,7,6,4,7,7,7,4,7,10,6],
  [9,7,8,6,5,9,8,7,7,9,4,7,8,4,8,7],
  [7,4,7,5,4,6,8,6,6,7,3,7,7,6,7,5],
  [7,7,8,6,7,7,8,7,4,7,7,6,4,3,9,6],
  [7,5,9,6,7,8,9,7,4,8,7,8,4,8,8,6],
  [7,6,7,5,4,8,6,6,6,7,3,5,7,2,7,6]
].flatMap((team,i)=>team.map((m,j)=>['club-'+(i+2)+'-'+(j+1),m])));
const surnames='陈林吴许叶周唐徐陆姚沈蔡方赵梁郑';
const given=['嘉宁','景行','一帆','远航','明川','思齐','立言','知远','云舟','天朗','清扬','星野','奕辰','亦飞','松涛','南山'];
export function clubPlayer(club,num){
  const src=PLAYER_ENTITIES[(club+Math.floor(club/2)*(num%2))%2][num-1];
  if(club<2)return src;
  const attributes=src.attributes.map((v,i)=>Math.min(10,Math.max(1,v+(club*7+num*3+i*5+Math.floor(i*num/3))%3-1)));
  const entityId='club-'+club+'-'+num;
  attributes[9]=mentalById.get(entityId)??attributes[9];
  const summary=src.archetypeLabel+'，精神'+attributes[9]+'。';
  return {...src,entityId,summary,name:surnames[(num-1+club)%16]+given[(num-1+club*3)%16],attributes};
}

export function squadStrength(club){
 let score=0;
 for(let n=1;n<=11;n++){
  const a=clubPlayer(club,n).attributes;
  score+=n===1?a[11]*10:a.slice(0,9).reduce((sum,x)=>sum+x,0)+a[10];
 }
 return score;
}
