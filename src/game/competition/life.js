import {assets} from './life-assets.js';
import {seeded} from './world.js';
import {hash,bond,group,years,rating,clamp,link,retiring,roster} from './talent.js';
import {matchDay,ban} from './calendar.js';
const {zones,vocab,rows}=assets;
const rng=(...a)=>seeded(hash(a.join('|')));
const take=(a,R)=>a[Math.floor(R()*a.length)];
const p5=x=>clamp(Math.round((x-50)/20),-2,2)||0;
const rel=(s,a,b)=>p5(bond(s,a,b));
export function createLife(){return {people:{},history:[],open:[],seen:{},last:{},pair:{},calls:[],used:{},stats:{},serial:0}}
function profile(L,s,id){
 if(L.people[id])return L.people[id];
 const p=s.world.people[id],R=rng('persona',id,s.world.seed);
 const f=()=>Math.floor(R()*5)-2;
 const attitude=p.preferences?.xObey;
 return L.people[id]={name:p.name,firm:f(),direct:f(),care:f(),aim:p.aim!=null?p.aim-2:f(),duty:Number.isFinite(attitude)?clamp(Math.round(attitude),-2,2):f(),hobby:take(vocab.hobby,R),scars:{},gear:[],weddings:0,rest:0,meet:[],lastAction:-99};
}
export function prepareLife(L,s){
 for(const t of s.world.clubs){
  for(const [id,role,name] of [['board','董事长','林顾邹周钱吴舒柳温杨'[t.id]+'敬之'],['fans','球迷会代表','宋王张江丁孟陈陆方高'[t.id]+'小满']]){
   const key=id+t.id;
   s.world.people[key]??={id:key,job:role,name};
  }
  for(const id of [...t.shirts,t.boss,...t.staff.map(x=>x.id),'board'+t.id,'fans'+t.id])profile(L,s,id);
 }
}
function change(L,s,e,a,b,by){
 const was=rel(s,a,b),now=clamp(was+by,-2,2);
 if(now===was)return;
 link(s,a,b,now*20+50-bond(s,a,b),e.title);
 e.effects.push({a,b,was,now});
}
const responses={
 物品:['当面把事情说清楚，请当事人补救','先听双方单独解释，交给助教协调','让两个人自己处理'],
 聚餐:['两人都去，约好回程时间','请球迷会把活动改成午餐','我去见球迷，两名球员留队'],
 公益:['让两人自己安排分工','把主讲机会交给后者','改请助教带队参加'],
 兴趣:['让两人一起主持','由发起人来主持','请两个人轮流带一场'],
 采访:['一起出面解释','让当事人自己澄清','请助教出面保护队员'],
 家事:['批准请假，安排队友顶班','先请队友协调时间','不同意缺席，请本人决定'],
 婚礼:['准假，不用赶回来','安排车接送，争取两头兼顾','希望他调整婚期，不强迫'],
 身体:['采纳队医建议，减量训练','先复查再决定','按照平时的安排训练'],
 机会:['承诺下一次有资格参赛时让他出场','承诺接下来两次有资格参赛时至少出场一次','坦白说目前无法保证上场'],
 续约:['今天就向董事长举荐','请董事长和本人面谈','不予举荐，保留正常续约程序'],
 告别:['让两个队友一起打个电话','邀请他聊聊接下来的分工','让他自己消化'],
 闪光:['让球员自己选一件东西留作纪念','请搭档一起接受采访','给幕后队友一次公开致谢'],
 低谷:['给他单独看录像','请队友陪他加练','给他一天时间独处'],
 破冰:['同意队长组织和解','我单独向两人解释','暂时分开安排'],
 转会:['把请求递交董事长','请他给球队一次挽留机会','明确希望他留下'],
 回礼:['让两人一同赴约','让受邀者自己决定','邀请对方来基地见面'],
 兑现:['说明上次没办成的原因','请队长陪同谈话','承认自己失约并道歉'],
 交棒:['安排两个人合作','请本人自己选择搭档','先让助教考察']
};
const quotes={
 机会:['我没要您保我首发，替补上去也行。','至少告诉我什么时候能再踢一场。','我要做点什么，才能从看台回到场上？','您能留一场给我吗？'],
 告别:['连车上坐哪儿我都得重新想了。','我还留着他在队里用的杯子。','我以为走的会是我。','想听他亲口跟我道声别。'],
 闪光:['我想让家里人也高兴一次。','那晚陪我加练的人，得把他也叫来。','采访能不能带上队友？','我不想一个人站在镜头前。'],
 低谷:['我有点怕再拿到那种机会。','是不是该换个办法练了？','我知道大家都盯着我。','再不进球我都快忘了怎么庆祝了。'],
 续约:['我该把房子多租一年吗？','家里问我明年搬不搬，我答不上来。','我想先听听您对我的安排。','我不想从别人嘴里知道自己要走。'],
 身体:['我不想把位置让出去。','让我自己试一试吧。','我不想因为累被换掉。','今天我到底该跟哪组练？'],
 转会:['我想换个地方踢球。','帮我把转会申请递上去吧。','离开对大家都好。','能不能让我去别处试试？']
};
const pool=(L,c,kind,options,R)=>{
 const key=c+'/'+kind;
 let a=L.used[key]??=[];
 if(a.length>=options.length)a=L.used[key]=[];
 const idx=take(options.map((_,i)=>i).filter(i=>!a.includes(i)),R);a.push(idx);return options[idx];
};
function scene(L,s,c,k,a,b,d,h,R,prev){
 const t=s.world.clubs[c],P=id=>profile(L,s,id),A=P(a),B=P(b),p=s.world.people[a],x=A.name,y=B.name;
 const bag=(key,list)=>pool(L,c,key,list,R),one=key=>bag(key,vocab[key]),at=z=>bag(z,zones[z]);
 const say=(who,line)=>who+'：“'+line+'”';
 const cast={助教:t.staff[0].id,队医:t.staff[3].id,董事长:'board'+c,球迷会代表:'fans'+c,培养师:t.staff[2].id};
 const role=({聚餐:'球迷会代表',公益:'球迷会代表',回礼:'球迷会代表',续约:'董事长',转会:'董事长',身体:'队医',低谷:'培养师',交棒:'培养师'})[k]||'助教';
 const u=cast[role],z=role+P(u).name;
 const e={id:++L.serial,year:s.season,day:d,c,k,a,b,u,coach:t.boss,role,title:k,effects:[],choices:[...responses[k]],prev:prev?.id,lines:[],actors:[a,b,u,t.boss]};
 const line=(...l)=>e.lines.push(...l);
 const comment=()=>bag('q'+k,quotes[k]);
 const aged=years(s,p)>=30;
 const last=h.last.slice(-5),games=last.filter(g=>g.g).length;
 switch(k){
 case '物品':{
  const old=A.gear.find(g=>!g.used);
  const row=old&&R()<.65?rows[3]:bag('incident',rows);
  const prior=row===rows[3]?old:null;
  if(prior){prior.used=true;e.prev=prior.id}
  e.item=prior?.item||bag(row.key,row.items);e.row=row.key;
  const value=prior?'第'+prior.year+'季特意留下的':'';
  e.place=at(row.z);e.title=e.item+'风波';
  line(e.place+'，'+x+'的'+value+e.item+row.incident+'。',say(x,row.why+'。'),say(y,row.excuse+'。'));
  if(prior)line('那次比赛后，是教练让他挑一件东西留念的。');
  if(rel(s,a,b)<0&&A.firm>0){line(z+'赶到时，两人已经动了手。');e.fight=true}
  break}
 case '聚餐':{
  e.item=one('gather');e.place=at('宴');e.title=P(u).name+'的'+e.item;
  if(e.item==='生日宴') {A.lastParty=s.season;L.people[u].birthday=s.season}
  line(say(z,'我在'+e.place+'办'+e.item+'，想请'+x+'和'+y+'坐一桌。'),say(y,'听说有'+one('food')+'，能给我留个位置吗？'),say(x,A.duty>0?'我得先把回来的时间定好。':'要是聊得投机，晚点回来行吗？'));break}
 case '公益':
  e.item=one('fans');e.place=at('善');e.title=e.item;
  line(say(z,e.place+'的'+e.item+'想请两名球员出席。'),say(x,'我能把'+y+'也带上吗？'),say(y,B.direct>0?'让我也上台讲两句。':'我愿意帮忙，能别让我拿话筒吗？'));break;
 case '兴趣':
  e.item=A.hobby;e.place=at('兴');e.title='场外的'+e.item+'课';
  line(say(x,'我想在'+e.place+'办一次'+e.item+'体验课。'),say(y,B.firm>0?'能不能让我也当回主持人？':'我替你招人，不过你得教会我。'),say(z,'两人连谁先开场都没商量好。'));break;
 case '采访':
  e.item=one('media');e.place=at('媒');e.title='被截去的半句话';
  line(e.place+'，被问到“'+e.item+'”，'+x+'刚提到'+y+'，短视频就断在这里。',say(y,'评论里都说你在挤兑我。'),say(x,'后面那句怎么没人放？'));break;
 case '家事':
  e.item=one('family');e.title='明天请半天假';
  line(say(x,'明天我得'+e.item+'，能不能请半天假？'),say(y,'他值的那班社区服务，我可以替他。'));break;
 case '婚礼':
  A.weddings++;e.title='婚宴和比赛撞期';e.fixture=h.next;
  line(say(x,'我结婚那天，正好有对'+h.next.other+'的'+h.next.name+'。婚宴已经订了，我想请假。'),say(y,'我能去接他。可堵在路上就难说了。'));break;
 case '身体':
  e.title='额外的休息日';line(say(z,x+'最近连续出场'+h.streak+'次。我想给他减一点量。'),say(x,comment()),say(y,'要分组的话，我替他跑一趟。'));break;
 case '机会':
  e.title=aged?'老将问名单':'下一次机会';e.facts={games};
  line(say(x,'最近五场有资格踢的比赛，我'+(games?'只上了'+games+'场':'一场都没踢')+'。'+comment()),say(z,y+'也在竞争这个位置。'));
  if(A.scars[t.boss])line(say(x,'上回您给了准话，后来我还是没踢上。'));break;
 case '续约':
  e.title='到期前的谈话';line(say(x,'我的合同这季到期。'+comment()),say(z,'先听听教练的意见。'));break;
 case '告别':
  e.title='空出来的位置';e.absent=h.gone;h.gone=null;
  line(say(x,P(e.absent).name+'离队了。'+comment()),say(y,'要不我陪你联系他？'));break;
 case '闪光':
  e.title=h.prevGoals>=3?'帽子戏法之后':h.now.goals===1?'赛季头球入账'.replace('头球','首球'):'赛后留念';
  line('对'+h.oppo+'一战，'+x+'打进'+h.prevGoals+'球。',say(x,comment()),say(y,'别光顾着拍照，给我留个签名。'));break;
 case '低谷':
  e.title='找不到射门的感觉';line(say(x,'我出场的最近'+h.dry+'场一个都没进。'+comment()),say(y,'训练完我陪你再练一会儿。'));break;
 case '交棒':
  e.title='两代人一起备战';line(say(x,'我'+years(s,p)+'岁了，想趁还在队里，把我的经验留给'+y+'。'),say(y,'我们能不能一起复盘？'));break;
 case '回礼':
  e.title='一份迟来的回礼';line(say(z,'上次'+prev.item+'那件事，大家还记得'+x+'。这次想请他来领纪念册。'),say(x,'也给'+y+'留一本吧。'));break;
 case '破冰':
  e.title='两人还在冷战';line(say(z,'上次闹得不愉快，'+x+'和'+y+'到现在都不愿意同组。'),say(y,'我想再找他谈一次。'));e.choices[0]='同意助教组织和解';break;
 case '转会':
  e.title='要求转会';line(say(x,'跟'+y+'的事到现在也没解决。'+comment()),say(z,'我需要听听你们的意见。'));break;
 case '兑现':
  e.title='落空的承诺';line(say(x,'说好的出场机会，到最后也没等到。'),say(y,'您当时怎么安排的？'));e.choices[1]='请助教陪同谈话';break;
 }
 return e;
}

