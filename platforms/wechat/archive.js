import { gzipSync, gunzipSync, strToU8, strFromU8 } from 'fflate';
import { sha256 } from '@noble/hashes/sha2.js';
import { createArchiveSync } from '../../src/game/platform/record-upload.mjs';
const hex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
export function createWXArchive(wx) {
  const fs = wx.getFileSystemManager(),
    dir = wx.env.USER_DATA_PATH + '/matches';
  try {
    fs.accessSync(dir);
  } catch {
    fs.mkdirSync(dir, true);
  }
  const file = (id) => {
    if (typeof id !== 'string' || !/^[a-zA-Z0-9-]{1,100}$/.test(id)) throw Error('无效比赛编号');
    return dir + '/' + id + '.gz';
  };
  function unpack(p) {
    return JSON.parse(strFromU8(gunzipSync(new Uint8Array(fs.readFileSync(p)))));
  }
  function pack(p, value) {
    const bytes = gzipSync(strToU8(JSON.stringify(value)), { level: 1 });
    replace(p, bytes.buffer);
  }
  function readEvent(id, index) {
    const manifest = unpack(file(id));
    return manifest.segmentFormat === 1 ? unpack(file(id) + '.e.' + index) : manifest.events[index];
  }
  function summary(id) {
    const m = unpack(file(id));
    return m.segmentFormat === 1 ? { ...m.header, events: m.summaries } : m;
  }
  function uploadView(id) {
    const m = unpack(file(id));
    if (m.segmentFormat !== 1) return null;
    return {
      header: m.header,
      events: m.summaries.length,
      preparations: m.preparations,
      event: (i) => unpack(file(id) + '.e.' + i),
      preparation: (i) => unpack(file(id) + '.p.' + i),
    };
  }
  function read(id) {
    const m = unpack(file(id));
    if (m.segmentFormat !== 1) return m;
    return {
      ...m.header,
      events: m.summaries.map((_, i) => unpack(file(id) + '.e.' + i)),
      preparationRounds: Array.from({ length: m.preparations }, (_, i) =>
        unpack(file(id) + '.p.' + i),
      ),
    };
  }
  async function saveParts(header, events, preparations) {
    const p = file(header.projectRecordId);
    for (const [kind, items] of [
      ['e', events],
      ['p', preparations],
    ])
      for (let i = 0; i < items.length; i++) {
        pack(p + '.' + kind + '.' + i, items[i]);
        if ((i + 1) % 4 === 0) await new Promise((r) => setTimeout(r, 0));
      }
    const summaries = events.map(({ eventId, round, actionSlot, actor, action }) => ({
      eventId,
      round,
      actionSlot,
      actor,
      action,
    }));
    pack(p, { segmentFormat: 1, header, summaries, preparations: preparations.length });
    replace(
      p + '.meta',
      JSON.stringify({
        id: header.projectRecordId,
        score: header.match.score,
        game_version: header.gameVersion,
        at: Date.now(),
      }),
    );
    notify();
  }
  function replace(path, bytes) {
    const tmp = path + '.tmp';
    fs.writeFileSync(tmp, bytes);
    fs.renameSync(tmp, path);
  }
  let sync;
  const notify = () => sync?.().catch((e) => console.warn('云端尚未确认', e.message));
  const archive = {
    read,
    summary,
    readEvent,
    uploadView,
    saveParts,
    save(text) {
      const r = JSON.parse(text),
        p = file(r.projectRecordId),
        z = gzipSync(strToU8(text), { level: 1 });
      replace(p, z.buffer);
      replace(
        p + '.meta',
        JSON.stringify({
          id: r.projectRecordId,
          score: r.match.score,
          game_version: r.gameVersion,
          at: Date.now(),
        }),
      );
      notify();
    },
    list() {
      return fs
        .readdirSync(dir)
        .filter((f) => f.endsWith('.gz'))
        .map((f) => {
          const id = f.slice(0, -3);
          try {
            return JSON.parse(fs.readFileSync(file(id) + '.meta', 'utf8'));
          } catch {
            const r = read(id);
            return { id, score: r.match.score, game_version: r.gameVersion, at: 0 };
          }
        })
        .sort((a, b) => b.at - a.at);
    },
  };
  const endpoint = typeof MATCH_RECORDS_ENDPOINT === 'string' ? MATCH_RECORDS_ENDPOINT : '';
  if (endpoint) {
    sync = createArchiveSync({
      ...archive,
      getState: (id) => {
        const p = file(id) + '.sync';
        if (!fs.readdirSync(dir).includes(id + '.gz.sync')) return null;
        return JSON.parse(fs.readFileSync(p, 'utf8'));
      },
      putState: (id, c) => replace(file(id) + '.sync', JSON.stringify(c)),
      newKey: () =>
        new Promise((resolve, reject) =>
          wx.getRandomValues({
            length: 24,
            success: (r) => resolve(hex(new Uint8Array(r.randomValues))),
            fail: reject,
          }),
        ),
      encode: (value) => {
        const b = strToU8(JSON.stringify(value)),
          z = gzipSync(b);
        return {
          encoding: 'gzip-base64-v1',
          rawBytes: b.length,
          digest: hex(sha256(b)),
          data: wx.arrayBufferToBase64(z.buffer),
        };
      },
      post: (key, data) =>
        new Promise((resolve, reject) =>
          wx.request({
            url: endpoint,
            method: 'POST',
            header: { 'Content-Type': 'application/json', 'X-Match-Write-Key': key },
            data,
            timeout: 15000,
            success: (r) =>
              r.statusCode === 200 ? resolve(r.data) : reject(Error('HTTP ' + r.statusCode)),
            fail: reject,
          }),
        ),
    });
    wx.onNetworkStatusChange?.((s) => {
      if (s.isConnected) notify();
    });
    wx.onShow(notify);
    notify();
  }
  return archive;
}
