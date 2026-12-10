import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir=process.argv[2],out=process.argv[3];
fs.mkdirSync(out,{recursive:true});
const data={};
const metrics=['fouls','yellow','red','straight','second','goals','events','otherFouls'];
const decode=v=>({...v,goals:v.score[0]+v.score[1]});
for(const variant of ['live','trial']){
 const games=fs.readdirSync(dir).filter(n=>n.startsWith(variant+'-')).map(n=>decode(JSON.parse(fs.readFileSync(path.join(dir,n))))).sort((a,b)=>a.seed-b.seed);
 const totals=Object.fromEntries(metrics.map(k=>[k,games.reduce((v,g)=>v+g[k],0)])),rows={},players={};
 for(const g of games)for(const [dest,src] of [[rows,g.rows],[players,g.players]])for(const [name,row]of Object.entries(src)){
   const sum=dest[name]??={tries:0,wins:0,fouls:0,wonFouls:0};for(const k of Object.keys(sum))sum[k]+=row[k];
 }
 data[variant]={n:games.length,totals,rows,players,games};
}
assert.equal(data.trial.n,96);assert.equal(data.live.n,96);
const diffs={};
for(const k of metrics){
 const ds=data.trial.games.map((g,i)=>{assert.equal(g.roster,data.live.games[i].roster);assert.equal(g.seed,data.live.games[i].seed);return g[k]-data.live.games[i][k];});
 const mean=ds.reduce((a,b)=>a+b,0)/ds.length,se=Math.sqrt(ds.reduce((a,b)=>a+(b-mean)**2,0)/(ds.length-1)/ds.length);
 diffs[k]=[mean,mean-1.985*se,mean+1.985*se];
}
const csv=(name,header,rows)=>fs.writeFileSync(path.join(out,name),'\uFEFF'+[header,...rows].map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n'));
csv('每场比赛.csv',['版本','开局','我方进球','对方进球','犯规','黄牌','红牌','直接红牌','两黄变红'],Object.entries(data).flatMap(([k,d])=>d.games.map(g=>[k,g.seed,...g.score,g.fouls,g.yellow,g.red,g.straight,g.second])));
csv('个人抢断.csv',['版本','队伍','号码','姓名','场上角色','尝试','抢赢','失败','犯规','抢赢后犯规'],Object.entries(data).flatMap(([k,d])=>Object.entries(d.players).map(([p,r])=>[k,...p.split('|'),r.tries,r.wins,r.tries-r.wins,r.fouls,r.wonFouls])));
for(const d of Object.values(data)){d.zeroRed=d.games.filter(g=>g.red===0).length;delete d.games;}
const report={...data,diffs};fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify(report,null,2));console.log('SUMMARY '+JSON.stringify(report));
