// The placement test finds the right place to start, and finds it again when taken twice.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seeded, loadCourse, COURSE_IDS } from './_env.js';
import { initContent, UNIT_LIST, getItem } from '../js/content.js';
import {
  createTest, pickWords, answerWords, wordsDone, nextQuestion, answer, estimate, range, likelyLevels, knownByUnit, isDone, pKnows, isCognate,
  MAX_QUESTIONS, MIN_QUESTIONS, WORD_SCREENS, WORDS_PER_SCREEN,
} from '../js/placement.js';

const open = async (id) => initContent(await loadCourse(id));

/** Take the whole test: `taps(word)` says whether a word is tapped, `result(question)` is 'ok', 'wrong' or 'idk'. */
const run = ({ taps, result }, { audio = true, rand = seeded(1) } = {}) => {
  const s = createTest(UNIT_LIST.length);
  while (!wordsDone(s)) answerWords(s, pickWords(s, rand).map((w) => ({ ...w, tapped: taps(w) })));
  while (!isDone(s)) {
    const q = nextQuestion(s, { audio, rand });
    assert.ok(q, 'questions never run out');
    answer(s, { ...q, result: result(q) });
  }
  return s;
};

/**
 * A learner who knows half of unit `k`, with knowledge fading out over `spread` units, better at some topics
 * than others. They know the same words each time they take the test. `admits`: how often they say "I don't
 * know" instead of guessing; `overtaps`: how often they tap a word they don't know.
 */
const learner = (k, { spread, admits, overtaps, rand }) => {
  const topic = UNIT_LIST.map(() => (rand() + rand() + rand() - 1.5) * spread);
  const memory = new Map();
  const knows = ({ id, u }) => memory.get(id) ?? memory.set(id, rand() < pKnows(u, k + topic[u], spread)).get(id);
  return {
    taps: (w) => rand() < (knows(w) ? 0.93 : overtaps),
    result: (q) => (knows(q) ? (rand() < 0.94 ? 'ok' : 'wrong') : rand() < admits ? 'idk' : rand() < 0.35 ? 'ok' : 'wrong'),
  };
};

test('knowing nothing starts at the beginning, after a short test; knowing everything skips it all', async () => {
  await open('it');
  const nothing = run({ taps: () => false, result: () => 'idk' });
  assert.equal(estimate(nothing), 0);
  assert.ok(nothing.words.length === 2 * WORDS_PER_SCREEN && nothing.answers.length < MIN_QUESTIONS, 'a beginner is not kept long');
  const all = run({ taps: () => true, result: () => 'ok' });
  assert.equal(estimate(all), UNIT_LIST.length);
  assert.equal(all.screens, WORD_SCREENS);
});

test('tapping every word without knowing them does not help, and tapping none does not hurt', async () => {
  await open('it');
  const bluff = run({ taps: () => true, result: () => 'wrong' });
  assert.equal(estimate(bluff), 0);
  const modest = run({ taps: () => false, result: () => 'ok' });
  assert.ok(estimate(modest) > UNIT_LIST.length * 0.6, `the questions decide: ${estimate(modest)}`);
});

// What made the old test unreliable: it took knowledge to end within two units, and guesses for knowledge.
// Taken twice by the same gradual, guessing learner, it named the same level only about 6 times in 10.
for (const [name, traits, sameLevel, error] of [
  ['who says so when unsure', { spread: 5, admits: 0.8, overtaps: 0.05 }, 0.8, 3.2],
  ['who always guesses and taps too much', { spread: 5, admits: 0, overtaps: 0.25 }, 0.75, 3.6],
]) {
  test(`taken twice, the test says the same about a learner ${name}`, async () => {
    await open('pl');
    const rand = seeded(7);
    const n = UNIT_LIST.length;
    const levelOf = (k) => UNIT_LIST[Math.min(k, n - 1)].level;
    let [times, same, agree, off] = [0, 0, 0, 0];
    for (let i = 0; i < 10; i++) {
      for (const k of [8, 24, 40, 55]) {
        const who = learner(k, { ...traits, rand });
        const [a, b] = [run(who, { rand }), run(who, { rand })];
        for (const s of [a, b]) {
          assert.ok(s.answers.length <= MAX_QUESTIONS);
          off += Math.abs(estimate(s) - (k - 0.7 * traits.spread)) / 2; // starts where two thirds is known
        }
        times++;
        if (levelOf(estimate(a)) === levelOf(estimate(b))) same++;
        if (likelyLevels(a).some((l) => likelyLevels(b).includes(l))) agree++;
      }
    }
    assert.ok(same / times >= sameLevel, `same level: ${same} of ${times}`);
    assert.ok(agree / times >= 0.9, `compatible results: ${agree} of ${times}`);
    assert.ok(off / times <= error, `${(off / times).toFixed(1)} units off on average`);
  });
}

test('the result fits together: the start is inside its range, and later units are never better known', async () => {
  await open('it');
  const rand = seeded(3);
  for (const k of [0, 12, 30, 50, 66]) {
    const s = run(learner(k, { spread: 5, admits: 0.5, overtaps: 0.1, rand }), { rand });
    const [from, to] = range(s);
    assert.ok(from <= estimate(s) && estimate(s) <= to);
    const known = knownByUnit(s);
    assert.ok(known.every((p, u) => p >= 0 && p <= 1 && (!u || p <= known[u - 1])));
    const levels = [...new Set(UNIT_LIST.map((u) => u.level))];
    const [a, b] = likelyLevels(s).map((l) => levels.indexOf(l));
    assert.ok(a >= 0 && (b === undefined || b === a + 1));
  }
});

for (const id of COURSE_IDS) {
  test(`${id}: fair words, enough questions at every level, no word or question twice`, async () => {
    await open(id);
    const rand = seeded(9);
    for (const audio of [true, false]) {
      for (const k of [0, 15, 35, 55, UNIT_LIST.length]) {
        const s = run(learner(k, { spread: 5, admits: 0.5, overtaps: 0.1, rand }), { audio, rand });
        const words = s.words.map((w) => getItem(w.id));
        assert.equal(words.length, s.screens * WORDS_PER_SCREEN);
        assert.equal(new Set(words.map((v) => v.fr)).size, words.length, 'no word comes twice');
        assert.ok(words.every((v) => !isCognate(v) && !['phr', 'int', 'num'].includes(v.type)));
        assert.ok(s.words.every((w) => UNIT_LIST[w.u].id === getItem(w.id).unit));
        assert.equal(new Set(s.answers.map((a) => a.id)).size, s.answers.length, 'no question comes twice');
        const tapped = new Set(s.words.filter((w) => w.tapped).map((w) => w.id));
        const shown = new Set(s.words.map((w) => w.id));
        for (const a of s.answers) {
          assert.ok(audio || a.type !== 'listen');
          assert.equal(!!a.tapped, tapped.has(a.id));
          // A word seen in the word check would stand out among the options: only its meaning is asked.
          if (shown.has(a.id)) assert.ok(['means', 'listen'].includes(a.type), a.type);
        }
      }
    }
  });
}
