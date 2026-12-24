import {showManager} from './manager-view.js';
import {claim,fmt} from './honours.js';
import {CLUBS,createSeason,currentWeek,recordResult,table,label,ban,cupWinner,availableEnergy} from './season.js';
import {read,change} from './save.js';
import {clubPlayer} from './fixture.js';
const app=document.querySelector('#app'),status=document.querySelector('#status');
let busy=false,view=null,note='';
const panel=document.querySelector('#manager');
panel.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-award]');
 if(!b||busy||b.disabled)return;
 busy=true;
 const {award,trait}=b.dataset;
 try{
  const saved=await change(s=>s&&claim(s.manager,award,trait)?s:null);
  note=saved?(trait==='prestige'?'威望':'激励')+'已提升至 '+fmt(saved.manager[trait])+'，下场比赛生效。':'该奖励已领取或超过上限。';
 }catch{note='未能保存奖励，请检查浏览器存储后重试。'}
 finally{busy=false;render()}
});
function resultText(f){
 if(f.away===null)return CLUBS[f.home]+' 轮空';
 const r=f.result;
 return CLUBS[f.home]+'　'+(r?r.home+' – '+r.away:'对')+'　'+CLUBS[f.away]+(r?.penalties?'（点球 '+r.penalties.join('–')+'）':'');
}
function render(){
 let s;
 const signup=document.querySelector('#signup'),retry=document.querySelector('#retry');
 try{
   s=read();
   if(s && (!Array.isArray(s.weeks)||!Number.isInteger(s.club)||!CLUBS[s.club]||!s.plan||!Array.isArray(s.history)))throw Error('存档格式');
 }catch(error){
   panel.replaceChildren();app.replaceChildren();signup.hidden=true;retry.hidden=false;
   status.textContent=error.name==='SecurityError'?'浏览器限制了存档访问。请允许网站存储，或用独立浏览器打开此页。':'无法读取本机的联赛存档。原存档已保留。';
   return;
 }
 showManager(panel,s,busy,note);
 retry.hidden=true;signup.hidden=!!s;app.replaceChildren();
 if(!s){
   document.querySelector('#start-league').disabled=busy;
   return;
 }
 const w=currentWeek(s),index=w?s.weeks.indexOf(w):s.weeks.length-1;
 const show=s.weeks[view??index]||s.weeks[index];
 const my=w?.games.find(g=>g.away!==null&&!g.result&&[g.home,g.away].includes(s.club));
 const suspended=w?Array.from({length:16},(_,i)=>i+1).filter(n=>ban(s,w.kind,s.club,n)).map(n=>n+'号 '+clubPlayer(s.club,n).name):[];
 const recovering=my?Array.from({length:16},(_,i)=>i+1)
   .map(n=>[n,availableEnergy(s,w,s.club,n)]).filter(([,v])=>v<99.5).sort((a,b)=>a[1]-b[1])
   .map(([n,v])=>n+'号 '+clubPlayer(s.club,n).name+' '+Math.round(v)+'%'):[];
 app.innerHTML='<section><small>第 '+s.season+' 赛季 · 主教练</small><h2>'+CLUBS[s.club]+'</h2>'+
 (w?'<strong>'+label(w)+'</strong><p>'+(my?resultText(my):'本轮本队赛程已完成或轮空')+'</p><div class="actions">'+(my?'<button class="primary" id="play">执教本场</button>':'')+'<button id="advance">模拟本轮剩余比赛</button></div>'+(recovering.length?'<p>赛前体能未满　'+recovering.join('、')+'</p>':'')+(suspended.length?'<p>本项赛事停赛　'+suspended.join('、')+'</p>':''):
 '<p>联赛冠军　'+CLUBS[table(s)[0].club]+'　／　杯赛冠军　'+CLUBS[cupWinner(s)]+'　／　年度最佳教练　'+CLUBS[s.best]+'主教练</p><button id="next">进入下一赛季</button>')+
 '</section><div class="cols"><section><div class="line"><h3>赛程与赛果</h3><select aria-label="查看轮次" id="round">'+s.weeks.map((v,i)=>'<option value="'+i+'" '+(v===show?'selected':'')+'>'+label(v)+'</option>').join('')+'</select></div>'+
 (show.games.length?'<ul>'+show.games.map(g=>'<li>'+resultText(g)+'</li>').join('')+'</ul>':'<p>上一轮杯赛结束后产生对阵。</p>')+
 '</section><section><h3>联赛积分榜</h3><table><thead><tr>'+['名次','球队','赛','胜','平','负','净胜','分'].map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+
 table(s).map((r,i)=>'<tr '+(r.club===s.club?'class="mine"':'')+'>'+[i+1,CLUBS[r.club],r.played,r.w,r.d,r.l,r.gf-r.ga,r.pts].map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></section></div>'+
 '<details><summary>赛制与停赛规则</summary><p>年度最佳教练从联赛前三名中选出。最终名次比开季阵容实力排名提升最多者当选，提升相同则联赛名次靠前者当选。</p><p>联赛主客场各交手一次。胜 3 分，平 1 分。排名依次比较 ① 联赛积分、② 总净胜球、③ 总进球、④ 相互交锋积分、⑤ 相互交锋净胜球、⑥ 相互交锋进球、⑦ 联赛总胜场、⑧ 固定球队编号（小号优先）。前三项相同的球队组成一组，第 ④ 至 ⑥ 项只统计这组球队之间已结束的联赛比赛。杯赛单场淘汰，打平直接点球。</p><p>联赛累计五场领黄停下一场联赛。同场两黄按红牌处理；两项赛事的红牌各停本项赛事下一场，轮空不抵停赛。中场恢复上半场消耗的 25%。联赛和杯赛共用体能，每天恢复 7.5 点，最高 100。联赛间隔 7 天，杯赛安排在联赛后第 3 天。</p><p>每场结束后自动保存赛果。中途离开未完成的比赛，下次从赛前开始。</p></details>'+
 (s.history.length?'<section><h3>历届冠军</h3>'+s.history.map(h=>'<p>第 '+h.season+' 赛季　联赛 '+CLUBS[h.league]+'　杯赛 '+CLUBS[h.cup]+(h.best!=null?'　年度最佳教练 '+CLUBS[h.best]+'主教练':'')+'</p>').join('')+'</section>':'');
 if(my)document.querySelector('#play').onclick=()=>location.assign('./index.html?season='+s.season+'&fixture='+encodeURIComponent(my.id));
 document.querySelector('#round').onchange=e=>{view=Number(e.target.value);render()};
 app.querySelectorAll('button').forEach(b=>b.disabled=busy);
}
async function simulateOne(season,week,fixture){
 const worker=new Worker('./career-worker.js',{type:'module'});
 try{return await new Promise((resolve,reject)=>{
   worker.onerror=e=>reject(Error(e.message));worker.onmessage=e=>e.data.error?reject(Error(e.data.error)):resolve(e.data.result);
   worker.postMessage({season,week,fixture});
 })}finally{worker.terminate()}
}
async function advance(){
 const season=read(),week=currentWeek(season);
 const games=week.games.filter(f=>f.away!==null&&!f.result);
 for(const [i,fixture] of games.entries()){
   status.textContent=label(week)+' · 正在演算 '+(i+1)+'／'+games.length+'　'+resultText(fixture);
   const before=read();if(before.season!==season.season||currentWeek(before)?.kind!==week.kind||currentWeek(before)?.round!==week.round)break;
   if(currentWeek(before).games.find(g=>g.id===fixture.id).result)continue;
   const result=await simulateOne(before,week,fixture);
   await change(s=>s.season===season.season&&recordResult(s,fixture.id,result)?s:null);
   render();
 }
 view=null;status.textContent=label(week)+'已完成，赛果已保存。';
}
app.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b||busy||b.id==='play')return;
 busy=true;note='';b.disabled=true;
 try{
   if(b.id==='advance'){render();await advance()}
   else if(b.id==='next'){view=null;await change(s=>currentWeek(s)?null:createSeason(s.club,Math.random,s))}
 }catch(error){status.textContent='操作未完成：'+error.message+'。已完成的场次已保存，可以继续。'}
 finally{busy=false;render()}
});
const clubSelect=document.querySelector('#club');
CLUBS.forEach((name,id)=>clubSelect.add(new Option(name,String(id))));
document.querySelector('#club-form').addEventListener('submit',async event=>{
 event.preventDefault();
 if(busy||clubSelect.value==='')return;
 busy=true;document.querySelector('#start-league').disabled=true;
 try{
   await change(s=>s||createSeason(Number(clubSelect.value)));
   status.textContent='';
 }catch(error){
   status.textContent='联赛未能开档。请确认此浏览器允许网站保存数据，然后重试。';
 }
 finally{busy=false;render()}
});
status.textContent='';
window.addEventListener('storage',render);render();
