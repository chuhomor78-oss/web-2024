import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import { getWeekends } from '../06-arrays/solutions/1-syntax.js';

test('Проверка функции getWeekends()', () => {
  expect(getWeekends()).toEqual(['saturday', 'sunday']);
  expect(getWeekends('long')).toEqual(['saturday', 'sunday']);
  expect(getWeekends('short')).toEqual(['sat', 'sun']);
});
