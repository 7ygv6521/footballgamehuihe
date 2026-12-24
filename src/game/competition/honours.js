// Rewards are integer tenths. Only the largest milestone in a family counts.
export const goals=[
 ['podium','联赛前三','赛季结束排名前 3',2,'rank'],
 ['champ','登顶','夺得联赛冠军',5,'rank'],
 ['final','决赛之约','晋级杯赛决赛',1,'cup'],
 ['cup','捧杯','夺得杯赛冠军',3,'cup'],
 ['double','双冠王','同一赛季包揽联赛与杯赛冠军',5],
 ['retain','卫冕','连续两个赛季获得联赛冠军',4,'dynasty'],
 ['dynasty','王朝','连续三个赛季获得联赛冠军',9,'dynasty'],
 ['unbeaten','不败之师','联赛 18 场不败并夺冠',8,'perfect'],
 ['perfect','全胜神话','联赛 18 场全胜',10,'perfect'],
 ['dark','黑马奇迹','开季阵容实力排在后三位，最终联赛夺冠',7],
 ['giant','巨人杀手','单届杯赛淘汰 3 支开季实力更强的球队',5],
 ['cleanCup','一球不失','杯赛所有出场均零失球并夺冠，点球大战不计',6],
 ['goals','摧城拔寨','联赛打进至少 46 球',4],
 ['wall','铜墙铁壁','联赛失球不超过 22 个',5],
 ['home','主场堡垒','联赛 9 个主场全部获胜',6],
 ['away','客场之王','联赛至少赢下 7 个客场并夺冠',5],
 ['margin','一骑绝尘','领先第二名至少 10 分夺冠',5],
 ['rivals','巅峰对决','联赛夺冠并主客场双杀当季亚军、季军',6],
 ['defendCup','杯赛卫冕','连续两个赛季夺得杯赛冠军',5],
 ['both','双冠王朝','连续两个赛季包揽双冠',8],
 ['strong','常胜之师','连续三个赛季联赛前三',3],
 ['streak','势如破竹','同一赛季联赛六连胜',3],
 ['fort','固若金汤','同一赛季联赛连续四场零封',4],
 ['gold','攻守兼备','夺冠且联赛进球最多、失球最少，允许并列',5],
 ['road','从头赢到尾','从杯赛资格赛起，4 场全部常规时间获胜夺冠',5]
].map(([id,title,rule,value,family=id])=>({id,title,rule,value,family}));
export const fmt=n=>(n/10).toFixed(1);
export const maxReward=Object.values(goals.reduce((t,g)=>{t[g.family]=Math.max(t[g.family]||0,g.value);return t},{})).reduce((a,b)=>a+b,0);
export function initCoach(previous){
 return {prestige:30,motivation:30,...previous,awards:(previous?.awards||[]).map(a=>({...a}))};
}
export function unlock(c,season,flags){
 for(const g of goals){
  if(!flags[g.id]||c.awards.some(a=>a.id===g.id))continue;
  const higher=goals.some(h=>h.family===g.family&&h.value>g.value&&flags[h.id]);
  const earned=c.awards.reduce((sum,a)=>sum+(goals.find(h=>h.id===a.id)?.family===g.family?a.amount:0),0);
  c.awards.push({id:g.id,season,amount:higher?0:Math.max(0,g.value-earned),choice:null});
 }
}
export function claim(c,id,key){
 const a=c.awards.find(x=>x.id===id);
 if(!a||!a.amount||a.choice||!['prestige','motivation'].includes(key)||c[key]+a.amount>100)return false;
 c[key]+=a.amount;a.choice=key;return true;
}
export function milestones(s,rows,champion){
 const club=s.club,pos=rows.findIndex(r=>r.club===club),me=rows[pos],title=pos===0,top=pos<3,cup=champion===club;
 const last=s.history.at(-1),older=s.history.at(-2);
 const data=s.weeks.flatMap(w=>w.games.filter(f=>f.result&&f.away!==null&&(f.home===club||f.away===club)).map(f=>{
  const home=f.home===club,r=f.result,forUs=home?r.home:r.away,against=home?r.away:r.home;
  return {isCup:w.kind==='cup',home,other:home?f.away:f.home,against,win:forUs>against,through:forUs>against||forUs===against&&r.penaltyWinner===club};
 }));
 const knockout=data.filter(f=>f.isCup),wins=data.filter(f=>!f.isCup&&f.win),strength=s.strength||[];
 const retain=title&&last?.league===club,defendCup=cup&&last?.cup===club;
 let run=0,shut=0,streak=false,fort=false;
 for(const m of data.filter(f=>!f.isCup)){
  run=m.win?run+1:0;shut=m.against?0:shut+1;
  if(run>=6)streak=true;if(shut>=4)fort=true;
 }
 return {streak,fort,final:knockout.length>0&&s.weeks.at(-1).games.some(m=>m.home===club||m.away===club),podium:top,champ:title,cup,double:title&&cup,retain,dynasty:retain&&older?.league===club,
  unbeaten:title&&me.l===0,perfect:me.w===18,
  dark:title&&strength.filter(v=>v>strength[club]).length>=7,
  giant:knockout.filter(m=>m.through&&strength[m.other]>strength[club]).length>=3,
  cleanCup:cup&&knockout.length>=3&&knockout.every(m=>!m.against),
  goals:me.gf>=46,wall:me.ga<=22,home:wins.filter(f=>f.home).length===9,
  away:title&&wins.filter(f=>!f.home).length>=7,margin:title&&me.pts-rows[1].pts>=10,
  rivals:title&&wins.filter(f=>[rows[1].club,rows[2].club].includes(f.other)).length===4,
  defendCup,both:retain&&defendCup,strong:top&&last?.rank<=3&&older?.rank<=3,
  gold:title&&rows.every(t=>t.gf<=me.gf&&t.ga>=me.ga),road:cup&&knockout.length===4&&knockout.every(m=>m.win)};
}

