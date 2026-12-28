import {age,isKeeper,seeded} from './world.js';
import {clamp,hash,group,rating,years,bond,link,memory,note,eventLog} from './talent.js';
import {powerRank} from './honours.js';
import {profile,formationForStyle} from '../coach/policy.js';
import {creditClubCash,spendClubCash,canAffordWithWage,staffWeeklyWage} from './economy.js';
import {ALL_CLUBS,myDivOf,divOfClub,divLabel} from './pyramid.js';

const CLUB_NAMES=ALL_CLUBS;
export const STAFF_TITLES=['助教','转会主管','培养师','队医','体能教练'];
const STAFF_SURNAMES='徐吕吴殷谢郑陈童马刘杜钱沈周齐魏韩宋秦姜罗冯曹彭';
const STAFF_GIVEN=['立','雨新','韦','琪','康','舟','毅','天宇','雨','乐','妍','向北','小松','文博','志远','成蹊','子昂','修远'];
const cleanText=v=>String(v??'').replaceAll('<','‹').replaceAll('>','›');
const rel5=(s,a,b)=>clamp(Math.round((bond(s,a,b)-50)/20),-2,2)||0;
const clubName=c=>CLUB_NAMES[c]||'外队';
export const fmtPrestige=n=>(Number(n||30)/10).toFixed(1);

export const TRAIT_META={
 oldguard:['名宿威望','退役名将转型，本队球员实战突破率微升'],
 network:['江湖人脉','熟人出面游说，引进前东家或交情球员意愿 +12%'],
 exclub:['前东家班底','熟知前东家底细，引进该队球员意愿 +10% 且后勤更稳'],
 academy:['科班专精','科班出身，本职业务等效水平 +1'],
};

export function effectiveStaffLevel(m){
 return clamp((m?.level||1)+(m?.trait==='academy'?1:0),1,11);
}

export function fameTitle(p){
 const fame=p?.fame||30,job=p?.job||'coach';
 if(fame>=115)return '足坛泰斗';
 if(fame>=90)return job==='player'?'一代巨星':'一代宗师';
 if(fame>=70)return job==='pundit'?'王牌名嘴':job==='staff'?'金牌名家':job==='player'?'成名球星':'一方名帅';
 if(fame>=50)return job==='pundit'?'球圈评论员':job==='staff'?'资深专才':job==='player'?'当打名将':'新锐教头';
 return job==='staff'?'职业专才':'初出茅庐';
}

export function honourBadges(p){
 const map=new Map();
 for(const h of p?.honours||[]){
  const label=typeof h==='string'?h:h?.label;
  if(!label)continue;
  map.set(label,(map.get(label)||0)+1);
 }
 return [...map.entries()].map(([label,count])=>({label,count}));
}

export function honourText(p){
 return honourBadges(p).map(x=>x.count>1?x.label+'×'+x.count:x.label).join(' · ');
}

export function originSummary(p){
 if(!p)return '';
 const clubs=(p.formerClubs||[]).map(c=>CLUB_NAMES[c]).filter(Boolean);
 let base='';
 if(p.origin==='player'){
  base='职业球员出身'+(p.formerPos?'（原'+p.formerPos+'）':'')+(clubs.length?' · 曾效力'+clubs.join('、'):'');
 }else if(p.origin==='pro'){
  base='非球员科班专才'+(clubs.length?' · 曾任职'+clubs.join('、'):'');
 }else if(p.job==='coach'||p.job==='legend'){
  base=clubs.length?'曾执掌'+clubs.join('、'):'职业教头出身';
 }
 if(Array.isArray(p.careerPath)&&p.careerPath.length>=2){
  base+=(base?' · ':'')+'生涯轨迹：'+p.careerPath.join(' → ');
 }
 return cleanText(base);
}

export function deriveCoachProfile(p,fallbackClub=0){
 if(p?.attributes){
  const level=(p.attributes[9]??5)>=8||(p.fame||0)>=75?2:1;
  const pr=p.preferences||{};
  let style=hash(p.id||'c')%6;
  if((pr.xRisk??0)>=1)style=5;
  else if((pr.xAttack??0)>=1)style=1;
  else if((pr.xBall??0)<=-1)style=3;
  else if((pr.xAttack??0)<=-1)style=4;
  return {level,style,preferredFormation:formationForStyle(style,hash(p.id||'c'))};
 }
 return profile(fallbackClub%10);
}

function appendCareerPath(p,label){
 const clean=cleanText(label);
 if(!clean)return;
 p.careerPath??=[];
 if(!p.careerPath.length&&p.origin==='player'&&p.formerPos)p.careerPath.push(cleanText(p.formerPos));
 if(p.careerPath.at(-1)!==clean)p.careerPath.push(clean);
 if(p.careerPath.length>5)p.careerPath=p.careerPath.slice(-5);
}

function uniqueName(w,seedStr){
 const used=new Set(Object.values(w.people).map(p=>p.name));
 const h=hash(seedStr);
 for(let n=0;n<600;n++){
  const k=h+n*17;
  const nm=STAFF_SURNAMES[k%STAFF_SURNAMES.length]+STAFF_GIVEN[Math.floor(k/STAFF_SURNAMES.length)%STAFF_GIVEN.length]+(n>400?String(n-400):'');
  if(!used.has(nm))return nm;
 }
 return '陈卫'+String(h%99);
}

function pushLife(p,season,day,text,peer=null){
 (p.life??=[]).push([season,day,cleanText(text),peer]);
 if(p.life.length>24)p.life=p.life.slice(-24);
}

function pushBuzzSafe(s,item){
 s.buzz??=[];
 s.buzzSeq=(s.buzzSeq||0)+1;
 s.buzz.unshift({
  id:'bz-'+s.season+'-'+s.buzzSeq,
  day:s.day??-7,
  kind:item.kind||'media',
  author:cleanText(item.author||'体坛风向标'),
  tag:cleanText(item.tag||'足坛动态'),
  text:cleanText(item.text||''),
  uid:item.uid||null,
  club:Number.isInteger(item.club)?item.club:null,
 });
 if(s.buzz.length>24)s.buzz=s.buzz.slice(0,24);
}

function pushCeremony(s,obj){
 s.ceremonies??=[];
 if(s.ceremonies.some(x=>x.id===obj.id))return;
 s.ceremonies.push(obj);
 if(s.ceremonies.length>5)s.ceremonies=s.ceremonies.slice(-5);
}

function rollAptitude(id,seed){
 return 4+(hash(id+'/apt/'+seed)%7);
}

export function createCareerStaff(s,roleIdx,level,keySuffix='',opts={}){
 const w=s.world;
 w.sequence=(w.sequence||0)+1;
 const seq=w.sequence;
 const sid='staffp-'+roleIdx+'-'+s.season+'-'+seq+(keySuffix?'_'+String(keySuffix).replace(/[^A-Za-z0-9_-]/g,''):'');
 const rng=seeded(hash(sid+'/'+w.seed));
 const name=uniqueName(w,sid+'/'+w.seed);
 const origin=roleIdx===3?'pro':(opts.origin||'pro');
 const maxC=w.clubs?.length||30;
 const formerClubs=Array.isArray(opts.formerClubs)?opts.formerClubs.filter(c=>Number.isInteger(c)&&c>=0&&c<maxC).slice(-3):[];
 const trait=opts.trait||(origin==='player'?(roleIdx===1?'network':'oldguard'):(roleIdx===1?'network':formerClubs.length?'exclub':'academy'));
 const lvl=clamp(Math.round(level||4),1,10);
 const bornYear=2025+s.season-(origin==='player'?38+Math.floor(rng()*8):32+Math.floor(rng()*20));
 const p={
  id:sid,name,job:'staff',role:roleIdx,level:lvl,club:null,
  born:bornYear+'-01-01',nationality:'中国',
  portrait:[Math.floor(rng()*2),1+Math.floor(rng()*16)],
  origin,formerClubs,trait,
  honours:opts.honours||[],
  fame:opts.fame??(26+lvl*5+(origin==='player'?12:0)),
  careerAptitude:opts.careerAptitude??rollAptitude(sid,w.seed),
  careerPath:origin==='player'&&opts.formerPos?[cleanText(opts.formerPos),STAFF_TITLES[roleIdx]]:[STAFF_TITLES[roleIdx]],
  careerSwitches:0,
  life:[],
 };
 if(opts.formerPos)p.formerPos=opts.formerPos;
 w.people[sid]=p;
 if(formerClubs.length){
  const fc=formerClubs[0];
  pushLife(p,Math.max(0,s.season-1),0,'曾在'+clubName(fc)+'担任'+STAFF_TITLES[roleIdx]);
  const vet=w.clubs[fc]?.shirts?.find(uid=>w.people[uid]&&!isKeeper(w.people[uid]));
  if(vet)link(s,sid,vet,20,'前东家共事之谊');
 }else{
  pushLife(p,s.season,s.day??-7,origin==='player'?'退役后取得职业资格进入江湖待聘池':'科班出身进入足坛职业待聘池');
 }
 return p;
}

