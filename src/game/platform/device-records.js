// Device stores key complete records by their original match ID.
export function createDeviceRecords(
  getRecord,
  getProgress,
  store,
  { onShow = () => {}, onError = console.error } = {},
) {
  let sequence = 0;
  const nextId = () =>
    globalThis.crypto?.randomUUID?.() ?? 'match-' + Date.now().toString(36) + '-' + ++sequence;
  let id = nextId(),
    tail = Promise.resolve(),
    lastKey = null,
    failed = null;
  const current = () => ({ ...getRecord(), projectRecordId: id });
  function save() {
    const progress = getProgress();
    if (progress.phase === 'setup' && !progress.events) return tail;
    const key = [id, progress.phase, progress.events].join(':');
    if (key === lastKey) return tail;
    const record = current();
    let write;
    if (store.saveParts) {
      const { events, preparationRounds = [], ...header } = record;
      const snapshot = JSON.stringify(header),
        actions = events.slice(),
        preparations = preparationRounds.slice();
      write = () => store.saveParts(JSON.parse(snapshot), actions, preparations);
    } else {
      const data = JSON.stringify(record);
      write = () => store.save(data);
    }
    lastKey = key;
    tail = tail
      .catch(() => {})
      .then(write)
      .then(
        () => {
          failed = null;
        },
        (error) => {
          if (lastKey === key) lastKey = null;
          failed = error;
          onError(error);
        },
      );
    return tail;
  }
  return {
    current,
    archive: save,
    update() {
      if (getProgress().phase === 'end') return save();
    },
    newMatch() {
      id = nextId();
      lastKey = null;
    },
    all: () => [current()],
    sessionMatches: () => [],
    flush: async () => {
      await tail;
      if (failed) throw failed;
    },
    show: onShow,
  };
}
