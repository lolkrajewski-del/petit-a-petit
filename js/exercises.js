// What the daily session asks, and in what order. Pure functions (no DOM), so they can be tested.
//
// Varying the kind of retrieval keeps sessions from feeling the same and makes each word
// usable in more ways: meaning ⇄ form, sound ⇄ meaning, the word inside a sentence, its gender.
// Exercises still get harder as memory gets stronger: choosing first, then producing.
import { State } from './fsrs.js';

/** Words of a sentence as tiles to put in order, without punctuation; null when it doesn't suit. */
export function sentenceTiles(plain, { min = 3, max = 9 } = {}) {
  if (!plain || /[—–]/.test(plain)) return null; // dialogues
  const words = plain
    .split(/\s+/)
    .map((w) => w.replace(/^[«»"“”¿¡(]+|[.,!?;:…»"“”)]+$/g, ''))
    .filter((w) => /[\p{L}\d]/u.test(w));
  return words.length >= min && words.length <= max ? words : null;
}

/** Article question for a singular noun ("la maison" → la or le?); null when it doesn't apply. */
export function genderQuiz(item, swap, demo = null) {
  if (!['m', 'f', 'n'].includes(item.type) || /[/()]/.test(item.fr)) return null;
  // No articles (Polish): ask "ten, ta or to?" before the bare noun.
  if (demo) {
    const article = demo[item.type];
    return { article, rest: item.fr, other: Object.values(demo).find((d) => d !== article), options: Object.values(demo) };
  }
  if (!swap) return null;
  const m = item.fr.match(/^(\S+) (\S.*)$/);
  if (!m) return null;
  const other = swap(m[1].toLowerCase(), m[2]);
  return other ? { article: m[1], rest: m[2], other } : null;
}

// How often each exercise comes up at each stage of memory (relative weights).
// Typing (produce, cloze, dictation) still dominates once a word is known: producing is
// what builds usable vocabulary. Exercises that need audio or an example are skipped when missing.
export const WEIGHTS = {
  first: { choose: 40, listen: 35, build: 20, recog: 10 }, // a few minutes after meeting the word
  learning: { produce: 40, cloze: 30, build: 30 },
  relearning: { produce: 50, cloze: 30, build: 20 },
  young: { produce: 30, cloze: 20, build: 15, listen: 10, hear: 10, gender: 10, choose: 5 },
  mature: { produce: 25, cloze: 20, dictation: 15, build: 15, hear: 10, gender: 10, listen: 5 },
};

// Quick mode: nothing is typed. Producing still dominates, but aloud (say, saySentence); the rest is choosing.
export const QUICK_WEIGHTS = {
  first: { choose: 35, listen: 30, say: 25, recog: 10 },
  learning: { say: 40, gap: 30, hear: 15, listen: 15 },
  relearning: { say: 40, gap: 35, choose: 25 },
  young: { say: 35, gap: 25, hear: 15, gender: 10, listen: 10, saySentence: 5 },
  mature: { say: 25, saySentence: 25, gap: 20, hear: 20, gender: 10 },
};

export function stageOf(card) {
  if (!card || card.state === State.New) return 'new';
  if (card.state === State.Learning) return card.step === 0 ? 'first' : 'learning';
  if (card.state === State.Relearning) return 'relearning';
  return card.s < 4 ? 'young' : 'mature';
}

/**
 * Exercise for a word. `last` (the previous exercise type) is avoided when anything else fits,
 * so the same kind of question doesn't come twice in a row.
 */
export function pickExercise(item, card, { audio = false, last = null, swap = null, demo = null, quick = false, rand = Math.random } = {}) {
  const stage = stageOf(card);
  if (stage === 'new') return 'recog';
  const can = {
    recog: true,
    choose: true,
    produce: true,
    listen: audio,
    dictation: audio,
    cloze: !!item.ex?.target,
    build: !!sentenceTiles(item.ex?.plain),
    hear: audio && !!item.ex?.plain,
    gender: !!genderQuiz(item, swap, demo),
    say: true,
    gap: !!item.ex?.target,
    saySentence: !!sentenceTiles(item.ex?.plain),
  };
  let options = Object.entries((quick ? QUICK_WEIGHTS : WEIGHTS)[stage]).filter(([type]) => can[type]);
  const fresh = options.filter(([type]) => type !== last);
  if (fresh.length) options = fresh;
  if (!options.length) return quick ? 'say' : 'produce';
  let r = rand() * options.reduce((sum, [, w]) => sum + w, 0);
  for (const [type, w] of options) {
    r -= w;
    if (r < 0) return type;
  }
  return options[options.length - 1][0];
}

/**
 * Daily queue: a few reviews, then new words in groups of three (meet them, then test them),
 * then the rest of the reviews. A group is sometimes tested as one round of matching pairs.
 */
export function buildQueue(dueIds, newIds, { rand = Math.random, matchShare = 0.6 } = {}) {
  const reviews = dueIds.map((id) => ({ kind: 'test', id }));
  const q = [];
  let ri = 0;
  for (let i = 0; i < newIds.length; i += 3) {
    q.push(...reviews.slice(ri, ri + 4));
    ri += 4;
    const group = newIds.slice(i, i + 3);
    group.forEach((id) => q.push({ kind: 'intro', id }));
    if (group.length >= 2 && rand() < matchShare) q.push({ kind: 'match', ids: group });
    else group.forEach((id) => q.push({ kind: 'test', id }));
  }
  q.push(...reviews.slice(ri));
  return q;
}

/** Where a break (a grammar lesson) fits: after about `after` entries, never between meeting new words and their test. */
export function breakIndex(queue, after = 6) {
  for (let i = Math.min(after, queue.length); i < queue.length; i++) {
    if (queue[i - 1]?.kind !== 'intro') return i;
  }
  return queue.length;
}

/** Number of answers an entry will need (a matching round grades each of its words). */
export const answersIn = (entry) => (entry.kind === 'test' ? 1 : entry.kind === 'match' ? entry.ids.length : 0);
