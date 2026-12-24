// Optional board mandates. The career remains playable after the initial term.
export const scenarios={
 free:['自由执教','3,000 万开局，自主选择每季目标。没有期限。'],
 roots:['青训立队','1,900 万、青训中心 2 级。三季内，单季联赛前四，且当季有 3 位本队青训生各出场至少 10 次。'],
 rebuild:['重整旗鼓','1,200 万、600 万垫款、看台 1 级。三季内，单季联赛前五、还清垫款且结余达到 1,500 万。'],
 crown:['双线争冠','3,000 万、训练基地 1 级。三季内至少夺得一次联赛冠军和一次杯赛冠军，可以分开完成。']
};
export function mandate(s,type){
 if(!Object.hasOwn(scenarios,type))throw Error('未知执教方案');
 const t=s.world.clubs[s.club];
 if(type==='roots'){t.balance=19000;t.facilities.academy=2}
 if(type==='rebuild'){t.balance=12000;t.debt=6000;t.facilities.stand=1}
 if(type==='crown')t.facilities.training=1;
 s.world.mandate={type,rows:[]};
}
export function snapshot(s,table,cup){
 const t=s.world.clubs[s.club],rank=table.findIndex(r=>r.club===s.club)+1;
 const youth=t.shirts.filter(k=>s.world.contracts[k].homegrown).map(k=>[s.world.people[k].name,s.stats[k]?.teams[s.club]?.games||0]).sort((a,b)=>b[1]-a[1]);
 return {season:s.season,rank,league:rank===1,cup:cup===s.club,points:table[rank-1].pts,net:t.balance-s.startBalance[s.club],cash:t.balance,debt:t.debt||0,
  youth:youth.filter(([,n])=>n>=10).length,prospects:youth.slice(0,3),
  growth:s.news.filter(e=>e.c===s.club&&e.what==='成长').length,kept:s.promises.filter(q=>q.done==='兑现').length};
}
export function review(s,rows,cup){
 const m=s.world.mandate;
 if(!m||m.type==='free'||m.closed||m.rows.some(r=>r.season===s.season))return;
 const result=snapshot(s,rows,cup);
 m.rows.push(result);
 const ok=m.type==='roots'?result.youth>=3&&result.rank<=4:
  m.type==='rebuild'?result.rank<=5&&!result.debt&&result.cash>=15000:
  m.rows.some(r=>r.league)&&m.rows.some(r=>r.cup);
 if(ok||m.rows.length===3)m.closed=ok?'达成':'未达成';
 const title=scenarios[m.type][0]+' · '+(m.closed||'阶段评估');
 const body='第 '+s.season+' 季联赛第 '+result.rank+' 名，青训主力 '+result.youth+' 人。'+(m.closed?'委托已结束，可继续自由执教。':scenarios[m.type][1]);
 s.inbox.unshift({id:'mandate',day:s.day,title,body,read:false});
}
