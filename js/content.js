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
/** Sets of additional exercises, in course order: outside the spaced reviews, to do as often as one likes. */
export let EXTRA = [];
/** What lies outside the course: original works to read, and guides to the language as it is spoken. */
export let BEYOND = { works: [], guides: [] };

let ITEMS = new Map();
let lookupIndex = null; // built the first time a word is looked up

/** Endings (-ette, -ować) never break after their hyphen at the end of a line: a word joiner holds them. */
const tied = (html) => html.replace(/(^|[\s„“"(*>])-(?=\p{L})/gu, '$1-\u2060');

export function initContent(course) {
  COURSE = course;
  LANG = course.lang;
  VOCAB = parseVocab(course.vocab.UNITS, course.vocab.FIELDS);
  UNIT_LIST = course.vocab.UNITS.map((u) => ({ id: u.id, emoji: u.emoji, title: u.title, level: u.level ?? null, items: VOCAB.filter((v) => v.unit === u.id) }));
  // Lessons in course order: by the unit they follow (stable for lessons after the same unit).
  const unitIndex = new Map(UNIT_LIST.map((u, i) => [u.id, i]));
  const inCourseOrder = (list) =>
    list
      .map((l, i) => [unitIndex.get(l.after) ?? 1e9, i, l])
      .sort((a, b) => a[0] - b[0] || a[1] - b[1])
      .map(([, , l]) => l);
  LESSONS = inCourseOrder(course.LESSONS).map((l) => ({ ...l, body: tied(l.body) }));
  VERBS = course.VERBS;
  TENSES = course.TENSES;
  PERSONS = course.PERSONS;
  SOUNDS = course.SOUNDS;
  STORIES = inCourseOrder(course.STORIES).map(readable);
  EXTRA = inCourseOrder(course.EXTRA ?? []);
  BEYOND = { works: (course.BEYOND?.works ?? []).map(readable), guides: course.BEYOND?.guides ?? [] };
  NUMBER_LEVELS = course.NUMBER_LEVELS;

  ITEMS = new Map(VOCAB.map((v) => [v.id, v]));
  for (const lesson of LESSONS) {
    lesson.exercises.forEach((ex, i) => {
      const id = `g:${lesson.id}:${i}`;
      // Cloze text sits in a field named after the language ("fr", "it").
      ITEMS.set(id, { ...ex, fr: ex.fr ?? ex[course.lang], id, kind: 'grammar', lesson: lesson.id, exType: ex.type });
    });
  }
  for (const set of [...EXTRA, ...BEYOND.guides]) {
    set.exercises.forEach((ex, i) => {
      const id = `x:${set.id}:${i}`;
      ITEMS.set(id, { ...ex, fr: ex.text, id, kind: 'grammar', set: set.id, exType: ex.type });
    });
  }
  lookupIndex = null;
}

/**
 * A text ready for the reader. Sentences may come without English: [text, en, pl] or [text, pl].
 * A sentence that opens with "¶ " starts a paragraph: such a text is set as running prose
 * (`starts`: where the paragraphs begin), any other one sentence per line.
 */
function readable(story) {
  const starts = new Set();
  const sentences = story.sentences.map((x, i) => {
    if (x[0].startsWith('¶ ')) starts.add(i);
    const text = x[0].replace(/^¶ /, '');
    return x.length === 2 ? [text, null, x[1]] : [text, ...x.slice(1)];
  });
  return { ...story, sentences, starts, words: sentences.reduce((n, [text]) => n + (text.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}]+)*/gu)?.length ?? 0), 0) };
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

export const findSet = (id) => EXTRA.find((s) => s.id === id) ?? BEYOND.guides.find((s) => s.id === id) ?? null;
export const setExerciseIds = (set) => set.exercises.map((_, i) => `x:${set.id}:${i}`);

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