export function ensureRoleCandidates(s,roleIdx,minCount=3){
 const w=s.world;
 w.staffPool??=[];
 let cur=w.staffPool.filter(id=>w.people[id]?.job==='staff'&&w.people[id].role===roleIdx&&w.people[id].club==null);
 let guard=0;
 const nClubs=w.clubs?.length||10;
 while(cur.length<minCount&&guard++<5){
  const rng=seeded(hash(w.seed+'/pool/'+roleIdx+'/'+s.season+'/'+cur.length+'/'+(w.sequence||0)));
  const fc=rng()<0.65?Math.floor(rng()*nClubs):null;
  const lvl=3+Math.floor(rng()*5);
  const st=createCareerStaff(s,roleIdx,lvl,'r'+guard,{origin:'pro',formerClubs:fc!=null?[fc]:[]});
  w.staffPool.push(st.id);
  cur.push(st.id);
 }
 return cur;
}

export function ensureJianghuWorld(s){
 const w=s?.world;
 if(!w)return;
 w.pundits??=[];
 w.staffPool??=[];
 w.coachPool??=[];
 w.alumni??={};
 w.bonds??={};
 w.changes??=[];
 const nClubs=w.clubs.length||10;
 for(const t of w.clubs){
  t.records??={
   topGoals:{uid:null,name:'初代纪录',val:16,season:0},
   topApps:{uid:null,name:'初代纪录',val:32,season:0},
   seasonGoals:{uid:null,name:'初代纪录',val:10,season:0},
   biggestWin:{diff:3,score:'3–0',opp:CLUB_NAMES[(t.id+5)%nClubs],season:0},
   winStreak:{val:4,season:0},
  };
  t.clubTotals??={};
  t.legends??=[];
  t.curStreak??=0;
  const boss=w.people[t.boss];
  if(boss){
   boss.portrait??=[t.id%2,1+((t.id*3+2)%16)];
   boss.life??=[];
   boss.honours??=[];
   boss.formerClubs??=[];
   boss.origin??='coach';
   boss.careerAptitude??=rollAptitude(boss.id,w.seed);
   boss.careerPath??=(boss.origin==='player'?[boss.formerPos||'球员','主帅']:['主帅']);
   if(boss.human){
    boss.fame=s.manager?.prestige||30;
   }else if(!Number.isFinite(boss.fame)){
    const divPen=(divOfClub(s,t.id)||0)*8;
    boss.fame=Math.max(24,44+((t.id*11)%44)-divPen);
   }
  }
  for(const [i,m] of (t.staff||[]).entries()){
   const ref=w.people[m.id]||m;
   w.people[ref.id]=ref;
   ref.job='staff';
   ref.role=i;
   ref.club=t.id;
   ref.level=clamp(Number(ref.level)||2,1,10);
   ref.portrait??=[(t.id+i)%2,1+((t.id*5+i*3)%16)];
   ref.born??=(1974+((t.id*7+i*5)%22))+'-01-01';
   ref.honours??=[];
   ref.life??=[];
   ref.careerAptitude??=rollAptitude(ref.id,w.seed);
   if(i===3)ref.origin??='pro';
   else ref.origin??=(hash(ref.id)%4===0?'player':'pro');
   if(!Array.isArray(ref.formerClubs)){
    if(hash(ref.id+'fc')%2===0){
     const prevC=(t.id+3+i*2)%nClubs;
     ref.formerClubs=prevC!==t.id?[prevC]:[];
    }else{
     ref.formerClubs=[];
    }
   }
   if(!ref.trait){
    ref.trait=ref.origin==='player'?(i===1?'network':'oldguard'):(i===1?'network':ref.formerClubs.length?'exclub':'academy');
   }
   ref.careerPath??=(ref.origin==='player'?[ref.formerPos||'球员',STAFF_TITLES[i]]:[STAFF_TITLES[i]]);
   if(!Number.isFinite(ref.fame))ref.fame=28+ref.level*5+(ref.origin==='player'?10:0);
   if(!ref.life.length){
    if(ref.formerClubs.length){
     const pc=ref.formerClubs[0];
     pushLife(ref,1,-7,'曾任'+clubName(pc)+STAFF_TITLES[i]+'，后转投'+clubName(t.id));
     const vet=w.clubs[pc]?.shirts?.find(uid=>w.people[uid]&&!isKeeper(w.people[uid]));
     if(vet&&bond(s,ref.id,vet)===50)link(s,ref.id,vet,20,'前东家共事之谊');
    }else{
     pushLife(ref,1,-7,ref.origin==='player'?'退役后受聘出任'+clubName(t.id)+STAFF_TITLES[i]:'科班专才，受聘担任'+clubName(t.id)+STAFF_TITLES[i]);
    }
   }
   t.staff[i]=ref;
  }
 }
 if(!w.figuresSeeded){
  const aiFame=[88,80,74,68,62,56,52,48,44,46];
  const aiSeedHonours=[
   [{season:0,code:'champ',label:'联赛冠军'},{season:0,code:'champ',label:'联赛冠军'}],
   [{season:0,code:'cup',label:'杯赛冠军'},{season:0,code:'best',label:'最佳教练'}],
   [{season:0,code:'champ',label:'联赛冠军'}],
   [{season:0,code:'boot',label:'联赛金靴'}],
  ];
  let hi=0;
  for(const t of w.clubs){
   const b=w.people[t.boss];
   if(!b)continue;
   if(b.human){
    b.fame=s.manager?.prestige||30;
    b.careerPath=['主帅'];
    b.life=[[1,-7,'正式执掌'+t.name+'教鞭，踏入足坛江湖',null]];
    continue;
   }
   b.fame=aiFame[hi]??50;
   if(hi<aiSeedHonours.length){
    b.honours=aiSeedHonours[hi].map(x=>({...x,club:t.id}));
    if(hi===3){b.origin='player';b.formerPos='前锋';b.formerClubs=[t.id];b.careerPath=['前锋','主帅'];}
   }
   pushLife(b,0,0,b.honours.length?'早年声名鹊起（'+honourText(b)+'），现执掌'+t.name:'带队征战顶级联赛，现执掌'+t.name);
   hi++;
  }
  const titan={
   id:'legend-0',name:'沈伯钧',job:'legend',born:'1964-01-01',nationality:'中国',
   portrait:[0,1],origin:'coach',formerClubs:[0,1],fame:135,careerPath:['主帅','荣休泰斗'],
   honours:[
    {season:0,code:'champ',label:'联赛冠军',club:0},
    {season:0,code:'champ',label:'联赛冠军',club:0},
    {season:0,code:'champ',label:'联赛冠军',club:1},
    {season:0,code:'double',label:'双冠王',club:0},
    {season:0,code:'best',label:'最佳教练',club:0},
   ],
   life:[[0,0,'曾三夺联赛桂冠并缔造双冠王朝，荣休后被尊为足坛泰斗',null]],
  };
  w.people[titan.id]=titan;
  const punditDefs=[
   {id:'pundit-0',name:'韩振东',born:'1983-01-01',fame:96,origin:'player',formerPos:'中锋',formerClubs:[0,2],punditStyle:'sharp',portrait:[0,9],careerPath:['中锋','评论员'],
    honours:[{season:0,code:'boot',label:'联赛金靴',club:0},{season:0,code:'boot',label:'联赛金靴',club:0},{season:0,code:'mvp',label:'年度MVP',club:2}],
    bio:'昔日头号射手，两夺金靴并荣膺MVP；退役后坐镇解说席，点评以犀利直接闻名'},
   {id:'pundit-1',name:'梁敬尧',born:'1980-01-01',fame:86,origin:'player',formerPos:'前腰',formerClubs:[1,8],punditStyle:'tactical',portrait:[1,10],careerPath:['前腰','评论员'],
    honours:[{season:0,code:'assist',label:'助攻王',club:1},{season:0,code:'assist',label:'助攻王',club:8},{season:0,code:'champ',label:'联赛冠军',club:1}],
    bio:'中场大师退役，最爱拆解阵型通道与传跑细节'},
   {id:'pundit-2',name:'周铁山',born:'1977-01-01',fame:80,origin:'coach',formerClubs:[3,6],punditStyle:'warm',portrait:[0,4],careerPath:['主帅','评论员'],
    honours:[{season:0,code:'cup',label:'杯赛冠军',club:3},{season:0,code:'best',label:'最佳教练',club:6}],
    bio:'功勋老帅退居幕后，点评总替一线教练说公道话'},
   {id:'pundit-3',name:'许志远',born:'1985-01-01',fame:72,origin:'player',formerPos:'门将',formerClubs:[4,7],punditStyle:'fair',portrait:[1,1],careerPath:['门将','评论员'],
    honours:[{season:0,code:'glove',label:'金手套',club:4},{season:0,code:'glove',label:'金手套',club:7}],
    bio:'稳健门神挂靴，专注观察各队防线站位与扑救发挥'},
  ];
  for(const d of punditDefs){
   w.people[d.id]={id:d.id,name:d.name,job:'pundit',born:d.born,nationality:'中国',portrait:d.portrait,origin:d.origin,formerPos:d.formerPos||'',formerClubs:d.formerClubs,punditStyle:d.punditStyle,fame:d.fame,careerAptitude:rollAptitude(d.id,w.seed),careerPath:d.careerPath,careerSwitches:0,honours:d.honours,life:[[0,0,d.bio,null]]};
   if(!w.pundits.includes(d.id))w.pundits.push(d.id);
  }
  const poolSpecs=[
   {role:0,level:6,origin:'player',formerPos:'中场',formerClubs:[1],trait:'oldguard',fame:62,honours:[{season:0,code:'champ',label:'联赛冠军',club:1}]},
   {role:0,level:5,origin:'pro',formerClubs:[4],trait:'exclub',fame:50},
   {role:1,level:6,origin:'player',formerPos:'后卫',formerClubs:[2],trait:'network',fame:60},
   {role:1,level:5,origin:'pro',formerClubs:[8],trait:'network',fame:52},
   {role:2,level:7,origin:'player',formerPos:'前锋',formerClubs:[0],trait:'oldguard',fame:68,honours:[{season:0,code:'boot',label:'联赛金靴',club:0}]},
   {role:2,level:5,origin:'pro',formerClubs:[5],trait:'academy',fame:51},
   {role:3,level:7,origin:'pro',formerClubs:[1],trait:'exclub',fame:64},
   {role:3,level:5,origin:'pro',formerClubs:[6],trait:'academy',fame:48},
   {role:4,level:6,origin:'player',formerPos:'边后卫',formerClubs:[3],trait:'oldguard',fame:57},
   {role:4,level:5,origin:'pro',formerClubs:[7],trait:'exclub',fame:49},
  ];
  for(const [idx,sp] of poolSpecs.entries()){
   const st=createCareerStaff(s,sp.role,sp.level,'seed'+idx,sp);
   w.staffPool.push(st.id);
  }
  const cPoolDefs=[
   {id:'pool-coach-0',name:'唐明远',born:'1975-01-01',fame:66,origin:'coach',formerClubs:[2,5],portrait:[0,12],profile:{level:2,style:3},honours:[{season:0,code:'cup',label:'杯赛冠军',club:2}],bio:'讲究控球秩序的前冠军教头，目前赋闲待命'},
   {id:'pool-coach-1',name:'袁成岳',born:'1986-01-01',fame:54,origin:'player',formerPos:'中卫',formerClubs:[6],portrait:[1,4],profile:{level:1,style:4},honours:[],bio:'刚从老东家防线挂靴转型的少帅，推崇稳守反击'},
  ];
  for(const d of cPoolDefs){
   w.people[d.id]={id:d.id,name:d.name,job:'coach',born:d.born,nationality:'中国',portrait:d.portrait,origin:d.origin,formerPos:d.formerPos||'',formerClubs:d.formerClubs,profile:d.profile,fame:d.fame,careerAptitude:rollAptitude(d.id,w.seed),careerPath:d.origin==='player'?[d.formerPos,'主帅']:['主帅'],careerSwitches:0,honours:d.honours,life:[[0,0,d.bio,null]]};
   if(!w.coachPool.includes(d.id))w.coachPool.push(d.id);
  }
  w.figuresSeeded=true;
 }
 const targetMin=w.staffPool.length<20?3:2;
 for(let r=0;r<5;r++)ensureRoleCandidates(s,r,w.staffPool.filter(id=>w.people[id]?.role===r).length<2?2:targetMin);
}

