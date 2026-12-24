import {levels,styles,minute,profile} from './policy.js';
import {PLAYER_DATA} from '../data/player-data.js';
const orders={attack:'高位压迫',wing:'边路进攻',defend:'低位固守',possession:'控球渗透',counter:'防守反击'};
const lanes={left:'左路',right:'右路',center:'中路',balanced:'平衡'};
export function mountCoach(game){
 const button=document.querySelector('#coach-report'),dialog=document.createElement('dialog');
 dialog.id='staff-review';
 dialog.innerHTML=`<style>
 #staff-review{width:min(600px,92vw);padding:0;border:1px solid #48695d;border-radius:14px;background:#102721;color:#f0f7ee;font:16px/1.6 system-ui;max-height:85vh}
 #staff-review::backdrop{background:#081812a8}#staff-review header,#staff-review section{padding:18px 24px}
 #staff-review header{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #38544a}
 #staff-review h2{font-size:21px;margin:0}#staff-review p{color:#b4d2c6;margin:8px 0}#staff-review b{color:#ffe09b}
 #staff-review select,#staff-review button{background:#244139;border:1px solid #638578;border-radius:7px;color:white;padding:8px 12px;font:inherit}
 #staff-review label{display:inline-grid;margin:10px 22px 10px 0;gap:6px}
 #staff-review article{display:grid;grid-template-columns:62px 1fr;padding:11px 0;border-bottom:1px solid #345047}
 </style><header><h2>对手教练</h2><button type="button">返回比赛</button></header><section></section>`;
 document.body.append(dialog);
 const body=dialog.querySelector('section');
 dialog.querySelector('button').onclick=()=>dialog.close();
 const line=(tag,value)=>{const el=document.createElement(tag);el.textContent=value;body.append(el);return el};
 button.onclick=()=>{
  const s=game.state,p=s.aiTacticalPlan;
  body.replaceChildren();
  const trial=s.phase==='setup'&&!new URLSearchParams(location.search).has('fixture');
  if(!p){
   const c=s.coachProfiles?.[1]||profile();
   if(trial){
    line('b','友谊赛 · 选择对手');
    const select=(title,key,values)=>{
     const label=line('label',title),el=document.createElement('select');
     values.forEach((value,i)=>el.add(new Option(value,i)));
     el.value=c[key];label.append(el);
     el.onchange=()=>{c[key]=Number(el.value);s.coachProfiles=[null,c]};
    };
    select('执教能力','level',levels);select('惯用风格','style',styles);
    line('p','开球后可在这里查看对手已经做过的调整。等级影响教练的观察和选择，球员能力保持不变。');
   }else line('b',levels[c.level]+'教练 · '+styles[c.style]+'风格');
  }else{
   line('b',p.label+'　'+PLAYER_DATA.formations[p.formation].name+'　'+orders[s.coachOrders[1]]+' · '+lanes[s.focusLane[1]]);
   line('p','本场复盘 '+p.reviews+' 次　换人 '+p.subs.length+' 人　调整打法 '+p.changes+' 次');
   if(p.lineup){
    line('p','首发号码　'+p.lineup.starters.join(' · '));
    line('p','开场替补　'+(p.lineup.bench.join(' · ')||'无'));
   }
   const events=[
    ...(p.lineup?.changes||[]).map(c=>[1,c.in+' 号首发，'+c.out+' 号替补　'+c.reason]),
    ...p.notes.filter(n=>n.round===1||n.reason==='中场'&&!p.history.some(h=>h.round===n.round)).map(n=>[n.round,orders[n.order]+' · '+lanes[n.lane]+'　'+n.why]),
    ...p.history.map(h=>[h.round,orders[h.after.order]+' · '+lanes[h.after.lane]+'　'+h.reason]),
    ...p.formations.map(f=>[f.round,'阵型调整为 '+PLAYER_DATA.formations[f.index].name+(f.reason?'　'+f.reason:'')]),
    ...p.subs.map(q=>[q.round,q.in+' 号换下 '+q.out+' 号　'+q.reason+(q.target?'，主攻'+lanes[q.lane]+'，对位 '+q.target+' 号':'')])
   ].sort((a,b)=>b[0]-a[0]);
   for(const [r,what] of events){
    const item=line('article',''),at=document.createElement('b'),msg=document.createElement('span');
    at.textContent=r===1?'开局':Math.round(minute(r))+'′';msg.textContent=what;item.append(at,msg);
   }
  }
  dialog.showModal();
 };
}
