const { parentPort, workerData } = require('node:worker_threads');
let n = 12345;
Math.random = () => (n = (Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296;
const send = (msg) => parentPort.postMessage(msg);
globalThis.self = globalThis;
globalThis.postMessage = send;
globalThis.worker = { postMessage: send, onMessage: (fn) => parentPort.on('message', fn) };
require(workerData.file);
if (!workerData.wx) parentPort.on('message', (data) => self.onmessage({ data }));
