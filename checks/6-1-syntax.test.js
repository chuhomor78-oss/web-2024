import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import { work } from './sandbox.js';
import fs from 'fs';
import getJsonFileData from '../07-objects/solutions/1-syntax.js';


it('Проверка фкункции getJsonFileData()', () => {
  const actual = getJsonFileData();
  const fileContent = fs.readFileSync('./tasks/example.json', 'utf8');
  const expected = JSON.parse(fileContent);
  expect(actual).toEqual(expected);
});
