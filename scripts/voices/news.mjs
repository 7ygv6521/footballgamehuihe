import {setTimeout as wait} from 'node:timers/promises';
const names=Array.from(new Set(["luka-modric?page=3","christian-eriksen?page=3","ronaldinho?page=3","joe-hart?page=3","millie-bright?page=3","luis-suarez?page=3","gareth-barry?page=3","fernando-torres?page=3","christian-pulisic?page=3","jack-wilshere?page=3","harry-maguire?page=3","wilfried-zaha?page=3","dele-alli?page=3","jamie-vardy?page=3","daniel-sturridge?page=3","mario-balotelli?page=3","harry-kane?page=3","jordan-pickford?page=3","leah-williamson?page=3","mohamed-salah?page=3","gareth-bale?page=3","lucy-bronze?page=3","erling-haaland?page=3","john-terry?page=3","marcus-rashford?page=3","frank-lampard?page=3","lauren-james?page=3","sergio-aguero?page=3","theo-walcott?page=3","manuel-neuer?page=3","alessia-russo?page=3","didier-drogba?page=3","mesut-ozil?page=3","mary-earps?page=3","zlatan-ibrahimovic?page=3","robin-van-persie?page=3","vinicius-junior?page=3","luka-modric?page=6","christian-eriksen?page=6","ronaldinho?page=6","joe-hart?page=6","luis-suarez?page=6","gareth-barry?page=6","fernando-torres?page=6","christian-pulisic?page=6","jack-wilshere?page=6","harry-maguire?page=6","wilfried-zaha?page=6","dele-alli?page=6","jamie-vardy?page=6","daniel-sturridge?page=6","mario-balotelli?page=6","harry-kane?page=6","jordan-pickford?page=6","leah-williamson?page=6","mohamed-salah?page=6","gareth-bale?page=6","lucy-bronze?page=6","erling-haaland?page=6","john-terry?page=6","marcus-rashford?page=6","frank-lampard?page=6","lauren-james?page=6","sergio-aguero?page=6","theo-walcott?page=6","manuel-neuer?page=6","alessia-russo?page=6","didier-drogba?page=6","mesut-ozil?page=6","mary-earps?page=6","zlatan-ibrahimovic?page=6","robin-van-persie?page=6","vinicius-junior?page=6"]));
const n=(+process.env.WORLD-991787)/7919;
function clean(str){return str.replace(/&amp;/g,'&').replace(/&quot;|&#34;/g,'"').replace(/&#x27;|&#39;|&apos;/g,"'").replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()}
for(let h=n;h<names.length;h+=30){
 const slug=names[h],url='https://www.theguardian.com/football/'+slug;
 await wait(3500+Math.floor(Math.random()*1100));
 try{
 const resp=await fetch(url,{signal:AbortSignal.timeout(12000)});
 if(resp.status===429||resp.status===403)break;
 const s=await resp.text();let out=[];
 for(const match of s.matchAll(/<a [^>]*href="(?:https:\/\/www\.theguardian\.com)?(\/(?:football|sport)\/\d{4}\/[a-z]{3}\/\d{1,2}\/[^"?/#]+)"[^>]*>([\s\S]*?)<\/a>/gi)){
 const [raw,path,inner]=match;
 const t=clean(raw.match(/aria-label="([^"]+)"/)?.[1]||inner);
 if(t.length<20||out.some(a=>a[0]===path))continue;
 out.push([path,t]);
 }
 console.log("CATALOG",JSON.stringify([slug,resp.status,out]));
 }catch(e){console.log("CATALOG",JSON.stringify([slug,0,[]]))}
}