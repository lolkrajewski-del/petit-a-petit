// Whoever has learned a level can read and follow its exam: the course has taught the words in it.
// People understand a text well enough when they know about 95 words in 100 (Laufer & Ravenhorst-Kalovski,
// 2010). From B2 on, exams also test guessing the rest from the context, and the gap texts of the CILS C1
// are about the rare words themselves.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadCourse } from './_env.js';
import { initContent } from '../js/content.js';
import { vocabularyLevels, textOf, coverage } from './_coverage.js';

const ENOUGH = { A1: 0.95, A2: 0.95, B1: 0.95, B2: 0.92, C1: 0.9 };
const GAPS_C1 = 0.85;

for (const id of ['fr', 'it']) {
  test(`${id}: the words of every exam have been taught by its level`, async () => {
    const course = await loadCourse(id);
    initContent(course);
    const { PAPERS } = await course.loadPapers();
    const levelOf = vocabularyLevels(id);
    for (const paper of PAPERS) {
      const level = paper.id.split('-')[1].toUpperCase();
      for (const [skill, part] of Object.entries(paper.parts)) {
        const { share, missing } = coverage(textOf(part), level, levelOf);
        const enough = level === 'C1' && skill === 'language' ? GAPS_C1 : ENOUGH[level];
        assert.ok(share >= enough, `${paper.id} ${skill}: ${(share * 100).toFixed(1)}% known; missing ${[...missing.keys()].join(', ')}`);
      }
    }
  });

  test(`${id}: the measure itself: a beginner doesn't know the words of C1, and forms count as the word`, async () => {
    initContent(await loadCourse(id));
    const levelOf = vocabularyLevels(id);
    const [easy, form, hard] = { fr: ['maison', 'maisons', 'cohérent'], it: ['casa', 'mangiano', 'incoerente'] }[id];
    assert.equal(levelOf(easy), 0);
    assert.equal(levelOf(form), 0);
    assert.equal(levelOf(hard), 4);
    assert.equal(levelOf('xyzzy'), 9);
  });
}
