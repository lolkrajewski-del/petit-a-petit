// Answer options for quick, no-typing questions, shared by the daily session and the placement test.
import { VOCAB, VERBS, COURSE, isNoun, tensesOf } from './content.js';
import { normalize, stripAccents, stripArticle, levenshtein, expandAnswers } from './check.js';

export function shuffled(arr, rand = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Course words closest in course order to `item` that pass `keep`. */
export function nearby(item, keep, n = 30) {
  return VOCAB.filter((v) => v.id !== item.id && keep(v))
    .sort((a, b) => Math.abs(a.order - item.order) - Math.abs(b.order - item.order))
    .slice(0, n);
}

const category = (type) => (isNoun({ type }) ? 'n' : type === 'v' ? 'v' : type === 'adj' ? 'a' : 'o');

// Every option is compared with the whole course, so what is worked out from a word is kept.
const remember = (fn) => {
  const known = new WeakMap();
  return (item) => {
    if (!known.has(item)) known.set(item, fn(item));
    return known.get(item);
  };
};
const bare = remember((v) => stripAccents(stripArticle(expandAnswers(v.fr)[0] ?? '')));
const meanings = remember((v) => ({ pl: new Set(v.pl ? expandAnswers(v.pl) : []), en: new Set(v.en ? expandAnswers(v.en) : []) }));

/** Two words share a meaning ("potrzebuję" / "potrzebuję (czegoś)"): neither may be a wrong option for the other. */
export function sameMeaning(a, b) {
  const [x, y] = [meanings(a), meanings(b)];
  const shared = (p, q) => {
    for (const m of p) if (q.has(m)) return true;
    return false;
  };
  return shared(x.pl, y.pl) || shared(x.en, y.en);
}

const wordsOf = remember((v) => normalize(v.fr).split(' '));

/** One is a longer version of the other ("se plaindre" / "se plaindre de"): both could be right. */
export function samePhrase(a, b) {
  const [x, y] = [wordsOf(a), wordsOf(b)].sort((p, q) => p.length - q.length);
  return x.every((w) => y.includes(w));
}

/** 0 (nothing alike) … 1 (the same), by spelling. */
export function similarity(a, b) {
  const len = Math.max(a.length, b.length);
  return len ? 1 - levenshtein(a, b) / len : 0;
}

/**
 * Wrong options for a word. `hard`: words that look or sound like it, from the whole course,
 * instead of just any word of the same kind from nearby units. `skip`: words that won't do.
 */
export function distractors(item, n = 3, { hard = false, skip = () => false, rand = Math.random } = {}) {
  const cat = category(item.type);
  const keep = (v) => v.fr !== item.fr && category(v.type) === cat && !sameMeaning(v, item) && !skip(v);
  if (!hard) return shuffled(nearby(item, keep), rand).slice(0, n);
  const word = bare(item);
  const alike = VOCAB.filter((v) => v.id !== item.id && keep(v))
    .map((v) => [similarity(word, bare(v)), v])
    .sort((a, b) => b[0] - a[0])
    .slice(0, n * 2)
    .map(([, v]) => v);
  return shuffled(alike, rand).slice(0, n);
}

// Same first-letter case for every option, so a capital doesn't give the answer away.
const withCaseOf = (model, s) => (/^\p{Lu}/u.test(model) ? s.charAt(0).toUpperCase() : s.charAt(0).toLowerCase()) + s.slice(1);

/** The other persons of the verb form `target` ("parlo" → parli, parla…), or null when it isn't one. */
function otherForms(item, target) {
  if (item.type !== 'v') return null;
  // Usually the infinitive; a few words are taught as a form ("ho").
  const verb = VERBS.find((v) => v.inf === item.fr) ?? VERBS.find((v) => [0, 1, 2, 3, 4, 5].some((p) => normalize(COURSE.conj(v, tensesOf(v)[0].id, p).form) === normalize(item.fr)));
  if (!verb) return null;
  for (const tense of tensesOf(verb)) {
    const forms = [0, 1, 2, 3, 4, 5].map((p) => COURSE.conj(verb, tense.id, p).form).filter((f) => f && !f.includes('/'));
    if (forms.some((f) => normalize(f) === normalize(target))) return forms;
  }
  return null;
}

/** Options (right one included, shuffled) for the gap in a word's example sentence. */
export function gapOptions(item, n = 4, rand = Math.random) {
  const target = item.ex.target;
  const seen = new Set([normalize(target)]);
  const out = [target];
  const add = (list) => {
    for (const f of list) {
      if (out.length >= n) return;
      if (seen.has(normalize(f))) continue;
      seen.add(normalize(f));
      out.push(withCaseOf(target, f));
    }
  };
  const forms = otherForms(item, target);
  if (forms) add(shuffled(forms, rand));
  // Words of the same kind, those with the same ending first: the ending shouldn't give it away.
  const end = normalize(target).slice(-1);
  const others = nearby(item, (v) => v.ex?.target && !sameMeaning(v, item) && v.type === item.type, 24).map((v) => v.ex.target);
  const alike = others.filter((x) => normalize(x).slice(-1) === end);
  add([...shuffled(alike, rand), ...shuffled(others, rand)]);
  if (out.length < n) add(shuffled(nearby(item, (v) => v.ex?.target && !sameMeaning(v, item), 24).map((v) => v.ex.target), rand));
  return shuffled(out, rand);
}
