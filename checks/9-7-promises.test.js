import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import { work } from './sandbox.js';
import fsp from 'fs/promises';
import path from 'path';
import { reverse } from '../10-async/solutions/7-promises.js';


const reverseLines = (data) => data.split('\n').reverse().join('\n');


test('reverse 1', async () => {
  const exampleFilePath = path.resolve(work, '__fixtures__/example');
  const content = await fsp.readFile(exampleFilePath, 'utf-8');
  const filepath = './__tests__/tmp/example';
  await fsp.writeFile(filepath, content);


  const expected = reverseLines(content);


  await expect(reverse(filepath)).resolves.not.toThrow();
  await expect(fsp.readFile(filepath, 'utf-8')).resolves.toEqual(expected);
});
