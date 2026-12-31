// Placement test: finds how far into the course someone already is, in about 5 minutes.
//
// It has two parts. First a word check: four screens of words, where the learner taps the ones they
// know. One word says little, but fifty of them take a minute, which is why DIALANG and LexTALE judge
// proficiency this way (Alderson, 2005; Lemhöfer & Broersma, 2012). They mix in invented words to see
// who taps too much. Here the second part does that: multiple-choice questions near the level found
// so far, about half of them asking the meaning of a word that was tapped.
//
// The course is an ordered list of units, but nobody knows units 1–20 perfectly and nothing after:
// knowledge fades out, over a few units or over a whole level. So the estimate has three unknowns:
// the unit where half is known (k), how gradually it fades (spread), and how the learner taps words.
// Every answer is weighed against all combinations at once (Bayesian estimation; van der Linden &
// Glas, 2010), with lucky guesses and slips expected. Pure functions apart from applyPlacement().
import { COURSE, VOCAB, UNIT_LIST, LESSONS, getItem, lessonExerciseIds } from './content.js';
import { getState, save } from './store.js';
import { markKnown, assumedKnown, unmarkKnown, prioritize } from './srs.js';
import { levelProgress } from './levels.js';
import { sentenceTiles } from './exercises.js';
import { similarity, shuffled, distractors, samePhrase } from './quiz.js';
import { normalize, stripAccents, stripArticle, expandAnswers } from './check.js';

export const WORD_SCREENS = 4;
export const WORDS_PER_SCREEN = 12;
export const MIN_QUESTIONS = 12;
export const MAX_QUESTIONS = 30;
const MIN_FOR_BEGINNERS = 4; // no word tapped: a few questions make sure

// Someone who knows an item still slips now and then, or doubts themselves.
const KNOWN = { ok: 0.93, idk: 0.03, wrong: 0.04 };
// How people tap words: chance of tapping one they know, one they don't, and how common that is.
// The last two kinds hardly tap at all or tap anything; for them the questions decide.
const TAPPING = [
  { known: 0.92, unknown: 0.07, share: 0.4 },
  { known: 0.78, unknown: 0.03, share: 0.2 },
  { known: 0.95, unknown: 0.25, share: 0.2 },
  { known: 0.95, unknown: 0.5, share: 0.1 },
  { known: 0.1, unknown: 0.02, share: 0.05 },
  { known: 0.5, unknown: 0.5, share: 0.05 },
];
// How gradually knowledge fades out, as a part of the course. For 71 units: over 2.5, 5 or 9 units.
const FADING = [
  { part: 1 / 28, share: 0.25 },
  { part: 1 / 14, share: 0.4 },
  { part: 1 / 8, share: 0.35 },
];
const START_AT = 0.7; // start where about two thirds is known (this many spreads before the half-way unit)

/** Chance of knowing something from unit `u`, when half of unit `k` is known and the rest fades out over `spread`. */
export const pKnows = (u, k, spread) => 1 / (1 + Math.exp(-(k - u - 0.5) / spread));

/** n: units in the course. words: [{ id, u, tapped }], answers: [{ id, u, result: 'ok' | 'wrong' | 'idk', guess, tapped? }] */
export function createTest(n) {
  const beyond = Math.ceil(n / 7); // the half-way unit can lie outside the course: hardly anything known, or nearly everything
  const cells = [];
  for (const { part, share } of FADING) {
    for (let k = -beyond; k <= n + beyond; k++) {
      const spread = part * n;
      const start = Math.min(n, Math.max(0, k - START_AT * spread));
      const knows = Array.from({ length: n }, (_, u) => pKnows(u, k, spread));
      for (const tapping of TAPPING) cells.push({ k, spread, start, knows, tapping, prior: Math.log(share * tapping.share), words: 0 });
    }
  }
  return { n, cells, words: [], answers: [], screens: 0, belief: null };
}

