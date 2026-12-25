import {execFileSync} from 'node:child_process';
const groups=[
['Marcus_Rashford','Kyle_Walker','John_Stones'],
['Jamie_Vardy','Lamine_Yamal','Phil_Foden'],
['Mario_Balotelli','Wojciech_Szcz%C4%99sny','Jack_Grealish'],
['Sadio_Man%C3%A9','N%27Golo_Kant%C3%A9','Son_Heung-min'],
['Thibaut_Courtois','Antoine_Griezmann','Ousmane_Demb%C3%A9l%C3%A9'],
['Peter_Crouch','Marc_Cucurella','Jude_Bellingham']];
const days=['2022/dec/31','2022/dec/11','2024/jun/29','2016/may/25','2018/sep/17','2024/jul/19'];
const wanted=/oversle|slep[t]|alarm|late for|cat in|stray cat|cat dave|wedding|homework|exam|school|video game|hair|dyed|fortnite|barber|smoking|smoke|gaming|celebration|playstation|video games|social media|live stream|fan.s house|curry|mosque|supermarket|pub |hotel|midnight|hobby|birthday|room.mate|curfew|FIFA game|holiday|haircut|flatmate|luggage|gamer/i;
const slot=(Number(process.env.WORLD)-991787)/7919;
const fetchPage=u=>{try{return execFileSync('curl',['-LsSf','--max-time','12',u],{maxBuffer:9000000,encoding:'utf8',stdio:['ignore','pipe','ignore']})}catch{return ''}};
if(slot%5===0){
 const num=slot/5;
 for(const id of groups[num]){
 const html=fetchPage('https://en.wikipedia.org/wiki/'+id);
 const links=[...html.matchAll(/<a [^>]*href="(https?:\/\/[^"]+)"[^>]*>([^<]{9,230})<\/a>/g)].map(x=>[x[1],x[2]]).filter(([u,t])=>wanted.test(t)&&!/archive|wikimedia/.test(u));
 console.log('REFERENCES',JSON.stringify([id,html.length,links.slice(-15)]));
 }
 const day=days[num],html=fetchPage('https://www.theguardian.com/football/'+day+'/all');
 const links=[...new Set([...html.matchAll(/href="((?:https:\/\/www.theguardian.com)?\/football\/[^"]+)"/g)].map(m=>m[1]).filter(m=>m.includes(day)))];
 console.log('DAYLINKS',JSON.stringify([day,html.length,links.slice(0,35)]));
}

import fs from 'node:fs';fs.writeFileSync(process.argv[2],'[]');
