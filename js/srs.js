// Study logic on top of FSRS: what is due, what is new, how answers are graded.
import { review, createCard, State, Rating, cardRetrievability, DAY, dayStart } from './fsrs.js';
import { getState, settings, save, bumpDay, day } from './store.js';
import { VOCAB, getItem, UNIT_LIST, LESSONS, STORIES, EXTRA, lessonExerciseIds } from './content.js';

const fsrsOpts = () => ({ retention: settings().retention });

export function getCard(id) {
  return getState().cards[id] ?? null;
}

export function isDue(card, now = Date.now()) {
  return card.state !== State.New && card.due <= now;
}

/** Cards due now, learning steps first, then by how likely they are to be forgotten. */
export function dueCards(now = Date.now()) {
  const cards = Object.values(getState().cards).filter((c) => isDue(c, now) && getItem(c.id));
  const learning = cards.filter((c) => c.state === State.Learning || c.state === State.Relearning).sort((a, b) => a.due - b.due);
  const reviews = cards
    .filter((c) => c.state === State.Review)
    .sort((a, b) => cardRetrievability(a, now) - cardRetrievability(b, now));
  return [...learning, ...reviews];
}

/** Next vocabulary items never seen before, in course order (prioritised units first). */
export function upcomingNew(limit = 10) {
  const st = getState();
  const out = [];
  const seen = new Set();
  for (const id of st.priority) {
    if (out.length >= limit) break;
    if (!st.cards[id] && !seen.has(id) && getItem(id)) {
      out.push(getItem(id));
      seen.add(id);
    }
  }
  for (const v of VOCAB) {
    if (out.length >= limit) break;
    if (!st.cards[v.id] && !seen.has(v.id)) {
      out.push(v);
      seen.add(v.id);
    }
  }
  return out;
}

/** Index of the unit the next new word belongs to (UNIT_LIST.length when every word has been met). */
export function currentUnitIndex() {
  const next = upcomingNew(1)[0];
  if (!next) return UNIT_LIST.length;
  return UNIT_LIST.findIndex((u) => u.id === next.unit);
}

const unitIndex = (id) => UNIT_LIST.findIndex((u) => u.id === id);

/**
 * Every word of the unit has been met. Not the same as coming before the current unit: a later unit
 * can be studied first, and words missed in the placement test come back from much earlier ones.
 */
function unitFinished(id) {
  const { cards } = getState();
  return UNIT_LIST[unitIndex(id)]?.items.every((v) => cards[v.id]) ?? true;
}

/** Next grammar lesson to read: the first not done that belongs to the current or next unit. */
export function suggestedLesson() {
  const cur = currentUnitIndex();
  const done = getState().lessons;
  return LESSONS.find((l) => !done[l.id]?.done && unitIndex(l.after) <= cur + 1) ?? null;
}

/** A grammar lesson the daily session can bring in: its unit is finished and some exercises were never practised. */
export function lessonForSession() {
  const st = getState();
  return LESSONS.find((l) => !st.lessons[l.id]?.done && unitFinished(l.after) && lessonExerciseIds(l.id).some((id) => !st.cards[id])) ?? null;
}

/**
 * From what the learner is ready for and hasn't done, the first near their level: not the very first
 * ones after a placement test, or when texts for beginners were added after they had moved on.
 */
function nearLevel(open) {
  const from = Math.max((getState().placement?.unit ?? 0) - 2, currentUnitIndex() - 10);
  return open.find((x) => unitIndex(x.after) >= from) ?? open[open.length - 1] ?? null;
}

export function suggestedStory() {
  const cur = currentUnitIndex();
  const read = getState().stories;
  const open = STORIES.filter((s) => !read[s.id]?.read && (unitIndex(s.after) === cur || unitFinished(s.after)));
  const story = nearLevel(open);
  // A serial is read from its first episode.
  return story?.episode ? open.find((s) => s.episode) : story;
}

/** Additional exercises to do next: a set not done yet whose unit is finished. */
export function suggestedSet() {
  const { extra } = getState();
  return nearLevel(EXTRA.filter((s) => !extra[s.id] && unitFinished(s.after)));
}

export function newQuotaLeft() {
  return Math.max(0, settings().newPerDay - day().newc);
}

export function counts(now = Date.now()) {
  return { due: dueCards(now).length, newLeft: Math.min(newQuotaLeft(), upcomingNew(settings().newPerDay).length) };
}

/** Apply a rating to an item, creating its card on first contact. */
export function grade(id, rating, { ms = 0, now = Date.now() } = {}) {
  const st = getState();
  const before = st.cards[id] ?? createCard(id);
  const after = review(before, rating, now, fsrsOpts());
  st.cards[id] = after;
  st.log.push([now, id, rating, before.state]);
  const patch = { rev: 1, ok: rating > 1 ? 1 : 0, ms: Math.min(ms, 60_000) };
  if (before.state === State.New && id.startsWith('v:')) patch.newc = 1;
  if (before.state === State.Review) Object.assign(patch, { revR: 1, okR: rating > 1 ? 1 : 0 });
  bumpDay(patch);
  save();
  return after;
}

/**
 * The day (counted from today) for a check that would fall `ivl` days from now: near it, but on a
 * quieter day when many are waiting already. Someone who ticks hundreds of words in one evening
 * would otherwise get them all back on the same two or three days.
 */
function quietDay(ivl, load) {
  const cost = (d) => (load[d] ?? 0) + Math.abs(d - ivl);
  let best = ivl;
  for (let d = Math.ceil(ivl / 2); d <= ivl * 1.75; d++) if (cost(d) < cost(best)) best = d;
  load[best] = (load[best] ?? 0) + 1;
  return best;
}

