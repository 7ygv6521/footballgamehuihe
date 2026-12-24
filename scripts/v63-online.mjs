import puppeteer from 'puppeteer-core';
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const page=await browser.newPage();
const errors=[];
page.on("dialog",d=>d.accept());
page.on('pageerror',e=>{console.log('ERROR',e.message.slice(0,140));errors.push(e.message)});
page.on('console',msg=>{if(msg.type()==='error')console.log('LOG',msg.text().slice(0,130))});
try{
 const r=await page.goto(process.env.URL,{timeout:75000,waitUntil:'domcontentloaded'});
 console.log('URL',page.url(),r.status(),r.headers()['content-type']);
 const click=async q=>{await page.waitForSelector(q,{visible:true,timeout:12000});await page.click(q);await page.waitForFunction(()=>!document.querySelector('#app[aria-busy]'))};
 const act=k=>click('[data-do="'+k+'"]');
 await act('new/1');await click('#start-league');
 await click('[data-do^="answer/draft"]');await click('[data-do^="answer/draft"]');
 await act('go/team');await page.waitForSelector('.teamcols');
 await act('go/home');await act('advance');
 console.log('PASS start and draft');
 await page.click('[data-do="play"]');
 await page.waitForFunction(()=>document.querySelector('.app-nav')?.innerText.includes('联赛'),{timeout:45000});
 console.log('PASS match',await page.$eval('.app-nav',e=>e.innerText.slice(0,110)));
 await page.click('#restart-match');await page.waitForSelector('.match',{timeout:45000});
 console.log('PASS return',errors.length);if(errors.length)throw Error('browser errors');
} catch(e){console.log('FAILED',e.message,await page.evaluate(()=>document.body.innerText.slice(0,180)));process.exitCode=1}
finally{await browser.close()}