export function hireFromStaffPool(s,clubId,roleIdx,candId=null){
 ensureJianghuWorld(s);
 const w=s.world,t=w.clubs[clubId];
 const avail=ensureRoleCandidates(s,roleIdx,3);
 let pickedId;
 if(candId&&avail.includes(candId)){
  pickedId=candId;
 }else{
  const div=divOfClub(s,clubId);
  const maxLvl=div===2?3:div===1?6:10;
  const affordable=avail.filter(id=>(w.people[id]?.level||3)<=maxLvl);
  if(affordable.length){
   pickedId=affordable.slice().sort((a,b)=>(w.people[b]?.level||0)-(w.people[a]?.level||0)||(w.people[b]?.fame||0)-(w.people[a]?.fame||0))[0];
  }else{
   const freshLvl=div===2?(1+(hash(clubId+'-'+roleIdx+'-'+s.season)%3)):(2+(hash(clubId+'-'+roleIdx+'-'+s.season)%4));
   const fresh=createCareerStaff(s,roleIdx,freshLvl,'div'+div+'-'+clubId,{origin:'pro',formerClubs:[]});
   w.staffPool.push(fresh.id);
   pickedId=fresh.id;
  }
 }
 const cand=w.people[pickedId];
 const old=w.people[t.staff[roleIdx]?.id]||t.staff[roleIdx];
 if(old&&old.id!==cand.id){
  old.job='staff';
  old.role=roleIdx;
  old.club=null;
  old.formerClubs=[...new Set([...(old.formerClubs||[]),clubId])].slice(-4);
  if(old.origin==='pro'&&old.trait==='academy'&&old.formerClubs.length)old.trait='exclub';
  const vets=t.shirts.map(uid=>w.people[uid]).filter(p=>p&&!isKeeper(p)).slice(0,2);
  for(const vp of vets){
   if(bond(s,old.id,vp.id)===50)link(s,old.id,vp.id,16,'前东家共事之谊');
  }
  pushLife(old,s.season,s.day??-7,'卸任'+clubName(clubId)+STAFF_TITLES[roleIdx]+'，进入待聘池');
  if(!w.staffPool.includes(old.id))w.staffPool.unshift(old.id);
 }
 w.staffPool=w.staffPool.filter(id=>id!==cand.id);
 cand.job='staff';
 cand.role=roleIdx;
 cand.level=clamp(Number(cand.level)||3,1,10);
 cand.club=clubId;
 delete w.contracts[cand.id];
 t.staff[roleIdx]=cand;
 pushLife(cand,s.season,s.day??-7,'受聘出任'+clubName(clubId)+STAFF_TITLES[roleIdx]);
 ensureRoleCandidates(s,roleIdx,2);
 return {cand,old};
}

export const staffHireCost=cand=>350+clamp(cand?.level||3,1,10)*70;

export function userHireStaff(s,roleIdx,candId){
 if(s.draft?.active)return {ok:false,reason:'请先完成新秀选秀'};
 if(!Number.isInteger(roleIdx)||roleIdx<0||roleIdx>4)return {ok:false,reason:'职员岗位无效'};
 const w=s.world,t=w.clubs[s.club],cand=w.people[candId];
 if(!cand||!w.staffPool?.includes(candId)||cand.role!==roleIdx)return {ok:false,reason:'该人选已不在待聘池中'};
 const cost=staffHireCost(cand);
 const curStaff=w.people[t.staff[roleIdx]?.id]||t.staff[roleIdx];
 const wageDelta=staffWeeklyWage(cand)-staffWeeklyWage(curStaff);
 if(!canAffordWithWage(s,s.club,cost,wageDelta))return {ok:false,reason:'当前可自由支配资金不足（聘金需 '+(cost/10).toFixed(1)+' 万，并须预留后续发薪）'};
 const spRes=spendClubCash(s,s.club,'staff_ops','聘任'+STAFF_TITLES[roleIdx]+' · '+cand.name,cost);
 if(!spRes.ok)return {ok:false,reason:'金库现金不足'};
 const {old}=hireFromStaffPool(s,s.club,roleIdx,candId);
 t.spent=(t.spent||0)+cost;
 const traitLabel=TRAIT_META[cand.trait]?.[0]||'专才';
 s.requests.push({
  id:candId,action:'hire',points:0,out:old?.id||'',window:s.day<0?1:2,day:s.day,
  title:'聘任'+STAFF_TITLES[roleIdx]+' · '+cand.name,ok:true,amount:cost,
  detail:'由江湖待业池聘入（水平 '+cand.level+' · '+traitLabel+' · 周薪 '+(staffWeeklyWage(cand)/10).toFixed(1)+' 万），接替'+(old?.name||'前任'),
 });
 eventLog(s,s.club,'职员',candId,'出任'+STAFF_TITLES[roleIdx]+'（接替'+(old?.name||'前任')+'）');
 const bzText=cand.origin==='player'
  ?'昔日绿茵名将'+cand.name+'跨界发光，正式受聘出任'+t.name+STAFF_TITLES[roleIdx]+'！'
  :cand.formerClubs?.length
   ?'曾在'+cand.formerClubs.map(clubName).join('、')+'任职的资深'+STAFF_TITLES[roleIdx]+cand.name+'加盟'+t.name+'。'
   :t.name+'从江湖待聘池签下'+STAFF_TITLES[roleIdx]+cand.name+'（水平 '+cand.level+'）。';
 pushBuzzSafe(s,{kind:'media',author:'体坛风向标',tag:'教练组变动',uid:candId,club:s.club,text:bzText});
 return {ok:true,cost,cand,old,detail:'已聘任 '+cand.name+' 出任'+STAFF_TITLES[roleIdx]+'（花费 '+(cost/10).toFixed(1)+' 万）'};
}

