// Browser-backed API harness. Real WeChat device timings must be measured separately.
const wxEvents = (window.wxEvents = {}),
  files = new Map();
window.wx = {
  env: { USER_DATA_PATH: 'test-data' },
  createCanvas() {
    const c = document.createElement('canvas');
    if (!window.wxSurface) {
      window.wxSurface = c;
      document.body ? document.body.append(c) : document.documentElement.append(c);
    }
    return c;
  },
  createImage() {
    return new Image();
  },
  createInnerAudioContext() {
    return { play() {}, pause() {}, seek() {} };
  },
  getWindowInfo() {
    return { windowWidth: innerWidth, windowHeight: innerHeight, pixelRatio: 1 };
  },
  createWorker() {
    const w = new Worker('/wx-worker.js');
    return {
      onMessage(fn) {
        w.onmessage = (e) => fn(e.data);
      },
      postMessage: (v) => w.postMessage(v),
      terminate: () => w.terminate(),
    };
  },
  loadSubpackage({ success }) {
    success();
  },
  getFileSystemManager() {
    return {
      accessSync() {},
      mkdirSync() {},
      writeFileSync: (p, b) => files.set(p, b),
      readFileSync: (p) => files.get(p),
      renameSync(a, b) {
        files.set(b, files.get(a));
        files.delete(a);
      },
      readdirSync: (dir) =>
        [...files.keys()]
          .filter((k) => k.startsWith(dir + '/'))
          .map((k) => k.slice(dir.length + 1)),
    };
  },
  onTouchStart(fn) {
    wxEvents.start = fn;
  },
  onTouchMove(fn) {
    wxEvents.move = fn;
  },
  onTouchEnd(fn) {
    wxEvents.end = fn;
  },
  onHide(fn) {
    wxEvents.hide = fn;
  },
  onShow(fn) {
    wxEvents.show = fn;
  },
  showModal(opts) {
    if (!opts.success) console.error(opts.content);
  },
  showActionSheet() {},
};
