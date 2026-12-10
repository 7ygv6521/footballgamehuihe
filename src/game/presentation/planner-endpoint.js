import { compactPlaybackHistory, playbackCheckpoint } from './continuous-preplan.js';
import { createGame } from '../runtime.js';
import { preplanNextAction } from './continuous-preplan.js';
import { packPlaybackTransfer, unpackPlaybackTransfer } from './continuous-transfer.js';

export function installPlanner(endpoint, clock) {
  const noop = () => {},
    node = {
      style: {},
      remove: noop,
      append: noop,
      appendChild: noop,
      replaceChildren: noop,
      addEventListener: noop,
      getContext: () => ({}),
      setAttribute: noop,
    };
  const shadow = createGame({
    headless: true,
    Math,
    crypto: globalThis.crypto,
    document: { createElement: () => ({ ...node }), getElementById: () => ({ ...node }) },
    window: {},
    innerWidth: 1920,
    innerHeight: 1080,
    addEventListener: noop,
    Image: class {},
    Audio: class {
      play() {
        return Promise.resolve();
      }
    },
    requestAnimationFrame: noop,
    performance: clock,
    location: { search: '' },
    records: { update: noop, archive: noop, newMatch: noop },
    setTimeout,
    clearTimeout,
  });
  endpoint.listen((data) => {
    let step = 0;
    try {
      unpackPlaybackTransfer(data);
      let source = data.source,
        routines = data.routineState,
        seed = data.seed;
      for (; step < 2; step++) {
        const started = clock.now();
        const plan = preplanNextAction(shadow, source, routines, seed);
        endpoint.send(
          packPlaybackTransfer({ id: data.id, step, plan, planMs: clock.now() - started }),
        );
        if (step === 1 || !plan.graph) return;
        // The first response is already in flight. Use the worker's own match
        // state to prepare one more slot without copying the world from the UI.
        source = playbackCheckpoint(shadow);
        source.history = compactPlaybackHistory(source.history);
        routines = shadow.exportRoutineRuntime();
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      }
    } catch (error) {
      endpoint.send({ id: data.id, step, error: String(error?.stack || error) });
    }
  });
}
