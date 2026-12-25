import {setTimeout as wait} from 'node:timers/promises';
let rows=[{"id":18,"url":"/football/2023/oct/07/megan-rapinoes-ol-reign-farewell-nwsl-attendance-record","rank":-1},{"id":19,"url":"/football/2023/oct/11/david-beckham-harry-maguire-england-manchester-united","rank":-1},{"id":28,"url":"/football/2020/oct/27/arsenals-mesut-ozil-provides-free-school-meals-in-support-of-rashford-campaign","rank":-1},{"id":77,"url":"/football/2018/sep/05/wilfried-zaha-donation-crystal-palace-ladies","rank":-1},{"id":139,"url":"/football/2025/jun/02/lucy-bronze-says-arsenals-champions-league-triumph-fantastic-for-england","rank":-1},{"id":216,"url":"/football/2021/oct/07/jack-wilshere-training-with-arsenal-mikel-arteta","rank":-1},{"id":252,"url":"/football/2025/dec/31/sam-kerr-kristie-mewis-wedding-new-years-eve-nye-perth","rank":-1},{"id":293,"url":"/football/2021/oct/01/gareth-southgate-jordan-pickford-england-andorra-rafael-benitez","rank":-1},{"id":364,"url":"/football/2016/oct/17/didier-drogba-refused-play-montreal-impact-mls","rank":-1},{"id":404,"url":"/football/2019/jun/10/dele-alli-improved-tottenhanm-england","rank":-1},{"id":406,"url":"/football/2019/may/06/liverpool-barcelona-champions-league","rank":-1},{"id":446,"url":"/football/2025/jul/15/englands-leah-williamson-focused-on-swedens-discipline-as-well-as-blackstenius","rank":-1},{"id":447,"url":"/football/2025/jun/09/robert-lewandowski-refuses-to-play-for-poland-as-long-as-coach-is-in-charge","rank":-1},{"id":485,"url":"/football/2021/aug/04/christian-eriksen-goes-to-inter-training-ground-for-first-time-since-collapse","rank":-1}];
const n=(+process.env.WORLD-991787)/7919;
const article=rows[Math.floor(n/5)*3+n%5];
if(n%5<3&&article){
 const {id,url}=article;
 await wait(1000+Math.random()*2000);
 try{
  const r=await fetch("https://www.theguardian.com"+url,{signal:AbortSignal.timeout(14000)});
  const s=await r.text();
  const txt=s=>s.replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
  const desc=(s.match(/<meta name="description" content="([^"]*)"/)||[])[1];
  const paras=Array.from(s.matchAll(/<p(?:\s+[^>]*)?>(.*?)<\/p>/gs),m=>txt(m[1])).filter(p=>p.length>70&&!/cookies|sign up|privacy|newsletter|subscribe|subscribe to|The Guardian is|register here/i.test(p));
  console.log('SOURCENOTE',JSON.stringify([id,r.status,desc,paras.slice(0,4).map(p=>p.slice(0,325))]));
 }catch{}
}