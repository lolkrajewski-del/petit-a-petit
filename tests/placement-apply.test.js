// Applying a placement result never costs any progress, and it can be taken back.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadCourse } from './_env.js';
import { initContent, UNIT_LIST, LESSONS, VOCAB } from '../js/content.js';
import { load, getState } from '../js/store.js';
import { State, DAY } from '../js/fsrs.js';
import { grade, upcomingNew, dueCards, lessonForSession, markKnown, assumedKnown } from '../js/srs.js';
import { levelStatus, takeNewlyReached } from '../js/levels.js';
import { applyPlacement, suggestPlacement, stepBack, unmark, assumedByUnit, suggestStepBack, syncWithCourse } from '../js/placement.js';

const open = async (id) => {
  const c = await loadCourse(id);
  initContent(c);
  localStorage.clear();
  load(c);
  return c;
};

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
  await open('es');
  const now = Date.now();
  applyPlacement(UNIT_LIST.length, { now });
  assert.equal(levelStatus().finished, true);
  assert.deepEqual(takeNewlyReached(), [], 'the test already announced them');
  stepBack(0, now);
  assert.deepEqual(getState().cards, {});
  assert.deepEqual(getState().levels, {});
  assert.equal(levelStatus().reached, null);
});

test('in a course with practice exams, a placement result covers levels but does not make them reached', async () => {
  for (const id of ['fr', 'it']) {
    await open(id);
    applyPlacement(UNIT_LIST.length, { now: Date.now() });
    const s = levelStatus();
    assert.ok(s.levels.every((l) => l.covered && !l.reached), id);
    assert.equal(s.finished, false);
    assert.equal(s.examDue.id, 'C1', 'the exam is what is left to do');
    assert.deepEqual(takeNewlyReached(), []);
  }
});

test('a result near the end of a level is not celebrated as reaching it', async () => {
  for (const id of ['es', 'el']) {
    await open(id);
    const last = UNIT_LIST.findLastIndex((u) => u.level === 'A2');
    applyPlacement(last, { now: Date.now() }); // everything but the last unit of A2
    assert.equal(levelStatus().reached.id, 'A2', '90% of a level counts as reached');
    assert.deepEqual(takeNewlyReached(), [], 'but the test has just said what the level is');
  }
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

test('a starting unit saved before the course grew is found again, and what was added before it counts as known', async () => {
  await open('fr');
  const now = Date.now();
  // As it was saved then: only the number of the unit (u28 was the 28th).
  getState().placement = { at: now, unit: 27, asked: 20, correct: 15 };
  syncWithCourse(now);
  const st = getState();
  assert.equal(st.placement.uid, 'u28');
  assert.equal(UNIT_LIST[st.placement.unit].id, 'u28');
  const added = UNIT_LIST.slice(0, st.placement.unit).filter((u) => !/^u\d+$/.test(u.id));
  assert.ok(added.length >= 8 && added.every((u) => u.items.every((v) => st.cards[v.id])), 'new units below the start');
  assert.equal(dueCards(now).length, 0, 'their checks are spread out');
  assert.ok(UNIT_LIST.slice(st.placement.unit).every((u) => u.items.every((v) => !st.cards[v.id])));
  assert.equal(st.stricter, 'new', 'the home screen explains the stricter levels');
  // Nothing more to do the next time.
  const cards = Object.keys(st.cards).length;
  syncWithCourse(now);
  assert.equal(Object.keys(getState().cards).length, cards);
});

test('someone who studied without a placement test meets added units as new words', async () => {
  await open('fr');
  markKnown(UNIT_LIST.filter((u) => /^u(0\d|1[0-7])$/.test(u.id)).flatMap((u) => u.items.map((v) => v.id)));
  const before = Object.keys(getState().cards).length;
  syncWithCourse();
  assert.equal(Object.keys(getState().cards).length, before);
  assert.equal(upcomingNew(1)[0].unit, UNIT_LIST.find((u) => u.items.some((v) => !getState().cards[v.id])).id);
});

test('a first start is not told about stricter levels', async () => {
  await open('fr');
  syncWithCourse();
  assert.equal(getState().stricter, undefined);
});
