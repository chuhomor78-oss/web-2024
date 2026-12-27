import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import { work } from './sandbox.js';
import fs from 'fs';
import os from 'os';
import path from 'path';
import write from '../10-async/solutions/2-asynchronous-return.js';

test('readFile', () => {
  const data = 'example';
  const filename = 'test';
  const tmpDir = fs.mkdtempSync(`${work}/`);
  const filepath = path.join(tmpDir, filename);
  return new Promise((done) => {
    write(filepath, data, (err) => {
      if (err) {
        done.fail(err);
        return;
      }
      const content = fs.readFileSync(filepath, 'utf-8');
      expect(content).toEqual(data);
      done();
    });
  });
});
