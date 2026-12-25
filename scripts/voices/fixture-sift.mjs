// Standalone post-processor. No changes to game state or match results.
const apps=(f,id)=>f.us.find(r=>r[0]===id);
const canPlay=(f,id)=>!f.unavailable.includes(id);
const sum=(xs,fn)=>xs.reduce((v,x)=>v+fn(x),0);
const goals=(fs,id)=>sum(fs,f=>apps(f,id)?.[1]||0);
const names=(t,id)=>t.people[id].name;
const score=f=>f.gf+'比'+f.ga;
function stories(seasons){
 const raw=[],last=new Map(),former=new Map(),knockouts=new Map(),against=new Map();
 for(const t of seasons){
   const {seed,year,players,people,fixtures}=t;
   const before=[];
   for(const f of fixtures){
     const add=(key,ids,priority,text,evidence)=>raw.push({seed,year,d:f.d,key,ids,priority,text,evidence:[...evidence,year+'/'+f.id]});
     const line=t.club+' '+score(f)+' '+f.op+'。';
     // Former player on the other side: no inference from names or shirt numbers.
     for(const [id,g,a] of f.other){
       const x=former.get(id);
       if(!x||players.includes(id)||!(g+a))continue;
       const past='第'+x.year+'季，'+x.name+'为我们出场'+x.n+'次，进了'+x.goals+'球。';
       const now=g?'这次他替'+f.op+'进了'+g+'球。':'这次他给'+f.op+'送出了'+a+'次助攻。';
       const previous=against.get(id);
       const equal=g>=x.goals&&x.goals>0&&x.n>=10&&g>=2;
       const echo=previous&&previous.year===year&&previous.op===f.op&&previous.a&&g;
       const extra=echo?'本赛季'+previous.round+'，他对我们送出'+previous.a+'次助攻。':'';
       const voice=equal&&g===x.goals?'助教：“他今天倒是把一年的活儿干完了。”':'';
       if(equal||echo){
         add('formerFollow',[id],10,past+extra+now+line+voice,['season-'+x.year,...(echo?[previous.year+'/'+previous.id]:[])]);
       }else add('former',[id],9,past+now+line,['season-'+x.year]);
       against.set(id,{year,op:f.op,a,id:f.id,round:f.kind==='cup'?['杯赛资格赛','杯赛八强','杯赛半决赛','杯赛决赛'][f.r]:'联赛第'+f.r+'轮'});
     }
     if(f.kind==='cup'){
       const k=knockouts.get(f.op),win=f.gf>f.ga||(f.gf===f.ga&&f.pen);
       if(k&&k.year<year&&win)add('cup',[],7,'第'+k.year+'季，'+f.op+'把我们淘汰出杯赛。这次'+(f.gf===f.ga?'又碰上他们，踢到点球大战，我们晋级了。':'我们以'+score(f)+'淘汰了他们。'),[k.id]);
       if(!win)knockouts.set(f.op,{year,id:f.id});else knockouts.delete(f.op);
     }
     const prior=before.filter(z=>z.op===f.op&&z.kind==='league').at(-1);
     const scorers=f.us.filter(r=>r[1]>0);
     for(const [id,g] of scorers){
       const p=names(t,id),ready=before.filter(z=>canPlay(z,id)),tail=ready.slice(-4);
       if(tail.length===4&&tail.every(z=>!apps(z,id))){
         const missing=players.find(b=>people[b].pos===people[id].pos&&tail.every(z=>apps(z,b))&&!apps(f,b)&&!canPlay(f,b));
         if(missing)add('gap',[id,missing],8,p+'之前有资格上的四场都没踢。那四场，'+names(t,missing)+'场场都上。今天'+names(t,missing)+'没法上，'+p+'进了'+g+'球。'+line,tail.map(z=>z.id));
       }
       if(prior&&f.kind==='league'){
         const n=apps(prior,id)?.[1]||0;
         if(n&&f.gf===g&&prior.gf===n&&f.gf+prior.gf>=3)
           add('nemesis',[id],6,'这个赛季联赛两次碰到'+f.op+'，我们一共进了'+(n+g)+'球。翻开两张比赛记录，我方进球栏里只有一个名字，'+p+'。',[prior.id]);
         if(!apps(prior,id)&&canPlay(prior,id)&&prior.gf===0&&prior.ga>0&&f.gf>f.ga&&f.gf-g<=f.ga)
           add('return',[id],6,'上次联赛对'+f.op+'，'+p+'没上，我们'+score(prior)+'输了。今天'+score(f)+'赢了，'+p+'进了'+g+'球。',[prior.id]);
       }
       const played=before.filter(z=>apps(z,id)),lastSix=played.slice(-6);
       if(lastSix.length===6&&!goals(lastSix,id)&&g>=2&&f.gf>f.ga&&f.gf-g<=f.ga&&people[id].pos===3)
         add('burst',[id],5,p+'前六次上场一球没进。今天打'+f.op+'，一场进了'+g+'个。'+line,lastSix.map(z=>z.id));
       if(g===1&&f.gf===1&&scorers.length===1){
         const helper=sum(f.us,r=>r[2])===1&&f.us.find(r=>r[2]===1&&r[0]!==id);
         if(helper){
           const b=helper[0],previous=before.filter(z=>z.gf===1&&sum(z.us,r=>r[2])===1&&apps(z,b)?.[1]===1&&apps(z,id)?.[2]===1).at(-1);
           if(previous&&previous.op!==f.op&&previous.ga===0&&f.ga===0)
             add('swap',[id,b],8,'之前1比0赢'+previous.op+'，'+p+'传，'+names(t,b)+'进。今天1比0赢'+f.op+'，两人换了个活儿。',[previous.id]);
         }
       }
     }
     before.push(f);
   }
   for(const id of players){
     const n=fixtures.filter(f=>apps(f,id)).length;
     against.delete(id);former.delete(id);if(n)former.set(id,{year,name:names(t,id),n,goals:goals(fixtures,id)});
   }
 }
 const picked=[];
 for(const item of raw.slice().sort((a,b)=>a.year-b.year||a.d-b.d||b.priority-a.priority)){
   if((last.get(item.key)??-10)+(item.key==='burst'?4:2)>=item.year)continue;
   if(picked.some(x=>x.year===item.year&&(x.d===item.d||item.key!=='formerFollow'&&x.ids.some(id=>item.ids.includes(id)))))continue;
   picked.push(item);last.set(item.key,item.year);
 }
 return {raw,picked};
}
// A thin alternative to scheduling a scripted complaint.
// Read one season in date order. First independent ask per player. Compare policies
// on a frozen fixture stream, with no peeking at outcomes and a shared player roll.
function coin(...tokens){
 let n=2166136261;
 for(const c of tokens.join('|'))n=Math.imul(n^c.charCodeAt(0),16777619);
 n=Math.imul(n^(n>>>16),0x7feb352d);
 n=Math.imul(n^(n>>>15),0x846ca68b);
 return ((n^(n>>>16))>>>0)/4294967296;
}
const tie=(t,a,b)=>t.ties.find(([x,y])=>x===a&&y===b||y===a&&x===b)?.[2]||0;
const requests=t=>{
 const {year,players,seed,fixtures,people}=t,out=[],history=new Map(),asked=new Set();
 const pending=new Map();
 for(const f of fixtures){
   for(const id of players){
     if(!canPlay(f,id))continue;
     const play=!!apps(f,id),h=history.get(id)||[];
     h.push(play);history.set(id,h);
     const q=pending.get(id);
     if(q){
       q.checks.push({id:f.id,d:f.d,op:f.op,play});
       if(q.checks.length===4)pending.delete(id);
     }
   }
   const willing=[];
   for(const id of players){
     if(asked.has(id)||pending.has(id))continue;
     const h=history.get(id)||[],p=people[id],n=h.slice(-5).filter(Boolean).length;
     if(!canPlay(f,id)||p.pos===0||h.length<5||n>1||h.at(-1)||h.at(-2))continue;
     const b=players.find(b=>people[b].pos===p.pos&&apps(f,b)&&history.get(b)?.slice(-5).filter(Boolean).length>=4);
     if(!b)continue;
     const urge=(n?0.32:0.56)+.07*p.direct+.05*p.firm+.03*tie(t,id,t.boss);
     if(coin(seed,year,id,f.id,'ask')>=urge)continue;
     willing.push({id,b,n,urge});
   }
   // One new discussion at a time. Do not open a promise with fewer than
   // two scheduled league matches remaining. Do not count hypothetical cup ties.
   if(pending.size||beforeEnd(t,f)<2||!willing.length)continue;
   const q=willing.sort((a,b)=>b.urge-a.urge)[0];
   q.seed=seed;q.year=year;q.d=f.d;q.fixture=f.id;q.checks=[];q.name=names(t,q.id);
   q.peer=names(t,q.b);q.pos=people[q.id].pos;
   asked.add(q.id);pending.set(q.id,q);out.push(q);
 }
 return out;
};
function beforeEnd(t,f){return t.fixtures.filter(x=>x.kind==='league'&&x.d>f.d).length}
function evaluate(t,q,deadline){
 const {seed,year,id,b,fixture,checks}=q,p=t.people[id],peer=t.people[b];
 const made=deadline>0,first=checks.findIndex(x=>x.play);
 const state=!made?'open':first>=0&&first<deadline?'kept':checks.length<deadline?'waiting':'missed';
 // Only assess a second request after four actual opportunities.
 if(checks.length<4)return {state,action:'pending'};
 const n=checks.filter(x=>x.play).length;
 const luck=coin(seed,year,fixture,id,'respond');
 const trust=tie(t,id,t.boss),publicity=p.direct;
 const risk=(n===0?.45:n===1?.18:.02)+.06*p.firm+.04*publicity-.06*trust+
   (state==='missed'?.25:state==='kept'?-.12:0);
 // Current use matters more than a late debut. Two appearances across four eligible fixtures settle it.
 if(n>=2)return {state,action:'settled'};
 if(luck<risk)return {state,action:'seekMove',considering:id};
 if(checks.at(-1).play)return {state,action:'wait'};
 const activity=.50+.09*p.direct+.05*p.firm+.04*p.care;
 if(coin(seed,year,fixture,id,'initiative')>=activity)return {state,action:'wait'};
 if(state==='missed'||trust<0){
    const accepts=coin(seed,year,fixture,b,id,'peer')<.52+.12*tie(t,id,b)+.10*peer.care-.06*peer.firm;
    return {state,action:accepts?'jointSession':'soloSession',asked:b,accepted:accepts,participants:accepts?[id,b]:[id]};
 }
 return {state,action:'askCoach',askCoach:true};
}
function trials(t){
 return requests(t).map(q=>({...q,club:t.club,answers:[0,1,2].map(d=>evaluate(t,q,d))}));
}

