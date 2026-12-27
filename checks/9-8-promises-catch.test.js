import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import { work } from './sandbox.js';
import os from 'os';
import fsp from 'fs/promises';
const _ = {noop() {}};
import { touch } from '../10-async/solutions/8-promises-catch.js';


test('touch 1', () => {
  const filepath = `${work}/example`;
  return fsp.unlink(filepath)
    .catch(_.noop)
    .then(() => touch(filepath))
    .then(() => fsp.access(filepath))
    .then((data) => {
      expect(data).toBe();
    });
});


test('touch 2', () => {
  const filepath = `${work}/example`;
  return fsp.unlink(filepath)
    .catch(_.noop)
    .then(() => fsp.writeFile(filepath, 'content'))
    .then(() => touch(filepath))
    .then(() => fsp.readFile(filepath, 'utf-8'))
    .then((data) => {
      expect(data).toBe('content');
    });
});


test('touch 3', () => {
  const filepath = `${work}/example`;
  return fsp.unlink(filepath)
    .catch(_.noop)
    .then(() => fsp.writeFile(filepath, 'text'))
    .then(() => touch(filepath))
    .then(() => fsp.readFile(filepath, 'utf-8'))
    .then((data) => {
      expect(data).toBe('text');
    });
});
