// Study logic on top of FSRS: what is due, what is new, how answers are graded.
import { review, createCard, State, Rating, cardRetrievability, DAY, dayStart } from './fsrs.js';
import { getState, settings, save, bumpDay, day } from './store.js';
import { VOCAB, getItem, UNIT_LIST, LESSONS, STORIES, lessonExerciseIds } from './content.js';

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

/** Next grammar lesson to read: the first not done that belongs to the current or next unit. */
export function suggestedLesson() {
  const cur = currentUnitIndex();
  const done = getState().lessons;
  return LESSONS.find((l) => !done[l.id]?.done && unitIndex(l.after) <= cur + 1) ?? null;
}

/** A grammar lesson the daily session can bring in: its unit is finished and some exercises were never practised. */
export function lessonForSession() {
  const cur = currentUnitIndex();
  const st = getState();
  return LESSONS.find((l) => !st.lessons[l.id]?.done && unitIndex(l.after) < cur && lessonExerciseIds(l.id).some((id) => !st.cards[id])) ?? null;
}

export function suggestedStory() {
  const cur = currentUnitIndex();
  const { stories: read, placement } = getState();
  const open = STORIES.filter((s) => !read[s.id]?.read && unitIndex(s.after) <= cur);
  // After the placement test, start with stories near the learner's level, not the very first ones.
  const from = (placement?.unit ?? 0) - 2;
  return open.find((s) => unitIndex(s.after) >= from) ?? open[open.length - 1] ?? null;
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
  fresh.forEach((id, i) => {
    const old = st.cards[id];
    const card = review(createCard(id), Rating.Easy, now, fsrsOpts());
    if (old) Object.assign(card, { reps: old.reps, lapses: old.lapses, s: Math.max(card.s, old.s) });
    if (spread) {
      card.ivl = 2 + Math.floor(i / perDay);
      card.due = dayStart(now) + card.ivl * DAY;
    }
    st.cards[id] = card;
  });
  save(true);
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
    const idx = Math.max(0, Math.floor((c.due - start) / DAY));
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
