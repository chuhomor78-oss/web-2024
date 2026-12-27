import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import { swap } from "../06-arrays/solutions/2-modification.js";

test("Проверка функции swap()", () => {
  expect(swap([])).toEqual([]);
  expect(swap([1])).toEqual([1]);
  expect(swap([1, 2])).toEqual([2, 1]);
  expect(swap(["one", "two", "three"])).toEqual(["three", "two", "one"]);
  expect(swap(["one", "two", "three", "four"])).toEqual([
    "four",
    "two",
    "three",
    "one",
  ]);
});
