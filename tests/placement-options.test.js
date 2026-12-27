// Every question of the placement test and of quick mode has choices, and only one of them is right.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seeded, loadCourse, COURSE_IDS } from './_env.js';
import { initContent, LESSONS, VOCAB, getItem, lessonExerciseIds } from '../js/content.js';
import { wrongOptions } from '../js/placement.js';
import { normalize } from '../js/check.js';
import { gapOptions, distractors, sameMeaning, samePhrase } from '../js/quiz.js';

const open = async (id) => initContent(await loadCourse(id));

for (const id of COURSE_IDS) {
  test(`${id}: options with one right answer`, async () => {
    await open(id);
    const rand = seeded(9);
    for (const v of VOCAB) {
      const gap = gapOptions(v, 4, rand);
      assert.equal(gap.length, 4, v.id);
      assert.equal(new Set(gap.map(normalize)).size, 4, `${v.id}: ${gap}`);
      assert.ok(gap.includes(v.ex.target), v.id);
      const upper = gap.map((x) => /^\p{Lu}/u.test(x));
      assert.ok(upper.every((x) => x === upper[0]), `${v.id}: capitals give it away: ${gap}`);
      for (const hard of [true, false]) {
        const wrong = distractors(v, 3, { hard, rand });
        assert.equal(wrong.length, 3, v.id);
        assert.ok(!wrong.some((w) => sameMeaning(v, w)), `${v.id}: ${wrong.map((w) => w.fr)}`);
      }
      const options = wrongOptions(v, rand);
      assert.equal(options.length, 3, `${v.id}: ${options.map((w) => w.fr)}`);
      assert.ok(!options.some((w) => samePhrase(v, w) || sameMeaning(v, w)), `${v.id}: ${options.map((w) => w.fr)}`);
    }
  });
}

test('it: every grammar gap has choices, so quick mode never needs typing', async () => {
  await open('it');
  for (const l of LESSONS) {
    for (const id of lessonExerciseIds(l.id)) {
      const ex = getItem(id);
      if (ex.exType !== 'cloze') continue;
      const target = ex.fr.match(/\{([^}]+)\}/)[1];
      assert.equal(ex.options?.length, 4, `${id}: options`);
      assert.equal(new Set(ex.options).size, 4, `${id}: ${ex.options}`);
      assert.ok(ex.options.includes(target), `${id}: ${target}`);
    }
  }
});
