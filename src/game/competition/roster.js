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
const extSurnames='王李张刘黄杨孙马朱胡郭何高罗郑谢韩唐冯于董萧程曹袁邓许傅沈曾彭吕苏卢蒋蔡贾丁魏薛';
const extGiven=['志远','文轩','皓然','俊豪','子墨','博涛','浩宇','景澄','修杰','泽洋','彦祖','启航','宇轩','承泽','明哲','正豪','梓豪','昊天','锦程','振宇','逸凡','睿渊','旭尧','弘文','绍辉','峻熙','嘉懿','煜城','鸿涛','伟祺','荣轩','越泽','浩南','瑾瑜','皓轩','擎苍','致远','俊驰','雨泽','烨磊','晟睿','天佑','文昊','修洁','黎昕','远达','旭鹏','伟宸'];
export function clubPlayer(club,num){
  const src=PLAYER_ENTITIES[(club+Math.floor(club/2)*(num%2))%2][num-1];
  if(club<2)return src;
  const attributes=src.attributes.map((v,i)=>Math.min(10,Math.max(1,v+(club*7+num*3+i*5+Math.floor(i*num/3))%3-1)));
  const entityId='club-'+club+'-'+num;
  if(club<10){
    attributes[9]=mentalById.get(entityId)??attributes[9];
    const summary=src.archetypeLabel+'，精神'+attributes[9]+'。';
    return {...src,entityId,summary,name:surnames[(num-1+club)%16]+given[(num-1+club*3)%16],attributes};
  }
  const mVal=Math.max(3,Math.min(9,4+((club*13+num*7)%6)));
  attributes[9]=mVal;
  const sIdx=(club*7+num*3)%extSurnames.length;
  const gIdx=(club*11+num*5+Math.floor(club/5)*3)%extGiven.length;
  const summary=src.archetypeLabel+'，精神'+attributes[9]+'。';
  return {...src,entityId,summary,name:extSurnames[sIdx]+extGiven[gIdx],attributes};
}

export function squadStrength(club){
 let score=0;
 for(let n=1;n<=11;n++){
  const a=clubPlayer(club,n).attributes;
  score+=n===1?a[11]*10:a.slice(0,9).reduce((sum,x)=>sum+x,0)+a[10];
 }
 return score;
}
