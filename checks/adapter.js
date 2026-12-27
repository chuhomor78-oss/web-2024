import { test as base, describe, beforeEach, mock } from 'node:test';
import assert from 'node:assert/strict';

export { describe, beforeEach };
export const jest = { fn: fn => mock.fn(fn ?? (() => {})) };
export function test(name, fn) {
  base(name, {timeout: 6000}, fn.length ? (_, done) => fn(done) : fn);
}
test.each = values => (name, fn) => values.forEach(n => test(name.replace('%i', n), () => fn(n)));
export const it = test;

export function expect(value) {
  return {
    toEqual: x => assert.deepEqual(value, x),
    toStrictEqual: x => assert.deepEqual(value, x),
    toBe: x => assert.equal(value, x),
    toBeTruthy: () => assert.ok(value),
    toBeFalsy: () => assert.ok(!value),
    toBeUndefined: () => assert.equal(value, undefined),
    toBeNull: () => assert.equal(value, null),
    toBeInstanceOf: type => assert.ok(value instanceof type),
    toHaveLength: n => assert.equal(value.length, n),
    toThrow: type => assert.throws(value, type),
    toHaveBeenLastCalledWith: (...args) => assert.deepEqual(value.mock.calls.at(-1).arguments, args),
    toBeLessThanOrEqual: n => assert.ok(value <= n),
    toMatchObject: obj => {
      for (const [k,v] of Object.entries(obj)) {
        if (v === Number) assert.equal(typeof value[k], 'number');
        else assert.deepEqual(value[k], v);
      }
    },
    not: { toBe: x => assert.notEqual(value, x), toBeNull: () => assert.notEqual(value, null) },
    resolves: {
      not: { toThrow: () => assert.doesNotReject(value) },
      toEqual: async x => assert.deepEqual(await value, x),
    },
  };
}
expect.any = type => type;
