const { app, BrowserWindow, ipcMain, protocol, net, shell } = require('electron');
const fs = require('node:fs/promises'),
  path = require('node:path'),
  { pathToFileURL } = require('node:url');
const { gzip, gunzip } = require('node:zlib'),
  { promisify } = require('node:util'),
  compress = promisify(gzip),
  expand = promisify(gunzip);
const origin = 'coach://game';
let sync;
const syncSoon = () => sync?.().catch((e) => console.warn('云端尚未确认', e.message));
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'coach',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
      allowServiceWorkers: true,
      stream: true,
    },
  },
]);
if (process.env.COACH_TEST_PROFILE) app.setPath('userData', process.env.COACH_TEST_PROFILE);
const archive = () => path.join(app.getPath('userData'), 'matches');
function filename(id) {
  if (typeof id !== 'string' || !/^[a-zA-Z0-9-]{1,100}$/.test(id)) throw Error('比赛编号无效');
  return path.join(archive(), id + '.json.gz');
}
async function read(id) {
  return JSON.parse((await expand(await fs.readFile(filename(id)))).toString());
}
async function writeAtomic(file, bytes) {
  const temp = file + '.' + require('node:crypto').randomUUID() + '.tmp';
  try {
    await fs.writeFile(temp, bytes);
    await fs.rename(temp, file);
  } finally {
    await fs.rm(temp, { force: true });
  }
}
function handle(action, fn) {
  ipcMain.handle('archive:' + action, (event, ...args) => {
    if (
      event.senderFrame !== event.sender.mainFrame ||
      !event.senderFrame.url.startsWith(origin + '/')
    )
      throw Error('无效页面');
    return fn(...args);
  });
}
app
  .whenReady()
  .then(async () => {
    const root = path.join(__dirname, 'site');
    await fs.mkdir(archive(), { recursive: true });
    protocol.handle('coach', (req) => {
      const u = new URL(req.url);
      if (u.host !== 'game' || req.method !== 'GET') return new Response('', { status: 403 });
      let pathname = decodeURIComponent(u.pathname);
      if (pathname.endsWith('/')) pathname += 'index.html';
      const full = path.resolve(root, '.' + pathname);
      if (!full.startsWith(root + path.sep)) return new Response('', { status: 403 });
      return net.fetch(pathToFileURL(full).href);
    });
    async function list() {
      const files = (await fs.readdir(archive())).filter((n) => n.endsWith('.json.gz'));
      const rows = await Promise.all(
        files.map(async (n) => {
          try {
            return JSON.parse(await fs.readFile(path.join(archive(), n + '.meta'), 'utf8'));
          } catch {
            const id = n.slice(0, -8),
              r = await read(id);
            return { id, score: r.match.score, game_version: r.gameVersion, at: 0 };
          }
        }),
      );
      return rows.sort((a, b) => b.at - a.at);
    }
    const { recordsEndpoint } = require('./site/deployment.json');
    if (recordsEndpoint) {
      const { createArchiveSync } = await import('./site/record-upload.mjs');
      sync = createArchiveSync({
        list,
        read,
        getState: async (id) => {
          try {
            return JSON.parse(await fs.readFile(filename(id) + '.sync', 'utf8'));
          } catch (e) {
            if (e.code === 'ENOENT') return null;
            throw e;
          }
        },
        putState: (id, c) => writeAtomic(filename(id) + '.sync', JSON.stringify(c)),
        newKey: () => require('node:crypto').randomUUID(),
        encode: async (value) => {
          const data = Buffer.from(JSON.stringify(value));
          return {
            rawBytes: data.length,
            digest: require('node:crypto').createHash('sha256').update(data).digest('hex'),
            encoding: 'gzip-base64-v1',
            data: (await compress(data)).toString('base64'),
          };
        },
        post: async (key, payload) => {
          const r = await fetch(recordsEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-Match-Write-Key': key },
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout(15000),
          });
          if (!r.ok) throw Error('HTTP ' + r.status);
          return r.json();
        },
      });
      setInterval(syncSoon, 60000).unref();
      syncSoon();
    }
    handle('save', async (text) => {
      const r = JSON.parse(text),
        p = filename(r.projectRecordId);
      await writeAtomic(p, await compress(text));
      await writeAtomic(
        p + '.meta',
        JSON.stringify({
          id: r.projectRecordId,
          score: r.match.score,
          game_version: r.gameVersion,
          at: Date.now(),
        }),
      );
      syncSoon();
    });
    handle('read', read);
    handle('list', list);
    const win = new BrowserWindow({
      width: 1360,
      height: 900,
      webPreferences: {
        preload: path.join(__dirname, 'preload.cjs'),
        sandbox: true,
        contextIsolation: true,
        nodeIntegration: false,
      },
    });
    const resources = new Set([
      '/animation-atomic-v471/',
      '/game-v5-59-set-piece-lab/',
      '/game-v5-62/',
    ]);
    function externalResource(url) {
      const u = new URL(url);
      if (u.protocol === 'coach:' && u.host === 'game' && resources.has(u.pathname)) {
        shell.openExternal('https://7ygv6521.github.io/footballgamehuihe' + u.pathname);
        return true;
      }
      return false;
    }
    win.webContents.setWindowOpenHandler(({ url }) => {
      externalResource(url);
      return { action: 'deny' };
    });
    win.webContents.on('will-navigate', (e, url) => {
      if (externalResource(url) || !url.startsWith(origin + '/')) e.preventDefault();
    });
    await win.loadURL(origin + '/game-v5-63/');
    if (process.env.COACH_SMOKE_RESULT) {
      try {
        const result = await win.webContents
          .executeJavaScript(`(async()=>{const {game}=await import(document.querySelector('script[type=module]').src);const w=window.matchArchive;
  const existing=await w.list();game.teamCommands.chooseFormation(1);game.startMatch();const until=Date.now()+90000;
  while(game.state.actionHistory.length<3&&Date.now()<until)await new Promise(r=>setTimeout(r,200));
  if(game.state.actionHistory.length<3||!game.state.playbackDiagnostics.completedPlans)throw Error('比赛或预计算未推进');
  await game.projectRecords.archive();await game.projectRecords.flush();const id=game.projectRecords.current().projectRecordId,record=await w.read(id);
  return {existing:existing.length,events:record.events.length,version:record.gameVersion};})()`);
        await fs.writeFile(process.env.COACH_SMOKE_RESULT, JSON.stringify(result));
        app.quit();
      } catch (err) {
        await fs.writeFile(process.env.COACH_SMOKE_RESULT, JSON.stringify({ error: String(err) }));
        app.exit(1);
      }
    }
  })
  .catch((err) => {
    console.error(err);
    app.exit(1);
  });
app.on('window-all-closed', () => app.quit());