// Only the decision is fixed. The reaction uses a separate draw, unavailable to the coach.
function decide(L,s,e,choose){
 const P=i=>L.people[i],{a,b,c,u,k,coach:m,day:d}=e,A=P(a),B=P(b),U=P(u),x=A.name,y=B.name,z=U.name,t=s.world.clubs[c];
 const callback=choose({id:e.id,lines:e.lines.slice(),choices:e.choices.slice(),k,c,a,day:d,title:e.title,coach:m});
 if(!Number.isInteger(callback)||!e.choices[callback]) throw Error('A decision is required');
 const j=e.j=callback;e.answer=e.choices[j];
 const rr=rng('resolution',s.world.seed,e.id,d,a,b),chance=(p)=>rr()<clamp(p,.06,.94);
 const trust=rel(s,a,m),pair=rel(s,a,b);
 const p=.54+.07*trust+.07*pair-.04*A.firm+.03*B.care+.025*U.care;
 let ok=chance(p+[.18,.07,-.14][j]),f='',again;
 const friends=n=>change(L,s,e,a,b,n),boss=n=>change(L,s,e,a,m,n),official=n=>change(L,s,e,a,u,n);
 switch(k){
 case '物品':{
  const row=rows.find(w=>w.key===e.row);
  if(ok){
   f=y+row.fix+'。'+take([x+'收下了这份歉意。',x+'说下次可以先问他。','两个人终于愿意坐到一起了。'],rr);
   if(pair<0||chance(.4))friends(1);
   if(j===0&&chance(.3))boss(1);
  }else{
   f=take([y+'坚持自己没有恶意。',x+'不接受这个解释。','两个人各执一词。'],rr);
   friends(-1);again=e.fight||A.firm===2&&pair<=0?'转会':'破冰';
  }break}
 case '聚餐':
  if(j===2){f=ok?z+'给教练也留了座，两名球员照常休息。':z+'嫌安排太迟，退掉了给球队留的那桌。';change(L,s,e,m,u,ok?1:-1);break}
  if(j===1&&!ok){f=z+'改不了预订，两人没去。';change(L,s,e,m,u,-1);break}
  if(ok){f=z+'和两人合了影，'+x+'还帮忙签了一摞球衣。';official(1);again='回礼'}
  else{f=take(vocab.night,rr).replaceAll('他',x)+'，'+x+'回到住处已是深夜。';A.rest=1;boss(-1)}break;
 case '公益':
  if(j===2){f=ok?'助教带回了一沓写给队员的感谢信。':z+'临时另请了嘉宾。';change(L,s,e,m,u,ok?1:-1)}
  else if(ok){f=y+'顺利接过话筒，'+x+'帮忙照顾台下的小球迷。';official(1);again='回礼'}
  else{f=y+'临时怯场，'+x+'独自完成了活动。';change(L,s,e,b,u,-1)}break;
 case '兴趣':
  f=ok?x+'教会了'+y+'入门，两人约好以后一起玩。':y+'中途退出，'+x+'只得自己收拾场地。';friends(ok?1:-1);break;
 case '采访':
  f=ok?'完整版放出来了。'+y+'这才知道，后半句是在夸自己。':'完整版没找到，'+y+'把群聊静音了。';
  friends(ok?1:-1);if(!ok)again='破冰';break;
 case '家事':
  f=j===0?y+'接下了值班。'+(ok?x+'回来后主动替他多值一次。':x+'临时还要多留半天。'):ok?x+'换好了值班时间。':x+'没能调开时间，请家人另想办法。';
  if(!j)friends(ok?1:-1);else boss(ok?1:-1);break;
 case '婚礼':
  e.leave=j===0||!ok;
  f=e.leave?x+'按原计划参加婚礼，未进比赛名单。':j===1?y+'把他接回基地，赶上了赛前集合。':x+'和家人改了婚宴的时间。';
  if(e.leave)A.out=e.fixture.id;boss(j===0?1:ok?0:-1);e.track=true;break;
 case '身体':
  f=j===0?x+'改做恢复训练。':ok?x+'顺利完成了训练。':x+'没能跟完最后一组，队医建议下场少用他。';
  if(!ok&&j!==0)A.rest=1;change(L,s,e,m,u,j===0?1:ok?0:-1);break;
 case '机会':
  if(j===2){f=ok?x+'接受了教练的解释。':x+'觉得机会分得不公平。';if(!ok)boss(-1)}
  else {f='约定按正式比赛出场记录核对，停赛顺延。';e.left=j+1;e.track=true;A.chance=e.id}break;
 case '续约':{
  const ct=s.world.contracts[a];
  const yes=j!==2&&chance(.53+.05*rel(s,m,u)+.03*U.care+(j===0?.08:0))&&chance(.72+.08*trust+.04*A.care);
  if(yes){ct.until=s.season+1;f=z+'和'+x+'谈妥原薪续约一年。';boss(1)}
  else{f=j===2?'未获教练推荐，合同到期再谈。':'双方暂时没谈拢，留到季末再议。';if(j===2&&!ok)boss(-1);e.review=true}
  break}
 case '告别':
  f=j===0?(ok?x+'终于拨通了电话，把手机也递给了'+y+'。':'电话没人接，'+y+'陪他在门口坐了一会儿。'):j===1?(ok?x+'和'+y+'约好下次一起看比赛录像。':x+'想先自己静一静。'):ok?x+'写了一封告别信。':x+'觉得没人关心这件事。';
  if(j===0||j===1&&ok)friends(1);if(j>0)boss(ok?1:-1);break;
 case '闪光':
  if(j===0){const item=pool(L,c,'纪念',rows[3].items,rr);A.gear.push({item,id:e.id,year:e.year});f=x+'选了'+item+'，说要好好留着。';if(ok)boss(1)}
  else{f=j===1?(ok?y+'也走到镜头前，和'+x+'一人回答了一个问题。':y+'谢绝出镜，留在通道里等队友。'):(ok?x+'特意点名感谢了'+y+'。':x+'只说了句感谢全队，没提具体名字。');if(ok)friends(1)}break;
 case '低谷':
  f=[x+'看完了自己几次没能得分的录像。',y+'留下来陪'+x+'练射门。',x+'独自待了一天。'][j];if(j===1)friends(ok?1:0);else if(ok)boss(1);e.track=true;break;
 case '破冰':
  f=ok?y+'先开口道了歉，'+x+'答应回到同一组。':x+'依然拒绝和'+y+'同组。';if(ok)friends(1);else if(chance(.39+.1*A.firm))again='转会';break;
 case '转会':
  if(j===0&&chance(.56-.05*U.care)){
   f=z+'接受了申请，同意在合同届满时放人。';A.release={club:c,end:s.world.contracts[a].until};boss(1);e.review=true;
  }else{f=ok?x+'同意暂时留下再看看。':x+'仍然坚持离队，董事会没有同意。';boss(ok?1:-1)}break;
 case '回礼':
  f=ok?x+'带回两本签名纪念册，给了'+y+'一本。':z+'只准备了一本，'+x+'把自己的那本让给了'+y+'。';friends(1);if(ok)official(1);break;
 case '兑现':
  f=ok?x+'愿意再相信教练一次。':x+'说以后只看比赛名单。';if(ok){boss(1);delete A.scars[m]}break;
 case '交棒':
  f=ok?x+'把自己做的比赛笔记交给了'+y+'。':x+'和'+y+'没能凑到一个合适的时间。';if(ok)friends(1);break;
 }
 if(!f)throw Error('unresolved '+k);
 e.result=f;
 if(again&&d<118)L.calls.push({due:d+1+Math.floor(rr()*3),parent:e.id,k:again});
 if(e.track)L.open.push(e.id);
 A.lastAction=s.season*130+d;B.lastAction=A.lastAction;
 L.last[a+'@'+k]=A.lastAction;
 for(const id of [a,b])P(id).meet.push(e.id);
 L.history.push(e);
}
export function afterMatch(L,s,c,f,yearDay){
 const eligible=s.world.clubs[c].shirts,players=f.lineups[c];
 for(const a of eligible){const q=L.people[a];if(!q)continue;if(q.out===f.id)delete q.out;if(q.rest)q.rest=0}
 L.open=L.open.filter(id=>{
  const e=L.history[id-1];if(e.c!==c)return true;
  const a=e.a,A=L.people[a],row=players.find(u=>u[0]===a);
  if(e.k==='婚礼'){
    if(e.fixture.id!==f.id)throw Error('different wedding day');
    if(e.leave&&row)throw Error('player on leave played');
    const home=c===f.home,score=home?[f.result.home,f.result.away]:[f.result.away,f.result.home];
    e.follow='对'+e.fixture.other+'，'+s.world.clubs[c].name+' '+score.join('比')+'。'+A.name+(row?'出场。':e.leave?'在办婚礼。':'没有出场。');
  }else{
    if(!eligible.includes(a)||L.elig[a]===false)return true;
    if(e.k==='机会'){
     (e.checks??=[]).push([yearDay,!!row]);
     if(!row&&--e.left>0)return true;
     delete A.chance;
     if(row)delete A.scars[e.coach];else A.scars[e.coach]=e.id;
     change(L,s,e,a,e.coach,row?1:-1);
     e.follow=A.name+'在约定的第'+e.checks.length+'场'+(row?'出场，教练兑现承诺。':'仍未出场，教练失约。');
     if(!row&&yearDay<120)L.calls.push({due:yearDay+1,k:'兑现',parent:id});
    }else{
     if(!row)return true;
     e.follow=A.name+'下一次出场'+(row[1]?'打进'+row[1]+'球。':'仍没有进球。');
    }
  }
  e.followDay=yearDay;return false;
 });
}
export function closeLife(L,s){
 for(const id of L.open){
   const e=L.history[id-1];if(e.k==='婚礼')throw Error('missing fixture');
   e.follow='赛季结束前没有足够的后续出场记录，不判失约。';delete L.people[e.a].chance;
 }
 L.open=[];if(L.calls.length)throw Error('lost callback');
 for(const p of Object.values(L.people)){p.rest=0;delete p.out}
}
export function reviewLife(L,s){
 for(const e of L.history)if(e.review&&!e.follow&&e.year<s.season){
   const dest=s.world.clubs.find(t=>t.shirts.includes(e.a));
   const ct=s.world.contracts[e.a];
   if(dest?.id===e.c&&e.k==='转会'&&ct?.until>=s.season&&L.people[e.a].release?.end>=s.season)continue;
   e.follow=dest?.id===e.c?'季末仍由俱乐部完成续约，合同至第'+ct.until+'季。':dest?'新季注册在'+dest.name+'。':'新赛季未在联赛名单中。';
   e.reviewYear=s.season;
 }
}

