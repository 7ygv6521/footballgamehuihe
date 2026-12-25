const urls=["https://www.theguardian.com/football/2025/mar/01/all","https://www.theguardian.com/football/football+tone/interviews?page=2","https://www.theguardian.com/football/all?page=9","https://www.skysports.com/football/news/archive/2025/03","https://football-italia.net/wp-json/wp/v2/posts?per_page=100&page=9&_fields=link,title,excerpt","https://www.football365.com/wp-json/wp/v2/posts?per_page=100&page=4&_fields=link,title,excerpt","https://www.theguardian.com/football/2025/mar/1/all","https://feeds.bbci.co.uk/sport/football/rss.xml","https://www.goal.com/en/news/2","https://www.espn.com/soccer/archives","https://www.theguardian.com/football/2024/dec/17/all","https://www.theguardian.com/football/series/footballinterviews"]
const n=(+process.env.WORLD-991787)/7919;
async function get(url){
try{
const r=await fetch(url,{signal:AbortSignal.timeout(9000)});
const s=await r.text();
console.log("PRESS",n,r.status,s.length,s.match(/<title[^>]*>(.*?)<\/title>/s)?.[1]?.trim().slice(0,80),s.slice(0,75).trim(),(s.match(/href="[^"]*football\/20/g)||[]).length);
let i=s.search(/href="[^"]*football\/20/);if(i>=0)console.log('NEWSFORMAT',n,s.slice(i-30,i+560).replace(/\s+/g,' ').slice(0,460))
}catch(e){console.log("PRESS",n,e.message)}
}
if(n%5<2)await get(urls[Math.floor(n/5)*2+n%5]);