// Rebuild a public preview reel by replaying each original game to its end.
import {play} from './full-match.mjs';
import {sequences,outcome} from './sequences.mjs';
import {createHash} from 'node:crypto';
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const picks=[{"seed":205,"shot":165,"title":"弧顶到门前","digest":"9205bc7d81413629b6"},{"seed":207,"shot":49,"title":"门将扑出","digest":"66bb5c3fb5c0359c0e"},{"seed":206,"shot":191,"title":"禁区头球","digest":"e331bdcb871570bc40"},{"seed":101,"shot":159,"title":"封住射门","digest":"98e07f8004eafa4bb3"},{"seed":201,"shot":19,"title":"斜向起脚","digest":"6f8ec71e53cd061c2e"},{"seed":108,"shot":95,"title":"空中封堵","digest":"d721c10aca242fbea7"},{"seed":103,"shot":230,"title":"推向远角","digest":"38ec06ab036c3113b8"},{"seed":211,"shot":39,"title":"门前险情","digest":"295081716675bb481e"},{"seed":105,"shot":76,"title":"小角度打门","digest":"7f19f8171f4ff968f6"},{"seed":210,"shot":25,"title":"头球扑出","digest":"799b504cb0be31188a"},{"seed":104,"shot":237,"title":"十一号突击","digest":"b7187d84f404b8c6c2"},{"seed":106,"shot":244,"title":"长开衔接","digest":"c7b6f03d3ee4115862"},{"seed":244,"shot":180,"title":"右侧劲射","digest":"36e7dc8f7e7bb36e24"},{"seed":107,"shot":238,"title":"十号冲刺","digest":"caf85c04a1d58fb0a3"},{"seed":102,"shot":15,"title":"中路补射","digest":"452e0d51873fc53405"},{"seed":202,"shot":77,"title":"十二号抢点","digest":"4e35ef90af337e1d55"}];
for(const [n,p] of picks.entries()){
 if(process.argv[2]&&n!==Number(process.argv[2]))continue;
 const full=play(p.seed),digest=createHash('sha256').update(JSON.stringify(full.events.map(a=>[a.round,a.type,a.actor,a.next,a.ball,a.end,a.scoreAfter]))).digest('hex').slice(0,18);
 assert.equal(digest,p.digest);
 const r=sequences(full).find(q=>q.shot===p.shot);
 assert.ok(r);r.title=p.title;r.digest=digest;
 const a=r.list.find(e=>e.index===p.shot);
 console.log('TAPE',n+1,r.seed,r.shot,outcome(a),a.height,a.origin,r.list.map(e=>e.type+'-'+e.actor).join(' '));
 writeFileSync('broadcast/fixture-'+(n+1)+'.json',JSON.stringify(r))
}