export function retireDisplacedCoach(s,oldCoachId,clubId){
 const w=s.world,old=w.people[oldCoachId];
 if(!old||old.human)return;
 delete w.contracts[oldCoachId];
 old.formerClubs=[...new Set([...(old.formerClubs||[]),clubId])].slice(-5);
 pushLife(old,s.season,s.day??120,'卸任'+clubName(clubId)+'主帅');
 w.pundits??=[];w.coachPool??=[];
 if((old.fame||0)>=70&&w.pundits.length<10&&hash(old.id+'/'+s.season)%3===0){
  old.job='pundit';
  old.punditStyle??='tactical';
  old.careerSwitches=(old.careerSwitches||0)+1;
  appendCareerPath(old,'评论员');
  if(!w.pundits.includes(old.id))w.pundits.unshift(old.id);
  pushLife(old,s.season,s.day??120,'受邀转任电视解说评论嘉宾');
 }else{
  old.job='coach';
  if(!w.coachPool.includes(old.id))w.coachPool.push(old.id);
 }
}

export function pickNewHeadCoach(s,clubId,rngKey='coach'){
 ensureJianghuWorld(s);
 const w=s.world;
 const rng=seeded(hash(w.seed+'/'+s.season+'/'+rngKey+'/'+clubId));
 const availCoaches=(w.coachPool||[]).map(id=>w.people[id]).filter(p=>p&&p.job==='coach'&&!w.contracts[p.id]&&!p.human);
 let chosen=null;
 if(availCoaches.length){
  availCoaches.sort((a,b)=>((b.fame||45)+rng()*14)-((a.fame||45)+rng()*14));
  chosen=availCoaches[0];
 }else{
  const promo=(w.staffPool||[]).map(id=>w.people[id]).filter(p=>p&&p.job==='staff'&&p.club==null&&p.level>=5).sort((a,b)=>(b.level*10+(b.fame||0))-(a.level*10+(a.fame||0)))[0];
  if(promo){
   chosen=promo;
   chosen.profile=deriveCoachProfile(chosen,clubId);
   chosen.careerSwitches=(chosen.careerSwitches||0)+1;
   appendCareerPath(chosen,'主帅');
   pushLife(chosen,s.season,s.day??120,'跨界出山正式执掌教鞭');
  }
 }
 if(!chosen){
  w.sequence=(w.sequence||0)+1;
  const cid='coach-'+s.season+'-'+clubId+'-p'+w.sequence;
  chosen={
   id:cid,name:uniqueName(w,cid+'/'+w.seed),job:'coach',
   born:(1975+Math.floor(rng()*16))+'-01-01',nationality:'中国',
   portrait:[Math.floor(rng()*2),1+Math.floor(rng()*16)],
   origin:'coach',formerClubs:[],honours:[],fame:46,careerAptitude:rollAptitude(cid,w.seed),careerPath:['主帅'],careerSwitches:0,
   profile:profile(clubId),life:[],
  };
  w.people[cid]=chosen;
 }
 w.coachPool=(w.coachPool||[]).filter(id=>id!==chosen.id);
 w.staffPool=(w.staffPool||[]).filter(id=>id!==chosen.id);
 w.pundits=(w.pundits||[]).filter(id=>id!==chosen.id);
 chosen.job='coach';
 chosen.club=clubId;
 chosen.profile??=deriveCoachProfile(chosen,clubId);
 w.clubs[clubId].boss=chosen.id;
 w.contracts[chosen.id]={club:clubId,wageK:0,job:'coach'};
 pushLife(chosen,s.season,s.day??120,'出任'+clubName(clubId)+'主教练');
 return chosen;
}

export function updateClubMatchRecords(s,w,f){
 if(!f?.result||!f.lineups)return;
 for(const c of [f.home,f.away]){
  const t=s.world.clubs[c];
  if(!t)continue;
  t.records??={
   topGoals:{uid:null,name:'初代纪录',val:16,season:0},
   topApps:{uid:null,name:'初代纪录',val:32,season:0},
   seasonGoals:{uid:null,name:'初代纪录',val:10,season:0},
   biggestWin:{diff:3,score:'3–0',opp:CLUB_NAMES[(t.id+5)%10],season:0},
   winStreak:{val:4,season:0},
  };
  t.clubTotals??={};
  const oppId=c===f.home?f.away:f.home;
  const gf=c===f.home?f.result.home:f.result.away;
  const ga=c===f.home?f.result.away:f.result.home;
  const diff=gf-ga;
  if(diff>(t.records.biggestWin?.diff||0)){
   const prevVal=t.records.biggestWin.score+'（对'+t.records.biggestWin.opp+'）';
   t.records.biggestWin={diff,score:gf+'–'+ga,opp:clubName(oppId),season:s.season};
   if(c===s.club&&diff>=4){
    const hl=t.name+gf+'–'+ga+'狂胜'+clubName(oppId)+'，刷新队史最大比分胜利纪录！';
    (s._brokenRecords??=[]).push(hl);
    pushCeremony(s,{id:'rec-'+s.season+'-'+f.id+'-win',kind:'record',season:s.season,club:c,recTitle:'队史最大比分胜利',holderUid:null,holderName:t.name,newVal:gf+'–'+ga,prevVal,headline:hl});
   }
  }
  if(w.kind==='league'){
   t.curStreak=gf>ga?(t.curStreak||0)+1:0;
   if(t.curStreak>(t.records.winStreak?.val||0)){
    const prevVal=(t.records.winStreak.val||0)+' 连胜';
    t.records.winStreak={val:t.curStreak,season:s.season};
    if(c===s.club&&t.curStreak>=5){
     const hl=t.name+'豪取联赛 '+t.curStreak+' 连胜，打破队史最长连胜纪录！';
     (s._brokenRecords??=[]).push(hl);
     pushCeremony(s,{id:'rec-'+s.season+'-'+f.id+'-streak',kind:'record',season:s.season,club:c,recTitle:'队史最长联赛连胜',holderUid:null,holderName:t.name,newVal:t.curStreak+' 连胜',prevVal,headline:hl});
    }
   }
  }
  for(const [uid,go,as] of f.lineups[c]||[]){
   const prev=t.clubTotals[uid]||[0,0,0];
   prev[0]+=1;prev[1]+=go||0;prev[2]+=as||0;
   t.clubTotals[uid]=prev;
   const pl=s.world.people[uid];
   if(pl)pl.impression=(pl.impression||0)+1+(go||0)*2+(as||0);
   const nm=pl?.name||'球员';
   if(prev[0]>(t.records.topApps?.val||0)){
    const prevHolder=t.records.topApps.uid,prevVal=t.records.topApps.name+'（'+t.records.topApps.val+' 场）';
    t.records.topApps={uid,name:nm,val:prev[0],season:s.season};
    if(c===s.club&&prev[0]>=33&&(prevHolder!==uid||prev[0]===33)){
     const hl=nm+'为'+t.name+'出战达 '+prev[0]+' 场，登顶队史出场王！';
     (s._brokenRecords??=[]).push(hl);
     pushCeremony(s,{id:'rec-'+s.season+'-'+f.id+'-apps',kind:'record',season:s.season,club:c,recTitle:'队史总出场王',holderUid:uid,holderName:nm,newVal:prev[0]+' 场',prevVal,headline:hl});
    }
   }
   if(prev[1]>(t.records.topGoals?.val||0)){
    const prevHolder=t.records.topGoals.uid,prevVal=t.records.topGoals.name+'（'+t.records.topGoals.val+' 球）';
    t.records.topGoals={uid,name:nm,val:prev[1],season:s.season};
    if(c===s.club&&prev[1]>=17&&(prevHolder!==uid||prev[1]===17)){
     const hl=nm+'在'+t.name+'累计打入 '+prev[1]+' 球，登顶队史射手王！';
     (s._brokenRecords??=[]).push(hl);
     pushCeremony(s,{id:'rec-'+s.season+'-'+f.id+'-goals',kind:'record',season:s.season,club:c,recTitle:'队史总射手王',holderUid:uid,holderName:nm,newVal:prev[1]+' 球',prevVal,headline:hl});
    }
   }
   const sg=s.stats[uid]?.goals||0;
   if(sg>(t.records.seasonGoals?.val||0)){
    const prevHolder=t.records.seasonGoals.uid,prevVal=t.records.seasonGoals.name+'（'+t.records.seasonGoals.val+' 球）';
    t.records.seasonGoals={uid,name:nm,val:sg,season:s.season};
    if(c===s.club&&sg>=11&&(prevHolder!==uid||sg===11)){
     const hl=nm+'单季狂轰 '+sg+' 球，打破'+t.name+'单季进球纪录！';
     (s._brokenRecords??=[]).push(hl);
     pushCeremony(s,{id:'rec-'+s.season+'-'+f.id+'-sg',kind:'record',season:s.season,club:c,recTitle:'单季个人最高进球',holderUid:uid,holderName:nm,newVal:sg+' 球',prevVal,headline:hl});
    }
   }
  }
 }
}

