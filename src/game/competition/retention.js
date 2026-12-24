import {culture} from './people.js';
import {character} from './office62.js';
import {pending} from './deals.js';
import {exchange} from './world.js';
import {ban,mine} from './calendar.js';
import {CLUBS,currentWeek,table} from './season.js';
import {roster} from './deals.js';
import {rating,club,group,grades,years,wage,skills} from './talent.js';
import {esc,card,grid,row,btn,mark,money} from './club-dialog.js';
export const nameOf=(s,id)=>esc(s.world.people[id]?.name||s.world.alumni[id]?.name||'未录入');
export const reportLink=(s,id)=>btn('scout/'+id,nameOf(s,id),'link');
export function totals(s,id){
 const stints=s.history.flatMap(h=>(h.stats||[]).filter(r=>r[0]===id).map(a=>[h.season,...a.slice(1)]));
 for(const [c,n] of Object.entries(s.stats[id]?.teams||{}))stints.push([s.season,+c,n.no,n.games,n.goals,n.assists]);
 return stints;
}
export function dossier(s,id,who){
 const p=s.world.people[id],stints=totals(s,id),a=s.world.contracts[id];
 const total=stints.reduce((v,r)=>v.map((x,i)=>x+r[3+i]),[0,0,0]);
 const available=s.listed.includes(id)||s.prospects.includes(id)||s.world.free.includes(id)&&!s.signed.includes(id);
 const team=a?.club;
 const facts=p&&a?who(s,p)+character(s,p)+'<p>'+(CLUBS[team]||'暂无一队合同')+' · '+esc(p.foot)+' · '+(team!=null?'合同至第 '+a.until+' 季 · 周薪 '+money(a.wageK):'等待签约')+'</p>'+
  '<div class="diffs">'+skills.map((x,i)=>'<div><small>'+x+'</small><b>'+p.attributes[i]+'</b></div>').join('')+'</div>':
  '<h2>'+nameOf(s,id)+'</h2><p>'+(s.world.alumni[id]?.retired?'第 '+s.world.alumni[id].retired+' 季退役':'已离开本联赛')+'</p>';
 const history=[...s.news.map(e=>[s.season,e]),...s.history.slice().reverse().flatMap(h=>(h.news||[]).map(e=>[h.season,e]))]
  .filter(([,e])=>e.uid===id).slice(0,10);
 const trail=history.length?'<details><summary>近期经历 · '+history.length+' 条</summary>'+history.map(([y,e])=>'<article><small>第 '+y+' 季 · '+esc(CLUBS[e.c])+' · '+esc(e.what)+'</small><p>'+esc(e.detail)+'</p></article>').join('')+'</details>':'';
 const move=available?btn('compare/'+id,'查看交易条件','primary'):team===s.club?btn('profile/'+(club(s).shirts.indexOf(id)+1),'进入球队档案','primary'):'';
 return '<div class="line"><small>球员履历　/　联赛与杯赛</small>'+btn('close','关闭 ×')+'</div>'+facts+
 '<p>累计 '+total[0]+' 场 · '+total[1]+' 球 · '+total[2]+' 助攻</p>'+
 (stints.length?grid(['季','球队','出场','进球','助攻'],stints.reverse().map(([year,c,no,g,b,as])=>row([year,CLUBS[c],g,b,as],c===s.club))):'<p>暂无出场记录</p>')+
 trail+'<div class="actions">'+move+'</div>';
}
export function clubReport(s,c){
 if(c<0)return '';
 const squad=roster(s,c),t=club(s,c),boss=s.world.people[t.boss],r=table(s).find(r=>r.club===c);
 const titles=s.history.filter(h=>h.league===c).length,cups=s.history.filter(h=>h.cup===c).length;
 const games=s.weeks.flatMap(w=>w.games).filter(g=>g.result&&[g.home,g.away].includes(c));
 const next=s.weeks.flatMap(w=>w.games).find(g=>!g.result&&g.away!==null&&[g.home,g.away].includes(c));
 return card(t.name+' · 球队档案','<p>'+culture(c)[0]+' · 声望 '+t.reputation+' · '+culture(c)[1]+'</p><p>主教练 '+esc(boss.name)+' · 本季 '+r.pts+' 分 · 历届联赛冠军 '+titles+' 次 · 历届杯赛冠军 '+cups+' 次</p>'+
 (next?'<p>下场　'+CLUBS[next.home]+' 对 '+CLUBS[next.away]+'</p>':'')+
 '<details open><summary>注册名单 · 23 人</summary>'+grid(['球员','位置','岁','评分','场','球','助'],squad.map(p=>{
  const n=s.stats[p.id]?.teams[c];return row([reportLink(s,p.id),grades[group(p)],years(s,p),rating(p),n?.games||0,n?.goals||0,n?.assists||0],s.listed.includes(p.id));
 }))+'<p>高亮表示在交换名单内。点击姓名可查看球队变动和历年数据。</p></details>'+
 (games.length?'<details><summary>本季全部战绩</summary>'+games.reverse().map(g=>'<p>'+CLUBS[g.home]+'　'+g.result.home+' – '+g.result.away+'　'+CLUBS[g.away]+'</p>').join('')+'</details>':''),mark(c,'sm'));
}
export function race(s){
 const rows=table(s);
 const past=rows[0].played;
 if(!past)return '';
 const current=rows.findIndex(a=>a.club===s.club);
 const matches=s.weeks.filter(w=>w.kind==='league'&&w.games.every(f=>f.result));
 const ranks=matches.map((w,i)=>table({weeks:matches.slice(0,i+1)}).findIndex(r=>r.club===s.club)+1);
 const live=s.weeks.flatMap(w=>w.games).filter(f=>f.result&&[f.home,f.away].includes(s.club));
 const recent=live.slice(-5).map(f=>{
  const d=(f.home===s.club?1:-1)*(f.result.home-f.result.away);
  return '<span class="form f'+Math.sign(d)+'">'+(d>0?'胜':d===0?'平':'负')+'</span>';
 }).join('');
 const target=club(s).target,line=rows[target-1],me=rows[current];
 const next=rows[current-1],safe=rows[target];
 const gap=me.pts<line.pts?'距目标差 '+(line.pts-me.pts)+' 分':current>=target?'同分，前 '+target+' 仍需争取':safe?'高出目标线外 '+(me.pts-safe.pts)+' 分':'';
 const caption=next?'与第 '+current+' 名'+CLUBS[next.club]+' 相差 '+(next.pts-me.pts)+' 分':'领先第二名 '+(me.pts-rows[1].pts)+' 分';
 return card('联赛走势','<p>'+caption+'。'+gap+'。</p>'+
 (ranks.length?'<div class="race" aria-label="各轮排名">'+ranks.map((n,i)=>'<div title="第 '+(i+1)+' 轮 · 第 '+n+' 名" style="height:'+(118-9*n)+'px" class="'+(n<=target?'made':'')+'">'+n+'</div>').join('')+'</div><small>每列代表一轮，数字为排名，亮色表示达到目标。</small>':'')+'<p>近五场常规时间　'+recent+'</p>',btn('go/league','积分榜','link'));
}

