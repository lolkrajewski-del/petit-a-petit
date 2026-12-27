// Saved progress: the streak, what is waiting to be written, and the same course open twice.
process.env.TZ = 'Europe/Warsaw'; // clocks change on 28 March and 31 October 2027
import { test } from 'node:test';
import assert from 'node:assert/strict';
import './_env.js';

const { load, getState, save, flush, syncFrom, streak, dayKey } = await import('../js/store.js');
const { forecast } = await import('../js/srs.js');
const { State, DAY, dayStart } = await import('../js/fsrs.js');

const KEY = 'test.store';
const fresh = () => {
  localStorage.removeItem(KEY);
  return load({ storageKey: KEY });
};
const saved = () => JSON.parse(localStorage.getItem(KEY) ?? 'null');

/** `n` days of study ending on `now`, except those `skip` days ago. */
function study(now, n, skip = []) {
  const st = fresh();
  for (let ago = 0; ago < n; ago++) {
    const d = new Date(now);
    d.setDate(d.getDate() - ago);
    if (!skip.includes(ago)) st.days[dayKey(d.getTime())] = { rev: 5 };
  }
}

test('the streak counts every day once, also across a clock change', () => {
  for (const now of [new Date(2027, 5, 20, 18), new Date(2027, 3, 2, 18), new Date(2027, 10, 5, 18), new Date(2027, 3, 2, 2)]) {
    study(now, 20);
    assert.equal(streak(now.getTime()), 20, String(now));
  }
  const now = new Date(2027, 3, 2, 18); // the day before the change is six days ago
  study(now, 20, [6]);
  assert.equal(streak(now.getTime()), 6);
  study(now, 20, [0]);
  assert.equal(streak(now.getTime()), 19); // today isn't over yet
});

test('reviews are forecast for the day they fall due, also across a clock change', () => {
  const st = fresh();
  const answered = new Date(2027, 9, 30, 18).getTime();
  st.cards.a = { id: 'a', state: State.Review, due: dayStart(answered) + 5 * DAY, last: answered, s: 5, d: 5 }; // 4 November
  assert.deepEqual(forecast(4, new Date(2027, 10, 2, 18).getTime()), [0, 0, 1, 0]);
  const now = new Date(2027, 5, 1, 20).getTime();
  st.cards = { b: { id: 'b', state: State.Learning, due: now + 600_000, last: now, s: 1, d: 5 } };
  assert.deepEqual(forecast(2, now), [1, 0]);
});

test('flush writes an answer that is still waiting', () => {
  const st = fresh();
  st.lessons.x = { done: true };
  save();
  assert.equal(saved(), null);
  flush();
  assert.ok(saved().lessons.x.done);
});

test('progress saved by another window is taken over, not overwritten', () => {
  fresh();
  save(true);
  const other = saved();
  other.lessons.y = { done: true };
  localStorage.setItem(KEY, JSON.stringify(other));
  assert.equal(syncFrom('another.course'), false);
  assert.equal(syncFrom(KEY), true);
  assert.ok(getState().lessons.y.done);
  // An answer waiting to be written here is not thrown away.
  getState().lessons.z = { done: true };
  save();
  assert.equal(syncFrom(KEY), false);
  flush();
  assert.ok(saved().lessons.y.done && saved().lessons.z.done);
});
