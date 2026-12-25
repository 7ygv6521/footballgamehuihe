import {setTimeout as wait} from 'node:timers/promises';
const names=Array.from(new Set(["lionel-messi","cristiano-ronaldo","neymar","kylian-mbappe","wayne-rooney","harry-kane","son-heung-min","gareth-bale","erling-haaland","marcus-rashford","bukayo-saka","paul-pogba","jack-grealish","cole-palmer","jude-bellingham","sergio-aguero","didier-drogba","zlatan-ibrahimovic","vinicius-junior","karim-benzema","luka-modric","ronaldinho","luis-suarez","gareth-barry","fernando-torres","harry-maguire","lamine-yamal","declan-rice","jamie-vardy","mario-balotelli","raheem-sterling","eden-hazard","antoine-griezmann","kevin-de-bruyne","eric-cantona","david-beckham","virgil-van-dijk","david-de-gea","john-terry","frank-lampard","steven-gerrard","david-villa","robert-lewandowski","thierry-henry","phil-foden","theo-walcott","mesut-ozil","robin-van-persie","patrice-evra","rio-ferdinand","christian-eriksen","joe-hart","petr-cech","casemiro","christian-pulisic","wilfried-zaha","romelu-lukaku","dele-alli","daniel-sturridge","sadio-mane","trent-alexander-arnold","jordan-henderson","alisson-becker","andy-carroll","alexis-sanchez","jordan-pickford","mohamed-salah","richarlison","kai-havertz","sergio-ramos","cesc-fabregas","ilkay-gundogan","joshua-kimmich","toni-kroos","thibaut-courtois","manuel-neuer","hugo-lloris","gerard-pique","sergio-busquets","dani-alves","kieran-trippier","harry-kewell","kyle-walker","jesse-lingard","jack-wilshere","mason-mount","jadon-sancho","alex-oxlade-chamberlain","vincent-kompany","marcus-thuram","rodri","antony","martin-odegaard","martinelli","erin-cuthbert","leah-williamson","ella-toone","lucy-bronze","georgia-stanway","lauren-james","sam-kerr","alex-morgan","megan-rapinoe","beth-mead","alexia-putellas","alessia-russo","mary-earps","rachel-daly","fran-kirby","lauren-hemp","aitana-bonmati","millie-bright","chloe-kelly","vivianne-miedema","ada-hegerberg"]));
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