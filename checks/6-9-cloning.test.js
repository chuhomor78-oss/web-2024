import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import cloneShallow from '../07-objects/solutions/9-cloning.js';

const data = {
  key: 'value',
  key2: {
    key: 'innerValue',
    innerKey: {
      anotherKey: 'anotherValue',
    },
  },
};

it('shallowClone', () => {
  const clonedData = cloneShallow(data);
  expect(clonedData).toEqual(data);
  expect(clonedData).not.toBe(data);
});