/** One screen of the word check: which words were shown, and which of them were tapped. */
export function answerWords(test, shown) {
  for (const w of shown) {
    test.words.push(w);
    for (const c of test.cells) {
      const yes = c.knows[w.u] * c.tapping.known + (1 - c.knows[w.u]) * c.tapping.unknown;
      c.words += Math.log(w.tapped ? yes : 1 - yes);
    }
  }
  test.screens++;
  test.belief = null;
}

export function answer(test, a) {
  test.answers.push(a);
  test.belief = null;
}

/** How likely each combination is after everything answered so far. */
function belief(test) {
  if (test.belief) return test.belief;
  const count = (result) => test.answers.filter((a) => a.result === result).length;
  // Does this learner say "I don't know", or guess? Judged by what they did so far; wrong guesses are the visible ones.
  const admits = (count('idk') + 1) / (count('idk') + count('wrong') / 0.7 + 2);
  const logs = test.cells.map((c) => {
    let sum = c.prior + c.words;
    for (const { u, result, guess, tapped } of test.answers) {
      let knows = c.knows[u];
      if (tapped) knows = (knows * c.tapping.known) / (knows * c.tapping.known + (1 - knows) * c.tapping.unknown);
      const unknown = result === 'idk' ? admits : (1 - admits) * (result === 'ok' ? guess : 1 - guess);
      sum += Math.log(knows * KNOWN[result] + (1 - knows) * unknown);
    }
    return sum;
  });
  const top = Math.max(...logs);
  const ps = logs.map((x) => Math.exp(x - top));
  const total = ps.reduce((a, b) => a + b, 0);
  test.belief = ps.map((p) => p / total);
  return test.belief;
}

const mean = (test, value) => belief(test).reduce((sum, p, i) => sum + p * value(test.cells[i]), 0);

/** Where the learner stands now: the half-way unit, how gradually knowledge fades, and how unsure the start still is. */
function summary(test) {
  const start = mean(test, (c) => c.start);
  return {
    k: mean(test, (c) => c.k),
    spread: mean(test, (c) => c.spread),
    unsure: Math.sqrt(mean(test, (c) => (c.start - start) ** 2)),
  };
}

/** For every number of units to skip (0 … n), how likely it is to be the right one. */
function startOdds(test) {
  const ps = belief(test);
  const odds = Array(test.n + 1).fill(0);
  if (test.answers.length && test.answers.every((a) => a.result !== 'ok')) return odds.fill(1, 0, 1); // not one right answer: from the beginning
  test.cells.forEach((c, i) => (odds[Math.round(c.start)] += ps[i]));
  return odds;
}

/** The start is before or at this unit with probability `q`. */
function startAt(test, q) {
  let sum = 0;
  return startOdds(test).findIndex((p) => (sum += p) >= q - 1e-9);
}

/** Units to skip, leaning low: relearning something known is quicker than missing something new. */
export const estimate = (test) => startAt(test, 0.45);

/** The start lies between these two units, four times out of five. */
export const range = (test) => [startAt(test, 0.1), startAt(test, 0.9)];

/** The level the start is in, or two neighbouring ones when it is on the border between them. */
export function likelyLevels(test) {
  const levels = [...new Set(UNIT_LIST.map((u) => u.level))];
  const odds = levels.map(() => 0);
  startOdds(test).forEach((p, k) => (odds[levels.indexOf(UNIT_LIST[Math.min(k, test.n - 1)].level)] += p));
  const top = odds.indexOf(Math.max(...odds));
  const next = (odds[top + 1] ?? 0) > (odds[top - 1] ?? 0) ? top + 1 : top - 1;
  return levels.filter((_, i) => i === top || (i === next && odds[next] >= 0.35));
}

/** How much of each unit is known, from 0 to 1. */
export const knownByUnit = (test) => Array.from({ length: test.n }, (_, u) => mean(test, (c) => c.knows[u]));

const noneTapped = (test) => !test.words.some((w) => w.tapped);

/** The word check is over: all screens seen, or two in a row without a single known word. */
export const wordsDone = (test) => test.screens >= WORD_SCREENS || (test.screens >= 2 && noneTapped(test));

