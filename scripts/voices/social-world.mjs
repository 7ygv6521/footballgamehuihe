// V6.7 lab only. Timeline consumes completed results one day at a time.
// Fixtures never enter a decision with scores before their date.
function hash(s) {
 let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);
 h^=h>>>16;h=Math.imul(h,0x7feb352d);h^=h>>>15;h=Math.imul(h,0x846ca68b);h^=h>>>16;
 return (h>>>0)/4294967296;
}
const cap=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
const key=(a,b)=>[a,b].sort().join('/');
const top=(xs,score)=>xs.reduce((a,b)=>a==null||score(b)>score(a)?b:a,null);
const assets=[
 [/手冲咖啡|茶艺/,'饮品摊','饮品','杯','出杯','一杯'],
 [/摄影|漫画|油画|速写|素描|国画|水彩|沙画|绘本创作/,'画摊','肖像','张','画完','一张'],
 [/木雕|模型|拼豆|软陶|粘土|陶艺|乐高|剪纸|折纸|竹编|皮具|青花|拼布|旧衣|书籍装帧|插花|麦秆画/,'手作摊','纪念品','件','做好','一件'],
 [/魔术|相声|脱口秀|快板|口技|喜剧|木偶戏|皮影戏|纸牌戏法|配音|诗歌朗诵/,'小剧场','演出票','张','交付','一张'],
 [/弹唱|编曲|吉他|乐|口琴|笛/,'小舞台','入场券','张','交付','一张'],
 [/棋|足球|飞镖|数独|谜语|拼图|心算|珠算/,'擂台','挑战券','张','交付','一张']
];
const categories=h=>assets.findIndex(([test])=>test.test(h));
function season(f,mem={},settings={}){
 const {year:y,seed,players,people,aid,fan,chair,boss}=f;
 const P=i=>people[i],N=i=>P(i).name,shirt=i=>players.includes(i);
 const R=k=>hash([seed,y,settings.world||0,k].join('|'));
 const yes=(k,p)=>R(k)<cap(p,.02,.98);
 const names=i=>i===fan?'球迷会代表'+N(i):i===chair?'董事长'+N(i):i===aid?'助教'+N(i):N(i);
 const history=mem.history??={},previous=id=>y-(history[id]??-30);
 const ties=Object.fromEntries(f.ties.map(([a,b,v])=>[key(a,b),v]));
 // Carry social consequences forward for retained members; do not overwrite the reference game.
 const links=mem.links??={};
 const relation=(a,b)=>links[key(a,b)]??ties[key(a,b)]??0;
 const favors=mem.favors??=[];mem.partners??=[];
 const favor=(a,b)=>favors.find(t=>t.owes===a&&t.to===b&&!t.paid);
 const log=[],events=[],choices=[],queue=[];
 const active=[],standings={},owned=[],resolved=new Set();
 let d=0,streak=0,losses=0,launches=0,muted=0;
 for(const a of players)standings[a]={g:0,apps:0,miss:0};
 const know=(c,...people)=>{for(const a of people)if(!c.knows.includes(a))c.knows.push(a)};
 function fact(c,tag,text,...who){
  know(c,...who);
  const v={d,id:c.id,tag,text,who:who.map(names)};log.push(v);return v;
 }
 function change(c,a,b,delta,why){
  if(a===b)throw Error('self bond');
  const was=relation(a,b),now=cap(was+delta,-2,2);
  if(now!==was){links[key(a,b)]=now;fact(c,'relation',N(a)+'和'+N(b)+'的关系从'+was+'变为'+now+'。'+why,a,b)}
 }
 function help(c,a,b,what){
  // a just helped b. Settle one existing obligation before creating a new one.
  const due=favor(a,b);
  if(due){due.paid=true;fact(c,'settled','第'+due.year+'季'+due.what+'，'+N(b)+'帮过'+N(a)+'。这次两个人说好两清了。',a,b)}
  else if(!favor(b,a)){
   favors.push({year:y,day:d,owes:b,to:a,what});
   fact(c,'favor',N(b)+'欠'+N(a)+'一次人情。',a,b);
  }
  change(c,a,b,1,'主动帮忙。');
 }
 function tell(c,a,text,level='brief'){
  if(!c.knows.includes(a))throw Error('uninformed reporter '+c.id);
  if(level==='brief'&&(events.filter(v=>v.level==='brief').length>=5||events.some(v=>v.d===d))){muted++;return}
  know(c,boss);
  const rec={d,id:c.id,from:names(a),text,level};
  events.push(rec);
  c.first??=text;c.last=text;
 }
 function start(type,id,ids){
  const c={type,id,day:d,knows:[...ids],notes:[]};active.push(c);return c;
 }
 function finish(c,from,msg){
  if(c.closed!=null)throw Error('double close');
  c.closed=d;fact(c,'end',msg,from);
  if(c.type==='shop'&&c.public&&c.visits>0){
   mem.partners.push({a:c.a,b:c.b,year:y,day:d,id:c.id,place:c.place,public:true,kind:c.kind,split:!!c.reason});
  }
  if(c.knows.includes(boss))tell(c,from,msg,c.asked||c.promise?'result':'brief');
 }
 function later(c,delay,fn){queue.push({c,d:d+delay,fn})}
 function ask(c,from,tag,body,opts,fn,due=false){
  if(!c.knows.includes(from))throw Error('unknown reporter');
  if(!due&&choices.length+active.filter(t=>t.resume||t.pending).length>=3)return false;
  if(!due&&active.some(t=>t.pending||t.promised&&!t.kept&&Math.abs(t.promised-d)<4))return false;
  if(!due&&choices.some(o=>d-o.d<4))return false;
  if(!due&&f.busy.includes(d)&&!c.shifted&&d<112&&!f.fixtures.some(fx=>fx.d===d+1)&&(!c.deadline||d+1<c.deadline)){c.shifted=true;c.pending=true;later(c,1,()=>{c.pending=false;if(!ask(c,from,tag,body,opts,fn))throw Error('lost request '+c.id)});return true}
  const id=c.id+'/'+tag;
  if(resolved.has(id))throw Error('repeat decision');
  const index=settings.swap?.[id]??Math.floor(R('coach'+id)*opts.length);
  const recall=c.last||'';
  const record={id,d,from:names(from),opts,index,tag,recall,body,due};
  choices.push(record);resolved.add(id);c.asked=true;
  tell(c,from,body,'choice');events.at(-1).choice=record;
  fact(c,'policy',opts[index],boss,from);fn(index);return true;
 }
 function volunteer(c,a,b,job){
  const options=players.filter(i=>i!==a&&i!==b&&!active.some(u=>u!==c&&u.closed==null&&[u.a,u.b,u.helper].includes(i)));
  const z=top(options,i=>R(c.id+'ask'+i)+.2*relation(i,a)+.16*P(i).care+(favor(i,a)?.92:0));
  if(!z)return;
  const prior=favor(z,a);
  fact(c,'ask',N(a)+'请'+N(z)+job+'。'+(prior?'第'+prior.year+'季'+prior.what+'时，'+N(a)+'曾经帮过他。':''),a,z);
  if(yes(c.id+'volunteer',.44+.12*P(z).care+.1*relation(a,z)+(prior?.31:0))){c.helper=z;return z}
  fact(c,'refuse',N(z)+'不愿接下这件事。',z,a);
 }
 // Match shirts have a single owner and a single current holder.
 function move(c,to){
  if(c.atShop&&c.holder===c.b){const outlet=active.find(t=>t.id===c.atShop);outlet.exhibitUntil=d-1}
  if(to===c.holder)throw Error('unnecessary handover');
  if(!c.owner||!c.holder)throw Error('missing owner');
  fact(c,'custody',c.item+'从'+names(c.holder)+'交到'+names(to)+'手里。',c.holder,to);
  c.holder=to;
 }
 // The fan delegate can only see posters, public results and accepted invitations.
 // A private argument is never mentioned in a pitch. One partner can veto a booking.
 function outreach(m,score){
  for(const r of mem.partners){
   const {a,b,place,id,year,day,kind}=r;
   if(r.called||!shirt(a)||!shirt(b)||y-year>2||!r.public||y===year&&d-day<25)continue;
   const l=m.us.find(v=>v[0]===a),q=m.us.find(v=>v[0]===b);
   if(!l||!q||m.gf<=m.ga||!(l[1]+q[1]+l[2]+q[2]))continue;
   if(previous('reunion')<3||!yes(id+'outreach'+d,.53+.09*P(fan).direct+.08*P(fan).care))continue;
   r.called=true;history.reunion=y;
   const x=N(a),z=N(b);
   const c=start('booking','back/'+year+'/'+id,[fan,a,b]);
   const lead=l[1]+l[2]>0?a:b;
   const art=kind===4&&categories(P(b).hobby)===4&&!/编曲|鉴赏/.test(P(a).hobby+P(b).hobby);
   const task=art?'给孩子们合奏一首队歌':['给球迷做一场饮品课','给少年队画全家福','和孩子们做一批手工奖牌','在儿童场演一个节目','合办一次音乐会','给孩子们摆个擂台'][kind];
   const prompt=score+'，'+N(lead)+(lead===a?l:q)[1]+'球'+(lead===a?l:q)[2]+'助攻。球迷会代表'+N(fan)+'翻出第'+year+'季的'+place+'海报，请'+x+'和'+z+'一起'+task+'。';
   fact(c,'booking',prompt,fan,a,b);
   const willing=i=>yes(id+'accept/'+i+'/'+d,.65+.16*relation(a,b)+.08*P(i).care+.07*relation(i,fan));
   const left=willing(a),right=willing(b);
   if(left&&right){
    if(relation(a,b)<0)change(c,a,b,1,'两人自愿再合作一次。');
    fact(c,'joint','两个人都同意。',a,b,fan);
    finishBooking(c,prompt+(art?x+'带上'+P(a).hobby+'，'+z+'带上'+P(b).hobby+'。':'两人都来了。')+(r.split&&relation(a,b)<=0?'他们只肯答应这一次，特意要求邀请函各发一份。':r.split?'两人说好，这次只上台，不管账。':'活动结束后，孩子们排队找他们签了名。'));return;
   }
   if(left||right){
    const accept=left?a:b,refuse=left?b:a;
    const line=art?N(refuse)+'：“'+P(refuse).hobby+'我可以借。人就不去了。”':N(refuse)+'让球迷会只在新海报上印'+N(accept)+'的名字。';
    const helper=volunteer(c,accept,refuse,'替他搭把手');
    let outcome=N(accept)+'决定自己去。';
    if(helper){
     const what='帮'+N(accept)+'办球迷日活动';
     help(c,helper,accept,what);outcome=N(accept)+'找了'+N(helper)+'帮忙，活动照办。';
    }
    finishBooking(c,prompt+line+outcome);return;
   }
   finishBooking(c,prompt+'两人分别回绝。球迷会把旧海报重新卷了起来。');
   return;
  }
 }
 function finishBooking(c,msg){
  c.closed=d;fact(c,'end',msg,fan);
  tell(c,fan,msg);
 }

 function matched(m){

  const win=m.gf>m.ga||m.kind==='cup'&&m.gf===m.ga&&m.pen;
  const lost=m.gf<m.ga||m.kind==='cup'&&m.gf===m.ga&&!m.pen;
  streak=win?streak+1:0;losses=lost?losses+1:0;
  const score=f.club+' '+m.gf+'∶'+m.ga+' '+m.op;
  const highlights=[];
  for(const i of players){
   const row=m.us.find(t=>t[0]===i),h=standings[i];if(!row){h.miss++;continue}
   const [,g,as]=row;
   if(g>=2||g&&(!h.g||h.miss>=2)||as>=2||P(i).pos===0&&!m.ga&&win){
    const why=g>=2?'打进'+g+'球':g?'打进赛季首球':as>=2?'送出'+as+'次助攻':'守门零封';
    highlights.push({i,why:g===1&&h.g?'重回阵容并进球':why});
   }
   h.apps++;h.g+=g;h.miss=0;
  }
  for(const c of active.filter(c=>c.closed==null)){
   if(c.type==='shop')trade(c,m,score,win,lost);
   if(c.type==='loan'&&c.promise&&!c.verdict&&m.d>c.pledgeDay)redeem(c,m,score,win);
   if(c.resume===d){
    c.resume=null;
    const pair=[c.a,c.b].map(i=>m.us.find(t=>t[0]===i));
    const report=score+'。'+pair.map((v,j)=>N([c.a,c.b][j])+(v?'出场，'+v[1]+'球'+v[2]+'助攻':'没有出场')).join('。')+'。';
    c.recentGoals=pair[1]?.[1]||0;fact(c,'due',report,boss,aid);later(c,1,()=>mediate(c,report,true));
   }
  }
  if(!settings.noOutreach)outreach(m,score);
  if(!settings.noLoans&&previous('exhibit')>=2&&d>=7&&d<=91&&highlights.length&&owned.length===0&&yes('loan'+d,.22+(win?.09:0))){
   const h=top(highlights,t=>R('item'+d+t.i)+P(t.i).direct*.14+(previous('item'+t.i)>3?.44:0));
   if(!active.some(c=>c.closed==null&&c.a===h.i))loan(h,score);
  }
 }

 // Shared weekend ventures. The same order, payment and capacity rules are
 // used for portraits, a live show, drinks and equipment. We never spend club funds.
 function launch(){
  if(previous('startup')<3)return;
  const pairs=[];
  for(const a of players){
   const kind=categories(P(a).hobby);
   if(kind<0||P(a).hobby==='古典音乐鉴赏'||previous('craft'+kind)<3||previous('founder'+a)<3||active.some(c=>c.closed==null&&[c.a,c.b].includes(a)))continue;
   for(const b of players){
    if(b===a||relation(a,b)<=0||active.some(c=>c.closed==null&&[c.a,c.b].includes(b)))continue;
    const taste=categories(P(b).hobby)===kind?1:0;
    pairs.push({a,b,kind,rank:R('team'+a+b)*2+.27*P(a).aim+.18*P(a).direct+.21*P(b).duty+.25*relation(a,b)+taste});
   }
  }
  const duo=top(pairs,t=>t.rank);
  if(!duo)return;
  const {a,b,kind}=duo,A=P(a),B=P(b),x=N(a),z=N(b);
  if(!yes('launch'+a+b,.67+.06*A.aim+.07*relation(a,b)+.04*B.care))return;
  const [_,place,goods,unit]=assets[kind],id='shop/'+a;
  const c=start('shop',id,[a,b]);
  const capacity=8+Math.floor(R('size')*9);
  Object.assign(c,{a,b,kind,place,goods,unit,cap:capacity,cash:4,spent:0,debt:0,visits:0});
  history.startup=history['craft'+kind]=history['founder'+a]=y;
  launches++;
  const duoLive=kind===4&&categories(B.hobby)===4&&!/鉴赏/.test(A.hobby+B.hobby);
  const detail=duoLive?x+'负责'+A.hobby+'，'+z+'负责'+B.hobby:kind===0?'他负责冲泡':kind===1?'他给球迷做肖像':kind===2?'他带着自己的作品去摆摊':kind===3?'他负责演出':kind===4?'他负责演出':'他坐擂台接受挑战';
  fact(c,'partnership',x+'平时喜欢'+A.hobby+'。他找'+z+'在主场附近合办了一个'+place+'。'+detail+'，'+z+'管账。约好两个人都同意才能追加费用。',a,b);
  c.public=yes(id+'post',.53+.17*A.direct);
  if(c.public){
   know(c,fan);fact(c,'poster',x+'把开张海报发到了球迷群。',a,fan);
   if(yes(id+'invite',.32+.09*relation(a,boss)+.06*A.aim)){
    c.invite=ask(c,a,'invite',x+'：“教练，我和'+z+'合开的'+place+'开张，您能来吗？我负责'+A.hobby+'，他负责'+(duoLive?B.hobby+'。还有一件乐器也归他管，计算器。':'提醒我别把本钱都送出去。')+'”',
    ['以个人身份去捧场，不代表俱乐部','祝他们顺利，不参加宣传'],k=>{
      c.endorsed=k===0;
      if(!k){change(c,a,boss,1,'到场支持。');fact(c,'photo','开张当天有球迷拍下了教练在现场的照片。',fan,a,boss)}
    });
   }
   if(!c.invite)tell(c,fan,'球迷群里出现一张开张海报。'+x+'把自己的爱好“'+A.hobby+'”变成了生意，'+z+'管账。两人的'+place+'每次只能接待'+capacity+'人。');
  }
 }
 function trade(c,m,score,win,lost){
  if(c.paused||c.wait||c.visits>=9||d===c.day)return;
  const {a,b,id,place,goods,unit}=c,x=N(a),z=N(b),A=P(a),B=P(b);
  c.visits++;
  const visitors=cap(Math.floor(5+(c.exhibitUntil>=d?3:0)+R(id+'footfall'+d)*9+Math.min(streak,3)*4-Math.min(losses,3)*3+(c.endorsed?4:0)+(c.public?2:0)),1,36);
  const sold=Math.min(visitors,c.cap);
  const net=sold-Math.ceil(c.cap*.62);
  c.cash+=net;
  fact(c,'trade',score+'。'+place+'来了'+visitors+'人，接待了'+sold+'人。'+(c.exhibitUntil>=d?'当期有三名球迷冲着展品而来。':''),a,b);
  if(c.expanded&&c.secret&&(c.visits>=c.inspect||net<0)){
    c.secret=false;
    fact(c,'discovery',z+'对账时发现了'+x+'私下签的加单收据，上面只有一个人的签名。',b,a);
    change(c,a,b,-1,'擅自动用两人的合伙资金。');
    c.disputed=true;
    if(yes(id+'own',.5+.1*A.duty+.1*relation(a,b))){
      c.personal=true;
      fact(c,'guarantee',x+'向'+z+'保证，以后哪一场因为扩容赔钱，那一场新增的损失他包。',a,b);
      if(yes(id+'confide',.46+.11*B.direct))tell(c,b,z+'：“他没问我就把名额从'+c.old+'加到'+c.cap+'。他说单场亏了，扩容多赔的算他的。教练，您先别找他，我想再信他一回。”');
    }else if(!yes(id+'forgive',.44+.1*B.care+.09*relation(a,b))){
      c.reason='expense';c.debt=c.fee;conflict(c);return;
    }else{c.disputed=false;fact(c,'accept',z+'补签了同意书，以后不许先斩后奏。',b,a)}
  }
  if(c.expanded&&net<0){
    c.loss=Math.max(0,Math.min(-net,Math.ceil(c.cap*.62)-Math.ceil(c.old*.62)));
    if(c.personal&&c.loss>0){
      c.shortfall={sold,cap:c.cap,net,cost:Math.ceil(c.cap*.62),score};c.debt=c.loss;
      if(yes(id+'pay',.52+.13*A.duty+.08*relation(a,b)-.024*c.loss)){
       c.cash+=c.debt;c.debt=0;fact(c,'pay',x+'自掏腰包补齐扩张带来的亏空。',a,b);change(c,a,b,1,'兑现担保。');
       finish(c,b,z+'：“账平了。他把钱补了，收据我留着。下次他说要扩大规模，我就先拿这张出来。”');return;
      }
      c.reason='broken';change(c,a,b,-1,'拒绝兑现担保。');conflict(c);return;
    }
  }
  if(c.cash<0&&!c.secret){
    if(relation(a,b)>0&&yes(id+'cut',.56+.09*B.duty)){
      finish(c,b,z+'：“我俩把'+place+'收了。好在没把朋友也赔进去。”');return;
    }
    c.debt=-c.cash;c.reason='loss';conflict(c);return;
  }
  if(!c.expanded&&c.visits<7&&visitors>c.cap&&d<85){
    const extra=4+Math.floor(R('space'+d)*7);
    const cost=Math.ceil(extra*.65);
    const motive=R('bid'+d)+.11*A.aim+.028*(visitors-c.cap);
    if(c.cash>=cost&&motive>.57){
      const shortcut=!settings.requireConsent&&yes(id+'rush',.38+.10*A.direct-.13*A.duty+.07*A.firm);
      const approved=!shortcut&&yes(id+'approve',.41+.08*relation(a,b)+.045*streak-.08*B.firm);
      if(!approved&&!shortcut){
        fact(c,'decline',z+'不愿加单，维持原来规模。',a,b);return;
      }
      c.secret=shortcut;c.expanded=d;c.fee=cost;c.old=c.cap;c.cap+=extra;c.cash-=cost;c.inspect=c.visits+2;
      fact(c,shortcut?'hiddenOrder':'agreedOrder',x+(shortcut?'没等合伙人同意就':'和'+z+'商量后')+'增加了'+extra+'个名额。收据已经开出，不能退。',...shortcut?[a]:[a,b]);
      if(c.public)tell(c,fan,place+'这次只接待了'+sold+'人，还有'+(visitors-sold)+'个人没排上。'+x+'刚在球迷群里放话，下回再加'+extra+'个名额。');
    }
  }
  if(c.visits===9)closeShop(c);
 }
 function closeShop(c){
   const {a,b,place}=c;
   if(c.secret){c.secret=false;fact(c,'audit',N(b)+'在结账时发现了额外支出，要求下回共同签字。',a,b);change(c,a,b,-1,'先斩后奏。')}
   if(c.cash>=8&&relation(a,b)>=0)change(c,a,b,1,'一起经营有盈余。');
   finish(c,b,N(b)+'结完'+place+'这一期的账。'+(c.cash>4?'扣除成本还有盈余。':'两人决定不再续租。'));
 }
 function conflict(c){
  const {a,b,id}=c,x=N(a),z=N(b);
  c.paused=true;
  const issue=c.reason==='expense'?'没经过'+z+'同意就花了两个人的钱':c.reason==='broken'?'说好扩张的损失自己扛，现在却要对方出一半':'生意赔了钱，两人都不愿意补足缺口';
  c.issue=issue;
  fact(c,'conflict',x+'经营'+c.place+'时'+issue+'。',a,b);
  const speaker=P(b).direct>=P(a).direct?b:a;
  const witness=top(players.filter(i=>i!==a&&i!==b),i=>R(id+'friend'+i)+.3*relation(speaker,i)+.17*P(i).care+(favor(i,speaker)?.45:0));
  if(yes(id+'private',.59+.10*P(speaker).direct+.09*relation(speaker,witness))){
   fact(c,'confide',N(speaker)+'私下向'+N(witness)+'说起这笔账。',speaker,witness);
   if(yes(id+'solve',.33+.1*P(witness).care+.075*relation(a,b))){
    const old=favor(witness,speaker);
    const before=old?'第'+old.year+'季，'+N(speaker)+'曾经'+old.what+'。这次'+N(witness)+'主动提出帮他把账理清。':'';
    if(old){help(c,witness,speaker,'调解分账争议');if(c.knows.includes(boss))tell(c,witness,before,'result')}
    c.cash+=c.debt;c.debt=0;change(c,a,b,1,'接受队友调解。');
    finish(c,speaker,N(witness)+'陪两人对完账，'+(c.reason==='loss'?'两个人按原比例补了钱。':x+'承担了追加的那笔钱。')+'两人约定把生意停掉。');return;
   }
   if(yes(id+'report',.4+.12*P(witness).direct))tell(c,witness,N(witness)+'：“教练，'+x+'和'+z+'在为'+c.place+'的账吵架。我去劝过，没劝住。”');
  }
  later(c,2+Math.floor(R(id+'temp')*5),()=>{
   if(!yes(id+'fight',.60+.08*(P(a).firm+P(b).firm)-.11*relation(a,b))){
    finish(c,b,z+'把两人的账本交给了会计。'+c.place+'暂时停业，争议没有带进训练场。');return;
   }
   fact(c,'disruption','两人争执打断了合练，助教在现场把他们分开。',a,b,aid);
   change(c,a,b,-1,'当众发生冲突。');mediate(c,'',false);
  });
 }
 function mediate(c,report,due){
  const {a,b,id}=c,x=N(a),z=N(b);
  const next=f.fixtures.find(g=>g.d>d);
  const deferrable=!due&&next&&next.d-d<=7&&next.d<=116&&choices.length<2;
  const defense=c.reason==='broken'?'生意好的时候你也没说不分账啊。这回只来了'+c.shortfall.sold+'个人，怎么就我一个人补钱？':c.reason==='expense'?'外面那么多人没排上，等你签字，他们早走了。':'这回算谁的？总不能两个人合伙，一个人填坑。';
  const retort=c.reason==='broken'?'我同意的只有'+c.old+'个名额。你说，扩到'+c.cap+'个，多赔的你包。我哪句听错了？':c.reason==='expense'?'不如你把我的名字也签上。反正你替我做决定挺熟的。':'我早就说过，少做一点。你哪次听过？';
  const proofLine=c.reason==='broken'?'当初约好的上限是'+c.old+'人，后来改成了'+c.cap+'人。上一场活动来了'+c.shortfall.sold+'人，扩容后保本要卖出'+c.shortfall.cost+'份，新增的缺口相当于'+c.debt+'份收入。两人争的是谁来补这笔钱。':'';
  const body=due?report+'\n'+z+'：“'+(c.recentGoals>0&&c.reason==='broken'?'今天进的球算球队的，可不抵账。':'')+'您说踢完再谈。现在能把账本拿出来了吗？”':
  '助教'+N(aid)+'：“'+x+'和'+z+'为了'+c.place+'的事在训练场吵起来了，合练停了。”\n'+x+'：“'+defense+'”\n'+z+'：“'+retort+'”';
  const opts=['只处理训练纪律，私人账目请他们自行解决','请双方带齐凭证，先解决这笔账'];
  if(deferrable)opts.push('先问两人能否暂时分组，踢完对'+next.op+'的'+(next.kind==='cup'?'杯赛':'联赛')+'次日再谈');
  const ok=ask(c,aid,due?'return':'dispute',body+(due&&proofLine?'\n'+proofLine:''),opts,k=>{
    if(k===2){
      const hold=[a,b].every(i=>yes(id+'hold'+i,.78+.09*relation(i,boss)+.045*P(i).duty));
      if(hold){
        c.resume=next.d;c.promised=next.d+1;
        tell(c,aid,'两人同意分开练。你答应在第'+(next.d+1)+'天回到这件事上。','result');return;
      }
      tell(c,aid,'至少有一人不同意拖到赛后。先恢复合练，账目另找人核实。','result');k=1;
    }
    if(due){if(c.promised!==d)throw Error('broken deadline');c.kept=true}
    if(!k){
     change(c,b,boss,-1,'希望教练主持公道，没能如愿。');
     finish(c,aid,'两人向全队道了歉，'+z+'把账本收了起来。'+c.place+'仍然停业，钱的事他们自己处理。');return;
    }
    fact(c,'proof',c.reason==='loss'?'两人一起确认了原始账本。':'两人拿出收据，只有'+x+'签了字。',a,b,boss);
    const accepts=yes(id+'admit',.61+.1*P(a).duty-.08*P(a).firm+.08*relation(a,boss)+(due?.09:0));
    if(accepts){
     c.cash+=c.debt;c.debt=0;change(c,a,b,1,'对账后同意承担费用。');change(c,b,boss,1,'听取了双方的解释。');
     finish(c,b,(c.reason==='loss'?'两人同意各承担一半。':'收据上只有'+x+'的签名。他认下了这笔钱。')+'两人决定散伙。'+z+'把最后一张单子推给'+x+'：“这次，散伙得两个人签。”');
    }else{
     change(c,a,boss,-1,'不接受调解。');change(c,a,b,-1,'商谈破裂。');
     finish(c,a,x+'拒绝签字。两人各带走一份账目，不再合伙。'+x+'向教练提出暂时不要和'+z+'同组训练。');
    }
  },due);
  if(!ok){fact(c,'staff','助教按队内纪律分开训练，没有代替两人决定私人财产归属。',aid,a,b);
   finish(c,aid,'助教把两人分开训练。争执没再继续，账目交由双方自行处理。')}
 }

 function loan(h,score){
  const a=h.i,A=P(a),x=N(a);
  const candidates=players.filter(i=>i!==a);
  const b=top(candidates,i=>.26*relation(i,a)+.16*P(i).direct+.16*P(i).care+(active.some(t=>t.type==='shop'&&[t.a,t.b].includes(i)&&t.closed==null&&!t.paused)?.42:0)+R('curator'+i)+(favor(a,i)?.62:0));
  if(!b)return;
  const B=P(b),z=N(b),id='loan/'+a;
  const item=x+'的'+(A.pos===0?'比赛手套':'比赛球衣');
  const c=start('loan',id,[a,b]);owned.push(c);history['item'+a]=y;
  const source=score+'，'+x+h.why+'。';
  Object.assign(c,{a,b,owner:a,holder:a,item,source});
  fact(c,'origin',source+item+'归本人。',a);
  const business=active.find(t=>t.type==='shop'&&t.closed==null&&!t.paused&&[t.a,t.b].includes(b));
  const venue=business?business.place:'球迷会的周末展台';
  c.venue=venue;c.atShop=business?.id;
  const due=favor(a,b);
  const gift=A.care>=1&&yes(id+'consent',.34+.09*relation(a,b));
  const agreed=gift||yes(id+'lend',.58+.12*relation(a,b)+.09*A.care+(due?.20:0));
  if(!agreed){finish(c,a,x+'想自己留着，没答应借展。');return}
  const proof=R(id+'proof')<cap(.47+.11*A.duty,.14,.88);
  c.gift=gift;c.proof=proof;c.deadline=d+15;
  const terms=gift?'展完以后可以抽奖送给球迷。':'只借十五天，到时候还给我。';
  fact(c,'terms',z+'想借到'+venue+'吸引人气。'+x+(proof?'留下语音':'当面交代')+'：“'+terms+'”',a,b);
  move(c,b);history.exhibit=y;
  if(business){business.exhibitUntil=c.deadline;fact(business,'exhibit',item+'借到'+venue+'展出。',a,b,business.b,business.a)}
  if(due){due.paid=true;fact(c,'settled',x+'和'+z+'同意用这次借展抵掉第'+due.year+'季的“'+due.what+'”。',a,b)}
  if(yes(id+'exhibit',.57)){
   fact(c,'display',z+'把展位照片发给了球迷会。',b,fan);
   tell(c,fan,source+item+'出现在'+venue+'。'+N(fan)+'说：“'+(A.pos===0?'孩子们想把手伸进去试试，看看是不是真有磁铁。':'好几个人问能不能洗。我说洗了你们还信是那一件吗？')+'”');
  }
  later(c,1+Math.floor(3*R(id+'delay')),()=>{

   const want=gift||yes(id+'tempt',.46+.12*B.direct-.14*B.duty+.04*B.aim);
   if(!want){
    if(yes(id+'delegate',.42))return handover(c);
    move(c,a);finish(c,b,z+'按约归还。'+x+'收好自己的纪念品。');return;
   }
   const verify=!gift&&(settings.requireConsent||yes(id+'verify',.35+.13*B.duty+.1*relation(a,b)));
   if(verify){
    c.gift=yes(id+'grant',.24+.13*A.care+.1*relation(a,b));
    fact(c,'question',z+'先去问了本人。'+x+(c.gift?'同意抽奖。':'坚持只借不送。'),a,b);
    if(!c.gift){move(c,a);finish(c,b,'物主不同意转赠，活动换成了合影。');return;}
   }
   if(!c.gift)fact(c,'overstep',z+'没有再问'+x+'，自己把展品写进奖品栏。',b);
   c.pledgeDay=d;
   const opts=['win','two','score','shutout','assist'].filter(t=>previous('bet'+t)>=3&&(t!=='score'||A.pos>=2)&&(t!=='assist'||A.pos>0)&&(t!=='shutout'||A.pos<2));
   const bet=top(opts,t=>R(id+t)+(['score','assist','shutout'].includes(t)?.25:0));
   if(!bet){c.promise=false;move(c,a);finish(c,b,'球迷会这回只展出，不安排抽奖。');return}
   c.promise=true;c.bet=bet;history['bet'+bet]=y;
   c.condition={win:'球队赢球',two:'全队至少进两球',score:x+'进球',assist:x+'送出助攻',shutout:x+'上场且球队零封'}[bet];
   const line=(!c.first?c.source:'')+z+'告诉球迷会：“下一场只要'+c.condition+'，就从登记的球迷中抽一位，把'+item+'送出去。”';
   fact(c,'promise',line,b,fan);tell(c,fan,line,'notice');
   if(!c.gift&&yes(id+'heard',.28+.09*relation(a,fan))){
    fact(c,'objection',x+'在球迷群看见预告，当场提出异议。',a,b,fan);
    appeal(c,'开奖前');
   }
  });
 }
 function handover(c){
  const {a,b,item,id}=c,x=N(a),z=N(b);
  const h=volunteer(c,b,a,'顺路归还'+item);
  if(!h){move(c,a);finish(c,b,z+'只好自己跑了一趟，把'+item+'还给了'+x+'。');return}
  move(c,h);const w=N(h);
  if(P(h).duty<1&&yes(id+'late',.53)){
   fact(c,'late',w+'把装着展品的包落在了大巴上。',h);
   later(c,2,()=>{
    fact(c,'notice','司机在车上找到包，打给最后拿包的'+w+'。',h);
    const admit=yes(id+'admit',.55+.10*P(h).duty+.09*relation(h,b));
    if(admit){
     move(c,a);change(c,h,a,-1,'弄丢过借来的东西。');
     finish(c,h,w+'带着失而复得的包向'+x+'道歉。'+x+'说：“下次直接把大巴借我吧，反正东西都在上面。”');
    }else{
     fact(c,'hide',w+'没说包曾经丢过，请司机送回训练基地。司机将失物登记单交给了助教。',h,aid);
     move(c,a);change(c,h,b,-1,'让借用人替自己解释失物记录。');
     tell(c,aid,'司机送回了'+item+'。失物登记上写着'+w+'，借条上却是'+z+'。'+x+'这才知道自己这件东西被转手过。','result');
     finish(c,a,'东西还了。'+x+'让'+z+'下次先问过自己再找人代还。');
    }
   });
  }else{
   move(c,a);help(c,h,b,'替'+z+'送还'+item);finish(c,b,w+'代为送还了'+item+'。');
  }
 }
 function redeem(c,m,score,win){
  const row=m.us.find(t=>t[0]===c.a);
  const hit=!!({win,two:m.gf>=2,score:row?.[1],assist:row?.[2],shutout:row&&m.ga===0}[c.bet]);
  const stat=['win','two'].includes(c.bet)?(m.kind==='cup'&&m.gf===m.ga?(win?'点球大战获胜。':'点球大战失利。'):''):N(c.a)+(row?'出场，'+row[1]+'球'+row[2]+'助攻。':'没有出场。');
  c.verdict=hit?'hit':'miss';c.report=score+'。'+stat;
  fact(c,'test',c.report+'抽奖条件'+(hit?'满足。':'未满足。'),fan,c.b);
  if(!hit){if(c.holder!==c.a)move(c,c.a);finish(c,fan,c.report+'条件没达到，没有开奖。'+c.item+(c.replaced?'早已还给本人，替代品由出资人保留。':'还给了本人。'));return}
  c.winner=1+Math.floor(R(c.id+'ballot')*60);
  fact(c,'draw',N(fan)+'当众抽出了第'+c.winner+'号球迷。',fan,c.b);
  if(c.gift||c.replaced){deliver(c);return}
  fact(c,'claim',N(fan)+'请物主给奖品签字，'+N(c.a)+'拒绝签字，要求归还。',fan,c.a,c.b);
  appeal(c,'开奖后');
 }
 function deliver(c){
  if(c.delivered||!c.winner||!c.gift&&!c.replaced)throw Error('illegal title');
  c.delivered=true;
  if(c.replaced){
   if(c.holder!==c.owner)throw Error('loan not returned');
   finish(c,fan,c.report+'第'+c.winner+'号球迷领了替代奖品，原件留在'+N(c.a)+'手里。');
  }else{
   move(c,fan);c.holder='winner';c.owner='winner';
   change(c,c.a,fan,1,'兑现球迷活动。');
   finish(c,fan,c.report+'第'+c.winner+'号球迷领走了'+c.item+'。'+(P(c.a).pos===0?'他当场戴上了手套，叫朋友赶紧发个点球过来。':memento(c)));
  }
 }
 function memento(c){
  if(c.bet==='assist')return '他把球衣递给同行的朋友：“传给你一下。好了，再传回来。”';
  if(c.bet==='score')return '球迷会请他把进球动作再演一遍，拍张照。';
  return '他请'+N(c.a)+'把比分也签在了号码下方。';
 }
 function appeal(c,when){
  const {a,b,id}=c,x=N(a),z=N(b);
  change(c,a,b,-1,'没有征得物主同意就承诺送人。');
  if(yes(id+'ownup',.30+.10*P(b).duty+.07*relation(a,b))){
    fact(c,'apology',z+'主动解释是自己擅自许诺。',a,b,fan);
    if(yes(id+'agree',.52+.1*P(fan).care)){replace(c,b);return}
  }
  const evidence=c.proof?x+'当场播放了当初的语音：“只借十五天，到时候还给我。”':'两人当初只在口头上说过，没有书面记录。';
  const question=(c.report||'还没到比赛日。')+(c.winner?'第'+c.winner+'号球迷已经抽中了。':'抽奖预告已经发出。')+'\n'+x+'：“我让他拿去展出，没说让他送人。”'+evidence+'\n'+z+'：“我发预告的时候，以为能说服他……”\n'+x+(c.proof?'：“那明天我把车也借你？”':c.winner?'：“第'+c.winner+'号已经在等了。你去跟人家说，还是我去？”':'：“那你现在就把公告改了，趁还没开奖。”');
  fact(c,'complaint',N(fan)+'请教练出面。'+evidence,fan,boss,a,b);
  const choices=['立即归还，请承诺人自费准备同款签名品','公开撤回不实承诺，由承诺人向球迷解释','问物主是否愿意改成赠送，不同意就取消'];
  const acted=ask(c,fan,'ownership',question,choices,k=>{
    if(k===0){
     if(yes(id+'fund',.63+.1*P(b).duty+.07*relation(b,boss))&&yes(id+'accept',c.winner?.55:.84)){
      change(c,b,boss,-1,'要自费补上奖品。');replace(c,b);return;
     }
     cancel(c,'替换方案没谈成。');return;
    }
    if(k===1){change(c,a,boss,1,'维护物主的决定。');cancel(c,'教练要求以原来的借展约定为准。');return}
    if(yes(id+'allow',.35+.1*P(a).care+.12*relation(a,boss)+.12*relation(a,b))){
     c.gift=true;help(c,a,b,'同意把借展品转为奖品');
     if(c.winner)deliver(c);else tell(c,a,x+'同意赠送。原来的比赛条件不变。','result');
    }else{change(c,a,boss,-1,'不愿被劝捐。');cancel(c,x+'拒绝转赠。')}
  });
  if(!acted)cancel(c,'双方按原来的所有权处理。');
 }
 function cancel(c,reason){
  move(c,c.a);change(c,c.b,fan,-1,'撤回公开承诺。');
  finish(c,fan,reason+N(c.b)+'把'+c.item+'还给了'+N(c.a)+'，并向'+(c.winner?'第'+c.winner+'号球迷':'报名的球迷')+'道歉。抽奖作废。');
 }
 function replace(c,b){
  move(c,c.a);c.replaced=true;
  fact(c,'substitute',N(b)+'自费提供同款签名品，球迷会征得同意，原物归还。',fan,b,c.a);
  if(c.winner)deliver(c);else tell(c,fan,'球迷会更正公告，奖品改成同款签名品，比赛条件不变。','result');
 }
 const marketDay=2+Math.floor(R('market')*13);
 for(d=0;d<=122;d++){
  if(d===marketDay&&!settings.noShop)launch();
  for(const t of queue.filter(v=>v.d===d))if(t.c.closed==null)t.fn();
  const m=f.fixtures.find(g=>g.d===d);if(m)matched(m);
 }
 for(const c of active){
   if(c.type==='loan'&&c.deadline&&c.closed>c.deadline)throw Error('overdue');
   if(c.closed==null||c.resume||c.promised&&!c.kept)throw Error('open case '+c.id+' '+seed+' year '+y);
   if(c.type==='loan'&&(c.holder!==c.owner||c.holder!==c.a&&!c.delivered))throw Error('lost property');
 }

 const result={seed,year:y,club:f.club,events,choices,log,muted,active,launches,
   otherInterruptions:f.busy.length,links:{...links},promises:active.filter(v=>v.kept).length};
 return result;
}
function series(frames,settings={}){
 const memory={};
 return frames.slice().sort((a,b)=>a.seed-b.seed||a.year-b.year).map(f=>season(f,memory[f.seed]??={},settings));
}

export {season,series};