// Stage 2: wanting out is private. Only contact the board if a further
// two eligible fixtures pass without a recall. Keep the manager's XI untouched.
function later(t,q,a){
 if(a.action!=='seekMove')return {next:a.action};
 const tail=t.fixtures.filter(f=>f.d>q.checks[3].d&&canPlay(f,q.id)).slice(0,2);
 const recall=tail.find(f=>apps(f,q.id));
 if(recall)return {next:'recalled',fixture:recall.id,op:recall.op};
 if(tail.length<2)return {next:'undecided'};
 return {next:'notifyBoard',fixture:tail[1].id,op:tail[1].op};
}
const labels={
 settled:'四场里至少踢了两场。他没再提这件事。',
 wait:'他决定再等等。',
 askCoach:'他又来找教练，想当面谈谈自己在队里的位置。',
 jointSession:'他去找了竞争同一位置的队友。对方答应一起加练。',
 soloSession:'他找同位置的队友加练，没约成，改为自己练。',
 pending:'赛季结束，未满四场，不推断后续。'
};
function explain(t,q,a){
 const d=later(t,q,a);
 const msg=d.next==='notifyBoard'?'他有了离队的念头。又等了两场都没踢，才向董事会申请转会。':
 d.next==='recalled'?'他动过转会的念头。后来对'+d.op+'时上了场，暂时没递申请。':
 d.next==='undecided'?'他考虑离队。赛季结束，后续尚未确定。':
 a.asked?q.name+'约'+q.peer+'一起加练。'+(a.accepted?q.peer+'答应了。':q.peer+'没答应，'+q.name+'自己练了。'):labels[a.action];
 return {...d,state:a.state,action:a.action,msg};
}
const tally=(xs,k)=>xs.reduce((a,x)=>{const y=k(x);a[y]=(a[y]||0)+1;return a},{});
function audit(frames){
 const worlds=new Map(),pairs=[],heads=[],raw=[],v=(yes,msg)=>{if(!yes)throw Error(msg)};
 let matches=0;
 for(const t of frames){
   const group=worlds.get(t.seed)||[];group.push(t);worlds.set(t.seed,group);
   matches+=t.fixtures.length;
   v(t.fixtures.every((f,i)=>!i||f.d>t.fixtures[i-1].d),'dates');
   v(t.fixtures.every(f=>f.us.every(([id])=>canPlay(f,id)&&t.players.includes(id))),'eligibility');
   for(const q of trials(t)){
     const x=q.checks.map(f=>+f.play);
     v(new Set(q.checks.map(f=>f.id)).size===x.length,'unique');
     if(x.length>=2){
       v((q.answers[1].state==='kept')===!!x[0],'next');
       v((q.answers[2].state==='kept')===!!(x[0]||x[1]),'two');
       if(x[0]||!x[1])v(q.answers[1].action===q.answers[2].action,'unrelated divergence');
     }
     const details=q.answers.map(a=>explain(t,q,a));
     pairs.push({...q,details,record:x.join(''),diff:details[1].next!==details[2].next});
   }
 }
 for(const group of worlds.values()){
   v(group.length===10&&group.every((t,i)=>t.year===i+1),'ten seasons');
   const o=stories(group);heads.push(...o.picked);raw.push(...o.raw);
 }
 const done=pairs.filter(q=>q.checks.length===4),late=done.filter(q=>q.record.startsWith('01'));
 const summary={
   saves:worlds.size,seasons:frames.length,matches,raw:raw.length,shown:heads.length,
   seasonsShown:new Set(heads.map(x=>x.seed+'/'+x.year)).size,
   byTopic:tally(heads,x=>x.key),asks:pairs.length,complete:done.length,
   delayed:late.length,changed:done.filter(x=>x.diff).length,changedDelayed:late.filter(x=>x.diff).length,
   policy:['no guarantee','next','within two'].map((name,i)=>({name,initial:tally(done,x=>x.details[i].action),later:tally(done,x=>x.details[i].next)}))
 };
 return {summary,heads,pairs};
}
import fs from 'node:fs';
import path from 'node:path';
const dir=process.argv[2]||'facts';
const files=fs.readdirSync(dir).filter(f=>/^\d+\.jsonl$/.test(f)).sort();
if(files.length!==16)throw Error('Missing observations');
const batches=[files.slice(0,4),files.slice(4,12),files.slice(12)];
const esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const title=['探索用的四个存档','第二组八个存档','规则确定后的四个新存档'];
let html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>一次承诺的后果</title><style>body{max-width:850px;margin:auto;background:#f2f4f2;color:#18332d;font:16px/1.65 system-ui;padding:24px}section,article{background:white;padding:18px;margin:15px 0;border-radius:12px}small{color:#55756a}summary{cursor:pointer;font-weight:650;padding:7px 0}details[open]>summary{color:#006f58}p{margin:6px 0}h1,h2{line-height:1.3}b{color:#9d471f}nav a{margin-right:16px;color:#005d45}</style><h1>同样的出场表，教练怎么答应的？</h1><p>离线实验 · 下方三条线固定赛果、出场、性格和随机数。选择一项查看推演。决定不写回游戏。赛果来自样本重放，人物行为由实验规则生成，调侃是按条件编写的台词。</p><nav><a href="#demo">先看一例</a><a href="#set2">新存档</a><a href="#all">全部对照</a></nav>';
const labels2=['不保证出场','答应下一场上','答应两场内至少上一次'];
function card(q){
 return '<article><small>'+q.seed+' · 第 '+q.year+' 季 · '+esc(q.club)+'</small><h3>'+esc(q.name)+'最近五次有资格上的比赛，踢了 '+q.n+' 场</h3><p>同位置的'+esc(q.peer)+'最近五次机会至少上了四场。'+esc(q.name)+'来问下次什么时候能上。</p><p>之后有资格上场的比赛（最多四场）</p><p>'+q.checks.map(c=>esc(c.op)+(c.play?'（上）':'（没上）')).join(' · ')+'</p>'+q.details.map((r,i)=>'<details><summary>'+labels2[i]+'</summary><b>'+({missed:'失约',kept:'兑现',open:'没有承诺',waiting:'未到期'})[r.state]+'</b>　'+esc(r.msg)+'</details>').join('')+'</article>';
}
const full=[];let allCards='';
for(const [i,batch] of batches.entries()){
 if(!batch.length)continue;
 const frames=batch.flatMap(f=>fs.readFileSync(path.join(dir,f),'utf8').trim().split('\n').map(line=>JSON.parse(line)));
 const snapshot=JSON.stringify(frames),data=audit(frames);
 if(JSON.stringify(frames)!==snapshot||JSON.stringify(data)!==JSON.stringify(audit(frames)))throw Error('mutation or non-repeatability');
 full.push(data);const z=data.summary;
 console.log('SUMMARY',JSON.stringify(z));
 console.log('SAMPLE',JSON.stringify([data.heads.find(x=>x.key==='formerFollow')||data.heads[0],data.pairs.find(q=>q.diff&&q.details[1].next==='notifyBoard')||data.pairs.find(q=>q.diff)]));
 html+='<section id="set'+i+'"><h2>'+title[i]+'</h2><p>'+z.seasons+' 季中有 '+z.seasonsShown+' 季筛出了片段，共 '+z.shown+' 条。完成四场观察 '+z.complete+' 次，其中 '+z.delayed+' 人次第二场才上。切换承诺期限后有 '+z.changed+' 人次走向不同。</p><details><summary>浏览所有入选片段</summary>'+data.heads.map(o=>'<p><small>'+o.seed+' · 第'+o.year+'季 · 第'+o.d+'天</small><br>'+esc(o.text)+'</p>').join('')+'</details><details><summary>只看行为发生变化的对照</summary>'+data.pairs.filter(q=>q.diff).map(card).join('')+'</details></section>';
 allCards+='<details><summary>'+title[i]+'</summary>'+data.pairs.map(card).join('')+'</details>';
}
const demo=full.flatMap(d=>d.pairs).find(x=>x.diff&&x.details[1].next==='notifyBoard'&&x.details[2].next==='askCoach');
if(demo)html=html.replace('</nav>','</nav><div id="demo">'+card(demo)+'</div>');
fs.writeFileSync('compare.html',html+'<section id="all"><h2>全部对照，含无变化和未满四场的记录</h2>'+allCards+'</section></html>');
fs.writeFileSync('experiment.json',JSON.stringify(full,null,2));