export function isDone(test) {
  const asked = test.answers.length;
  if (asked >= MAX_QUESTIONS) return true;
  if (asked < (noneTapped(test) ? MIN_FOR_BEGINNERS : MIN_QUESTIONS)) return false;
  return summary(test).unsure <= test.n / 27;
}

/** Words guessable from Polish or English (musica, taxi) say little about someone's level. */
export function isCognate(v) {
  const word = stripAccents(stripArticle(expandAnswers(v.fr)[0] ?? ''));
  return [v.pl, v.en].filter(Boolean).some((m) => expandAnswers(m).some((a) => similarity(word, stripAccents(normalize(a))) >= 0.6));
}

/** Single words that aren't cognates. Set phrases are left out: their options are too easy to rule out. */
const fairWords = (u) => UNIT_LIST[u].items.filter((v) => !['phr', 'int', 'num'].includes(v.type) && !isCognate(v));

/** Words for the next screen of the word check: from the whole course at first, then around the level found so far. */
export function pickWords(test, rand = Math.random) {
  const used = new Set(test.words.map((w) => getItem(w.id).fr)); // by spelling: Polish "prawo" is two words that look the same
  let [low, high] = [0, test.n - 1];
  if (test.screens) {
    const { k, spread, unsure } = summary(test);
    const reach = 1.6 * spread + 1.3 * unsure;
    // At the ends of the course the window moves inside it, so that it never shrinks to a unit or two.
    const middle = Math.min(test.n - 1 - reach / 2, Math.max(reach / 2, k));
    [low, high] = [Math.max(0, middle - reach), Math.min(test.n - 1, middle + reach)];
  }
  const out = [];
  for (let i = 0; i < WORDS_PER_SCREEN; i++) {
    const aim = Math.round(low + ((high - low) * (i + rand())) / WORDS_PER_SCREEN);
    for (const u of outward(aim, test.n)) {
      const free = fairWords(u).filter((v) => !used.has(v.fr));
      if (!free.length) continue;
      const { id, fr } = shuffled(free, rand)[0];
      used.add(fr);
      out.push({ id, u });
      break;
    }
  }
  return shuffled(out, rand);
}

/** Unit numbers from `u` outwards: u, u - 1, u + 1, u - 2… */
function* outward(u, n) {
  const middle = Math.min(n - 1, Math.max(0, u));
  yield middle;
  for (let d = 1; d < n; d++) {
    if (middle - d >= 0) yield middle - d;
    if (middle + d < n) yield middle + d;
  }
}

// Around the half-way unit, by turns: the middle says where it is, the sides how gradually knowledge fades.
const OFFSETS = [0, -0.8, 0.8, -0.3, 0.3];

/**
 * The next question: { id, u, type, guess, tapped? }, or null when none is left. Every other one checks a
 * word that was tapped; the others ask about something new from a unit not asked about yet.
 */
export function nextQuestion(test, { audio = false, rand = Math.random } = {}) {
  const { k, spread } = summary(test);
  const aim = k - 0.5 + OFFSETS[test.answers.length % OFFSETS.length] * spread;
  const last = test.answers.at(-1)?.type;
  const asked = new Set(test.answers.map((a) => a.id));

  if (test.answers.length % 2 === 0) {
    const far = (w) => Math.abs(w.u - aim);
    const word = test.words.filter((w) => w.tapped && !asked.has(w.id) && far(w) < test.n / 9).sort((a, b) => far(a) - far(b))[0];
    // The word itself was on screen before, so what is asked is its meaning.
    if (word) return { id: word.id, u: word.u, type: audio && last !== 'listen' && rand() < 0.5 ? 'listen' : 'means', guess: guessing(4), tapped: true };
  }
  const used = new Set([...asked, ...test.words.map((w) => w.id)]);
  const times = Array(test.n).fill(0);
  for (const a of test.answers) times[a.u]++;
  // A unit is one topic, and a topic can be a strong or a weak spot: the questions are spread over many.
  const cost = times.map((c, u) => Math.abs(u - aim) + (c * test.n) / 18);
  for (const u of cost.map((_, i) => i).sort((a, b) => cost[a] - cost[b])) {
    const q = pickQuestion(u, { used, last, audio, rand });
    if (q) return { ...q, u };
  }
  return null;
}

