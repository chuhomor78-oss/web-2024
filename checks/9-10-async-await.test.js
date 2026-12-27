import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import { work } from './sandbox.js';
import os from 'os';
import fsp from 'fs/promises';
import { exchange } from '../10-async/solutions/10-async-await.js';

test('exchange 1', async () => {
  const firstPath = `${work}/first`;
  const secondPath = `${work}/second`;
  const firstContent = 'content1';
  const secondContent = 'content2';
  await fsp.writeFile(firstPath, firstContent);
  await fsp.writeFile(secondPath, secondContent);
  await exchange(firstPath, secondPath);

  const result1 = await fsp.readFile(firstPath, 'utf-8');
  expect(result1).toBe(secondContent);
  const result2 = await fsp.readFile(secondPath, 'utf-8');
  expect(result2).toBe(firstContent);
});