export function dayLife(L,s,d,H,choose){
 const T=s.season*130+d;
 for(const item of L.calls.filter(it=>it.due===d)){
  const prev=L.history[item.parent-1],{a,b,c}=prev;
  if(item.k==='兑现'&&!L.people[a].scars[prev.coach])continue;
  const k=item.k;
  if(k==='破冰'&&rel(s,a,b)>0)continue;
  decide(L,s,scene(L,s,c,k,a,b,d,H[a],rng(prev.id,T),prev),choose);
 }
 L.calls=L.calls.filter(it=>it.due>d);
 if(d>=119)return;
 for(const t of s.world.clubs){
  const c=t.id,team=roster(s,c),R=rng(s.world.seed,'daily',T,c);
  const booked=t.shirts.some(a=>L.people[a].out);
  const tomorrow=s.weeks.find(w=>matchDay(w)===d+1);
  const f=tomorrow?.games.find(g=>g.away!=null&&[g.home,g.away].includes(c));
  for(const p of team){
   const a=p.id,A=L.people[a],h=H[a],age=years(s,p);
   if(A.lastAction>T-5||A.chance||A.out||!h)continue;
   const ok=(k,n=180)=>T-(L.last[a+'@'+k]??-999)>n;
   const can=k=>T-(L.last[c+'#'+k]??-999)>18&&ok(k);
   let k,bs=team.filter(v=>v!==p&&L.people[v.id].lastAction<T-3&&!L.people[v.id].out);
   if(!bs.length)continue;
   if(h.gone&&d<=18&&ok('告别')&&R()<.055)k='告别';
   else if(h.latest===d-1&&h.prevGoals>0&&can('闪光')&&R()<(h.prevGoals>=3?.85:h.now.goals===1?.26:.095))k='闪光';
   else if(h.latest===d-1&&group(p)===3&&h.dry>=5&&can('低谷')&&R()<.38)k='低谷';
   else if(h.latest===d-1&&h.streak>=6&&can('身体')&&R()<.072)k='身体';
   else if(d>28&&d<108&&h.last.length>=5&&h.last.slice(-5).filter(r=>r.g).length<=2&&can('机会')&&R()<.013+.004*A.firm)k='机会';
   else if(d>63&&s.world.contracts[a].until===s.season&&!retiring(s,p)&&can('续约')&&R()<.014-.002*A.aim&&!A.release)k='续约';
   else if(f&&d>0&&!booked&&!t.shirts.some(id=>L.people[id].out)&&!A.weddings&&age>=22&&age<=36&&group(p)!==0&&!ban(s,tomorrow.kind,c,t.shirts.indexOf(a)+1)&&can('婚礼')&&R()<.0017){
    const dest=f.home===c?f.away:f.home;
    h.next={id:f.id,other:s.world.clubs[dest].name,name:tomorrow.kind==='league'?'联赛':'杯赛'};k='婚礼';
   }
   else if(age>=32&&can('交棒')&&R()<.003)k='交棒';
   else if(R()<.0077){
    k=take(['物品','物品','物品','物品','聚餐','兴趣','公益','家事','采访'],R);
    if(!ok(k,k==='物品'?70:320)||T-(L.last[c+'#'+k]??-999)<(k==='物品'?5:23))continue;
    if(k==='家事'&&f)continue;
   }
   if(!k)continue;
   if(k==='交棒')bs=bs.filter(v=>years(s,v)<=22&&group(v)===group(p));
   if(k==='机会')bs=bs.filter(v=>group(v)===group(p));
   if(!bs.length)continue;
   const b=take(bs,R).id;
   const e=scene(L,s,c,k,a,b,d,h,R);
   L.last[c+'#'+k]=T;decide(L,s,e,choose);
  }
 }
}