export function settleSeasonHonours(s,rows,cupChamp,allRows=null){
 ensureJianghuWorld(s);
 const w=s.world;
 const nClubs=w.clubs.length;
 const myDiv=myDivOf(s);
 const divTables=Array.isArray(allRows)&&allRows.length===3?allRows:[rows];
 const rankOf=new Map();
 const gaOf=new Map();
 for(const tb of divTables){
  tb.forEach((r,i)=>{rankOf.set(r.club,i+1);gaOf.set(r.club,r.ga)});
 }
 const myDivSet=new Set(rows.map(r=>r.club));
 const cs={};
 for(const wk of s.weeks){
  for(const f of wk.games){
   if(!f.result||!f.lineups)continue;
   if(f.result.away===0)for(const [uid] of f.lineups[f.home]||[])cs[uid]=(cs[uid]||0)+1;
   if(f.result.home===0)for(const [uid] of f.lineups[f.away]||[])cs[uid]=(cs[uid]||0)+1;
  }
 }
 // Awards & Best XI are contested among the 10 clubs in the player's current division!
 const candidates=[];
 for(const t of w.clubs){
  if(!myDivSet.has(t.id))continue;
  for(const uid of t.shirts){
   const p=w.people[uid],st=s.stats[uid];
   if(!p||!st||!st.games)continue;
   candidates.push({uid,p,grp:group(p),club:t.id,games:st.games,goals:st.goals||0,assists:st.assists||0,cs:cs[uid]||0,rank:rankOf.get(t.id)||10,ga:gaOf.get(t.id)||99});
  }
 }
 const winners=[];
 const pickTop=(code,label,list,cmp,detailFn)=>{
  if(!list.length)return;
  const top=list.slice().sort(cmp)[0];
  if(!top)return;
  winners.push({code,label,uid:top.uid,name:top.p.name,club:top.club,detail:cleanText(detailFn(top))});
 };
 pickTop('boot','联赛金靴',candidates,(a,b)=>b.goals-a.goals||b.assists-a.assists||a.games-b.games||a.rank-b.rank,x=>x.goals+' 球 '+x.assists+' 助');
 pickTop('assist','助攻王',candidates,(a,b)=>b.assists-a.assists||b.goals-a.goals||a.games-b.games||a.rank-b.rank,x=>x.assists+' 助 '+x.goals+' 球');
 pickTop('glove','金手套',candidates.filter(x=>isKeeper(x.p)),(a,b)=>b.cs-a.cs||a.ga-b.ga||b.games-a.games,x=>'零封 '+x.cs+' 场');
 const rookies=candidates.filter(x=>years(s,x.p)<=21&&x.games>=4);
 const rookiePool=rookies.length?rookies:candidates.slice().sort((a,b)=>years(s,a.p)-years(s,b.p)).slice(0,8);
 pickTop('rookie','最佳新秀',rookiePool,(a,b)=>(b.goals*3+b.assists*2.4+b.cs*1.6+rating(b.p)*0.25)-(a.goals*3+a.assists*2.4+a.cs*1.6+rating(a.p)*0.25),x=>years(s,x.p)+' 岁 · '+x.goals+' 球 '+x.assists+' 助');
 pickTop('mvp','年度MVP',candidates,(a,b)=>{
  const sa=a.goals*3.2+a.assists*2.4+(isKeeper(a.p)?a.cs*2.2:0)+(11-a.rank)*1.2+(cupChamp===a.club?3:0);
  const sb=b.goals*3.2+b.assists*2.4+(isKeeper(b.p)?b.cs*2.2:0)+(11-b.rank)*1.2+(cupChamp===b.club?3:0);
  return sb-sa;
 },x=>x.goals+' 球 '+x.assists+' 助');

 // 11-player Season Best XI (4-3-3: 1 GK + 4 DEF + 3 MID + 3 FWD)
 const bestXI=[];
 const pickGroup=(g,count,scoreFn,roleLabel,detailFn)=>{
  const picked=candidates.filter(x=>x.grp===g).sort((a,b)=>scoreFn(b)-scoreFn(a)).slice(0,count);
  for(const x of picked){
   bestXI.push({posGroup:g,roleLabel,uid:x.uid,name:x.p.name,club:x.club,detail:cleanText(detailFn(x))});
  }
 };
 pickGroup(0,1,x=>x.cs*3.5+x.games*0.6+(11-x.rank)*1.2-x.ga*0.25+rating(x.p)*0.15,'门将',x=>'零封 '+x.cs+' 场');
 pickGroup(1,4,x=>x.cs*2.2+x.goals*3.2+x.assists*2.5+x.games*0.7+(11-x.rank)*1.3+rating(x.p)*0.18,'后卫',x=>x.cs+' 零封 · '+x.goals+' 球 '+x.assists+' 助');
 pickGroup(2,3,x=>x.goals*3.0+x.assists*3.2+x.games*0.7+(11-x.rank)*1.2+rating(x.p)*0.18,'中场',x=>x.goals+' 球 '+x.assists+' 助');
 pickGroup(3,3,x=>x.goals*3.6+x.assists*2.4+x.games*0.6+(11-x.rank)*1.1+rating(x.p)*0.15,'前锋',x=>x.goals+' 球 '+x.assists+' 助');
 s.seasonBestXI=bestXI;
 s.seasonAwards=winners;

 const clubAwardCount=new Array(nClubs).fill(0);
 const xiCount=new Array(nClubs).fill(0);
 let ownPrestigeAward=0;
 for(const aw of winners){
  const p=w.people[aw.uid],t=w.clubs[aw.club];
  if(!p||!t)continue;
  clubAwardCount[aw.club]++;
  (p.honours??=[]).push({season:s.season,code:aw.code,label:aw.label,club:aw.club});
  p.impression=(p.impression||0)+25;
  memory(s,aw.uid,'荣膺第 '+s.season+' 赛季'+divLabel(myDiv)+aw.label+'（'+aw.detail+'）');
  if(aw.code==='mvp'||aw.code==='boot')t.fanHeat=clamp((t.fanHeat??60)+2,25,100);
  else t.fanHeat=clamp((t.fanHeat??60)+1,25,100);
  const fameGain=aw.code==='mvp'?12:aw.code==='boot'?9:7;
  p.fame=Math.max(p.fame||20,Math.max(20,rating(p)-24))+fameGain;
  if(aw.club===s.club){
   if(aw.code==='rookie'&&s.life?.rep)s.life.rep.youth=clamp((s.life.rep.youth||0)+2,-10,10);
   if(['mvp','boot','rookie'].includes(aw.code))ownPrestigeAward++;
  }
 }
 for(const x of bestXI){
  const p=w.people[x.uid];if(!p)continue;
  xiCount[x.club]++;
  (p.honours??=[]).push({season:s.season,code:'xi',label:'最佳阵容',club:x.club});
  p.fame=Math.max(p.fame||20,Math.max(20,rating(p)-24))+4;
  p.impression=(p.impression||0)+18;
  memory(s,x.uid,'入选第 '+s.season+' 赛季'+divLabel(myDiv)+'最佳阵容（'+x.detail+'）');
 }
 for(const t of w.clubs){
  if(xiCount[t.id]>=2)t.fanHeat=clamp((t.fanHeat??60)+1,28,98);
  const honorsN=(clubAwardCount[t.id]||0)+(xiCount[t.id]||0);
  t.seasonHonorsCount=honorsN;
 }

 // Unlimited total prestige growth + 3-season loyalty award (seasonal usable allowance caps at 10.0)
 s.manager.clubStreak=(s.manager.clubStreak||0)+1;
 let pDelta=0;
 const prevLeague=s.history.at(-1)?.league;
 if(rows[0].club===s.club&&s.manager.awards.some(a=>a.id==='champ'))pDelta+=3;
 if(prevLeague===s.club&&rows[0].club===s.club)pDelta+=2;
 if(cupChamp===s.club&&s.manager.awards.some(a=>a.id==='cup'))pDelta+=2;
 pDelta+=Math.min(2,ownPrestigeAward);
 if(xiCount[s.club]>=2)pDelta+=1;
 if(s.manager.clubStreak>0&&s.manager.clubStreak%3===0){
  pDelta+=4;
  const first=!s.manager.awards.some(a=>a.id==='loyalty');
  s.manager.journal.push({season:s.season,id:'loyalty',detail:'连续执教'+w.clubs[s.club].name+'满 '+s.manager.clubStreak+' 个赛季，赢得圈内敬重',fixture:'',first});
  if(first)s.manager.awards.push({season:s.season,id:'loyalty',amount:4,choice:'prestige'});
  if(w.people[w.managerId])pushLife(w.people[w.managerId],s.season,126,'连续执教'+w.clubs[s.club].name+'满 '+s.manager.clubStreak+' 季，获「坚守一城」赞誉');
 }
 s.manager.prestige=Math.max(30,s.manager.prestige+pDelta);
 if(w.people[w.managerId])w.people[w.managerId].fame=s.manager.prestige;

 for(const t of w.clubs){
  const place=rankOf.get(t.id)||10;
  const cDiv=divOfClub(s,t.id);
  for(const uid of t.shirts){
   const p=w.people[uid];if(!p)continue;
   const st=s.stats[uid];
   let gain=0;
   if(place===1&&(st?.games||0)>=8)gain+=cDiv===0?6:cDiv===1?4:3;
   if(cupChamp===t.id&&(st?.games||0)>=2)gain+=3;
   p.fame=Math.max(p.fame||20,Math.max(20,rating(p)-24))+gain;
  }
  const boss=w.people[t.boss];
  if(!boss)continue;
  const champLabel=divLabel(cDiv)+'冠军';
  if(boss.human){
   boss.fame=s.manager.prestige;
   if(place===1)(boss.honours??=[]).push({season:s.season,code:'champ',label:champLabel,club:t.id});
   if(cupChamp===t.id)(boss.honours??=[]).push({season:s.season,code:'cup',label:'足协杯冠军',club:t.id});
   if(s.best===t.id)(boss.honours??=[]).push({season:s.season,code:'best',label:'最佳教练',club:t.id});
   continue;
  }
  let gain=0;
  if(place===1)gain+=(cDiv===0?14:cDiv===1?9:6)+(prevLeague===t.id?5:0);
  else if(place<=3)gain+=cDiv===0?4:2;
  if(cupChamp===t.id)gain+=7;
  if(s.best===t.id)gain+=8;
  if(powerRank(s,t.id)-place>=3)gain+=3;
  gain+=(clubAwardCount[t.id]||0)*2;
  boss.fame=(boss.fame||32)+gain;
  if(place===1)(boss.honours??=[]).push({season:s.season,code:'champ',label:champLabel,club:t.id});
  if(cupChamp===t.id)(boss.honours??=[]).push({season:s.season,code:'cup',label:'足协杯冠军',club:t.id});
  if(s.best===t.id)(boss.honours??=[]).push({season:s.season,code:'best',label:'最佳教练',club:t.id});
  if(gain>=8)pushLife(boss,s.season,126,'执教'+t.name+'斩获'+divLabel(cDiv)+'第 '+place+' 名'+(cupChamp===t.id?'并捧杯':'')+'，总威望升至 '+fmtPrestige(boss.fame));
  if(place<=3){
   for(const m of t.staff){
    const mp=w.people[m.id];
    if(mp)mp.fame=(mp.fame||30)+2;
   }
  }
 }
 for(const pid of w.pundits||[]){
  const pp=w.people[pid];
  if(pp)pp.fame=(pp.fame||60)+1;
 }
 if(winners.length){
  const mvp=winners.find(x=>x.code==='mvp'),boot=winners.find(x=>x.code==='boot');
  pushBuzzSafe(s,{kind:'media',author:'足坛风向标',tag:'季末颁奖',text:'【'+divLabel(myDiv)+'年度荣誉】'+(mvp?clubName(mvp.club)+'的'+mvp.name+'荣膺年度MVP，':'')+(boot?boot.name+'摘得金靴（'+boot.detail+'）！':'')});
  pushCeremony(s,{
   id:'gala-'+s.season,kind:'awards_gala',season:s.season,div:myDiv,
   leagueChamp:rows[0].club,cupChamp,bestCoachClub:s.best,
   bestCoachName:cleanText(w.people[w.clubs[s.best]?.boss]?.name||''),
   awards:winners,bestXI,
  });
 }
}

