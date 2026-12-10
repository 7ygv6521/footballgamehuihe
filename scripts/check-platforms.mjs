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
try {
  for (const wx of [false, true]) {
    const page = await browser.newPage({ viewport: { width: 1100, height: 740 } }),
      errors = [];
    page.on('pageerror', (e) => {
      errors.push(e.message);
      console.error(e.stack);
    });
    page.on('console', (m) => {
      if (m.type() === 'error') console.error(m.text());
    });
    await page.goto(origin + (wx ? '/wx-test.html' : '/game-v5-63/'));
    await page.evaluate(async (wx) => {
      window.g = wx
        ? await WxMatch.ready
        : (await import(document.querySelector('script[type=module]').src)).game;
    }, wx);
    if (wx) {
      await page.waitForFunction(() => window.wxEvents?.start);
      await page.waitForTimeout(200);
      await page.evaluate(() => {
        const touch = (x, y) =>
          window.wxEvents.start({
            changedTouches: [
              {
                clientX: (x * innerWidth) / 1920,
                clientY: (innerHeight - (innerWidth / 1920) * 1080) / 2 + (y * innerWidth) / 1920,
              },
            ],
          });
        touch(510, 30);
        touch(350, 140);
        if (g.state.formationIndex !== 1) throw Error('阵型触控未生效');
        touch(95, 55);
      });
    }
    const result = await page.evaluate(async (wx) => {
      const g = window.g,
        cmd = g.teamCommands;
      for (let i = 0; i < cmd.presets.length; i++) {
        if (!cmd.chooseFormation(i) || g.state.formationIndex !== i) throw Error('阵型 ' + i);
      }
      if (!wx) {
        document.getElementById('show-formation').click();
        const presets = document.querySelectorAll('#formation-presets button');
        presets[0].click();
        if (g.state.formationIndex !== 0) throw Error('网页选阵型');
        document.getElementById('close-formation').click();
      }
      cmd.chooseFormation(0);
      const first = cmd.at(1),
        second = cmd.at(2);
      const a = { kind: 'field', index: 1, expected: first.num },
        b = { kind: 'field', index: 2, expected: second.num };
      if (!cmd.exchange(a, b) || cmd.exchange(a, b) || cmd.at(2) !== first) throw Error('重复换位');
      const sub = g.benches[0].findIndex((p) => !p.role.includes('门将'));
      if (
        !cmd.exchange({ kind: 'bench', index: sub }, { kind: 'field', index: 1 }) ||
        g.state.subsUsed[0] !== 0
      )
        throw Error('赛前换人');
      if (!g.setLane('left') || !g.setOrder('counter') || !g.setObjective(0))
        throw Error('教练指令');
      g.startMatch();
      if (cmd.chooseFormation(1) || g.setObjective(1)) throw Error('比赛中锁定');
      return { version: g.buildMatchRecord().gameVersion };
    }, wx);
    await page.waitForFunction(() => g.state.actionHistory.length >= 3, null, { timeout: 100000 });
    const paused = await page.evaluate((wx) => {
      if (wx) wxEvents.hide();
      else g.setSuspended(true);
      return JSON.stringify([
        g.state.round,
        g.state.actionsInRound,
        g.state.actionHistory.length,
        g.state.event?.elapsed,
        g.state.score,
      ]);
    }, wx);
    await page.waitForTimeout(450);
    assert.equal(
      await page.evaluate(() =>
        JSON.stringify([
          g.state.round,
          g.state.actionsInRound,
          g.state.actionHistory.length,
          g.state.event?.elapsed,
          g.state.score,
        ]),
      ),
      paused,
    );
    await page.evaluate((wx) => {
      if (wx) wxEvents.show();
      else g.setSuspended(false);
    }, wx);
    await page.waitForFunction(() => g.state.actionHistory.length >= 5, null, { timeout: 90000 });
    if (wx) {
      await page.evaluate(
        async (legacy) => {
          const g = window.g;
          await g.projectRecords.archive();
          await g.projectRecords.flush();
          const record = JSON.parse(legacy);
          const { createWXArchive } = await import('/wx-archive-test.js');
          const store = createWXArchive(window.wx);
          store.save(legacy);
          const reopened = createWXArchive(window.wx);
          if (
            reopened.read(record.projectRecordId).events.length !== record.events.length ||
            !reopened.list().some((x) => x.id === g.projectRecords.current().projectRecordId)
          )
            throw Error('本地比赛记录丢失');
        },
        fs.readFileSync(process.env.LEGACY_RECORD, 'utf8'),
      );
    }
    const metrics = await page.evaluate(() => g.state.playbackDiagnostics);
    const full = await page.evaluate(async (wx) => {
      const g = window.g;
      g.setSuspended(true);
      let subs = 0,
        steps = 0;
      while (g.state.phase !== 'end' && steps++ < 2000) {
        if (g.state.phase === 'halftime') {
          for (let n = 0; n < 5; n++) {
            const incoming = g.benches[0].findIndex((p) => !p.sentOff && !p.role.includes('门将'));
            const slot = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].find((i) => !g.teamCommands.at(i).sentOff);
            if (
              !g.teamCommands.exchange(
                { kind: 'bench', index: incoming },
                { kind: 'field', index: slot },
              )
            )
              throw Error('中场换人失败');
          }
          subs = g.state.subsUsed[0];
          if (
            subs !== 5 ||
            g.teamCommands.exchange({ kind: 'bench', index: 1 }, { kind: 'field', index: 3 })
          )
            throw Error('换人上限');
          g.resumeSecondHalf();
          continue;
        }
        if (g.state.phase === 'tactics') g.advanceRound();
        if (!g.state.event) g.chooseAutoAction(g.state.nextSide);
        const e = g.state.event;
        if (!e) continue;
        e.elapsed = e.duration;
        g.updateEventMotion(e);
        g.finishEvent();
      }
      if (g.state.phase !== 'end' || !subs) throw Error('未到终场');
      await g.projectRecords.archive();
      await g.projectRecords.flush();
      if (wx) {
        const { createWXArchive } = await import('/wx-archive-test.js');
        const store = createWXArchive(window.wx),
          id = g.projectRecords.current().projectRecordId;
        if (store.read(id).events.length !== g.state.actionHistory.length)
          throw Error('终场本机历史不完整');
      }
      return { steps, score: g.state.score, recorded: g.state.actionHistory.length, subs };
    }, wx);
    console.log('FULL_MATCH', wx, full);
    assert.ok(metrics.completedPlans > 0 && !metrics.workerErrors, JSON.stringify(metrics));
    assert.deepEqual(errors, []);
    console.log(wx ? 'WX_HOST' : 'WEB', result, metrics.completedPlans);
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
