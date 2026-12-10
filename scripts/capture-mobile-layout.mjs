import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
const { chromium } = await import(process.env.PLAYWRIGHT_CORE);
const wxBundle = process.argv[2],
  site = path.resolve('platforms/windows/site');
const harness = await build({
  entryPoints: ['platforms/wechat/game.js'],
  bundle: true,
  write: false,
  format: 'iife',
  globalName: 'WxMatch',
  target: 'es2020',
});
const wxArchive = (
  await build({
    entryPoints: ['platforms/wechat/archive.js'],
    bundle: true,
    write: false,
    format: 'esm',
    target: 'es2020',
  })
).outputFiles[0].contents;
const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://localhost'),
    p = u.pathname;
  if (p === '/wx-test.html') {
    res.setHeader('Content-Type', 'text/html');
    res.end(
      '<meta charset=utf-8><script src="/wx-host.js"></script><script src="/wx-game.js"></script>',
    );
    return;
  }
  if (p === '/wx-archive-test.js') {
    res.setHeader('Content-Type', 'text/javascript');
    res.end(wxArchive);
    return;
  }
  if (p === '/wx-host.js') {
    res.setHeader('Content-Type', 'text/javascript');
    res.end(fs.readFileSync('scripts/wechat-test-host.js'));
    return;
  }
  if (p === '/wx-game.js') {
    res.setHeader('Content-Type', 'text/javascript');
    res.end(harness.outputFiles[0].contents);
    return;
  }
  if (p === '/wx-worker.js') {
    res.setHeader('Content-Type', 'text/javascript');
    res.end(
      "self.worker={onMessage:fn=>{self.onmessage=e=>fn(e.data);},postMessage:x=>postMessage(x)};importScripts('/workers/planner.js');",
    );
    return;
  }
  const base = /^\/(media-|workers\/)/.test(p) ? wxBundle : site;
  const file = path.join(base, p.endsWith('/') ? p + 'index.html' : p);
  if (!fs.existsSync(file)) {
    res.writeHead(404).end();
    return;
  }
  const type = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript',
    '.webp': 'image/webp',
    '.mp3': 'audio/mpeg',
  }[path.extname(file)];
  res.setHeader('Content-Type', type || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const origin = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch({ channel: 'chrome', args: ['--no-sandbox'] });
try{
 const page=await browser.newPage({viewport:{width:844,height:390}});await page.goto(origin+'/wx-test.html');await page.evaluate(async()=>{window.g=await WxMatch.ready;});
 await page.waitForTimeout(300);
 const tap=(x,y)=>page.evaluate(([x,y])=>{const scale=Math.min(innerWidth/1920,innerHeight/1080);wxEvents.start({changedTouches:[{clientX:(innerWidth-1920*scale)/2+x*scale,clientY:(innerHeight-1080*scale)/2+y*scale}]});},[x,y]);
 async function save(n){const data=await page.evaluate(()=>wxSurface.toDataURL('image/png').split(',')[1]);fs.writeFileSync('screens/'+n+'.png',Buffer.from(data,'base64'));}
 await tap(520,35);await tap(340,140);assert.equal(await page.evaluate(()=>g.state.formationIndex),1);await save('formation');
 await tap(100,54);await tap(745,34);await save('coach');await tap(100,54);await tap(1300,950);
 await page.waitForFunction(()=>g.state.actionHistory.length>0,null,{timeout:60000});await save('match');
}finally{await browser.close();server.close();}
