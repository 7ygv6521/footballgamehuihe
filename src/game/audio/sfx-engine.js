const PREFS_KEY = 'football-audio-prefs';

export const DEFAULT_AUDIO_MANIFEST = {
  bgm: { file: 'match-music.mp3', volume: 0.22, loop: true, label: '比赛背景音乐' },
  kick: { file: 'kick.mp3', volume: 0.55, label: '传射踢球声' },
  goal: { file: 'goal-cheer.mp3', volume: 0.72, label: '进球欢呼声' },
  whistle_start: { file: 'whistle-start.wav', volume: 0.45, label: '开球哨声' },
  whistle_foul: { file: 'whistle-foul.wav', volume: 0.42, label: '判罚短哨' },
  whistle_half: { file: 'whistle-half.wav', volume: 0.45, label: '中场双哨' },
  whistle_end: { file: 'whistle-end.wav', volume: 0.48, label: '终场哨声' },
  save: { file: 'save.wav', volume: 0.55, label: '扑救/封堵' },
  shout_good: { file: 'shout-good.wav', volume: 0.42, label: '喊话鼓舞' },
  shout_bad: { file: 'shout-bad.wav', volume: 0.40, label: '喊话抵触' },
  breakthrough: { file: 'breakthrough.wav', volume: 0.48, label: '突破喜报' },
  ceremony: { file: 'ceremony.wav', volume: 0.56, label: '夺冠/盛典礼乐' },
  event: { file: 'event.wav', volume: 0.40, label: '重大事件提示' },
  deal: { file: 'deal.wav', volume: 0.45, label: '签约/选秀确认' },
};

const FALLBACK_TONES = {
  whistle_start: [[0, 0.3, 1850]],
  whistle_foul: [[0, 0.16, 1960]],
  whistle_half: [[0, 0.15, 1850], [0.22, 0.28, 1780]],
  whistle_end: [[0, 0.12, 1850], [0.18, 0.12, 1820], [0.36, 0.48, 1720]],
  save: [[0, 0.14, 150]],
  kick: [[0, 0.08, 180]],
  goal: [[0, 0.22, 523.25], [0.12, 0.32, 659.25], [0.24, 0.45, 783.99]],
  shout_good: [[0, 0.16, 523.25], [0.1, 0.22, 659.25]],
  shout_bad: [[0, 0.16, 330], [0.1, 0.22, 247]],
  breakthrough: [[0, 0.16, 523.25], [0.1, 0.16, 659.25], [0.2, 0.2, 784], [0.3, 0.32, 1046.5]],
  ceremony: [[0, 0.26, 523.25], [0.2, 0.26, 659.25], [0.4, 0.55, 783.99]],
  event: [[0, 0.16, 440], [0.11, 0.22, 587.33]],
  deal: [[0, 0.14, 587.33], [0.1, 0.24, 880]],
};

let manifest = { ...DEFAULT_AUDIO_MANIFEST };
let baseDir = './assets/audio/';
let manifestPromise = null;
let bgmEl = null;
let audioCtx = null;
let unlocked = false;
const sfxPool = new Map();

function hasBrowserAudio() {
  return typeof globalThis.Audio === 'function' && typeof globalThis.window !== 'undefined';
}

function clampVol(v, fallback = 0.5) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(1, n));
}

export function getAudioPrefs() {
  try {
    const raw = globalThis.localStorage?.getItem(PREFS_KEY);
    if (!raw) return { sfx: true, bgm: false };
    const parsed = JSON.parse(raw);
    return {
      sfx: typeof parsed?.sfx === 'boolean' ? parsed.sfx : true,
      bgm: typeof parsed?.bgm === 'boolean' ? parsed.bgm : false,
    };
  } catch {
    return { sfx: true, bgm: false };
  }
}

export function setAudioPrefs(next) {
  const cur = getAudioPrefs();
  const merged = {
    sfx: typeof next?.sfx === 'boolean' ? next.sfx : cur.sfx,
    bgm: typeof next?.bgm === 'boolean' ? next.bgm : cur.bgm,
  };
  try {
    globalThis.localStorage?.setItem(PREFS_KEY, JSON.stringify(merged));
  } catch {}
  if (!merged.bgm && bgmEl) {
    try { bgmEl.pause(); } catch {}
  }
  return merged;
}

export function toggleSfx() {
  const cur = getAudioPrefs();
  return setAudioPrefs({ sfx: !cur.sfx });
}

export function toggleBgm() {
  const cur = getAudioPrefs();
  return setAudioPrefs({ bgm: !cur.bgm });
}