/** Wrong options for a word: look-alikes, since knowing roughly what kind of word it is isn't enough. */
export const wrongOptions = (item, rand = Math.random) => distractors(item, 3, { hard: true, rand, skip: (v) => samePhrase(item, v) });

/** Chance of guessing right among `options`: a little better than blind, since some can be ruled out. */
const guessing = (options) => 1 / options + 0.05;

/**
 * A question about unit `u` not asked yet: { id, type, guess } with type choose | listen | gap | grammar.
 * Types take turns, so words, listening and grammar all count.
 */
function pickQuestion(u, { used = new Set(), last = null, audio = false, rand = Math.random } = {}) {
  const words = shuffled(fairWords(u).filter((v) => !used.has(v.id)), rand);
  const grammar = LESSONS.filter((l) => l.after === UNIT_LIST[u].id)
    .flatMap((l) => lessonExerciseIds(l.id))
    .filter((id) => !used.has(id) && ['mc', 'cloze'].includes(getItem(id).exType) && getItem(id).options?.length >= 3); // two options are too easy to guess
  const options = [];
  for (const type of ['choose', 'listen', 'gap']) {
    if (type === 'listen' && !audio) continue;
    const v = words.find((w) => type !== 'gap' || sentenceTiles(w.ex?.plain));
    if (v) options.push({ id: v.id, type, guess: guessing(4) });
  }
  if (grammar.length) {
    const id = shuffled(grammar, rand)[0];
    const q = { id, type: 'grammar', guess: guessing(getItem(id).options.length) };
    options.push(q, q);
  }
  const fresh = options.filter((o) => o.type !== last);
  return shuffled(fresh.length ? fresh : options, rand)[0] ?? null;
}

/** Offer the test on the home screen: never taken, or back after more than a month away. */
export function suggestPlacement(now = Date.now()) {
  const { placement, log } = getState();
  if (!placement) return true;
  const lastSeen = Math.max(placement.at, log.length ? log[log.length - 1][0] : 0);
  return now - lastSeen > 30 * 86_400_000;
}

/** Everything a unit teaches: its words, then the exercises of the grammar lessons that follow it. */
const unitIds = (unit) => [...unit.items.map((v) => v.id), ...LESSONS.filter((l) => l.after === unit.id).flatMap((l) => lessonExerciseIds(l.id))];

/** For each unit, the ids that count as known without ever having been practised. */
export function assumedByUnit() {
  const assumed = new Set(assumedKnown(UNIT_LIST.flatMap(unitIds)));
  return UNIT_LIST.map((u) => unitIds(u).filter((id) => assumed.has(id)));
}

/**
 * Unmark items that only count as known (see unmarkKnown), and with them the grammar lessons and
 * levels that no longer hold. Anything really practised stays. Returns how many items changed.
 */
export function unmark(ids, now = Date.now()) {
  const st = getState();
  const before = levelProgress().filter((l) => l.reached);
  const changed = unmarkKnown(ids, now);
  for (const l of LESSONS) {
    const rec = st.lessons[l.id];
    // No score: the lesson was skipped by the test, not practised.
    if (rec?.done && rec.score === null && lessonExerciseIds(l.id).some((id) => !st.cards[id])) delete st.lessons[l.id];
  }
  const after = new Map(levelProgress().map((l) => [l.id, l.reached]));
  for (const l of before) if (!after.get(l.id)) delete st.levels[l.id]; // to be celebrated when really reached
  save(true);
  return changed.length;
}

/** The learner says which words they know, one by one: `known` ticks them, otherwise they are new again. */
export function setKnown(ids, known, now = Date.now()) {
  if (known) markKnown(ids, now);
  else unmark(ids, now);
}

