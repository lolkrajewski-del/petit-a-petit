import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadCourse, COURSE_IDS } from './_env.js';
import { initContent, UNIT_LIST, LESSONS, lessonExerciseIds } from '../js/content.js';
import { load, getState } from '../js/store.js';
import { markKnown } from '../js/srs.js';
import { LEVEL_INFO, DONE_AT, courseLevels, levelProgress, levelStatus, lessonLevel, takeNewlyReached } from '../js/levels.js';

const ORDER = Object.keys(LEVEL_INFO);

for (const id of COURSE_IDS) {
  test(`${id}: every unit has a known level, in non-decreasing order`, async () => {
    const c = await loadCourse(id);
    let last = 0;
    for (const u of c.vocab.UNITS) {
      const i = ORDER.indexOf(u.level);
      assert.ok(i >= 0, `${u.id}: unknown level ${u.level}`);
      assert.ok(i >= last, `${u.id} (${u.level}) comes after a higher level`);
      last = i;
    }
  });

  test(`${id}: every story is labelled with the level of the unit it follows`, async () => {
    const c = await loadCourse(id);
    const levelOf = new Map(c.vocab.UNITS.map((u) => [u.id, u.level]));
    for (const s of c.STORIES) assert.equal(s.level, levelOf.get(s.after), `${s.id} follows ${s.after}`);
  });

  test(`${id}: every tense has a level`, async () => {
    const c = await loadCourse(id);
    for (const te of c.TENSES) assert.ok(ORDER.includes(te.level), `${te.id}: level ${te.level}`);
  });
}

for (const id of COURSE_IDS) test(`${id}: covers A1 to C1 with words, grammar and stories at each level`, async () => {
  const c = await loadCourse(id);
  initContent(c);
  assert.deepEqual(courseLevels(), ['A1', 'A2', 'B1', 'B2', 'C1']);
  for (const lvl of ORDER) {
    const words = UNIT_LIST.filter((u) => u.level === lvl).reduce((n, u) => n + u.items.length, 0);
    const lessons = LESSONS.filter((l) => lessonLevel(l) === lvl).length;
    const stories = c.STORIES.filter((s) => s.level === lvl).length;
    assert.ok(words >= 250, `${lvl}: ${words} words`);
    assert.ok(lessons >= 8, `${lvl}: ${lessons} lessons`);
    assert.ok(stories >= 3, `${lvl}: ${stories} stories`);
  }
});

test('levels are reached in order and celebrated once', async () => {
  // A course without practice exams: there a level is its words and its grammar (with exams: exam.test.js).
  const c = await loadCourse('es');
  initContent(c);
  load(c);

  let s = levelStatus();
  assert.equal(s.current.id, 'A1');
  assert.equal(s.reached, null);
  assert.equal(s.current.done, 0);

  // Learn just under the threshold of A1: not reached yet.
  const a1 = [
    ...UNIT_LIST.filter((u) => u.level === 'A1').flatMap((u) => u.items.map((v) => v.id)),
    ...LESSONS.filter((l) => lessonLevel(l) === 'A1').flatMap((l) => lessonExerciseIds(l.id)),
  ];
  // Words and grammar each have to reach the threshold: all the grammar, and one word too few.
  const words = a1.filter((id) => id.startsWith('v:'));
  a1.sort((a, b) => a.startsWith('v:') - b.startsWith('v:'));
  const almost = a1.length - words.length + Math.ceil(words.length * DONE_AT) - 1;
  markKnown(a1.slice(0, almost));
  s = levelStatus();
  assert.equal(s.current.id, 'A1');
  assert.equal(s.current.done, almost);
  assert.deepEqual(takeNewlyReached(), []);

  // One more item crosses the line.
  markKnown(a1.slice(almost, almost + 1));
  s = levelStatus();
  assert.equal(s.reached.id, 'A1');
  assert.equal(s.current.id, 'A2');
  assert.deepEqual(takeNewlyReached().map((l) => l.id), ['A1']);
  assert.ok(getState().levels.A1 > 0);
  assert.deepEqual(takeNewlyReached(), [], 'a level is celebrated only once');

  // Progress percentages stay within 0–1 and A2 / B1 are untouched.
  for (const l of levelProgress()) assert.ok(l.fraction >= 0 && l.fraction <= 1);
  assert.equal(levelProgress().find((l) => l.id === 'B1').done, 0);
});
