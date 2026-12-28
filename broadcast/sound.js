// All waveforms are synthesized locally. These routines never draw from match RNG.
const clamp = x => Math.max(0, Math.min(1, x));

function samples(ctx) {
  let seed = 4067;
  const noise = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 2147483648) - 1;
  const rate = 24000;
  function band(hz, width) {
    const r = Math.exp(-Math.PI * width / rate);
    const a = 2 * r * Math.cos(2 * Math.PI * hz / rate);
    let u = 0, v = 0;
    return x => {
      const y = a * u - r * r * v + x;
      v = u; u = y;
      return (u - v) * (1 - r);
    };
  }

  // Diffuse voice formants. Integer-cycle modulation and an overlap blend
  // hide both loop seams. The two crowd beds have different lengths.
  function crowd(seconds, loud) {
    const length = Math.round(seconds * rate), overlap = 2048;
    const result = ctx.createBuffer(2, length, rate);
    for (let side = 0; side < 2; ++side) {
      const a = band(loud ? 645 : 355, 215), b = band(1060 + noise()*75, 265);
      const c = band(loud ? 2360 : 1710, 440), d = band(182, 98);
      const data = result.getChannelData(side);
      let sum = 0;
      for (let i = 0; i < length + overlap; i++) {
        const x = noise(), theta = 2 * Math.PI * i / length;
        const swell = 1 + .12*Math.sin(3*theta) + .07*Math.sin(11*theta + side);
        const y = swell * (a(x) + .48*b(x) + (loud ? .23 : .11)*c(noise()) + .8*d(noise()));
        if (i < length) data[i] = y;
        else {
          const j = i - length;
          data[j] = y + (data[j] - y) * j / overlap;
        }
        sum += y*y;
      }
      const scale = .16 / Math.sqrt(sum / (length + overlap));
      for (let i = 0; i < length; i++) data[i] *= scale;
    }
    return result;
  }
  function impact(hz, decay, rasp) {
    const result = ctx.createBuffer(1, Math.round(.32*rate), rate);
    const data = result.getChannelData(0), click = band(2260, 1660), body = band(557, 341);
    let phase = 0, peak = 0;
    for (let i = 0; i < data.length; ++i) {
      const t = i / rate;
      phase += 2*Math.PI*hz*(1+.47*Math.exp(-t*94)) / rate;
      const x = noise();
      data[i] = clamp(t*1250) * (
        Math.sin(phase)*Math.exp(-t*decay) +
        2.2*body(x)*Math.exp(-t*41) +
        rasp*click(x)*Math.exp(-t*99));
      peak = Math.max(peak, Math.abs(data[i]));
    }
    for (let i = 0; i < data.length; i++) data[i] /= peak;
    return result;
  }
  return {
    murmur: crowd(6.23, false), cheer: crowd(7.47, true),
    strike: impact(126, 30, 4), trap: impact(167, 54, 3), glove: impact(92, 36, 5)
  };
}

// One context per enabled session, two looping tracks and short, self-cleaning
// contact voices. Pausing releases the source nodes and reuses the sample bank.
export function createSound() {
  let ctx, bank, master, bed, roar, previous;
  let enabled = false;
  const voices = new Map(), fading = new Set();

  function voice(buffer, gain, loop = false, pitch = 1) {
    const src = ctx.createBufferSource(), amp = ctx.createGain();
    src.buffer = buffer; src.loop = loop;
    src.playbackRate.value = pitch;
    amp.gain.value = gain;
    src.connect(amp); amp.connect(master);
    voices.set(src, amp.gain);
    src.onended = () => {
      voices.delete(src); fading.delete(src);
      src.disconnect(); amp.disconnect();
      src.onended = null;
    };
    src.start(0, loop ? ctx.currentTime % buffer.duration : 0);
    return amp.gain;
  }

  function suspend() {
    previous = null;
    bed = roar = null;
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    // Repeated scrubbing can cross several chapters within one audio quantum.
    // At most one bank is allowed to fade.
    for (const src of fading) src.onended?.();
    for (const [src, amp] of voices) {
      amp.cancelScheduledValues(now);
      amp.setTargetAtTime(0, now, .006);
      src.stop(now + .035);
      fading.add(src); voices.delete(src);
    }
  }

  function disable() {
    suspend();
    enabled = false;
    for (const src of fading) src.onended?.();
    master?.disconnect();
    const old = ctx;
    ctx = master = bank = null;
    if (old && old.state !== 'closed') old.close().catch(() => {});
    return false;
  }
  async function toggle() {
    if (ctx) return disable();
    let created;
    try {
      const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!Audio) return false;
      created = ctx = new Audio();
      await created.resume();
      if (ctx !== created) return false;
      bank = samples(ctx);
      master = ctx.createGain();
      master.gain.value = 1;
      master.connect(ctx.destination);
      enabled = true;
      return true;
    } catch {
      return ctx === created ? disable() : false;
    }
  }

  function update(frame, paused, speed = 1) {
    if (!enabled) return;
    if (paused || !(speed > 0) || globalThis.document?.hidden) {
      if (bed) suspend();
      return;
    }
    const {clip, t, index, clock} = frame;
    const replay = index >= 2 && index <= 4;
    const dt = previous ? clock - previous.clock : 0;
    if (previous && (clip !== previous.clip || dt < 0 || dt > .12*speed+.015 ||
        index !== previous.index && !(index === 1 && previous.index === 0))) suspend();
    if (!bed) {
      bed = voice(bank.murmur, 0, true);
      roar = voice(bank.cheer, 0, true);
    }

    const elapsed = t - clip.goalTime;
    const urgency = index === 0 ? clamp((frame.ball[0] - 69) / 33) : 0;
    const surge = elapsed < 0 || replay || index === 5 ? 0 :
      (clip.goal ? .37 : .089) * clamp((elapsed-.055)*4.2) *
      Math.exp(-Math.max(0, elapsed-.68) * (clip.goal ? .53 : 1.95));
    bed.setTargetAtTime(replay ? .052 : .104 + .038*urgency, ctx.currentTime, .11);
    roar.setTargetAtTime(surge + .046*urgency, ctx.currentTime, .078);

    if (previous && t > previous.t) {
      const passed = time => previous.t < time && time <= t;
      const scale = replay ? .62 : 1;
      const pitch = replay ? .84 : 1;
      for (const hit of clip.hits) {
        if (hit.header && passed(hit.time)) voice(bank.glove,.22*scale,false,.86*pitch);
        else if (passed(hit.time)) voice(bank.strike, scale*(.17+.27*hit.power), false, pitch*(1.16-.18*hit.power));
      }
      for (const trap of clip.traps) {
        if (passed(trap.time)) voice(bank.trap, scale*.16, false, pitch);
      }
      if ((clip.caught && passed(clip.goalTime)) || (clip.parry != null && passed(clip.parry))) voice(bank.glove, scale*.31, false, pitch);
      const p = frame.p[frame.focus], old = previous.p[frame.focus];
      if (!replay && p && old && p.dribble > .68 && old.dribble > .68 &&
          Math.floor(p.phase+.04) > Math.floor(old.phase+.04)) {
        voice(bank.trap, .085, false, 1.09);
      }
    }
    previous = frame;
  }
  return {toggle, update, suspend, get enabled() { return enabled; }};
}