/** The test was too kind: go back to unit number `k` (0-based). */
export function stepBack(k, now = Date.now()) {
  const st = getState();
  const n = unmark(UNIT_LIST.slice(k).flatMap(unitIds), now);
  if (st.placement) {
    const unit = Math.min(st.placement.unit, k);
    Object.assign(st.placement, { unit, uid: UNIT_LIST[unit]?.id ?? null, adjusted: now });
  }
  save(true);
  return n;
}

/** Offer to go back on the home screen: in the weeks after a test, until it is used once. */
export function suggestStepBack(now = Date.now()) {
  const { placement } = getState();
  if (!placement?.unit || placement.adjusted || now - placement.at > 30 * 86_400_000) return false;
  return assumedByUnit().some((ids) => ids.length);
}

/**
 * Start from unit number `k` (0-based): everything before it counts as known, except what was
 * missed in the test, which comes first in the next sessions. Known items return for a check
 * over the following weeks, hardest units first, so nothing is lost if the test was too kind.
 * Words already met keep their progress; those overdue after a long break are cleared the same way,
 * so a returning learner isn't met by a pile of reviews below their level.
 * If an earlier test had put the start further on, what it skipped from `k` on is unmarked.
 */
export function applyPlacement(k, { missed = [], now = Date.now(), asked = 0, correct = 0 } = {}) {
  const st = getState();
  if (st.placement?.unit > k) unmark(UNIT_LIST.slice(k, st.placement.unit).flatMap(unitIds), now);
  const miss = new Set(missed);
  const index = new Map(UNIT_LIST.map((u, i) => [u.id, i]));
  const ids = [];
  for (let i = k - 1; i >= 0; i--) ids.push(...unitIds(UNIT_LIST[i]));
  markKnown(ids.filter((id) => !miss.has(id)), now, { spread: true, refresh: true });
  // Missed, but learned before: due again right away.
  for (const id of miss) if (st.cards[id]) st.cards[id].due = Math.min(st.cards[id].due, now);
  for (const l of LESSONS) {
    if ((index.get(l.after) ?? Infinity) >= k || st.lessons[l.id]?.done) continue;
    if (lessonExerciseIds(l.id).every((id) => st.cards[id])) st.lessons[l.id] = { done: true, at: now, score: null };
  }
  // The result screen has just said what the level is: no "You've reached A2!" on top of it.
  for (const l of levelProgress()) if (l.reached) st.levels[l.id] ??= now;
  st.placement = { at: now, unit: k, uid: UNIT_LIST[k]?.id ?? null, asked, correct };
  const words = missed.filter((id) => VOCAB.some((v) => v.id === id && index.get(v.unit) < k));
  if (words.length) prioritize(words);
  save(true);
}

/**
 * After loading: bring saved progress in line with a course that has grown since. The starting unit is
 * found again by its id, and what was added before it counts as known like the rest there (to be checked
 * in the reviews). Units added anywhere else simply come next, as new words.
 */
export function syncWithCourse(now = Date.now()) {
  const st = getState();
  const old = !st.units && (Object.keys(st.cards).length > 0 || !!st.placement);
  const p = st.placement;
  if (p) {
    // Before ids were saved, unit number k was always the one called u(k + 1).
    if (p.uid === undefined) p.uid = UNIT_LIST.find((u) => u.id === `u${String(p.unit + 1).padStart(2, '0')}`)?.id ?? null;
    const at = UNIT_LIST.findIndex((u) => u.id === p.uid);
    p.unit = at < 0 ? UNIT_LIST.length : at;
    const known = st.units ? new Set(st.units) : null;
    const added = UNIT_LIST.slice(0, p.unit).filter((u) => (known ? !known.has(u.id) : !/^u\d+$/.test(u.id)));
    if (added.length) markKnown(added.flatMap((u) => u.items.map((v) => v.id)), now, { spread: true });
  }
  if (old && COURSE.exam) st.stricter ??= 'new'; // the home screen explains, once
  const units = UNIT_LIST.map((u) => u.id);
  if (st.units?.join() !== units.join()) {
    st.units = units;
    if (old || p) save(true);
  }
}
