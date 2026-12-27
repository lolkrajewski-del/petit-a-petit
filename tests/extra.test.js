// Additional exercises, Beyond and the longer readings: how they are prepared and suggested.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { loadCourse } from './_env.js';
import { initContent, STORIES, EXTRA, BEYOND, UNIT_LIST, LESSONS, getItem, findSet, setExerciseIds } from '../js/content.js';
import { load, getState } from '../js/store.js';
import { markKnown, dueCards, suggestedSet, suggestedStory } from '../js/srs.js';
import { levelProgress } from '../js/levels.js';

const fr = await loadCourse('fr');
const knowUnits = (n) => markKnown(UNIT_LIST.slice(0, n).flatMap((u) => u.items.map((v) => v.id)));

beforeEach(() => {
  localStorage.clear();
  initContent(fr);
  load(fr);
});

test('texts come in course order, and paragraph marks never reach the reader', () => {
  const units = STORIES.map((s) => UNIT_LIST.findIndex((u) => u.id === s.after));
  assert.deepEqual(units, units.toSorted((a, b) => a - b));
  for (const s of [...STORIES, ...BEYOND.works]) {
    assert.ok(s.sentences.every(([text]) => !text.includes('¶')), s.id);
    assert.ok(s.words > 30, `${s.id}: ${s.words} words`);
  }
  assert.ok(STORIES.find((s) => s.id === 'rd10').starts.size > 1, 'prose has paragraphs');
  assert.equal(STORIES.find((s) => s.id === 'st01').starts.size, 0, 'older stories stay one sentence per line');
});

test('the serial is suggested in the order of its episodes', () => {
  const episodes = STORIES.filter((s) => s.title.startsWith('La clé bleue')).map((s) => Number(s.title.match(/\((\d)\)/)[1]));
  assert.deepEqual(episodes, [1, 2, 3, 4, 5, 6]);
});

test('every exercise of a set can be opened, and none belongs to the lessons', () => {
  for (const set of [...EXTRA, ...BEYOND.guides]) {
    assert.equal(findSet(set.id), set);
    for (const id of setExerciseIds(set)) assert.equal(getItem(id).set, set.id);
  }
  const total = levelProgress().reduce((n, l) => n + l.grammar.total, 0);
  assert.equal(total, LESSONS.reduce((n, l) => n + l.exercises.length, 0));
  assert.equal(dueCards().length, 0);
});

test('a set is suggested once its unit is finished, and not again after it is done', () => {
  assert.equal(suggestedSet(), null);
  knowUnits(2);
  assert.equal(suggestedSet().id, 'ex01');
  getState().extra.ex01 = { at: 1, score: 1 };
  assert.equal(suggestedSet(), null);
});

test('there is something to read from the second unit on', () => {
  knowUnits(1);
  assert.equal(suggestedStory().id, 'rd01');
});

test('texts are suggested near the learner’s unit, and a serial from its first episode', () => {
  knowUnits(16); // unit 17 is next
  assert.ok(UNIT_LIST.findIndex((u) => u.id === suggestedStory().after) >= 6, suggestedStory().id);
  const upTo = UNIT_LIST.findIndex((u) => u.id === 'u41'); // where the last episode of the serial is behind
  knowUnits(upTo);
  const seen = [];
  for (let s; (s = suggestedStory()); ) {
    seen.push(s);
    getState().stories[s.id] = { read: true };
  }
  assert.equal(seen.length, STORIES.filter((s) => UNIT_LIST.findIndex((u) => u.id === s.after) <= upTo).length, 'every text comes up in the end');
  assert.deepEqual(seen.filter((s) => s.episode).map((s) => s.episode), [1, 2, 3, 4, 5, 6]);
});
