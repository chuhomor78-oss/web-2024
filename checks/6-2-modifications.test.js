import { test, it, describe, beforeEach, jest, expect } from './adapter.js';
import normalize from '../07-objects/solutions/2-modifications.js';


test('Проверка фкункции normalize() 1', () => {
  const lesson = { name: 'intro', description: 'about Something' };
  const expected = {
    name: 'Intro',
    description: 'about something',
  };
  normalize(lesson);
  expect(lesson).toEqual(expected);
});


test('Проверка фкункции normalize() 2', () => {
  const lesson = { name: '', description: 'Some Description' };
  const expected = {
    name: '',
    description: 'some description',
  };
  normalize(lesson);
  expect(lesson).toEqual(expected);
});
