// Resume at the last acknowledged ordinal. Repeating an unacknowledged ordinal uses the same match ID, key and digest.
export function createArchiveSync({
  list,
  read,
  uploadView,
  getState,
  putState,
  newKey,
  encode,
  post,
}) {
  let running = null;
  async function upload() {
    for (const row of await list()) {
      let cursor = await getState(row.id);
      if (cursor?.done) continue;
      const view = await uploadView?.(row.id);
      const record = view ? view.header : await read(row.id);
      if (record.match.phase !== 'end') continue;
      if (!cursor) {
        cursor = { key: await newKey(), header: false, events: 0, preparations: 0 };
        await putState(row.id, cursor);
      }
      const { events = [], preparationRounds = [], ...rest } = record;
      const eventCount = view?.events ?? events.length,
        preparationCount = view?.preparations ?? preparationRounds.length;
      const send = async (kind, ordinal, value) => {
        const result = await post(cursor.key, {
          id: row.id,
          kind,
          ordinal,
          revision: 1,
          ...(await encode(value)),
        });
        if (!result.saved) throw Error('云端未确认分段');
      };
      if (!cursor.header) {
        await send('header', 0, { ...rest, eventCount, preparationCount });
        cursor.header = true;
        await putState(row.id, cursor);
      }
      for (const [key, kind, count, get] of [
        ['events', 'event', eventCount, view?.event ?? ((i) => events[i])],
        [
          'preparations',
          'preparation',
          preparationCount,
          view?.preparation ?? ((i) => preparationRounds[i]),
        ],
      ]) {
        while (cursor[key] < count) {
          await send(kind, cursor[key] + 1, await get(cursor[key]));
          cursor[key]++;
          await putState(row.id, cursor);
        }
      }
      if (!(await post(cursor.key, { id: row.id, action: 'finalize' })).complete)
        throw Error('云端未确认完赛');
      cursor.done = true;
      await putState(row.id, cursor);
    }
  }
  return () =>
    (running ??= upload().finally(() => {
      running = null;
    }));
}
