// Central registry of everything that can be studied in the active course.
// Values are live bindings: they are filled by initContent() when a course is activated,
// before anything is rendered.
import { parseVocab } from './parse.js';
import { normalize, stripAccents, expandAnswers, stripArticle } from './check.js';

export let COURSE = null;
export let LANG = 'fr'; // language code of the course, for lang="…" attributes
export let VOCAB = [];
export let UNIT_LIST = [];
export let LESSONS = [];
export let VERBS = [];
export let TENSES = [];
/** The tenses a verb has (Greek είμαι, έχω and ξέρω have no one-off forms). */
export const tensesOf = (verb) => TENSES.filter((x) => !verb.tenses || verb.tenses.includes(x.id));
export let PERSONS = [];
export let SOUNDS = [];
export let STORIES = [];
export let NUMBER_LEVELS = [];

let ITEMS = new Map();
let lookupIndex = null; // built the first time a word is looked up

export function initContent(course) {
  COURSE = course;
  LANG = course.lang;
  VOCAB = parseVocab(course.vocab.UNITS, course.vocab.FIELDS);
  UNIT_LIST = course.vocab.UNITS.map((u) => ({ id: u.id, emoji: u.emoji, title: u.title, level: u.level ?? null, items: VOCAB.filter((v) => v.unit === u.id) }));
  // Lessons in course order: by the unit they follow (stable for lessons after the same unit).
  const unitIndex = new Map(UNIT_LIST.map((u, i) => [u.id, i]));
  LESSONS = course.LESSONS.map((l, i) => [unitIndex.get(l.after) ?? 1e9, i, l])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])
    .map(([, , l]) => l);
  VERBS = course.VERBS;
  TENSES = course.TENSES;
  PERSONS = course.PERSONS;
  SOUNDS = course.SOUNDS;
  // Stories may come without English: [text, en, pl] or [text, pl].
  STORIES = course.STORIES.map((s) => ({ ...s, sentences: s.sentences.map((x) => (x.length === 2 ? [x[0], null, x[1]] : x)) }));
  NUMBER_LEVELS = course.NUMBER_LEVELS;

  ITEMS = new Map(VOCAB.map((v) => [v.id, v]));
  for (const lesson of LESSONS) {
    lesson.exercises.forEach((ex, i) => {
      const id = `g:${lesson.id}:${i}`;
      // Cloze text sits in a field named after the language ("fr", "it").
      ITEMS.set(id, { ...ex, fr: ex.fr ?? ex[course.lang], id, kind: 'grammar', lesson: lesson.id, exType: ex.type });
    });
  }
  lookupIndex = null;
}

/** Look up any studyable item by id (vocab "v:…", grammar "g:…", conjugation "c:verb:tense:person"). */
export function getItem(id) {
  if (ITEMS.has(id)) return ITEMS.get(id);
  if (id.startsWith('c:')) {
    const [, vid, tense, p] = id.split(':');
    const verb = VERBS.find((v) => v.id === vid);
    if (!verb || !tensesOf(verb).some((x) => x.id === tense)) return null;
    const item = { id, kind: 'conj', verb, tense, p: Number(p), ...COURSE.conj(verb, tense, Number(p)) };
    ITEMS.set(id, item);
    return item;
  }
  return null;
}

export function lessonExerciseIds(lessonId) {
  const lesson = LESSONS.find((l) => l.id === lessonId);
  return lesson ? lesson.exercises.map((_, i) => `g:${lesson.id}:${i}`) : [];
}

export const isNoun = (item) => ['m', 'f', 'n', 'mpl', 'fpl', 'npl'].includes(item.type);
export const genderOf = (item) => (isNoun(item) ? item.type[0] : null);

// ---- Word lookup for reading (tap a word to see what it means) ----
/** Build the index if needed. It takes a moment on a phone, so it is left out of the start of the app. */
export function prepareLookup() {
  if (lookupIndex) return;
  lookupIndex = new Map();
  const add = (form, entry) => {
    const key = stripAccents(normalize(form));
    if (key && !lookupIndex.has(key)) lookupIndex.set(key, entry);
  };
  for (const v of VOCAB) {
    const entry = { fr: v.fr, en: v.en, pl: v.pl, id: v.id };
    for (const a of expandAnswers(v.fr)) add(stripArticle(a), entry);
    if (v.ex.target) add(v.ex.target, entry);
  }
  for (const verb of VERBS) {
    const entry = { fr: verb.inf, en: verb.en ?? null, pl: verb.pl };
    add(verb.inf, entry);
    for (const tense of tensesOf(verb)) {
      for (let p = 0; p < PERSONS.length; p++) {
        for (const a of COURSE.conj(verb, tense.id, p).accept) {
          // "θα βρω", "he hablado": the last word is the verb itself.
          for (const w of expandAnswers(a)) add(w.split(' ').pop(), entry);
        }
      }
    }
    add(verb.pp, entry);
    add(verb.pfInf, entry);
  }
  // Last, words that only appear inside a phrase ("γεια" in "γεια σου"), if nothing else claimed them.
  for (const v of VOCAB) {
    const entry = { fr: v.fr, en: v.en, pl: v.pl, id: v.id };
    for (const a of expandAnswers(v.fr)) for (const w of stripArticle(a).split(' ')) if (w.length >= 4) add(w, entry);
  }
}

export function lookupWord(raw, storyGlossary = {}) {
  const word = normalize(raw).replace(/^-+|-+$/g, '');
  if (!word) return null;
  // The story's own glossary, then the course's small words (articles, pronouns).
  const glossary = { ...COURSE.glossary, ...storyGlossary };
  const glossKeys = Object.keys(glossary);
  const fromGloss = (w) => {
    const k = glossKeys.find((g) => stripAccents(normalize(g)) === stripAccents(w));
    return k ? { fr: k, gloss: glossary[k] } : null;
  };
  const candidates = [word];
  const m = COURSE.elision && word.match(COURSE.elision);
  if (m) candidates.push(word.slice(m[0].length));
  for (const c of [...candidates]) candidates.push(...COURSE.baseForms(c));
  for (const c of candidates) {
    const g = fromGloss(c);
    if (g) return g;
  }
  prepareLookup();
  for (const c of candidates) {
    const hit = lookupIndex.get(stripAccents(c));
    if (hit) return hit;
  }
  return null;
}