function normalizeUrl(file) {
  if (/^(https?:|data:|\/|\.\/)/.test(file)) return file;
  const base = baseDir.endsWith('/') ? baseDir : baseDir + '/';
  return base + file;
}

export function loadAudioManifest(url = './assets/audio/') {
  baseDir = url.endsWith('.json') ? url.slice(0, url.lastIndexOf('/') + 1) : (url.endsWith('/') ? url : url + '/');
  if (typeof globalThis.fetch !== 'function' || !hasBrowserAudio()) {
    return Promise.resolve(manifest);
  }
  if (manifestPromise) return manifestPromise;
  const jsonUrl = url.endsWith('.json') ? url : baseDir + 'manifest.json';
  manifestPromise = globalThis.fetch(jsonUrl, { cache: 'no-cache' })
    .then(r => (r && r.ok ? r.json() : null))
    .then(data => {
      if (data && typeof data === 'object') {
        const next = { ...DEFAULT_AUDIO_MANIFEST };
        for (const [key, entry] of Object.entries(data)) {
          if (!entry || typeof entry !== 'object' || typeof entry.file !== 'string' || !entry.file.trim()) continue;
          const prev = DEFAULT_AUDIO_MANIFEST[key] || {};
          next[key] = {
            ...prev,
            ...entry,
            file: entry.file.trim(),
            volume: clampVol(entry.volume, prev.volume ?? 0.5),
          };
        }
        manifest = next;
        // Refresh cached elements when custom manifest loaded
        sfxPool.clear();
        if (bgmEl) {
          const prevPlaying = !bgmEl.paused;
          try { bgmEl.pause(); } catch {}
          bgmEl = null;
          if (prevPlaying && getAudioPrefs().bgm) syncBgm(true);
        }
      }
      return manifest;
    })
    .catch(() => manifest);
  return manifestPromise;
}

export function getLoadedManifest() {
  return manifest;
}

function ensureAudioCtx() {
  if (audioCtx) return audioCtx;
  const Ctor = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (typeof Ctor !== 'function') return null;
  try { audioCtx = new Ctor(); } catch { return null; }
  return audioCtx;
}

export function unlockAudioEngine() {
  unlocked = true;
  if (!hasBrowserAudio()) return;
  const ctx = ensureAudioCtx();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume?.().catch(() => {});
  }
}

function playFallbackTone(key, vol = 0.25) {
  const seq = FALLBACK_TONES[key];
  if (!seq || !hasBrowserAudio()) return;
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') ctx.resume?.().catch(() => {});
    const now = ctx.currentTime;
    const gainVal = Math.max(0.02, Math.min(0.22, vol * 0.28));
    for (const [start, dur, freq] of seq) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = key.startsWith('whistle') ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + start);
      g.gain.setValueAtTime(0.0001, now + start);
      g.gain.linearRampToValueAtTime(gainVal, now + start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    }
  } catch {}
}

export function playCue(key, { volumeScale = 1, force = false } = {}) {
  if (!hasBrowserAudio()) return false;
  if (!force && !getAudioPrefs().sfx) return false;
  const entry = manifest[key] || DEFAULT_AUDIO_MANIFEST[key];
  if (!entry) return false;
  const vol = clampVol(entry.volume * volumeScale, 0.45);
  if (vol <= 0) return false;
  try {
    let base = sfxPool.get(key);
    if (!base) {
      base = new globalThis.Audio(normalizeUrl(entry.file));
      base.preload = 'auto';
      sfxPool.set(key, base);
    }
    const inst = base.paused ? base : base.cloneNode();
    inst.volume = vol;
    inst.currentTime = 0;
    const p = inst.play?.();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (unlocked) playFallbackTone(key, vol);
      });
    }
    return true;
  } catch {
    if (unlocked) playFallbackTone(key, vol);
    return false;
  }
}

export function syncBgm(shouldPlay) {
  if (!hasBrowserAudio()) return false;
  const want = Boolean(shouldPlay && getAudioPrefs().bgm);
  if (!want) {
    if (bgmEl) {
      try { bgmEl.pause(); } catch {}
    }
    return false;
  }
  const entry = manifest.bgm || DEFAULT_AUDIO_MANIFEST.bgm;
  try {
    if (!bgmEl) {
      bgmEl = new globalThis.Audio(normalizeUrl(entry.file));
      bgmEl.loop = entry.loop !== false;
    }
    bgmEl.volume = clampVol(entry.volume, 0.22);
    const p = bgmEl.play?.();
    if (p && typeof p.catch === 'function') p.catch(() => {});
    return true;
  } catch {
    return false;
  }
}
