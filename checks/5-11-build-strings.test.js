import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import buildDefinitionList from '../06-arrays/solutions/11-build-strings.js';


it('StringsTest', () => {
  const definitions1 = [
    ['key', 'value'],
    ['key2', 'value2'],
  ];


  const actual1 = buildDefinitionList(definitions1);
  const expected1 = '<dl><dt>key</dt><dd>value</dd><dt>key2</dt><dd>value2</dd></dl>';
  expect(actual1).toBe(expected1);


  const actual2 = buildDefinitionList([]);
  expect(actual2).toBe('');
});
