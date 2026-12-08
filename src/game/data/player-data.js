import {PLAYER_ENTITIES} from './player-entities.js';
const data={version:'v553-entities-1',
entities:PLAYER_ENTITIES,
initialFormation:[[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 4], [6, 2], [6, 6], [9, 1], [10, 4], [9, 7]],
initialRoles:['门将', '左后卫', '中卫A', '中卫B', '右后卫', '后腰', '左中场', '右中场', '左边锋', '中锋', '右边锋'],
// Fictional names identify people independently of their shirt number and assigned role.
names:PLAYER_ENTITIES.map(team=>team.map(e=>e.name)),
legacyBenchProfiles:[
  [89, 72, 75, 80, 50, 10],
  [85, 82, 77, 56, 72, 10],
  [84, 74, 85, 66, 56, 10],
  [82, 66, 66, 36, 79, 10],
  [86, 56, 56, 34, 45, 82],
],
benchRoles:['替补前锋', '替补中场', '替补边锋', '替补后卫', '替补门将'],
benchTendencies:PLAYER_ENTITIES[0].slice(11).map(e=>({...e.tendency})),
legacySkillProfiles:[
  [86, 58, 60, 38, 48, 86], [78, 64, 65, 35, 72, 12], [76, 60, 64, 34, 80, 10],
  [77, 62, 66, 36, 78, 10], [79, 65, 63, 38, 71, 12], [82, 78, 74, 50, 77, 12],
  [78, 78, 76, 58, 69, 10], [79, 73, 74, 62, 71, 10], [77, 69, 79, 78, 50, 10],
  [75, 72, 81, 84, 45, 10], [76, 71, 78, 79, 48, 10],
],
tendencies:PLAYER_ENTITIES[0].slice(0,11).map(e=>({...e.tendency})),
formations:[
  {
    name: '4-3-3',
    cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 4], [6, 2], [6, 6], [9, 1], [10, 4], [9, 7]],
    roles: ['门将', '左后卫', '中卫A', '中卫B', '右后卫', '后腰', '左中场', '右中场', '左边锋', '中锋', '右边锋'],
  },
  {
    name: '4-4-2',
    cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [5, 2], [5, 4], [5, 6], [6, 4], [9, 3], [9, 5]],
    roles: ['门将', '左后卫', '中卫A', '中卫B', '右后卫', '左前卫', '中场A', '中场B', '右前卫', '前锋A', '前锋B'],
  },
  {
    name: '3-5-2',
    cells: [[0, 4], [2, 2], [2, 4], [2, 6], [5, 1], [5, 3], [5, 5], [5, 7], [7, 4], [9, 3], [9, 5]],
    roles: ['门将', '中卫A', '中卫B', '中卫C', '左翼卫', '中场A', '中场B', '右翼卫', '前腰', '前锋A', '前锋B'],
  },
  {
    name: '4-2-3-1',
    cells: [[0, 4], [2, 1], [2, 3], [2, 5], [2, 7], [4, 3], [4, 5], [7, 2], [7, 4], [7, 6], [10, 4]],
    roles: ['门将', '左后卫', '中卫A', '中卫B', '右后卫', '后腰A', '后腰B', '左攻击中场', '前腰', '右攻击中场', '中锋'],
  },
  {
    name: '4-1-4-1',
    cells: [[0,4],[2,1],[2,3],[2,5],[2,7],[4,4],[6,1],[6,3],[6,5],[6,7],[10,4]],
    roles: ['门将','左后卫','中卫A','中卫B','右后卫','后腰','左前卫','中场A','中场B','右前卫','中锋'],
  },
  {
    name: '5-4-1',
    cells: [[0,4],[2,0],[2,2],[2,4],[2,6],[2,8],[5,1],[5,3],[5,5],[5,7],[10,4]],
    roles: ['门将','左后卫','中卫A','中卫B','中卫C','右后卫','左前卫','中场A','中场B','右前卫','中锋'],
  },
  {
    name: '4-2-2-2',
    cells: [[0,4],[2,1],[2,3],[2,5],[2,7],[4,3],[4,5],[7,2],[7,6],[10,3],[10,5]],
    roles: ['门将','左后卫','中卫A','中卫B','右后卫','后腰A','后腰B','左前卫','右前卫','前锋A','前锋B'],
  },
  {
    name: '3-4-3',
    cells: [[0,4],[2,2],[2,4],[2,6],[5,1],[5,3],[5,5],[5,7],[9,1],[10,4],[9,7]],
    roles: ['门将','中卫A','中卫B','中卫C','左前卫','中场A','中场B','右前卫','左边锋','中锋','右边锋'],
  },
  {
    name: '3-4-2-1',
    cells: [[0,4],[2,2],[2,4],[2,6],[5,1],[5,3],[5,5],[5,7],[8,2],[8,6],[10,4]],
    roles: ['门将','中卫A','中卫B','中卫C','左前卫','中场A','中场B','右前卫','左攻击中场','右攻击中场','中锋'],
  },
  {
    name: '5-3-2',
    cells: [[0,4],[2,0],[2,2],[2,4],[2,6],[2,8],[5,2],[5,4],[5,6],[9,3],[9,5]],
    roles: ['门将','左后卫','中卫A','中卫B','中卫C','右后卫','左中场','中场','右中场','前锋A','前锋B'],
  },
],
attributes:PLAYER_ENTITIES[0].map(e=>[...e.attributes])};
function freeze(value){if(value&&typeof value==='object'){for(const child of Object.values(value))freeze(child);Object.freeze(value);}return value;}

