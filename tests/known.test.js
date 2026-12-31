// Ticking single words as known: it touches nothing else, and can be taken back.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadCourse, COURSE_IDS } from './_env.js';
import { initContent, UNIT_LIST, VOCAB } from '../js/content.js';
import { load, getState } from '../js/store.js';
import { DAY, dayStart } from '../js/fsrs.js';
import { grade, upcomingNew, dueCards, statusOf, neverAnswered, forecast } from '../js/srs.js';
import { applyPlacement, setKnown } from '../js/placement.js';

const open = async (id) => {
  const c = await loadCourse(id);
  initContent(c);
  localStorage.clear();
  load(c);
};
const ids = (unit) => unit.items.map((v) => v.id);

for (const course of COURSE_IDS) {
  test(`${course}: ticked words are skipped, the rest of the unit is still taught`, async () => {
    await open(course);
    const [a, b, c, d] = ids(UNIT_LIST[0]);
    setKnown([a], true);
    setKnown([c], true);
    assert.deepEqual([a, b, c, d].map(statusOf), ['known', 'new', 'known', 'new']);
    assert.deepEqual(upcomingNew(2).map((v) => v.id), [b, d]);
    assert.equal(dueCards().length, 0, 'not asked again today');
    setKnown([a], false);
    assert.deepEqual(upcomingNew(2).map((v) => v.id), [a, b]);
    assert.deepEqual(Object.keys(getState().cards), [c]);
  });
}

test('a word really answered can neither be ticked nor unticked', async () => {
  await open('fr');
  const [fresh, ticked, practised, wrong, checked] = ids(UNIT_LIST[0]);
  setKnown([ticked, checked], true);
  grade(practised, 3);
  grade(wrong, 1);
  grade(checked, 3, { now: Date.now() + 10 * DAY }); // came back for its check, and was answered
  assert.deepEqual(neverAnswered([fresh, ticked, practised, wrong, checked]), [fresh, ticked]);
  const before = structuredClone(getState().cards);
  setKnown([practised, wrong, checked], false);
  assert.deepEqual(getState().cards, before);
});

test('words skipped by the placement test can be unticked one by one', async () => {
  await open('it');
  applyPlacement(5);
  const unit = ids(UNIT_LIST[2]);
  assert.deepEqual(neverAnswered(unit), unit);
  setKnown([unit[4]], false);
  assert.equal(upcomingNew(1)[0].id, unit[4], 'it comes next');
  assert.equal(unit.filter((id) => statusOf(id) === 'new').length, 1);
});

test('hundreds of words ticked one by one do not all come back on the same days', async () => {
  await open('fr');
  const now = Date.now();
  setKnown([VOCAB[0].id], true, now);
  const alone = (getState().cards[VOCAB[0].id].due - dayStart(now)) / DAY;
  assert.ok(alone >= 13 && alone <= 18, `a single word: about two weeks, not ${alone} days`);
  for (const v of VOCAB.slice(1, 600)) setKnown([v.id], true, now);
  const days = forecast(60, now);
  assert.equal(days.reduce((a, b) => a + b), 600);
  assert.equal(days.slice(0, 7).reduce((a, b) => a + b), 0, 'none in the first week');
  assert.equal(days.slice(32).reduce((a, b) => a + b), 0, 'all within about a month');
  assert.ok(Math.max(...days) <= 45, `the fullest day has ${Math.max(...days)}`);
});

test('a day already full of reviews is avoided', async () => {
  await open('fr');
  const now = Date.now();
  const busy = VOCAB.slice(0, 200).map((v) => v.id);
  setKnown(busy, true, now);
  for (const id of busy) getState().cards[id].due = dayStart(now) + 16 * DAY;
  const more = VOCAB.slice(200, 220).map((v) => v.id);
  setKnown(more, true, now);
  assert.ok(more.every((id) => getState().cards[id].due !== dayStart(now) + 16 * DAY));
});
