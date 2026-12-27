import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import bubbleSort from '../06-arrays/solutions/15-sorting.js';

it('bubbleSort', () => {
  expect(bubbleSort([])).toEqual([]);
  expect(bubbleSort([10, 1, 3])).toEqual([1, 3, 10]);
  expect(bubbleSort([0, 4, 0, 10, -3])).toEqual([-3, 0, 0, 4, 10]);
});
