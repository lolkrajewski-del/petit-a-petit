// Placement test: finds how far into the course someone already is, in about 3 minutes.
//
// The course is an ordered list of units, so "ability" is the number of units already known (k).
// We keep a probability for every k, ask about the unit that would tell us the most, and update
// (Bayesian adaptive testing; van der Linden & Glas, 2010). Lucky guesses and slips are expected,
// so no single answer decides anything. Pure functions apart from applyPlacement().
import { VOCAB, UNIT_LIST, LESSONS, getItem, lessonExerciseIds } from './content.js';
import { getState, save } from './store.js';
import { markKnown, prioritize } from './srs.js';
import { sentenceTiles } from './exercises.js';
import { similarity, shuffled } from './quiz.js';
import { normalize, stripAccents, stripArticle, expandAnswers } from './check.js';

export const MIN_QUESTIONS = 12;
export const MAX_QUESTIONS = 24;
const GUESS = 0.2; // four options, but "I don't know" is offered too
const SLIP = 0.07;

/** Chance of a right answer about unit `u` for someone who knows the first `k` of `n` units. */
export function pCorrect(u, k, n) {
  const spread = Math.max(0.8, n / 25); // knowledge fades out over a few units, not at a sharp edge
  return GUESS + (1 - SLIP - GUESS) / (1 + Math.exp(-(k - u - 0.5) / spread));
}

const entropy = (ps) => -ps.reduce((s, p) => (p > 0 ? s + p * Math.log(p) : s), 0);
const normalized = (ps) => {
  const sum = ps.reduce((a, b) => a + b, 0);
  return ps.map((p) => p / sum);
};

export function createTest(n) {
  return { n, belief: Array(n + 1).fill(1 / (n + 1)), asked: Array(n).fill(0), count: 0 };
}

const updated = (test, u, ok) => normalized(test.belief.map((p, k) => p * (ok ? pCorrect(u, k, test.n) : 1 - pCorrect(u, k, test.n))));

export function answer(test, u, ok) {
  test.belief = updated(test, u, ok);
  test.asked[u]++;
  test.count++;
}

/** The unit whose question is expected to narrow things down the most. */
export function nextUnit(test) {
  if (!test.count) return Math.floor(test.n * 0.3); // start gently
  let best = 0;
  let bestScore = Infinity;
  for (let u = 0; u < test.n; u++) {
    const p = test.belief.reduce((s, b, k) => s + b * pCorrect(u, k, test.n), 0);
    // A small penalty for units already asked about spreads the questions over more topics.
    const score = p * entropy(updated(test, u, true)) + (1 - p) * entropy(updated(test, u, false)) + test.asked[u] * 0.04;
    if (score < bestScore) [best, bestScore] = [u, score];
  }
  return best;
}

/** Units known, leaning low: relearning something known is quicker than missing something new. */
export function estimate(test) {
  let atLeast = 1;
  let k = 0;
  while (k < test.n && atLeast - test.belief[k] >= 0.55) atLeast -= test.belief[k++];
  return k;
}

export function isDone(test) {
  if (test.count >= MAX_QUESTIONS) return true;
  if (test.count < MIN_QUESTIONS) return false;
  const k = estimate(test);
  const margin = Math.max(1, Math.round(test.n / 20));
  const near = test.belief.reduce((s, p, i) => (Math.abs(i - k) <= margin ? s + p : s), 0);
  return near >= 0.85;
}

/** Words guessable from Polish or English (musica, taxi) say little about someone's level. */
export function isCognate(v) {
  const word = stripAccents(stripArticle(expandAnswers(v.fr)[0] ?? ''));
  return [v.pl, v.en].filter(Boolean).some((m) => expandAnswers(m).some((a) => similarity(word, stripAccents(normalize(a))) >= 0.6));
}

/**
 * A question about unit `u` not asked yet: { id, type } with type choose | listen | gap | hear | grammar.
 * Types take turns, so words, listening and grammar all count.
 */
export function pickQuestion(u, { used = new Set(), last = null, audio = false, rand = Math.random } = {}) {
  const unit = UNIT_LIST[u];
  const free = unit.items.filter((v) => !used.has(v.id));
  const fair = free.filter((v) => !isCognate(v));
  const words = shuffled(fair.length ? fair : free, rand);
  const grammar = LESSONS.filter((l) => l.after === unit.id)
    .flatMap((l) => lessonExerciseIds(l.id))
    .filter((id) => !used.has(id) && ['mc', 'cloze'].includes(getItem(id).exType) && getItem(id).options?.length >= 3); // two options are too easy to guess
  const options = [];
  for (const type of ['choose', 'listen', 'gap', 'hear']) {
    if ((type === 'listen' || type === 'hear') && !audio) continue;
    const v = words.find((w) => (type === 'gap' || type === 'hear' ? sentenceTiles(w.ex?.plain) : true));
    if (v) options.push({ id: v.id, type });
  }
  if (grammar.length) for (let i = 0; i < 2; i++) options.push({ id: shuffled(grammar, rand)[0], type: 'grammar' });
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

/**
 * Start from unit number `k` (0-based): everything before it counts as known, except what was
 * missed in the test, which comes first in the next sessions. Known items return for a check
 * over the following weeks, hardest units first, so nothing is lost if the test was too kind.
 * Words already met keep their progress; those overdue after a long break are cleared the same way,
 * so a returning learner isn't met by a pile of reviews below their level.
 */
export function applyPlacement(k, { missed = [], now = Date.now(), asked = 0, correct = 0 } = {}) {
  const st = getState();
  const miss = new Set(missed);
  const index = new Map(UNIT_LIST.map((u, i) => [u.id, i]));
  const ids = [];
  for (let i = k - 1; i >= 0; i--) {
    const unit = UNIT_LIST[i];
    ids.push(...unit.items.map((v) => v.id));
    for (const l of LESSONS.filter((x) => x.after === unit.id)) ids.push(...lessonExerciseIds(l.id));
  }
  markKnown(ids.filter((id) => !miss.has(id)), now, { spread: true, refresh: true });
  // Missed, but learned before: due again right away.
  for (const id of miss) if (st.cards[id]) st.cards[id].due = Math.min(st.cards[id].due, now);
  for (const l of LESSONS) {
    if ((index.get(l.after) ?? Infinity) >= k || st.lessons[l.id]?.done) continue;
    if (lessonExerciseIds(l.id).every((id) => st.cards[id])) st.lessons[l.id] = { done: true, at: now, score: null };
  }
  // Levels skipped by the test were already announced on its result screen.
  for (const level of new Set(UNIT_LIST.slice(0, k).map((u) => u.level))) {
    if (UNIT_LIST.every((u, i) => u.level !== level || i < k)) st.levels[level] ??= now;
  }
  st.placement = { at: now, unit: k, asked, correct };
  const words = missed.filter((id) => VOCAB.some((v) => v.id === id && index.get(v.unit) < k));
  if (words.length) prioritize(words);
  save(true);
}
