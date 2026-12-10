import './language.js';
import { stringify, parse } from 'devalue';
import { installPlanner } from '../../src/game/presentation/planner-endpoint.js';
const clock = { now: () => Date.now() };
installPlanner(
  {
    listen: (fn) => worker.onMessage((message) => fn(parse(message.payload))),
    send: (data) => worker.postMessage({ payload: stringify(data) }),
  },
  clock,
);
