// Shared by the calendar, match chapters, archive and plain text export.
// Narration and direct speech are different beats. Don't assume that a player
// named in yesterday's report is automatically in today's conversation.
const inner=t=>t.replaceAll('“','‘').replaceAll('”','’');
export function quote(name,t){return name+'：“'+inner(t)+'”'}
export function compose(e,F){
 const {people:P, jobs, squad}=F;
 const name=i=>P[i]?.name||F.names[i];
 const q=F.schedule||{}, lines=[];
 const known=new Set();
 const cast=new Set([e.a,e.b,...(e.participants||[]),...e.lines.map(l=>l.id)].filter(Boolean));
 const mention=t=>{for(const id of cast)if(name(id)&&t.includes(name(id)))known.add(id)};
 const remote=e.issue?.flags?.remote;
 const heard=[];
 const place=q.road?'客场酒店':q.recovery?'恢复训练结束后':q.training?'训练间隙':q.free?'休息日':'赛后';
 const chat=e.family==='private'&&(e.audit?.kind==='日常'||e.audit?.kind==='场外'||e.issue?.parent);
 function bridge(id){
  const x=name(e.a),y=name(id);
  if(jobs[id])return '';
  if(id===e.a||!squad[id])return '';
  if(remote)return x+'给老队友'+y+'发了条消息。';
  if(chat){
   const context={
    account:x+'把家庭群的截图拿给队友'+y+'看。',
    collector:x+'给队友'+y+'看了卖家发的照片。',
    boxes:x+'拍了张鞋盒的照片发给队友'+y+'。',
    parents:x+'把照片给身旁的'+y+'看。',
    school:x+'把这通电话讲给队友'+y+'听。',
    pickupTrain:'回程路上，'+x+'给队友'+y+'发了条语音，说起刚才的事。',
    addressBook:'吃完饭，'+x+'在队群里说起这件事。队友'+y+'问他。',
    remote:x+'把视频拿给队友'+y+'看。',
    oldclub:x+'把手机递给队友'+y+'。',
    boots:x+'开了免提，队友'+y+'也听见了。',
    dog:x+'把照片转给了上次帮忙照看狗的'+y+'。',
    apart:x+'拿着地图又去找'+y+'商量。'
   }[e.audit.route];
   if(context)return context;
   if(q.road)return x+'把这事说给同屋的队友'+y+'听。';
   if(q.free)return x+'把这事发给了队友'+y+'。';
   return x+'跟队友'+y+'聊起了这件事。';
  }
  if(e.family==='short'&&e.audit.mode==='squad'&&q.training)return '一起看录像的队友'+y+'凑了过来。';
  if(e.family==='short')return q.free?x+'把这事发到了队群里。队友'+y+'回了一句。':
   q.road?'同屋的'+y+'听了，接过话来。':'队友'+y+'也在场。';
  return '';
 }
 for(const line of e.lines){
  if(typeof line==='string'){mention(line);lines.push(line);continue}
  const id=line.id;
  if(!known.has(id)&&lines.length){
   const link=bridge(id);
   if(link){lines.push(link);mention(link)}
  }
  const role=jobs[id]||(squad[id]&&id!==e.a&&!known.has(id)?'队友':'');
  heard.push([id,known.has(id)?'introduced':role||'lead']);
  known.add(id);mention(line.text);
  lines.push({...line,job:role||undefined});
 }
 const warm=e.audit?.mode==='warm'||['aside/parents','life/gesture','echo/secondTake','life/empty'].includes(e.issue?.channel);
 e.story={place,heard,tone:warm?'温情':e.choices?.length?'抉择':'日常',source:e.issue?.basis||e.audit?.fact||e.issue?.channel||e.key};
 return lines;
}
export function officeScene(e,L){
 // All participants in a direct conversation are identified before a decision.
 const a=L.people[e.a].name,b=L.people[e.b].name;
 const prior=e.prev&&L.history[e.prev-1];
 const who={机会:a+'来问自己的出场机会。同位置的'+b+'也想听听你怎么安排轮换。',续约:'董事长想听听你对'+a+'的用人安排。',
  交棒:'队里的老将'+a+'想邀请同位置的小将'+b+'一起复盘。',
  家事:'明天轮到'+a+'参加球队的社区活动，队友'+b+'也在值班群里。',
  低谷:a+'找你商量怎么打破进球荒，队友'+b+'陪他一起来了。',
  兑现:a+'带着上次的出场约定来找你，队友'+b+'陪他一起来了。',
  婚礼:a+'带着婚宴请柬来找你。队友'+b+'也来帮他想办法。'};
 if(who[e.k]&&!(e.k==='婚礼'&&e.awayWedding))e.lines.unshift(who[e.k]);
 e.story={place:e.place||e.period,tone:e.k==='告别'?'温情':'抉择',source:prior?.title||e.k};
 return e;
}