/**
 * Mark items as already known: scheduled as if answered "Easy", to be confirmed later.
 * `spread` (many items at once, after the placement test) shares the checks out over about
 * four weeks from the day after tomorrow, in the order given, instead of all on one day.
 * `refresh`: also clear items already met that are overdue or stuck in learning, for someone
 * coming back after a long break who knows them by now. Items not due yet keep their schedule.
 */
export function markKnown(ids, now = Date.now(), { spread = false, refresh = false } = {}) {
  const st = getState();
  const stale = (c) => refresh && (c.state !== State.Review || c.due <= now);
  const fresh = ids.filter((id) => !st.cards[id] || stale(st.cards[id]));
  const perDay = Math.max(8, Math.ceil(fresh.length / 26));
  const load = spread ? null : forecast(120, now);
  fresh.forEach((id, i) => {
    const old = st.cards[id];
    const card = review(createCard(id), Rating.Easy, now, fsrsOpts());
    if (old) Object.assign(card, { reps: old.reps, lapses: old.lapses, s: Math.max(card.s, old.s) });
    card.ivl = spread ? 2 + Math.floor(i / perDay) : quietDay(card.ivl, load);
    card.due = dayStart(now) + card.ivl * DAY;
    st.cards[id] = card;
  });
  save(true);
}

/**
 * Which of `ids` were never answered in a session, be they new or only said to be known: the ones
 * the learner can tick as known, and untick again, without touching any real progress.
 */
export function neverAnswered(ids) {
  const st = getState();
  const answered = new Set(st.log.map(([, id]) => id));
  // More than one answer but none in the (capped) log: answered long ago.
  return ids.filter((id) => !answered.has(id) && (st.cards[id]?.reps ?? 0) <= 1);
}

/**
 * Which of `ids` only count as known because someone said so (placement test, "I already know
 * these") and have not been answered in a session since. Every real answer is in the log, so a
 * card whose last review isn't there was never put to the test.
 */
export function assumedKnown(ids) {
  const st = getState();
  const answered = new Map();
  for (const [ts, id] of st.log) answered.set(id, ts);
  // Answered before, but so long ago that the (capped) log no longer has it: leave those alone.
  const forgottenHistory = (c) => c.reps > 1 && !answered.has(c.id);
  return ids.filter((id) => {
    const c = st.cards[id];
    return c && c.last !== answered.get(id) && !forgottenHistory(c);
  });
}

/**
 * Take back "already known": items never answered in a session are new again, the others get back
 * the schedule their real answers gave them, with an overdue pile shared out over several days.
 * Items practised since they were marked are not touched. Returns the ids that changed.
 */
export function unmarkKnown(ids, now = Date.now()) {
  const st = getState();
  const changed = assumedKnown(ids);
  const history = new Map(changed.map((id) => [id, []]));
  for (const [ts, id, rating] of st.log) history.get(id)?.push([ts, rating]);
  let overdue = 0;
  for (const [id, answers] of history) {
    if (!answers.length) {
      delete st.cards[id];
      continue;
    }
    const card = answers.reduce((c, [ts, rating]) => review(c, rating, ts, fsrsOpts()), createCard(id));
    if (card.due <= now) {
      const days = Math.floor(overdue++ / 15);
      if (days) card.due = dayStart(now) + days * DAY;
    }
    st.cards[id] = card;
  }
  save(true);
  return changed;
}

export function prioritize(ids) {
  const st = getState();
  st.priority = [...ids.filter((id) => !st.cards[id]), ...st.priority.filter((id) => !ids.includes(id))];
  save(true);
}

/** Learning status of an item for display. */
export function statusOf(id) {
  const c = getCard(id);
  if (!c) return 'new';
  if (c.state === State.Learning || c.state === State.Relearning) return 'learning';
  if (c.s >= 21) return 'mastered';
  return 'known';
}

export function vocabStats() {
  const st = getState();
  let known = 0;
  let mastered = 0;
  let learning = 0;
  for (const v of VOCAB) {
    const c = st.cards[v.id];
    if (!c) continue;
    if (c.state === State.Review) {
      known++;
      if (c.s >= 21) mastered++;
    } else learning++;
  }
  return { known, mastered, learning, total: VOCAB.length };
}

/**
 * Rough share of running French text made of words you know, assuming known words are
 * mostly high-frequency ones (Zipf-like curve calibrated on Nation, 2006: ~1000 words ≈ 78%).
 */
export function coverage(knownCount) {
  if (knownCount <= 0) return 0;
  return Math.min(0.98, 0.104 * (Math.log(knownCount) + 0.5772));
}

/** Number of reviews due on each of the next `days` days. */
export function forecast(days = 14, now = Date.now()) {
  const start = dayStart(now);
  const out = Array(days).fill(0);
  for (const c of Object.values(getState().cards)) {
    if (c.state === State.New) continue;
    // Reviews fall due at the start of a day, give or take the hour of a clock change; learning steps at any time.
    const ahead = (c.due - start) / DAY;
    const idx = Math.max(0, c.state === State.Review ? Math.round(ahead) : Math.floor(ahead));
    if (idx < days) out[idx]++;
  }
  return out;
}

/** Real retention on mature reviews over the last `days` days. */
export function trueRetention(days = 30, now = Date.now()) {
  let rev = 0;
  let ok = 0;
  const st = getState();
  for (let i = 0; i < days; i++) {
    const d = new Date(dayStart(now) - i * DAY);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    rev += st.days[key]?.revR ?? 0;
    ok += st.days[key]?.okR ?? 0;
  }
  return rev ? ok / rev : null;
}
