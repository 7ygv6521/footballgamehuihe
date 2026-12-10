import { parse, stringify } from 'devalue';
import { createDeviceRecords } from '../../src/game/platform/device-records.js';
export function makeHost(wx, screen, archive) {
  const dummy = () => ({ style: {}, appendChild() {}, addEventListener() {}, remove() {} }),
    container = dummy(),
    inputs = new Map();
  const clock = { now: () => globalThis.performance?.now?.() ?? Date.now() };
  let field,
    afterDraw = () => {},
    showRecords = () => {},
    hidden = false;
  function makeCanvas() {
    const c = wx.createCanvas();
    c.style = {};
    if (!field) {
      field = c;
      c.addEventListener = (kind, fn) => {
        const list = inputs.get(kind) || [];
        list.push(fn);
        inputs.set(kind, list);
      };
      c.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1920, height: 1080 });
    }
    return c;
  }
  const folders = (name) =>
    name.startsWith('head-team-1') || name.startsWith('audio/') ? 'media-b/' : 'media-a/';
  const assetUrl = (name) => folders(name) + name;
  const decoded = new WeakSet();
  function Image() {
    const image = wx.createImage();
    image.onload = () => decoded.add(image);
    return image;
  }
  function Audio(src) {
    const a = wx.createInnerAudioContext();
    a.src = src;
    return {
      get loop() {
        return a.loop;
      },
      set loop(v) {
        a.loop = v;
      },
      get volume() {
        return a.volume;
      },
      set volume(v) {
        a.volume = v;
      },
      set currentTime(v) {
        a.seek(v);
      },
      play() {
        a.play();
        return Promise.resolve();
      },
      pause() {
        a.pause();
      },
      addEventListener() {},
    };
  }
  const platform = {
    canvasOnly: true,
    document: {
      getElementById: (id) => (id === 'game-container' ? container : null),
      createElement: (tag) => (tag === 'canvas' ? makeCanvas() : dummy()),
    },
    window: {},
    innerWidth: 1920,
    innerHeight: 1080,
    addEventListener() {},
    Image,
    Audio,
    assetUrl,
    imageReady: (image) => decoded.has(image),
    performance: clock,
    crypto: globalThis.crypto,
    Math,
    location: { search: '' },
    setTimeout,
    clearTimeout,
    requestAnimationFrame(fn) {
      return requestAnimationFrame(() => {
        fn(clock.now());
        if (!hidden) afterDraw(field);
      });
    },
    createRecords: (get, progress) =>
      createDeviceRecords(get, progress, archive, {
        onShow: () => showRecords(),
        onError: (e) =>
          wx.showModal({ title: '比赛记录保存失败', content: String(e), showCancel: false }),
      }),
    makeWorker() {
      const w = wx.createWorker('workers/planner.js');
      const wrapper = {
        postMessage: (data) => w.postMessage({ payload: stringify(data) }),
        terminate: () => w.terminate(),
      };
      w.onMessage((message) => {
        try {
          wrapper.onmessage?.({ data: parse(message.payload) });
        } catch (e) {
          wrapper.onerror?.(e);
        }
      });
      w.onProcessKilled?.(() => wrapper.onerror?.(Error('后台计算已关闭')));
      return wrapper;
    },
  };
  return {
    platform,
    assetUrl,
    draw(fn) {
      afterDraw = fn;
    },
    onRecords(fn) {
      showRecords = fn;
    },
    hide(v) {
      hidden = v;
    },
    input(kind, x, y) {
      for (const fn of inputs.get(kind) || []) fn({ clientX: x, clientY: y, pointerId: 1 });
    },
  };
}
