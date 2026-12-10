import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { Worker } from 'node:worker_threads';
import { build } from 'esbuild';
import { createRequire } from 'node:module';
import os from 'node:os';
import {
  playbackCheckpoint,
  compactPlaybackHistory,
} from '../src/game/presentation/continuous-preplan.js';
import { copyForPlaybackTransfer } from '../src/game/presentation/continuous-transfer.js';
const wechatRequire = createRequire(new URL('../platforms/wechat/package.json', import.meta.url));
const { parse, stringify } = await import(pathToFileURL(wechatRequire.resolve('devalue')));
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'football-workers-')),
  old = process.argv[3];
const threads = [];
for (const [name, entry] of [
  ['old', path.join(old, 'src/game/presentation/continuous-worker.js')],
  ['web', 'src/game/presentation/continuous-worker.js'],
  ['wx', 'platforms/wechat/worker.js'],
]) {
  const file = path.join(out, name + '.cjs');
  await build({
    entryPoints: [entry],
    outfile: file,
    bundle: true,
    format: 'iife',
    target: 'es2020',
  });
  threads.push(
    new Worker(new URL('./platform-test-worker.cjs', import.meta.url), {
      workerData: { file, wx: name === 'wx' },
    }),
  );
}
function collect(thread, source, wx) {
  return new Promise((resolve, reject) => {
    const rows = [],
      timeout = setTimeout(() => done(Error('预计算超时')), 90000);
    function done(err) {
      clearTimeout(timeout);
      thread.off('message', take);
      thread.off('error', done);
      err ? reject(err) : resolve(rows);
    }
    function take(raw) {
      const m = wx ? parse(raw.payload) : raw;
      if (m.error) return done(Error(m.error));
      const p = m.plan,
        g = p?.graph,
        e = g?.state.event;
      rows.push({
        step: m.step,
        signature: p.signature,
        score: g?.state.score,
        action: e?.type,
        actor: e?.actor?.num,
        choice: e?.decision?.selected,
        target: e?.target,
        outcome: e?.result?.outcome,
        carrier: g?.state.carrier && [g.state.carrier.side, g.state.carrier.num],
        positions: g?.teams.flat().map((p) => [p.side, p.num, p.x, p.y, p.tx, p.ty]),
        ball: g && [g.state.ball.x, g.state.ball.y, g.state.ballZ],
        times: e && [e.duration, e.releaseTime, e.impactTime],
        stoppage: p.stoppage,
      });
      if (!g || m.step === 1) done();
    }
    thread.on('message', take);
    thread.once('error', done);
    thread.postMessage(wx ? { payload: stringify(source) } : source);
  });
}

import { pathToFileURL } from 'node:url';
import path from 'node:path';
const { createGame } = await import(
  pathToFileURL(path.resolve(process.argv[3], 'src/game/runtime.js'))
);
const mode = 'balanced',
  seed = Number(process.argv[2]);
let randomState = 13579246;
const noop = () => {};
const math = Object.create(Math);
math.random = () => (randomState = (randomState * 1664525 + 1013904223) >>> 0) / 4294967296;
Math.random = math.random;
const node = {
  style: {},
  remove: noop,
  appendChild: noop,
  append: noop,
  replaceChildren: noop,
  addEventListener: noop,
  getContext: () => ({}),
  setAttribute: noop,
};
const game = createGame({
  headless: true,
  Math: math,
  crypto: globalThis.crypto,
  document: { createElement: () => ({ ...node }), getElementById: () => ({ ...node }) },
  window: {},
  innerWidth: 1920,
  innerHeight: 1080,
  addEventListener: noop,
  Image: class {},
  Audio: class {
    play() {
      return Promise.resolve();
    }
  },
  requestAnimationFrame: noop,
  performance: { now: () => 0 },
  location: { search: '' },
  records: { update: noop, archive: noop, newMatch: noop },
  setTimeout: noop,
  clearTimeout: noop,
});

game.applyFormation(0);
game.startMatch();
game.state.focusLane[0] = mode;
game.state.focusLane[1] = 'balanced';
const orders = [...game.state.coachOrders];
// The audit fixes the opponent's tactics for every treatment using its existing change budget.
game.state.aiTacticalPlan ??= { lastRound: 1, lastScore: [...game.state.score], history: [] };
game.state.aiTacticalPlan.changes = 999;
const roster = game.teams.map((t) =>
  t.map((p) => [
    p.num,
    p.role,
    p.hx,
    p.hy,
    p.running,
    p.passing,
    p.shooting,
    p.mental,
    p.preferences,
  ]),
);
const id = createHash('sha256').update(JSON.stringify(roster)).digest('hex').slice(0, 16);
randomState = seed;
const seen = new Set();
try {
  for (let step = 0; step < 1100 && game.state.phase !== 'end'; step++) {
    if (game.state.phase === 'halftime') {
      game.resumeSecondHalf();
      continue;
    }
    if (game.state.phase === 'tactics') game.advanceRound();
    if (!game.state.event) game.chooseAutoAction(game.state.nextSide);
    const e = game.state.event;
    if (!e) continue;
    const key =
      e.gridPickup || /松球|争抢无主球/.test(e.description || '')
        ? 'loose'
        : e.v434Preparation || e.result?.restart
          ? 'restart'
          : e.type;
    if (['carry', 'pass', 'loose', 'restart', 'shoot'].includes(key) && !seen.has(key)) {
      const cp = playbackCheckpoint(game, copyForPlaybackTransfer);
      cp.history = copyForPlaybackTransfer(compactPlaybackHistory(cp.history));
      const req = {
        id: step + 1,
        seed: 239941,
        source: cp,
        routineState: game.exportRoutineRuntime(copyForPlaybackTransfer),
      };
      const [a, b, c] = await Promise.all(threads.map((t, i) => collect(t, req, i === 2)));
      assert.deepEqual(b, a);
      assert.deepEqual(c, a);
      seen.add(key);
      console.log('IDENTICAL_WORKER', key, a.length);
    }
    if (seen.size === 5) break;
    e.elapsed = e.duration;
    game.updateEventMotion(e);
    game.finishEvent();
  }
  assert.equal(seen.size, 5, [...seen].join(','));
} finally {
  await Promise.all(threads.map((t) => t.terminate()));
  fs.rmSync(out, { force: true, recursive: true });
}