export function transitionRetiringPlayer(s,p,lastClubId=null,forceRole=null){
 if(!p||!s.world.people[p.id])return 'missing';
 const w=s.world,managerId=w.managerId;
 const rel=rel5(s,p.id,managerId);
 const cTotals=lastClubId!=null?w.clubs[lastClubId]?.clubTotals?.[p.id]:null;
 const cApps=cTotals?.[0]||0,cGoals=cTotals?.[1]||0;

 // Club legends hall & farewell youth recommendation (do NOT mutate t.fanHeat mid-draft!)
 if(lastClubId!=null&&(cApps>=24||(p.honours?.length||0)>0||rating(p)>=79)){
  const t=w.clubs[lastClubId];
  t.legends??=[];
  if(!t.legends.some(x=>x.id===p.id)){
   t.legends.push({id:p.id,name:p.name,pos:p.primaryPos,portrait:p.portrait,retired:s.season,honours:honourText(p),apps:cApps,goals:cGoals});
   t.legends.sort((a,b)=>(b.honours.length-a.honours.length)||b.apps-a.apps);
   if(t.legends.length>12)t.legends=t.legends.slice(0,12);
  }
  if(lastClubId===s.club&&rel>=1){
   const recYouth=w.clubs.flatMap(cl=>cl.youth||[]).filter(id=>w.people[id]&&group(w.people[id])===group(p)).sort((a,b)=>rating(w.people[b])-rating(w.people[a]))[0];
   if(recYouth){
    s.draftWatch??=[];
    if(!s.draftWatch.includes(recYouth))s.draftWatch.push(recYouth);
   }
   note(s,'farewell-'+p.id,p.name+' · 功勋挂靴告别',p.name+'正式结束球员生涯，入选本队功勋堂。临别前他向你重点举荐了青年队新苗'+(recYouth?'「'+w.people[recYouth].name+'」（已自动标 ★ 关注）':'')+'，并愿继续在足坛江湖为你助威。');
  }
 }

 // Only delete completely blank placeholder free agents with no history
 if(lastClubId==null&&!p.debut&&!(p.life?.length)&&!(p.honours?.length)&&Math.abs(rel)===0){
  delete w.people[p.id];
  delete w.contracts[p.id];
  return 'retired';
 }

 // No-barrier entry: ANY retiring player can start a second life in ANY of the 7 professions (incl. doctor!)
 const curRating=p.attributes?rating(p):60;
 p.origin='player';
 p.playerPeak=Math.max(p.playerPeak||0,curRating);
 p.formerPos=p.primaryPos||p.formerPos||'球员';
 p.retired=s.season;
 p.formerClubs=[...new Set([...(p.formerClubs||[]),...(lastClubId!=null?[lastClubId]:[])])].slice(-4);
 p.careerAptitude??=rollAptitude(p.id,w.seed);
 p.careerPath=[cleanText(p.formerPos)];
 p.careerSwitches=0;
 p.fame=Math.max(p.fame||35,Math.max(30,curRating-20)+(p.honours?.length||0)*10);
 delete w.contracts[p.id];

 const rng=seeded(hash(p.id+'/second/'+s.season+'/'+w.seed));
 const allyCount=Object.keys(w.bonds).filter(k=>(k.startsWith(p.id+'/')||k.endsWith('/'+p.id))&&w.bonds[k]>=65).length;
 const a=p.attributes||[5,5,5,5,5,5,5,5,5,5,5,5];
 const choices=[
  {key:'coach',w:((a[9]||5)>=8?32:12)+((a[3]||5)>=7?14:0)+((p.honours?.length||0)>=1?12:0)+rng()*36},
  {key:'pundit',w:((p.honours?.length||0)>=1?26:12)+(Math.abs(rel)>=1?18:0)+((p.preferences?.xObey??0)<=-1?14:0)+(w.pundits.length<5?20:0)+rng()*36},
  {key:'staff0',w:((a[3]||5)+(a[9]||5)>=13?26:12)+rng()*35},
  {key:'staff1',w:(allyCount>=2?22:10)+((p.aim??2)<=1?18:0)+rng()*35},
  {key:'staff2',w:(Math.max(a[5]||0,a[6]||0,a[7]||0,a[11]||0)>=8?24:11)+rng()*35},
  {key:'staff3',w:((a[9]||5)>=6?16:10)+((p.preferences?.xObey??0)>=1?12:0)+rng()*35}, // Sports medicine doctor!
  {key:'staff4',w:((a[0]||5)+(a[2]||5)>=14?24:11)+rng()*35},
 ];
 const pick=forceRole||choices.sort((u,v)=>v.w-u.w)[0].key;
 w.pundits??=[];w.coachPool??=[];w.staffPool??=[];

 if(pick==='coach'){
  p.job='coach';
  p.profile=deriveCoachProfile(p,lastClubId??0);
  if(!w.coachPool.includes(p.id))w.coachPool.push(p.id);
  appendCareerPath(p,'主帅');
  pushLife(p,s.season,s.day??-7,'挂靴后考取主教练执照，待命出山开启第二人生');
  eventLog(s,lastClubId??s.club,'转型',p.id,'挂靴转型主教练，待命出山');
  pushBuzzSafe(s,{kind:'media',author:'足坛风向标',tag:'名宿动向',uid:p.id,club:lastClubId,text:p.name+'正式挂靴转型主教练，随时准备出山执掌教鞭！'});
  return 'coach';
 }
 if(pick==='pundit'){
  p.job='pundit';
  p.punditStyle=(p.preferences?.xObey??0)<=-1?'sharp':rel>=1?'warm':'tactical';
  if(!w.pundits.includes(p.id))w.pundits.unshift(p.id);
  appendCareerPath(p,'评论员');
  pushLife(p,s.season,s.day??-7,'退役后受邀坐镇电视解说席，转型球圈名嘴');
  eventLog(s,lastClubId??s.club,'转型',p.id,'退役签约担任电视足球评论员');
  pushBuzzSafe(s,{kind:'media',author:'足坛风向标',tag:'名宿动向',uid:p.id,club:lastClubId,text:p.name+'退役后正式签约担任电视足球评论员，新季将在解说席评点风云！'});
  return 'pundit';
 }
 const role=Number(String(pick).replace('staff',''))||0;
 const trait=role===1?'network':role===3?'academy':'oldguard';
 p.job='staff';
 p.role=role;
 p.club=null;
 p.trait=trait;
 p.level=clamp(Math.round((curRating-48)/7)+(p.careerAptitude>=8?2:0),2,8);
 if(!w.staffPool.includes(p.id))w.staffPool.unshift(p.id);
 appendCareerPath(p,STAFF_TITLES[role]);
 const bio=role===3
  ?'挂靴后潜心攻读运动医学与康复，考取队医资格开启第二人生（水平 '+p.level+'）'
  :'挂靴后转型出任'+STAFF_TITLES[role]+'（水平 '+p.level+' · '+TRAIT_META[trait][0]+'）';
 pushLife(p,s.season,s.day??-7,bio);
 eventLog(s,lastClubId??s.club,'转型',p.id,'挂靴转型'+STAFF_TITLES[role]+'进入待聘池');
 pushBuzzSafe(s,{kind:'media',author:'足坛风向标',tag:'名宿动向',uid:p.id,club:lastClubId,text:p.name+'挂靴不离绿茵，'+(role===3?'跨界考证成为队医':'转型成为'+STAFF_TITLES[role])+'进入足坛待聘池。'});
 return 'staff';
}

