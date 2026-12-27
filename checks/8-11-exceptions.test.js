import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import {ParseError, parseJson}  from '../09-oop/solutions/11-exceptions.js';


test('testing parse json', () => {
  const json = '{ "key": "value" }';
  expect(parseJson(json)).toEqual({ key: 'value' });
});


test('testing parse invalid json', () => {
  const json = '{ key": "value" }';
  expect(() => parseJson(json)).toThrow(ParseError);
});