// Offer one explicit lineup change. Never auto-select on behalf of the manager.
export function placeOptions(s,uid){
 const t=club(s),n=t.shirts.indexOf(uid)+1,p=s.world.people[uid],starts=s.plan.starters;
 if(!n||!pending(s,uid))return {reason:'已结束'};
 const next=s.weeks.find(w=>mine(s,w));
 if(next&&ban(s,next.kind,s.club,n))return {reason:'下一场已排定比赛停赛'};
 if(starts.includes(n))return {reason:'已列入首发计划'};
 const choices=starts.filter(k=>k!==1&&k!==16).map(k=>[k,s.world.people[t.shirts[k-1]]]).sort(([,a],[,b])=>
  Number(group(b)===group(p))-Number(group(a)===group(p))||rating(a)-rating(b));
 return {n,choices};
}
export function giveStart(s,uid,shirt){
 const {n,choices}=placeOptions(s,uid);
 if(!choices?.some(([k])=>k===shirt))return false;
 if(n>16)return exchange(s,s.club,n,s.club,shirt);
 const i=s.plan.starters.indexOf(shirt);
 s.plan.starters[i]=n;return true;
}
export function promiseAction(s,q){
 if(q.done)return '';
 const {n,choices,reason}=placeOptions(s,q.uid);
 if(reason)return '<p>'+reason+'</p>';
 return '<label class="promise-pick">替下<select id="promise-'+q.uid+'">'+choices.map(([k,p])=>'<option value="'+k+'">'+k+' · '+esc(p.name)+' · '+esc(p.primaryPos)+'</option>').join('')+'</select>'+btn('give/'+q.uid,'安排首发')+'</label><small>'+(n>16?'储备队员会与选定首发交换号码。':'被替下的球员进入替补席。')+'首发计划保留至下次调整。</small>';
}
