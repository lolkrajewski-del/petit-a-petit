// The placement test finds the right place to start, and applying it never costs any progress.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seeded, loadCourse, COURSE_IDS } from './_env.js';
import { initContent, UNIT_LIST, LESSONS, VOCAB, getItem, lessonExerciseIds } from '../js/content.js';
import { load, getState } from '../js/store.js';
import { State, DAY } from '../js/fsrs.js';
import { grade, upcomingNew, dueCards, lessonForSession, markKnown, assumedKnown } from '../js/srs.js';
import { levelStatus, takeNewlyReached } from '../js/levels.js';
import { createTest, nextUnit, answer, estimate, isDone, pCorrect, pickQuestion, applyPlacement, suggestPlacement, stepBack, unmark, assumedByUnit, suggestStepBack, MAX_QUESTIONS, MIN_QUESTIONS } from '../js/placement.js';
import { normalize } from '../js/check.js';
import { gapOptions, distractors, sameMeaning } from '../js/quiz.js';

const open = async (id) => {
  const c = await loadCourse(id);
  initContent(c);
  localStorage.clear();
  load(c);
  return c;
};
const run = (n, right) => {
  const s = createTest(n);
  while (!isDone(s)) {
    const u = nextUnit(s);
    answer(s, u, right(u));
  }
  return s;
};

test('all wrong starts at the beginning, all right skips everything (or all but the last unit: it leans low)', () => {
  for (const n of [20, 47, 71]) {
    assert.equal(estimate(run(n, () => false)), 0);
    assert.ok(estimate(run(n, () => true)) >= n - 1);
  }
});

test('finds the level of simulated learners, guesses and slips included', () => {
  const rand = seeded(4);
  const n = 20;
  for (const k of [0, 5, 10, 15, 20]) {
    let close = 0;
    for (let i = 0; i < 200; i++) {
      const s = run(n, (u) => rand() < pCorrect(u, k, n));
      assert.ok(s.count >= MIN_QUESTIONS && s.count <= MAX_QUESTIONS);
      if (Math.abs(estimate(s) - k) <= 2) close++;
    }
    assert.ok(close / 200 > 0.9, `k=${k}: ${close / 2}% within two units`);
  }
});

test('stays precise in a course with 71 units, from A1 to C1', () => {
  const rand = seeded(4);
  const n = 71;
  for (const k of [5, 24, 47, 60, 71]) {
    let close = 0;
    for (let i = 0; i < 100; i++) if (Math.abs(estimate(run(n, (u) => rand() < pCorrect(u, k, n))) - k) <= 4) close++;
    assert.ok(close > 90, `k=${k}: ${close}% within four units`);
  }
});

