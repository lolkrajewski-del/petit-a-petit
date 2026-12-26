import './_env.js';
import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { chosenCourseId, switchCourse } from '../js/course.js';

const open = (search) => (globalThis.location = { pathname: '/', search, reload() {} });
globalThis.history = { replaceState: (_s, _t, url) => open(new URL(url, 'http://x').search) };

beforeEach(() => localStorage.clear());

test('an icon opens its own course until another is chosen', () => {
  open('?course=fr');
  assert.equal(chosenCourseId(), 'fr');
  switchCourse('it');
  assert.equal(chosenCourseId(), 'it');
  open('?course=fr'); // closed, and opened from the French icon again
  assert.equal(chosenCourseId(), 'it');
});

test('switching several times in one go keeps the last choice', () => {
  open('?course=fr');
  switchCourse('es');
  switchCourse('it');
  open('?course=fr');
  assert.equal(chosenCourseId(), 'it');
  switchCourse('fr');
  open('?course=fr');
  assert.equal(chosenCourseId(), 'fr');
});

test('a choice made from one icon leaves the others alone', () => {
  open('?course=fr');
  switchCourse('it');
  open('?course=es');
  assert.equal(chosenCourseId(), 'es');
  open('?course=fr');
  assert.equal(chosenCourseId(), 'it');
});

test('without ?course=… the last course used opens, and a first visit asks', () => {
  open('');
  assert.equal(chosenCourseId(), null);
  switchCourse('it');
  open('');
  assert.equal(chosenCourseId(), 'it');
  open('?course=xx');
  assert.equal(chosenCourseId(), 'it');
});