export function evolveJianghuCareers(s){
 const w=s.world;
 if(!w)return 0;
 const myStaffIds=new Set((w.clubs[s.club]?.staff||[]).map(m=>m.id));
 // 1. Independent second-career growth & underdog comeback milestones
 for(const p of Object.values(w.people)){
  if(!p||p.human||!['staff','pundit','coach'].includes(p.job))continue;
  p.careerAptitude??=rollAptitude(p.id,w.seed);
  if(p.job==='staff'){
   if(p.careerAptitude>=7&&hash(p.id+'/grow/'+s.season)%3!==0){
    p.level=clamp((p.level||3)+1,1,10);
    p.fame=(p.fame||30)+5;
    if(p.club!=null&&w.clubs[p.club]?.staff?.[p.role]?.id===p.id){
     w.clubs[p.club].staff[p.role]=p;
    }
   }
  }else if(p.job==='pundit'||(p.job==='coach'&&!w.contracts[p.id])){
   if(p.careerAptitude>=8)p.fame=(p.fame||45)+5;
  }
  if(p.origin==='player'&&(p.playerPeak||75)<=70&&!p.comebackNoted&&((p.job==='staff'&&p.level>=8)||(p.fame||0)>=82||(p.job==='coach'&&w.contracts[p.id]?.club!=null))){
   p.comebackNoted=true;
   (p.honours??=[]).push({season:s.season,code:'comeback',label:'跨界名家',club:p.club??null});
   p.fame=(p.fame||50)+10;
   pushLife(p,s.season,-6,'昔日踢球平平无奇，转行后大放异彩逆袭成为足坛名家');
   pushBuzzSafe(s,{kind:'media',author:'绿茵夜话',tag:'跨界传奇',uid:p.id,text:'【逆袭佳话】当年踢球时并不显山露水的'+p.name+'，转行深耕新岗位后大放异彩，如今已成圈内公认的金牌名家！'});
  }
 }
 // 2. Multi-stage cross-profession switching (up to 3 free/desk NPCs < age 60 per offseason)
 let switches=0;
 const rng=seeded(hash(w.seed+'/switch/'+s.season));
 const candidates=[
  ...(w.coachPool||[]).filter(id=>w.people[id]?.job==='coach'&&!w.contracts[id]&&!w.people[id].human&&years(s,w.people[id])<60),
  ...(w.pundits||[]).filter(id=>w.pundits.length>4&&w.people[id]?.job==='pundit'&&years(s,w.people[id])<60),
  ...(w.staffPool||[]).filter(id=>w.people[id]?.job==='staff'&&w.people[id].club==null&&!myStaffIds.has(id)&&years(s,w.people[id])<60&&((w.people[id].level||3)>=6||(w.people[id].careerAptitude||4)>=8)),
 ];
 for(let i=candidates.length-1;i>0;i--){
  const j=Math.floor(rng()*(i+1));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];
 }
 for(const id of candidates){
  if(switches>=3)break;
  const p=w.people[id];
  if(!p||p.human||myStaffIds.has(id))continue;
  if(rng()>0.38)continue;
  const from=p.job;
  w.pundits=w.pundits.filter(x=>x!==id);
  w.coachPool=w.coachPool.filter(x=>x!==id);
  w.staffPool=w.staffPool.filter(x=>x!==id);
  if(from==='coach'){
   if(rng()<0.5&&w.pundits.length<10){
    p.job='pundit';p.punditStyle??='tactical';w.pundits.unshift(id);
    appendCareerPath(p,'评论员');
    pushLife(p,s.season,-6,'再次跨界转型，由主帅改任电视解说评论员');
    pushBuzzSafe(s,{kind:'media',author:'体坛风向标',tag:'跨界转行',uid:id,text:p.name+'放下教鞭跨界电视解说席，下季将在演播室点评诸强！'});
   }else{
    const role=rng()<0.5?1:0;
    p.job='staff';p.role=role;p.club=null;p.trait=role===1?'network':'oldguard';
    p.level=clamp(Math.round((p.fame||50)/11),4,9);
    w.staffPool.unshift(id);
    appendCareerPath(p,STAFF_TITLES[role]);
    pushLife(p,s.season,-6,'再次跨界转型，改任'+STAFF_TITLES[role]+'（水平 '+p.level+'）');
    pushBuzzSafe(s,{kind:'media',author:'体坛风向标',tag:'跨界转行',uid:id,text:'赋闲主帅'+p.name+'转型'+STAFF_TITLES[role]+'进入江湖待聘池。'});
   }
  }else if(from==='pundit'){
   if(rng()<0.55){
    p.job='coach';p.profile=deriveCoachProfile(p,p.formerClubs?.[0]||0);w.coachPool.push(id);
    appendCareerPath(p,'主帅');
    pushLife(p,s.season,-6,'告别解说席再次跨界，考证进入待业教练池等待出山');
    pushBuzzSafe(s,{kind:'media',author:'体坛风向标',tag:'跨界转行',uid:id,text:'名嘴'+p.name+'宣布暂别解说席，准备出山执教球队！'});
   }else{
    const role=Math.floor(rng()*3);
    p.job='staff';p.role=role;p.club=null;p.trait=role===1?'network':'oldguard';
    p.level=clamp(Math.round((p.fame||50)/12),4,8);
    w.staffPool.unshift(id);
    appendCareerPath(p,STAFF_TITLES[role]);
    pushLife(p,s.season,-6,'从评论员再次跨界，转任'+STAFF_TITLES[role]);
    pushBuzzSafe(s,{kind:'media',author:'体坛风向标',tag:'跨界转行',uid:id,text:'评论员'+p.name+'转行出任'+STAFF_TITLES[role]+'，进入待聘池。'});
   }
  }else{
   const roll=rng();
   if(roll<0.45){
    p.job='coach';p.profile=deriveCoachProfile(p,p.formerClubs?.[0]||0);w.coachPool.push(id);
    appendCareerPath(p,'主帅');
    pushLife(p,s.season,-6,'由'+STAFF_TITLES[p.role]+'跨界进修，进入待业教练池');
    pushBuzzSafe(s,{kind:'media',author:'体坛风向标',tag:'跨界转行',uid:id,text:p.name+'告别'+STAFF_TITLES[p.role]+'岗位，考取教练资格待命出山！'});
   }else if(roll<0.75&&w.pundits.length<10){
    p.job='pundit';p.punditStyle='tactical';w.pundits.unshift(id);
    appendCareerPath(p,'评论员');
    pushLife(p,s.season,-6,'由'+STAFF_TITLES[p.role]+'跨界加盟电视解说席');
    pushBuzzSafe(s,{kind:'media',author:'体坛风向标',tag:'跨界转行',uid:id,text:p.name+'从俱乐部幕后转战解说席，分享一线圈内视角！'});
   }else{
    const nextRole=(p.role+1+Math.floor(rng()*4))%5;
    p.role=nextRole;p.club=null;p.trait=nextRole===1?'network':nextRole===3?'academy':p.trait||'oldguard';
    w.staffPool.unshift(id);
    appendCareerPath(p,STAFF_TITLES[nextRole]);
    pushLife(p,s.season,-6,'跨岗位深造转型，改任'+STAFF_TITLES[nextRole]);
   }
  }
  p.careerSwitches=(p.careerSwitches||0)+1;
  switches++;
 }
 return switches;
}

