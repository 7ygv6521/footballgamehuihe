import fs from 'node:fs';
import path from 'node:path';
import { build } from 'esbuild';
const dest = process.argv[2],
  wx = path.join(dest, 'wechat'),
  win = 'platforms/windows/site';
fs.mkdirSync(dest, { recursive: true });
fs.mkdirSync(wx, { recursive: true });
fs.mkdirSync(win, { recursive: true });
const recordsEndpoint = process.env.MATCH_RECORDS_ENDPOINT || '';
if (recordsEndpoint && new URL(recordsEndpoint).protocol !== 'https:')
  throw Error('云端记录地址需要 HTTPS');
fs.writeFileSync(path.join(win, 'deployment.json'), JSON.stringify({ recordsEndpoint }));
fs.copyFileSync('src/game/platform/record-upload.mjs', path.join(win, 'record-upload.mjs'));
const bundle = (src, out) =>
  build({
    entryPoints: [src],
    outfile: out,
    define: { MATCH_RECORDS_ENDPOINT: JSON.stringify(recordsEndpoint) },
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: 'es2020',
    minify: true,
    legalComments: 'none',
  });
await bundle('platforms/wechat/game.js', path.join(wx, 'game.js'));
await bundle('platforms/wechat/worker.js', path.join(wx, 'workers/planner.js'));
for (const file of ['game.json', 'project.config.json'])
  fs.copyFileSync('platforms/wechat/' + file, path.join(wx, file));
for (const sub of ['media-a', 'media-b']) {
  const directory = path.join(wx, sub);
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, 'game.js'), '');
}
for (const ent of fs.readdirSync('src/game/assets', { withFileTypes: true })) {
  const folder = ent.name === 'audio' || ent.name.startsWith('head-team-1') ? 'media-b' : 'media-a';
  if (ent.name === 'player-head.png') continue;
  fs.cpSync('src/game/assets/' + ent.name, path.join(wx, folder, ent.name), { recursive: true });
}
const size = (p) =>
  fs.statSync(p).isDirectory()
    ? fs.readdirSync(p).reduce((n, x) => n + size(path.join(p, x)), 0)
    : fs.statSync(p).size;
for (const name of ['media-a', 'media-b'])
  if (size(path.join(wx, name)) > 4 * 1024 * 1024) throw Error('微信素材分包超过 4 MiB ' + name);
if (size(wx) - size(path.join(wx, 'media-a')) - size(path.join(wx, 'media-b')) > 4 * 1024 * 1024)
  throw Error('微信主包超过 4 MiB');
fs.cpSync('public/game-v5-63', path.join(win, 'game-v5-63'), { recursive: true });
fs.mkdirSync(path.join(win, 'game-v5-28-preferences'), { recursive: true });
fs.cpSync('src/game/assets', path.join(win, 'game-v5-28-preferences/assets'), { recursive: true });
