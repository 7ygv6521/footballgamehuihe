import { parse, stringify } from 'devalue';
// The WeChat logic thread and its worker can expose different JS built-ins.
if (!Object.hasOwn)
  Object.defineProperty(Object, 'hasOwn', {
    value: (obj, key) => Object.prototype.hasOwnProperty.call(obj, key),
    configurable: true,
    writable: true,
  });
if (!Array.prototype.at)
  Object.defineProperty(Array.prototype, 'at', {
    value: function (index) {
      const i = Math.trunc(index) || 0;
      return this[i < 0 ? this.length + i : i];
    },
    configurable: true,
    writable: true,
  });
if (!globalThis.structuredClone) globalThis.structuredClone = (value) => parse(stringify(value));
