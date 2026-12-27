// Reading an explanation never costs the learner her place: nothing inside an exercise links to another screen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { COURSE_IDS, loadCourse } from './_env.js';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('lessons open over the exercise and the placement results, not as another page', () => {
  for (const view of ['session', 'numbers', 'sounds', 'placement', 'explain']) {
    assert.ok(!/href:[^\n]*#\/(grammar|verbs)\//.test(read(`js/views/${view}.js`)), `js/views/${view}.js links to a lesson: use lessonLink()`);
  }
});

test('the texts that open over an exercise have no links of their own, in any course', async () => {
  for (const id of COURSE_IDS) {
    for (const lesson of (await loadCourse(id)).LESSONS) assert.ok(!/<a[\s>]|href=/.test(lesson.body), `${id} ${lesson.id}`);
  }
});

test('keys go to what is open on top, never to the exercise underneath', () => {
  assert.match(read('js/router.js'), /if \(document\.querySelector\('dialog\[open\]'\)\) return;/);
});
