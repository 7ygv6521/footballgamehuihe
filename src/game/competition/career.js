import {response,resolveChapter,plans,blocked} from './life-game.js';
import {exportHistory} from './life-view.js';
import {suggestion} from './retention.js';
import {request,marketOpen,preview,toggleListing,acceptOffer,rejectOffer,requestBoardInject} from './deals.js';
import {generateUserMarketOffers} from './market-ai.js';
import {previewBoardInject,staffWeeklyWage} from './economy.js';
import {fmt} from './honours.js';
import {petition,offerSummaryText,staffPoolModal} from './studio.js';
import {userHireStaff} from './legends.js';
import {toggleDraftWatch} from './director.js';
import {setFocusTraining} from './talent.js';
import {toggleShortlist,defaultOutForTarget} from './progression.js';
import {solve,takeWarm,warm,cancelWarm,warmBusy} from './fast.js';
import {fastSimulateMatch,isSeededCup,myDivOf} from './pyramid.js';
import {selectXIForFormation} from './club-personas.js';
import {rating,hash} from './talent.js';
const blank=()=>({filter:0,pos:-1,marketDiv:-1,leagueDiv:-1,uid:'',out:'',newsClub:-1,newsKind:'all',lineupMode:'auto',youthClub:-1,draftFilter:0,jianghuTab:'all',swapPick:''});
let view=blank();
import {CLUBS,currentWeek,createSeason,table,recordResult,cupWinner,MIGRATED_SAVE,setClubDuty} from './season.js';
import {advanceDate,waiting,answer,mine,syncMatchday,banById,availableEnergyById} from './calendar.js';
import {setShirtNumber,seeded,isKeeper,shirtOf} from './world.js';
import {read,change,active,select,slots,checkpoint,decode,install,rawSave,beginFixture,storagePrefix} from './save.js';
import {identity,office,lobby,paintHeads,inspectPlayer} from './office.js';
import {loadAudioManifest,unlockAudioEngine,playCue,toggleSfx} from '../audio/sfx-engine.js';
import {
 buildCustomKit,CUSTOM_KIT_PRESETS,retireShirtNumber,passTorchNumber,syncAchievements,clubName,
} from './folklore.js';

