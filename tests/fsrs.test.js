import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createCard, review, retrievability, rawInterval, recallStability, initStability, Rating, State, DAY, MINUTE, dayStart } from '../js/fsrs.js';

const NOW = Date.UTC(2026, 0, 15, 9, 0);
const opts = { fuzz: false };

test('retrievability is 90% when elapsed time equals stability', () => {
  for (const s of [0.5, 3, 40, 400]) assert.ok(Math.abs(retrievability(s, s) - 0.9) < 1e-9);
  assert.equal(retrievability(0, 5), 1);
  assert.ok(retrievability(10, 5) < retrievability(5, 5));
});

test('the interval for 90% retention equals stability, longer for lower retention', () => {
  assert.ok(Math.abs(rawInterval(10, 0.9) - 10) < 1e-9);
  assert.ok(rawInterval(10, 0.8) > rawInterval(10, 0.9));
  assert.ok(rawInterval(10, 0.95) < rawInterval(10, 0.9));
});

test('better answers give more stability', () => {
  assert.ok(initStability(4) > initStability(3));
  assert.ok(initStability(3) > initStability(1));
  const [d, s, r] = [5, 10, 0.9];
  assert.ok(recallStability(d, s, r, Rating.Easy) > recallStability(d, s, r, Rating.Good));
  assert.ok(recallStability(d, s, r, Rating.Good) > recallStability(d, s, r, Rating.Hard));
  assert.ok(recallStability(d, s, r, Rating.Hard) > s);
});

test('a new card goes through the learning steps, then graduates', () => {
  let c = review(createCard('v:x'), Rating.Good, NOW, opts);
  assert.equal(c.state, State.Learning);
  assert.equal(c.due, NOW + 10 * MINUTE);
  c = review(c, Rating.Good, c.due, opts);
  assert.equal(c.state, State.Review);
  assert.ok(c.ivl >= 1);
  assert.equal(c.due, dayStart(NOW + 10 * MINUTE) + c.ivl * DAY);
  assert.equal(c.reps, 2);
});

test('Easy on a new card graduates at once; Again restarts the steps', () => {
  assert.equal(review(createCard('a'), Rating.Easy, NOW, opts).state, State.Review);
  const again = review(createCard('b'), Rating.Again, NOW, opts);
  assert.equal(again.state, State.Learning);
  assert.equal(again.due, NOW + MINUTE);
});

test('forgetting a review card counts a lapse and relearns it', () => {
  let c = review(createCard('c'), Rating.Easy, NOW, opts);
  const before = c.s;
  c = review(c, Rating.Again, c.due, opts);
  assert.equal(c.state, State.Relearning);
  assert.equal(c.lapses, 1);
  assert.ok(c.s < before);
  c = review(c, Rating.Good, c.due, opts);
  assert.equal(c.state, State.Review);
});

test('intervals grow with successful reviews and stay within the maximum', () => {
  let c = review(createCard('d'), Rating.Easy, NOW, opts);
  let last = c.ivl;
  for (let i = 0; i < 12; i++) {
    c = review(c, Rating.Good, c.due, { ...opts, maxInterval: 365 });
    assert.ok(c.ivl >= last);
    assert.ok(c.ivl <= 365);
    last = c.ivl;
  }
  assert.equal(last, 365);
});

test('fuzz keeps intervals close to the computed one', () => {
  const base = review(review(createCard('e'), Rating.Easy, NOW, opts), Rating.Good, NOW + 20 * DAY, opts);
  for (const r of [0, 0.5, 0.999]) {
    const f = review(review(createCard('e'), Rating.Easy, NOW, opts), Rating.Good, NOW + 20 * DAY, { random: () => r });
    assert.ok(Math.abs(f.ivl - base.ivl) <= Math.max(1, Math.round(base.ivl * 0.05)));
  }
});

test('an invalid rating throws', () => {
  assert.throws(() => review(createCard('f'), 5, NOW));
});