export function validatePlayerData(d){
 const errors=[],rating=(v,min,max)=>Number.isFinite(v)&&Number.isInteger(v)&&v>=min&&v<=max;
 if(!d||typeof d!=='object')return {valid:false,errors:['球员数据必须是对象']};
 for(const [field,width,min,max]of [['attributes',12,1,10],['legacySkillProfiles',6,1,100],['legacyBenchProfiles',6,1,100]])if(!Array.isArray(d[field])||!d[field].length||d[field].some(row=>!Array.isArray(row)||row.length!==width||row.some(v=>!rating(v,min,max))))errors.push(field+': 能力模板的长度或评分无效');
 for(const field of ['tendencies','benchTendencies'])if(!Array.isArray(d[field])||d[field].some(t=>!['balanced','pass','shoot','dribble'].includes(t?.habit)||!['attack','protect','spread'].includes(t?.leading)||!Number.isFinite(t?.coachability)||t.coachability<0||t.coachability>1))errors.push(field+': 偏好或服从比例无效');
 const formation=(cells,roles)=>Array.isArray(cells)&&Array.isArray(roles)&&cells.length===11&&roles.length===11&&roles.every(x=>typeof x==='string'&&x.length>0)&&cells.every(c=>Array.isArray(c)&&c.length===2&&rating(c[0],0,14)&&rating(c[1],0,8))&&new Set(cells.map(c=>c.join(','))).size===11;
 if(!formation(d.initialFormation,d.initialRoles))errors.push('初始阵容须为11个合法且不重叠的格子');
 if(!Array.isArray(d.formations)||d.formations.length!==10||d.formations.some(f=>{
  if(typeof f.name!=='string'||!formation(f.cells,f.roles))return true;
  const counts=f.name.split('-').map(Number),actual=[0,0,0];
  for(const role of f.roles.slice(1))actual[role.includes('锋')?2:/后卫|中卫/.test(role)?0:1]++;
  return counts.length<3||counts.length>4||counts[0]!==actual[0]||counts.slice(1,-1).reduce((a,b)=>a+b,0)!==actual[1]||counts.at(-1)!==actual[2];
 }))errors.push('阵型预设无效：前中后场人数必须与阵型名称一致');
 if(d.tendencies?.length!==11||d.benchTendencies?.length!==5||d.benchRoles?.length!==5||d.legacyBenchProfiles?.length!==5||d.attributes?.length!==16)errors.push('首发与替补数据长度不一致');
 if(!Array.isArray(d.names)||d.names.length!==2||d.names.some(team=>!Array.isArray(team)||team.length!==16||team.some(name=>typeof name!=='string'||!name.trim())))errors.push('两队球员姓名必须各有16个');
 return {valid:errors.length===0,errors};
}
const checkedData=validatePlayerData(data);if(!checkedData.valid)throw new TypeError(checkedData.errors.join('; '));

export const PLAYER_DATA=freeze(data);
