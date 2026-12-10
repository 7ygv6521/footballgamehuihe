import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createArchiveSync } from '../src/game/platform/record-upload.mjs';
import { encodeRecord, decodeRecord } from '../src/game/records/codec.js';
const r = JSON.parse(fs.readFileSync(process.argv[2])),
  id = r.projectRecordId,
  accepted = new Map();
assert.ok(r.events.length >= 3);
let cursor = null,
  online = false,
  interrupted = false,
  finals = 0;
const options = {
  list: async () => [{ id }],
  read: async () => r,
  getState: async () => structuredClone(cursor),
  putState: async (_, v) => {
    cursor = structuredClone(v);
  },
  newKey: async () => 'stable-write-key-v563-001',
  encode: encodeRecord,
  post: async (key, part) => {
    assert.equal(key, 'stable-write-key-v563-001');
    if (!online) throw Error('offline');
    assert.equal(part.id, id);
    if (part.action === 'finalize') {
      assert.equal(accepted.size, 4);
      finals++;
      return { complete: true };
    }
    const k = part.kind + part.ordinal,
      data = await decodeRecord(part);
    if (accepted.has(k)) assert.deepEqual(accepted.get(k), data);
    accepted.set(k, data);
    if (k === 'event1' && !interrupted) {
      interrupted = true;
      throw Error('lost acknowledgement');
    }
    return { saved: true };
  },
};
await assert.rejects(createArchiveSync(options)(), /offline/);
online = true;
await assert.rejects(createArchiveSync(options)(), /lost acknowledgement/);
const retry = createArchiveSync(options);
await Promise.all([retry(), retry()]);
await retry();
assert.equal(finals, 1);
assert.equal(cursor.done, true);
assert.deepEqual(accepted.get('event1'), r.events[0]);
console.log(
  'Legacy V5.63 record, offline queue, lost acknowledgement and single completion verified',
);
