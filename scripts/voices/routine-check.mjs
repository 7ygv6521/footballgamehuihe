import {execFileSync} from 'node:child_process';
const fetchPage=u=>{try{return execFileSync('curl',['-LsSf','--max-time','12',u],{maxBuffer:9000000,encoding:'utf8',stdio:['ignore','pipe','ignore']})}catch{return ''}};
const urls=["https://www.theguardian.com/football/2022/dec/31/rashford-dropped-by-united-because-of-an-internal-disciplinary-incident","https://www.theguardian.com/football/2022/nov/21/englands-jack-grealish-keeps-promise-to-fan-with-goal-celebration-against-iran","https://www.bbc.co.uk/sport/football/45551585","https://www.theguardian.com/football/article/2024/jun/29/pfa-training-camp-released-players-football","https://www.arsenal.com/news/szczesny-the-truth-about-the-smoking-incident-a20EE0k9MXPG","https://www.telegraph.co.uk/football/2016/03/05/marcus-rashford-helped-manchester-united-slay-arsenal-but-was-ba/"];
const slot=(Number(process.env.WORLD)-991787)/7919;
if(slot%5===0){
 const i=slot/5,html=fetchPage(urls[i]);
 const plain=t=>t.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
 const pp=[...html.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)].map(m=>plain(m[1])).filter(l=>l.length>52&&/Rashford|oversle|alarm|Grealish|celebrat|Finlay|Kant|mosque|curry|train|released|smok|school|family/i.test(l));
 console.log("STUDY",JSON.stringify({i,bytes:html.length,head:plain(html.match(/<title[^>]*>(.*?)<\/title>/)?.[1]||''),excerpts:pp.slice(0,9).map(x=>x.slice(0,255))}));
}
import fs from 'node:fs';fs.writeFileSync(process.argv[2],'[]');