const app=document.getElementById('app'),notice=document.getElementById('notice'),upload=document.getElementById('upload');
let s=null,tab='home',pick='',busy=false,slot=1,formSlot=0,importSlot,timeout,stop=false;
function tell(message,keep=false){
 clearTimeout(timeout);notice.textContent=message;
 if(!keep)timeout=setTimeout(()=>{notice.textContent=''},4500);
}
let browsing=false;
let lastSfxBreakId='',lastSfxCeremonyId='',lastSfxLifecycleId='';
loadAudioManifest('./assets/audio/');
document.addEventListener('pointerdown',()=>unlockAudioEngine(),{once:true,capture:true});
function syncCustomKitPreview(){
 const pv=document.getElementById('kit-preview');
 if(!pv)return;
 const shirt=document.getElementById('custom-shirt')?.value||'#1749b8';
 const trim=document.getElementById('custom-trim')?.value||'#ffd85e';
 const nm=document.getElementById('custom-name')?.value?.trim()||'我的俱乐部';
 const code=(document.getElementById('custom-code')?.value||'STR').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,3)||'STR';
 const built=buildCustomKit({name:nm,code,shirt,trim});
 pv.style.setProperty('--kp-shirt',built.shirt);
 pv.style.setProperty('--kp-trim',built.trim);
 pv.style.setProperty('--kp-ink',built.ink);
 const nmEl=document.getElementById('kp-name'),cdEl=document.getElementById('kp-code');
 if(nmEl)nmEl.textContent=built.name||'我的俱乐部';
 if(cdEl)cdEl.textContent=built.code+' · 3D 主场实景球衣';
}
function render(){
 app.innerHTML=s?office(s,tab,slot,pick,view):lobby(formSlot);paintHeads();
 if(s){
  const brk=s.growthAlerts?.at(-1)?.id||'';
  if(brk&&brk!==lastSfxBreakId){lastSfxBreakId=brk;playCue('breakthrough');}
  const cer=s.ceremonies?.[0]?.id||'';
  if(cer&&cer!==lastSfxCeremonyId){lastSfxCeremonyId=cer;playCue('ceremony');}
  const q0=s.life?.queue?.[0];
  const lcId=q0?.arc?.startsWith('lifecycle:')?(q0.id||q0.arc):'';
  if(lcId&&lcId!==lastSfxLifecycleId){lastSfxLifecycleId=lcId;playCue('event');}
 }
 const dialog=app.querySelector('#life-scene');
 if(dialog){cancelWarm();dialog.addEventListener('cancel',e=>e.preventDefault());dialog.showModal();return}
 const gala=app.querySelector('#ceremony-modal');
 if(gala){cancelWarm();gala.addEventListener('cancel',e=>e.preventDefault());gala.showModal();return}
 if(browsing||document.querySelector('.working')){
  for(const el of app.querySelectorAll('select,input,button,a')){
  if(/^(go|profile|scout|close|player|clubNews|jianghuTab|leagueDiv|toggleSfx)(\/|$)/.test(el.dataset.do||''))continue;
  if(el.tagName==='A')el.removeAttribute('href');else el.disabled=true;
 }
}else try{warm(s,s&&currentWeek(s))}catch{cancelWarm()}
}
function load(n){
 const value=read(n);if(!value)throw Error('此存档不存在');
 select(n);slot=n;view=blank();s=value;formSlot=0;tab='home';pick=s.world.clubs[s.club].shirts[0];render();
 if(value[MIGRATED_SAVE])tell('已为旧版本存档平滑升级至 V8.5（功勋告别战、动态宿敌德比、江湖外号传记与 20 项成就墙，原进度完全保留）',true);
}
function editingMatchday(live){
 const w=currentWeek(live);
 return Boolean(w&&live.prepared===w.kind+'-'+w.round&&live.matchday?.key===w.kind+'-'+w.round&&view.lineupMode!=='plan');
}
async function commit(edit){
 const next=await change(live=>{edit(live);return live},slot,s);
 s=next;
}
function free(){
 const n=slots.find(k=>!rawSave(k));
 if(!n)throw Error('需要一个空档。可以先导出备份，再选择要覆盖的位置。');
 return n;
}
async function write(n,value){
 const raw=rawSave(n);
 if(raw&&!confirm('将覆盖存档 0'+n+'。可读的旧进度将成为唯一的回退点，确认覆盖？'))return;
 const migrated=Boolean(value?.[MIGRATED_SAVE]);
 await install(n,value,raw);load(n);
 if(migrated)tell('导入成功：已自动升级至 V8.5 江湖体系与三级 30 队金字塔',true);
}
async function run(fn){
 if(busy)return;
 busy=true;app.setAttribute('aria-busy','true');
 try{await fn()}
 catch(e){
  if(s)try{s=read(slot);render()}catch{}
  tell('操作未完成。'+e.message,true);
 }finally{
  busy=false;app.removeAttribute('aria-busy');
 }
}
async function simulate(){
 const w=currentWeek(s);
 if(!w||waiting(s)||s.prepared!==w.kind+'-'+w.round)return;
 if(mine(s,w)&&!confirm('本场由助教按当前阵容和战术带队，结束后自动保存。继续？'))return;
 const games=w.games.filter(f=>f.away!==null&&!f.result);
 const start=structuredClone(s);
 if(start.life)start.life={people:Object.fromEntries(Object.entries(start.life.people).filter(([,p])=>p.out).map(([id,p])=>[id,{out:p.out}]))};start.history=[];start.inbox=[];start.stats={};
 stop=false;
 let cursor=0,done=0,failed=null,queue=Promise.resolve();
 games.sort((a,b)=>Number([b.home,b.away].includes(s.club))-Number([a.home,a.away].includes(s.club)));
 const supplied=takeWarm(start,w,games);
 const box=document.createElement('div');box.className='working';
 box.innerHTML='<div><small>比赛日</small><h3></h3><progress max="'+games.length+'"></progress><p>每场独立保存，停止后可继续。</p><button>本场结束后停止</button> <button class="browse">边等边查看球队</button></div>';
 const lines=games.map(f=>{
  const item=document.createElement('div');item.className='live-line';
  for(const text of [clubName(s,f.home),'待赛',clubName(s,f.away)]){
   const span=document.createElement('span');span.textContent=text;item.append(span);
  }
  box.querySelector('progress').before(item);return item.children[1];
 });
 document.body.append(box);
 box.querySelector('button').onclick=()=>{stop=true;box.querySelector('button').disabled=true};
 const toggle=box.querySelector('.browse');
 toggle.onclick=()=>{
  browsing=!browsing;box.classList.toggle('small',browsing);
  toggle.textContent=browsing?'查看赛况':'边等边查看球队';
  if(browsing){tab='team';render();window.scrollTo(0,0)}
 };
 function progress(){box.querySelector('h3').textContent='正在演算　'+done+' / '+games.length;box.querySelector('progress').value=done}
 progress();
 async function lane(){
  let worker;
  try{
   while(!stop&&!failed&&cursor<games.length){
    const i=cursor++,fixture=games[i];lines[i].textContent=supplied[i]?.then?'演算中':supplied[i]?'同步中':'比赛中';
    const isFastCup=isSeededCup(start)&&w.kind==='cup'&&w.round<=2&&![fixture.home,fixture.away].includes(start.club);
    let result=isFastCup?fastSimulateMatch(start,w,fixture,{selectXIForFormation,isKeeper,shirtOf,banById,availableEnergyById,rating,seeded,hash}):await supplied[i];
    if(!result){
     try{
      result=await solve(worker??=new Worker('./career-worker.js'),start,w,fixture);
     }catch(err){
      worker?.terminate();worker=null;
      await new Promise(r=>setTimeout(r,150));
      result=await solve(worker=new Worker('./career-worker.js'),start,w,fixture);
     }
    }
    queue=queue.then(()=>commit(live=>{
     if(live.season!==start.season||!recordResult(live,fixture.id,result))throw Error('赛程发生变化，已停止');
    }));
    await queue;done++;progress();
    lines[i].textContent=result.home+' – '+result.away;
   }
  }catch(e){failed=e}finally{worker?.terminate()}
 }
 const concurrency=Math.min(games.length,warmBusy()?1:2);
 try{await Promise.all(Array.from({length:concurrency},lane));if(failed)throw failed}
 finally{cancelWarm();browsing=false;box.remove()}
 tab='home';render();tell('已保存 '+done+' 场比赛');
}
app.addEventListener('submit',e=>{
 e.preventDefault();if(e.target.id!=='create')return;
 run(async()=>{
  const coach=document.querySelector('#coach').value.trim();
  if(!coach||/[<>]/.test(coach))throw Error('请输入有效姓名');
  const seed=Number(document.querySelector('#seed').value),mode=document.querySelector('#mode').value;
  const clubIdx=Number(document.querySelector('#club').value);
  let customClub=null;
  if(document.querySelector('#custom-club-on')?.checked){
   const cname=document.querySelector('#custom-name')?.value?.trim()||'';
   if(cname.length<2||cname.length>8||/[<>]/.test(cname))throw Error('自建俱乐部队名需为 2–8 个有效字符');
   const ccode=document.querySelector('#custom-code')?.value?.trim()||'MYC';
   const activeSw=document.querySelector('.kit-swatch.active')?.dataset?.preset||'royal_blue';
   const shirt=document.querySelector('#custom-shirt')?.value||null;
   const trim=document.querySelector('#custom-trim')?.value||null;
   customClub=buildCustomKit({name:cname,code:ccode,presetId:activeSw,shirt,trim});
  }
  await write(formSlot,createSeason(clubIdx,seeded(seed),null,{coach,seed,mode,customClub}));
 });
});
 app.addEventListener('input',e=>{
  if(['custom-name','custom-code','custom-shirt','custom-trim'].includes(e.target.id)){
   syncCustomKitPreview();
   return;
  }
  if(!s)return;
  if(e.target.id==='inject-points'){
   const pts=+e.target.value,pv=previewBoardInject(s,pts);
   const pl=app.querySelector('#inject-pts-label'),al=app.querySelector('#inject-amt-label'),btnEl=app.querySelector('#inject-submit');
   if(pl)pl.textContent=fmt(pv.points);
   if(al)al.textContent=(pv.amount/10).toFixed(1)+' 万';
   if(btnEl)btnEl.disabled=Boolean(pv.reason||pv.amount<=0);
  }
 });
 app.addEventListener('change',e=>{
  if(e.target.id==='custom-club-on'){
   const box=document.getElementById('custom-club-fields');
   if(box)box.hidden=!e.target.checked;
   syncCustomKitPreview();
   return;
  }
  if(['club','mode','seed'].includes(e.target.id)){
   const clubEl=document.getElementById('club'),modeEl=document.getElementById('mode'),seedEl=document.getElementById('seed'),noteEl=document.getElementById('club-note');
   if(clubEl&&noteEl)noteEl.innerHTML=identity(+clubEl.value,modeEl?.value||'tiered',Number(seedEl?.value)||12345);
   return;
  }
  const field=e.target.dataset.pick;if(!field||!s)return;
  const val=e.target.value;
  run(async()=>{
   if(['marketFilter','marketPos','marketDiv','out','newsKind','newsClub','youthClub','draftFilter'].includes(field)){
    if(field==='marketFilter')view.filter=+val;
    if(field==='marketPos')view.pos=+val;
    if(field==='marketDiv')view.marketDiv=+val;
    if(field==='out')view.out=val;
    if(field==='newsClub')view.newsClub=+val;
    if(field==='newsKind')view.newsKind=val;
    if(field==='youthClub'){view.youthClub=+val;view.uid='';}
    if(field==='draftFilter'){view.draftFilter=+val;view.uid='';}
    if(field.startsWith('market'))view.out=view.uid='';
    render();return;
   }
   await commit(live=>{
    const w=currentWeek(live);
    if(editingMatchday(live)&&!live.matchday&&w)syncMatchday(live,w);
    const target=editingMatchday(live)?live.matchday:live.plan;
    if(field.startsWith('duty/')){
     const dutyKind=field.split('/')[1];
     const res=setClubDuty(live,dutyKind,val);
     if(res?.reason)tell(res.reason);
     return;
    }
    if(field.startsWith('starter/')){
     const i=Number(field.split('/')[1]),j=target.starters.indexOf(val);
     if(j>=0)target.starters[j]=target.starters[i];
     target.starters[i]=val;
    }else if(['formation','order','lane'].includes(field)){
     target[field]=field==='formation'?+val:val;
     if(field==='formation')view.swapPick='';
    }
   });render();
  });
 });
 upload.onchange=()=>run(async()=>{
  const file=upload.files[0];upload.value='';if(!file)return;
  if(file.size>5000000)throw Error('文件过大，请选择生涯 JSON');
  const raw=await file.text();
  const prior=JSON.parse(raw)?.career62===1;
  if(prior&&!confirm('将复制已完赛的 V6.2 生涯并进入下赛季。继续？'))return;
  await write(importSlot,decode(raw,prior));
 });
 app.addEventListener('click',e=>{
  const sw=e.target.closest('button.kit-swatch[data-preset]');
  if(sw){
   const preset=CUSTOM_KIT_PRESETS.find(x=>x.id===sw.dataset.preset);
   if(preset){
    for(const el of app.querySelectorAll('button.kit-swatch'))el.classList.toggle('active',el===sw);
    const sh=document.getElementById('custom-shirt'),tr=document.getElementById('custom-trim');
    if(sh)sh.value=preset.shirt;
    if(tr)tr.value=preset.trim;
    syncCustomKitPreview();
   }
   return;
  }
  const b=e.target.closest('button[data-do],button[data-award]');if(!b)return;
  const [cmd,a,value]=(b.dataset.do||'claim').split('/');
  if(browsing&&busy){
   if(cmd==='scout'){const d=document.getElementById('player-info');d.innerHTML=inspectPlayer(s,a);d.showModal();paintHeads();return}
   if(cmd==='close'){document.getElementById('player-info').close();return}
   if(cmd==='go')tab=a;
   else if(cmd==='leagueDiv')view.leagueDiv=+a;
   else if(cmd==='player'||cmd==='profile'){tab='team';pick=a}
   else if(cmd==='clubNews'){tab='news';view.newsClub=+a;view.newsKind='all'}
   else return;
   render();window.scrollTo(0,0);return;
  }
  run(async()=>{
   if(cmd==='toggleSfx'){unlockAudioEngine();const p=toggleSfx();render();if(p.sfx)playCue('event');return}
   if(cmd==='leagueDiv'){view.leagueDiv=+a;render();return}
   if(cmd==='lifeReply'){await commit(l=>response(l,+a,+value));render();return}
   if(cmd==='lifeOk'){await commit(l=>{l.life.note=null});tab='home';render();return}
   if(cmd==='chapter'){await commit(l=>resolveChapter(l,+a,+value));render();return}
   if(cmd==='ackCeremony'){await commit(l=>{if(l.ceremonies?.length)l.ceremonies.shift()});render();return}
   if(cmd==='retireShirt'){
    let res;
    await commit(l=>{
     res=retireShirtNumber(l,l.club,a,Number(value));
     if(!res.ok)throw Error(res.reason);
     syncAchievements(l);
     if(l.ceremonies?.length)l.ceremonies.shift();
    });
    playCue('ceremony');
    render();tell('🏛️ 已永久封存 #'+res.num+' 号球衣，载入俱乐部荣誉墙！');return;
   }
   if(cmd==='passTorch'){
    const sel=document.getElementById('torch-protege');
    const protegeId=sel?.value||'';
    if(!protegeId)throw Error('请先选择接班新秀');
    let res;
    await commit(l=>{
     res=passTorchNumber(l,l.club,a,protegeId);
     if(!res.ok)throw Error(res.reason);
     syncAchievements(l);
     if(l.ceremonies?.length)l.ceremonies.shift();
    });
    playCue('ceremony');
    render();tell('✨ 衣钵传承完成！'+res.protegeName+' 正式披上传奇 #'+res.num+' 号（下季实战成长 +35%）！');return;
   }
   if(cmd==='openGala'){
    await commit(l=>{
     if(!l.seasonAwards?.length)return;
     (l.ceremonies??=[]).unshift({
      id:'gala-re-'+l.season+'-'+(Date.now()%10000),kind:'awards_gala',season:l.season,div:myDivOf(l),
      leagueChamp:table(l)[0].club,cupChamp:cupWinner(l),
      bestCoachClub:l.best??0,
      bestCoachName:l.bestName||l.world.people[l.world.clubs[l.best??0]?.boss]?.name||'',
      awards:l.seasonAwards,bestXI:l.seasonBestXI||[],
     });
    });
    render();return;
   }
   if(s&&blocked(s))return;
   if(cmd==='ackLife'){await commit(l=>{l.life.badges=[]});render();return}
   if(cmd==='exportLife'){exportHistory(s);return}
   if(cmd==='play'||cmd==='simulate'){
     const urgent=plans(s).filter(q=>q.final);
     if(urgent.length&&!confirm(urgent.map(q=>q.name).join('、')+'只剩本场可以兑现承诺，尚未首发。若未实际登场将失约。仍然开始比赛？'))return;
   }
   if(cmd==='menu'){formSlot=0;s=null;render();return}
   if(cmd==='load'){load(+a);return}
   if(cmd==='new'){s=null;formSlot=+a;render();return}
   if(cmd==='copy'){await write(free(),decode(JSON.stringify(s)));return}
   if(cmd==='import'){importSlot=+a;upload.click();return}
   if(cmd==='restore'){const old=checkpoint();if(!old)throw Error('回退点不可用');await write(+a,old);return}
   if(cmd==='export'||cmd==='rescue'){
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([cmd==='rescue'?JSON.stringify(checkpoint()):rawSave(+a)],{type:'application/json'}));
    link.download=cmd==='rescue'?'Football-V8-previous.json':'Football-V8-save-'+a+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);return;
   }
   if(cmd==='boardInject'){
    const slider=app.querySelector('#inject-points');
    const pts=slider?+slider.value:0;
    const pv=previewBoardInject(s,pts);
    if(pv.reason||pv.amount<=0)throw Error(pv.reason||'请选择本季加拨威望点');
    if(!confirm('投入 '+fmt(pv.points)+' 点威望，立即从年度股东加拨池划入 '+(pv.amount/10).toFixed(1)+' 万到本季日常余额（季末未用部分归股东清零）？'))return;
    let res;
    await commit(l=>{res=requestBoardInject(l,pts);if(!res.ok)throw Error(res.reason)});
    playCue('deal');
    render();tell(res.detail);return;
   }
   if(cmd==='toggleList'){
    let res;
    await commit(l=>{
     res=toggleListing(l,a);
     if(!res.ok)throw Error(res.reason);
     if(res.listed&&marketOpen(l))generateUserMarketOffers(l,l.day<0?'summer':'winter');
    });
    playCue('event');
    render();tell(res.detail);return;
   }
   if(cmd==='acceptOffer'){
    const off=(s.offers||[]).find(o=>o.id===a);
    const pName=off?s.world.people[off.uid]?.name:'';
    const bName=off?clubName(s,off.buyerClub):'';
    if(off&&!confirm('确认以 '+(off.fee/10).toFixed(1)+' 万一口价将 '+pName+' 出售给 '+bName+'（0 解约赔偿，转会费直接存入跨季卖人留存专户，并免签自由替补补齐 18 人）？'))return;
    let res;
    await commit(l=>{res=acceptOffer(l,a);if(!res.ok)throw Error(res.reason)});
    playCue('deal');
    render();tell(res.detail);return;
   }
   if(cmd==='rejectOffer'){
    let res;
    await commit(l=>{res=rejectOffer(l,a);if(!res.ok)throw Error(res.reason)});
    playCue('event');
    render();tell(res.detail);return;
   }
   if(cmd==='intent'){
    const d=document.getElementById('player-info'),out=b.dataset.do.split('/')[3]||'';
    const basePv=preview(s,a,value,0,out);
    const initBump=(basePv.willingness?.requiredBump>0&&basePv.willingness.requiredBump<=1)?1:0;
    const renderModal=bump=>{
     d.innerHTML=petition(s,a,value,out,bump);
     const sel=d.querySelector('#wage-boost');
     if(sel)sel.onchange=()=>renderModal(+sel.value);
    };
    renderModal(initBump);
    if(!d.open)d.showModal();
    return;
   }
   if(cmd==='send'){
    const boostEl=document.getElementById('wage-boost');
    const boost=boostEl?+boostEl.value:0;
    const out=b.dataset.do.split('/')[3]||'';
    let result;
    await commit(l=>{result=request(l,a,value,boost,out);if(!result)throw Error('交易条件有变化，请刷新查看')});
    playCue('deal');
    document.getElementById('player-info')?.close();
    view=blank();
    if(['buy','bosman'].includes(a))tab='market';
    else if(['keep','sell'].includes(a))tab='team';
    else tab='board';
    render();tell(result.detail);window.scrollTo(0,0);return;
   }
   if(cmd==='scout'){
    const dialog=document.getElementById('player-info');dialog.innerHTML=inspectPlayer(s,a);if(!dialog.open)dialog.showModal();paintHeads();return;
   }
   if(cmd==='close'){document.getElementById('player-info').close();return}
   if(cmd==='jianghuTab'){view.jianghuTab=a;render();return}
   if(cmd==='staffPool'){
    const d=document.getElementById('player-info');
    d.innerHTML=staffPoolModal(s,+a);
    if(!d.open)d.showModal();
    paintHeads();return;
   }
   if(cmd==='hireStaff'){
    const roleIdx=+a,candId=value,cand=s.world.people[candId];
    if(!cand)throw Error('候选人不存在');
    const costWan=((350+cand.level*70)/10).toFixed(1);
    const wkWan=(staffWeeklyWage(cand)/10).toFixed(1);
    if(!confirm('花费 '+costWan+' 万可自由支配资金聘任「'+cand.name+'」（周薪 '+wkWan+' 万，原职员进入江湖待聘池）？'))return;
    let res;
    await commit(l=>{res=userHireStaff(l,roleIdx,candId);if(!res.ok)throw Error(res.reason)});
    playCue('deal');
    document.getElementById('player-info')?.close();
    tab='board';render();tell(res.detail);return;
   }
  if(cmd==='clubNews'){
   view.newsClub=+a;view.newsKind='all';tab='news';render();window.scrollTo(0,0);return;
  }
  if(cmd==='target'||cmd==='compare'){
   const top=app.querySelector('.pick-list')?.scrollTop;
   if(cmd==='compare'){tab='market';view=blank()}
   view.uid=a;view.out='';render();
   const list=app.querySelector('.pick-list');if(list&&top!=null)list.scrollTop=top;
   return;
  }
  if(cmd==='profile'){pick=a;tab='team';render();window.scrollTo(0,0);return}
  if(cmd==='go'){
   tab=a;view=blank();
   if(a==='mail'&&s.inbox.some(m=>!m.read))await commit(l=>l.inbox.forEach(m=>m.read=true));
   render();window.scrollTo(0,0);return;
  }
  if(cmd==='player'){pick=a;render();if(innerWidth<851)window.scrollTo(0,0);return}
  if(cmd==='ackBreak'){
   await commit(l=>{if(!l.growthAlerts)return;l.growthAlerts=a==='all'?[]:l.growthAlerts.filter(x=>x.id!==a)});
   render();return;
  }
  if(cmd==='goShortlist'){
   tab='market';view={...blank(),filter:4};render();window.scrollTo(0,0);return;
  }
  if(cmd==='shortlist'){
   const top=app.querySelector('.pick-list')?.scrollTop;
   const modalOpen=document.getElementById('player-info')?.open;
   let outRes;
   await commit(l=>{outRes=toggleShortlist(l,a);if(!outRes.ok)throw Error(outRes.reason)});
   tell(outRes.added?'已加入引援目标清单（关窗期亦可实时查看一口价与意愿）':'已移出引援目标清单');
   render();
   const list=app.querySelector('.pick-list');if(list&&top!=null)list.scrollTop=top;
   if(modalOpen){const d=document.getElementById('player-info');d.innerHTML=inspectPlayer(s,a);d.showModal();paintHeads();}
   return;
  }
  if(cmd==='watch'){
   const top=app.querySelector('.pick-list')?.scrollTop;
   const modalOpen=document.getElementById('player-info')?.open;
   await commit(l=>{if(!toggleDraftWatch(l,a))throw Error('无法关注该球员')});
   const watched=(s.draftWatch||[]).includes(a);
   tell(watched?'已加入选秀关注清单':'已取消选秀关注');
   render();
   const list=app.querySelector('.pick-list');if(list&&top!=null)list.scrollTop=top;
   if(modalOpen){const d=document.getElementById('player-info');d.innerHTML=inspectPlayer(s,a);d.showModal();paintHeads();}
   return;
  }
  if(cmd==='lineupMode'){view.lineupMode=a;view.swapPick='';render();return}
  if(cmd==='pickSwap'){
   const isMd=editingMatchday(s);
   const w=currentWeek(s);
   const curTarget=isMd?(s.matchday||s.plan):s.plan;
   if(!view.swapPick||view.swapPick===a){
    view.swapPick=view.swapPick===a?'':a;render();return;
   }
   const uidA=view.swapPick,uidB=a;
   const pA=s.world.people[uidA],pB=s.world.people[uidB];
   if(!pA||!pB){view.swapPick='';render();return}
   const slotA=curTarget.starters.indexOf(uidA),slotB=curTarget.starters.indexOf(uidB);
   if(slotA<0&&slotB<0){view.swapPick=uidB;render();return}
   if(isKeeper(pA)!==isKeeper(pB)){
    view.swapPick=uidB;render();tell('门将位置仅能与替补门将互换');return;
   }
   if(isMd&&w){
    const incoming=slotA<0?uidA:slotB<0?uidB:null;
    if(incoming&&(banById(s,w.kind,incoming)||s.life?.people?.[incoming]?.out)){
     view.swapPick='';render();tell('该球员本场停赛或请假，无法排入首发');return;
    }
   }
   await commit(live=>{
    const wk=currentWeek(live);
    if(editingMatchday(live)&&!live.matchday&&wk)syncMatchday(live,wk);
    const target=editingMatchday(live)?live.matchday:live.plan;
    const iA=target.starters.indexOf(uidA),iB=target.starters.indexOf(uidB);
    if(iA>=0&&iB>=0){
     target.starters[iA]=uidB;target.starters[iB]=uidA;
    }else if(iA>=0){
     target.starters[iA]=uidB;
    }else if(iB>=0){
     target.starters[iB]=uidA;
    }
   });
   view.swapPick='';
   render();
   tell('已互换：'+pA.name+' ↔ '+pB.name);
   return;
  }
  if(cmd==='resetMatchday'){
   await commit(l=>{const w=currentWeek(l);if(w)syncMatchday(l,w)});
   view.swapPick='';tell('本场阵容已恢复为常用阵容');render();return;
  }
  if(cmd==='saveAsPlan'){
   await commit(l=>{
    if(!l.matchday)throw Error('当前没有本场阵容');
    const clubIds=new Set(l.world.clubs[l.club].shirts);
    if(!l.matchday.starters.every(uid=>clubIds.has(uid)))throw Error('本场首发含青年队应急球员，无法存为常用阵容');
    l.plan={formation:l.matchday.formation,order:l.matchday.order,lane:l.matchday.lane,starters:[...l.matchday.starters]};
   });
   view.swapPick='';tell('已将本场阵容保存为常用阵容');render();return;
  }
  if(cmd==='play'){
   const w=currentWeek(s),f=mine(s,w);
   if(!f||waiting(s)||s.prepared!==w.kind+'-'+w.round)return;
   view.swapPick='';
   s=await beginFixture(slot,s);
   location.assign('./match3d.html?season='+s.season+'&fixture='+encodeURIComponent(f.id)+'&slot='+slot+'&token='+encodeURIComponent(s.matchToken));return;
  }
  if(cmd==='parallel'){
   await commit(l=>{l.world.parallel=!l.world.parallel});
   render();return;
  }
  if(cmd==='simulate'){await simulate();return}
  if(cmd==='focusSet'){
   if(!confirm('从俱乐部金库消耗 160 万可自由支配资金，将该球员列为本季重点培养（本季锁定，不可撤回）。确认开启吗？'))return;
   let msg='';
   await commit(l=>{const r=setFocusTraining(l,a);if(!r.ok)throw Error(r.reason);msg=r.reason});
   playCue('deal');
   tell(msg||'已开启重点培养');render();return;
  }
  if(cmd==='nextClub'){
   const targetClub=Number(a);
   if(!Number.isInteger(targetClub)||!CLUBS[targetClub]||targetClub===s.club)throw Error('目标俱乐部无效');
   if(!confirm('确定前往 '+clubName(s,targetClub)+' 执教？新赛季将完成财年结账（日常余额清零归股东，卖人留存至多结转 2,500 万），按该队固定基本盘 + 最新中间盘份额重新开账并参加选秀。继续吗？'))return;
   view=blank();s=await change(l=>currentWeek(l)?null:createSeason(targetClub,seeded(l.world.seed+l.season*7381),l),slot,s);
   pick=s.world.clubs[s.club].shirts[0];tab='home';render();return;
  }
  if(cmd==='next'){
   if(!confirm('财年结账确认：本季日常未用余额将上缴股东清零（永不通胀），卖人留存将结转下季（上限 2,500 万）；下季按固定基本盘 + 最新中间盘份额重新开账，冬窗免签强援报到并选秀补缺。继续吗？'))return;
   view=blank();s=await change(l=>currentWeek(l)?null:createSeason(l.club,seeded(l.world.seed+l.season*7381),l),slot,s);
   pick=s.world.clubs[s.club].shirts[0];tab='home';render();return;
  }
  if(cmd==='suggest'){
   const lineup=suggestion(s,currentWeek(s));
   if(!lineup)throw Error('请先推进到下一场比赛日，补足可用人数');
   const isMd=editingMatchday(s);
   if(!confirm('采用助教推荐的首发'+(isMd?'（仅本场生效）':'（更新常用阵容）')+'？阵型和战术保持不变。'))return;
   await commit(l=>{if(editingMatchday(l))l.matchday.starters=lineup;else l.plan.starters=lineup});view.swapPick='';render();return;
  }
  if(cmd==='jersey'){
   const num=Number(document.querySelector('#jersey-num').value);
   await commit(l=>{if(!setShirtNumber(l,l.club,pick,num))throw Error('无法修改为此号码（可能已被永久封存或与本场应急号码冲突）')});
   tell('球衣号码已更新为 '+num+' 号');render();return;
  }
  if(cmd==='answer'){
   const wasDraft=Boolean(s.draft?.active);
   view=blank();window.scrollTo(0,0);
   await commit(l=>{if(!answer(l,a,value))throw Error('该决定已处理')});tab='home';
   if(wasDraft)playCue('deal');
   const done=s.inbox.find(m=>m.id===a);
   if(done?.resolution)tell(done.resolution);
  }
  if(cmd==='advance'){
   if(marketOpen(s)){
    const winNo=s.day<0?1:2;
    const offersCount=(s.offers||[]).length;
    const unasked=(s.shortlist||[]).filter(uid=>s.world.people[uid]&&!s.world.clubs[s.club].shirts.includes(uid)&&!s.requests.some(q=>q.id===uid&&q.action==='buy'&&q.window===winNo));
    const notes=[];
    if(offersCount)notes.push('还有 '+offersCount+' 份待处理的转会/挖角报价（关窗后自动失效）');
    if(unasked.length){
     const ready=unasked.filter(uid=>{const outId=defaultOutForTarget(s,uid);return outId&&(!preview(s,'buy',uid,0,outId).reason||!preview(s,'buy',uid,1,outId).reason)});
     const names=unasked.slice(0,3).map(uid=>s.world.people[uid].name).join('、')+(unasked.length>3?'等':'');
     notes.push('引援目标清单中还有 '+unasked.length+' 人尚未签下（'+names+(ready.length?'，其中 '+ready.length+' 人当前金库可直接签下':'')+'）');
    }
    if(notes.length){
     if(!confirm('推进日历将关闭当前转会窗口！\n· '+notes.join('\n· ')+'\n仍要关窗推进吗？'))return;
    }else if(!confirm('推进日历将关闭当前转会窗口，继续吗？'))return;
   }
   view.swapPick='';
   await commit(l=>advanceDate(l,table(l)));tab=waiting(s)?'mail':'home';
  }
  render();
 });
});
window.addEventListener('storage',e=>{
 if(!busy&&s&&e.key===storagePrefix+slot){s=read(slot);render()}
});
try{
 const query=new URLSearchParams(location.search);
 const n=slots.includes(+query.get('return'))?+query.get('return'):active();
 if((query.has('return')||query.has('career'))&&read(n))load(n);else render();
}catch(e){s=null;try{render();tell(e.message,true)}catch{app.textContent='无法访问本机存档。请允许浏览器存储后重新打开。'}}