export function pruneJianghuFigures(s){
 const w=s.world;
 if(!w)return;
 for(const p of Object.values(w.people)){
  if(p?.job==='retired_pending'){
   transitionRetiringPlayer(s,p,null);
  }
 }
 const priority=(id)=>{
  const p=w.people[id];
  if(!p)return -9999;
  const agePenalty=p.born&&years(s,p)>=65?250:0;
  return (Math.abs(rel5(s,id,w.managerId))*120)
   +(s.life?.everCoached?.includes(id)?100:0)
   +(p.impression||0)*2
   +(p.careerSwitches||0)*25
   +(p.fame||30)
   -agePenalty;
 };
 w.pundits=[...new Set(w.pundits||[])].filter(id=>w.people[id]?.job==='pundit');
 if(w.pundits.length>10){
  w.pundits.sort((a,b)=>priority(b)-priority(a));
  for(const oid of w.pundits.slice(10)){
   const op=w.people[oid];
   if(op)op.job='legend';
  }
  w.pundits=w.pundits.slice(0,10);
 }
 w.coachPool=[...new Set(w.coachPool||[])].filter(id=>w.people[id]?.job==='coach'&&!w.contracts[id]);
 if(w.coachPool.length>12){
  w.coachPool.sort((a,b)=>priority(b)-priority(a));
  for(const oid of w.coachPool.slice(12)){
   const op=w.people[oid];
   if(op)op.job=(op.fame||0)>=68?'legend':'former';
  }
  w.coachPool=w.coachPool.slice(0,12);
 }
 w.staffPool=[...new Set(w.staffPool||[])].filter(id=>w.people[id]?.job==='staff'&&w.people[id].club==null);
 const kept=new Set();
 for(let r=0;r<5;r++){
  const roleIds=w.staffPool.filter(id=>w.people[id].role===r).sort((a,b)=>priority(b)-priority(a));
  for(const id of roleIds.slice(0,2))kept.add(id);
 }
 const rest=w.staffPool.filter(id=>!kept.has(id)).sort((a,b)=>priority(b)-priority(a));
 for(const id of rest){
  if(kept.size<28)kept.add(id);
  else if(w.people[id])w.people[id].job=(w.people[id].fame||0)>=68?'legend':'former';
 }
 w.staffPool=[...kept];
 for(let r=0;r<5;r++){
  const cnt=w.staffPool.filter(id=>w.people[id]?.role===r).length;
  if(cnt<2)ensureRoleCandidates(s,r,2);
 }
 const protectedIds=new Set([...w.pundits,...w.staffPool,...w.coachPool,...(w.free||[]),...(s.draft?.pool||[]),...(s.draft?.entrants||[])]);
 for(const t of w.clubs){
  protectedIds.add(t.boss);
  for(const uid of t.shirts||[])protectedIds.add(uid);
  for(const yid of t.youth||[])protectedIds.add(yid);
  for(const m of t.staff||[])protectedIds.add(m.id);
  protectedIds.add('board'+t.id);
  protectedIds.add('fans'+t.id);
  if(t.clubTotals&&Object.keys(t.clubTotals).length>55){
   const legIds=new Set((t.legends||[]).map(x=>x.id));
   const keepRows=Object.entries(t.clubTotals)
    .filter(([uid])=>t.shirts.includes(uid)||legIds.has(uid)||t.records?.topGoals?.uid===uid||t.records?.topApps?.uid===uid||t.records?.seasonGoals?.uid===uid||w.people[uid])
    .sort((a,b)=>(t.shirts.includes(b[0])?1000:0)+b[1][0]-(t.shirts.includes(a[0])?1000:0)-a[1][0])
    .slice(0,55);
   t.clubTotals=Object.fromEntries(keepRows);
  }
 }
 const legends=[];
 for(const [id,p] of Object.entries(w.people)){
  if(protectedIds.has(id)||!p)continue;
  if(p.job==='legend')legends.push([id,p]);
  else if(p.job==='former'||p.job==='retired'||p.job==='retired_pending'){
   if(p.life?.length)w.alumni[id]={name:p.name,position:p.formerPos||p.primaryPos||'',portrait:p.portrait,life:p.life.slice(-8),retired:p.retired||s.season};
   delete w.people[id];
  }
 }
 legends.sort((a,b)=>priority(b[0])-priority(a[0]));
 for(const [id,p] of legends.slice(0,28)){
  delete p.skills;delete p.tendency;
  if(Array.isArray(p.life)&&p.life.length>14)p.life=p.life.slice(-14);
 }
 for(const [id,p] of legends.slice(28)){
  if(p.life?.length)w.alumni[id]={name:p.name,position:p.formerPos||p.primaryPos||'',portrait:p.portrait,life:p.life.slice(-8),retired:p.retired||s.season};
  delete w.people[id];
 }
 for(const k of Object.keys(w.bonds)){
  const [a,b]=k.split('/');
  if(!w.people[a]||!w.people[b])delete w.bonds[k];
 }
 const alumKeys=Object.keys(w.alumni);
 if(alumKeys.length>100){
  alumKeys.sort((a,b)=>(w.alumni[b]?.retired||0)-(w.alumni[a]?.retired||0));
  for(const k of alumKeys.slice(80))delete w.alumni[k];
 }
}

export function buildJianghuRanking(s){
 ensureJianghuWorld(s);
 const w=s.world,seen=new Set(),list=[];
 if(w.people[w.managerId])w.people[w.managerId].fame=s.manager.prestige;
 const pushEntry=(p,roleLabel)=>{
  if(!p||seen.has(p.id))return;
  seen.add(p.id);
  list.push({id:p.id,p,fame:p.fame||30,roleLabel,honours:honourText(p),origin:originSummary(p)});
 };
 for(const t of w.clubs){
  const b=w.people[t.boss];
  if(b)pushEntry(b,b.human?t.name+'主帅（你）':t.name+'主帅');
  for(const m of t.staff||[]){
   const mp=w.people[m.id];
   if(mp&&(mp.origin==='player'||mp.level>=6||t.id===s.club))pushEntry(mp,t.name+STAFF_TITLES[mp.role]);
  }
  for(const uid of t.shirts||[]){
   const pl=w.people[uid];
   if(pl&&((pl.honours?.length||0)>0||(pl.fame||0)>=66||(t.id===s.club&&rating(pl)>=78)))pushEntry(pl,t.name+pl.primaryPos);
  }
 }
 for(const pid of w.pundits||[]){
  const pp=w.people[pid];
  if(pp)pushEntry(pp,'电视评论员');
 }
 for(const cid of w.coachPool||[]){
  const cp=w.people[cid];
  if(cp)pushEntry(cp,'待业名帅');
 }
 for(const [id,p] of Object.entries(w.people)){
  if(p?.job==='legend')pushEntry(p,'荣休泰斗');
  else if(p?.job==='staff'&&p.club==null&&(p.origin==='player'||(p.fame||0)>=60))pushEntry(p,'待聘'+STAFF_TITLES[p.role]);
 }
 list.sort((a,b)=>b.fame-a.fame||Number(b.id===w.managerId)-Number(a.id===w.managerId)||(b.p.honours?.length||0)-(a.p.honours?.length||0));
 const myIdx=list.findIndex(x=>x.id===w.managerId);
 return {list,myRank:myIdx>=0?myIdx+1:list.length,myEntry:myIdx>=0?list[myIdx]:null};
}
