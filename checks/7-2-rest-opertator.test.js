import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import average from '../08-functions/solutions/2-rest-opertator.js';


it('Проверка функции average()', () => {
  expect(average(0)).toBe(0);
  expect(average(0, 10)).toBe(5);
  expect(average(-3, 4, 2, 10)).toBe(3.25);
  expect(average()).toBeNull();
});