for (const id of COURSE_IDS) {
  test(`${id}: every unit has questions, with and without audio, and options with one right answer`, async () => {
    await open(id);
    const rand = seeded(9);
    for (let u = 0; u < UNIT_LIST.length; u++) {
      for (const audio of [true, false]) {
        const used = new Set();
        let last = null;
        for (let i = 0; i < 4; i++) {
          const q = pickQuestion(u, { used, last, audio, rand });
          assert.ok(q && getItem(q.id), `${UNIT_LIST[u].id}`);
          assert.ok(audio || !['listen', 'hear'].includes(q.type));
          assert.ok(!used.has(q.id));
          used.add(q.id);
          last = q.type;
        }
      }
    }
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

test('applying a result skips earlier units, keeps what was missed, and spreads the checks', async () => {
  await open('it');
  const now = Date.now();
  const k = 12;
  const missed = [UNIT_LIST[3].items[2].id, UNIT_LIST[15].items[0].id];
  applyPlacement(k, { missed, now });
  const st = getState();
  assert.equal(st.cards[missed[0]], undefined, 'a missed word is not known');
  assert.deepEqual(upcomingNew(2).map((v) => v.id), [missed[0], UNIT_LIST[k].items[0].id]);
  assert.equal(dueCards(now).length, 0, 'nothing is due right away');
  assert.equal(lessonForSession(), null, 'skipped lessons are not offered');
  const perDay = {};
  for (const c of Object.values(st.cards)) perDay[c.due] = (perDay[c.due] ?? 0) + 1;
  assert.ok(Math.max(...Object.values(perDay)) <= 16, `at most a handful a day: ${Object.values(perDay)}`);
  assert.ok(Object.values(st.cards).every((c) => c.due < now + 32 * DAY));
  assert.equal(suggestPlacement(now), false);
  assert.equal(suggestPlacement(now + 40 * DAY), true, 'offered again after a long break');
});

test('coming back after a break: overdue words below the new level are cleared, the rest is untouched', async () => {
  await open('it');
  const now = Date.now();
  const long = now - 200 * DAY;
  const [a, b, c] = UNIT_LIST[0].items.map((v) => v.id);
  const later = UNIT_LIST[15].items[0].id;
  for (const id of [a, b, later]) grade(id, 4, { now: long }); // overdue for months
  grade(c, 4, { now }); // reviewed just now
  const recent = { ...getState().cards[c] };
  const oldLater = { ...getState().cards[later] };
  assert.equal(dueCards(now).length, 3);
  applyPlacement(8, { missed: [b], now });
  const { cards } = getState();
  assert.ok(cards[a].due > now && cards[a].state === State.Review && cards[a].s >= 15);
  assert.equal(cards[a].reps, 1, 'history kept');
  assert.ok(cards[b].due <= now, 'missed: due now');
  assert.deepEqual(cards[c], recent, 'not due: schedule kept');
  assert.deepEqual(cards[later], oldLater, 'above the new level: untouched');
  assert.deepEqual(new Set(dueCards(now).map((x) => x.id)), new Set([b, later]));
});

test('going back after a test that was too kind: only what was never practised is unmarked', async () => {
  await open('it');
  const now = Date.now();
  const n = UNIT_LIST.length;
  applyPlacement(n, { now });
  assert.equal(upcomingNew(1).length, 0);
  assert.equal(suggestStepBack(now), true);
  const [right, wrong, untouched] = UNIT_LIST[n - 2].items.map((v) => v.id);
  grade(right, 3, { now: now + DAY });
  grade(wrong, 1, { now: now + DAY });
  const kept = structuredClone([getState().cards[right], getState().cards[wrong]]);
  const below = structuredClone(getState().cards[UNIT_LIST[0].items[0].id]);

  const k = n - 3;
  const later = now + 2 * DAY;
  const expected = assumedByUnit().slice(k).flat().length;
  assert.equal(stepBack(k, later), expected);
  const st = getState();
  assert.deepEqual([st.cards[right], st.cards[wrong]], kept, 'practised words keep their progress');
  assert.deepEqual(st.cards[UNIT_LIST[0].items[0].id], below, 'earlier units stay known');
  assert.equal(st.cards[untouched], undefined);
  assert.equal(upcomingNew(1)[0].id, UNIT_LIST[k].items[0].id, 'learning goes on from the chosen unit');
  for (const l of LESSONS) {
    const u = UNIT_LIST.findIndex((x) => x.id === l.after);
    assert.equal(!!st.lessons[l.id]?.done, u < k, `${l.id}: done only below the new start`);
  }
  assert.equal(st.placement.unit, k);
  assert.equal(suggestStepBack(later), false, 'offered once');
  assert.equal(assumedByUnit().slice(k).flat().length, 0);
  assert.equal(stepBack(k, later), 0, 'going back twice changes nothing more');
});

test('a level that no longer holds is celebrated again when it is really reached', async () => {
  await open('it');
  const now = Date.now();
  applyPlacement(UNIT_LIST.length, { now });
  assert.equal(levelStatus().finished, true);
  assert.deepEqual(takeNewlyReached(), [], 'the test already announced them');
  stepBack(0, now);
  assert.deepEqual(getState().cards, {});
  assert.deepEqual(getState().levels, {});
  assert.equal(levelStatus().reached, null);
});

test('unmarking one unit leaves the others alone', async () => {
  await open('it');
  const now = Date.now();
  applyPlacement(10, { now });
  const before = assumedByUnit().map((ids) => ids.length);
  unmark(assumedByUnit()[4], now);
  assert.deepEqual(assumedByUnit().map((ids) => ids.length), before.map((x, i) => (i === 4 ? 0 : x)));
  assert.deepEqual(new Set(upcomingNew(3).map((v) => v.unit)), new Set([UNIT_LIST[4].id]));
});

test('unmarking brings back the schedule from real answers, without a pile on one day', async () => {
  await open('it');
  const now = Date.now();
  const old = now - 200 * DAY;
  const ids = VOCAB.slice(0, 40).map((v) => v.id);
  for (const id of ids) grade(id, 4, { now: old });
  const before = structuredClone(getState().cards);
  applyPlacement(8, { now }); // clears the overdue pile
  assert.equal(dueCards(now).length, 0);
  assert.equal(assumedKnown(ids).length, 40);
  stepBack(0, now);
  const { cards } = getState();
  assert.deepEqual(Object.keys(cards).toSorted(), ids.toSorted(), 'words met before are not lost');
  for (const id of ids) assert.deepEqual([cards[id].s, cards[id].reps, cards[id].last], [before[id].s, before[id].reps, before[id].last]);
  assert.equal(dueCards(now).length, 15);
  assert.equal(dueCards(now + 3 * DAY).length, 40);
});

test('a second test with a lower result unmarks what the first one skipped', async () => {
  await open('it');
  const now = Date.now();
  applyPlacement(15, { now });
  const own = UNIT_LIST[17].items[0].id;
  markKnown([own], now); // marked by hand, above both results
  applyPlacement(6, { now: now + DAY });
  assert.equal(upcomingNew(1)[0].id, UNIT_LIST[6].items[0].id);
  assert.ok(getState().cards[own]);
  assert.equal(getState().placement.unit, 6);
});

test('answers too old for the log never count as unpractised', async () => {
  await open('it');
  const now = Date.now();
  const id = VOCAB[0].id;
  grade(id, 4, { now: now - 60 * DAY });
  grade(id, 3, { now: now - 40 * DAY });
  getState().log = [];
  assert.deepEqual(assumedKnown([id]), []);
});
