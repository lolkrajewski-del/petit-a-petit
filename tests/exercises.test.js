// Which exercise each word gets, and the daily queue: varied, but never asking for what can't be shown.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { seeded, loadCourse, COURSE_IDS } from './_env.js';
import { parseVocab } from '../js/parse.js';
import { State } from '../js/fsrs.js';
import { initContent, LESSONS, UNIT_LIST, lessonExerciseIds } from '../js/content.js';
import { load, getState } from '../js/store.js';
import { markKnown, lessonForSession, prioritize } from '../js/srs.js';
import { sentenceTiles, genderQuiz, pickExercise, stageOf, buildQueue, breakIndex, answersIn, WEIGHTS, QUICK_WEIGHTS } from '../js/exercises.js';

const courses = Object.fromEntries(await Promise.all(COURSE_IDS.map(async (id) => [id, await loadCourse(id)])));
const vocabOf = (id) => parseVocab(courses[id].vocab.UNITS, courses[id].vocab.FIELDS);
const TYPING = ['produce', 'cloze', 'dictation'];

const card = (state, extra = {}) => ({ state, step: 0, s: 1, ...extra });
const STAGES = {
  first: card(State.Learning),
  learning: card(State.Learning, { step: 1 }),
  relearning: card(State.Relearning),
  young: card(State.Review, { s: 2 }),
  mature: card(State.Review, { s: 30 }),
};

test('sentence tiles drop punctuation and keep elisions and hyphens', () => {
  assert.deepEqual(sentenceTiles("Excusez-moi, où est la gare ?"), ['Excusez-moi', 'où', 'est', 'la', 'gare']);
  assert.deepEqual(sentenceTiles("J'aime le café."), ["J'aime", 'le', 'café']);
  assert.deepEqual(sentenceTiles('« Salut », dit-il en riant.'), ['Salut', 'dit-il', 'en', 'riant']);
  assert.equal(sentenceTiles('Bonjour, madame !'), null, 'too short');
  assert.equal(sentenceTiles('— Merci ! — De rien.'), null, 'dialogue');
  assert.equal(sentenceTiles('un deux trois quatre cinq six sept huit neuf dix'), null, 'too long');
});

test('article questions only for singular nouns with a gendered article', () => {
  const fr = courses.fr.articles.swap;
  const it = courses.it.articles.swap;
  assert.deepEqual(genderQuiz({ type: 'f', fr: 'la maison' }, fr), { article: 'la', rest: 'maison', other: 'le' });
  assert.deepEqual(genderQuiz({ type: 'm', fr: 'un livre' }, fr), { article: 'un', rest: 'livre', other: 'une' });
  assert.equal(genderQuiz({ type: 'f', fr: "l'eau" }, fr), null);
  assert.equal(genderQuiz({ type: 'mpl', fr: 'les gens' }, fr), null);
  assert.equal(genderQuiz({ type: 'm', fr: 'un ami / une amie' }, fr), null);
  assert.equal(genderQuiz({ type: 'v', fr: 'le faire' }, fr), null);
  assert.equal(genderQuiz({ type: 'm', fr: 'il libro' }, it).other, 'la');
  assert.equal(genderQuiz({ type: 'm', fr: 'lo zaino' }, it).other, 'la');
  assert.equal(genderQuiz({ type: 'f', fr: 'la casa' }, it).other, 'il');
  assert.equal(genderQuiz({ type: 'f', fr: 'la zebra' }, it).other, 'lo');
  assert.equal(genderQuiz({ type: 'f', fr: 'la scuola' }, it).other, 'lo');
});

test('Polish nouns are quizzed with ten / ta / to, the word itself unchanged', () => {
  const demo = courses.pl.articles.demo;
  const q = genderQuiz({ type: 'f', fr: 'kawa' }, null, demo);
  assert.equal(q.article, 'ta');
  assert.equal(q.rest, 'kawa');
  assert.deepEqual([...q.options].sort(), ['ta', 'ten', 'to']);
  assert.equal(genderQuiz({ type: 'v', fr: 'robić' }, null, demo), null);
});

for (const id of COURSE_IDS) {
  test(`${id}: the wrong article in an article question has the other gender`, () => {
    const { swap, gender, demo } = courses[id].articles;
    let n = 0;
    for (const v of vocabOf(id)) {
      const q = genderQuiz(v, swap, demo);
      if (!q) continue;
      n++;
      const g = gender[q.article.toLowerCase()];
      assert.ok(g, `${v.fr}: article "${q.article}" has no gender`);
      assert.ok(gender[q.other] && gender[q.other] !== g, `${v.fr}: "${q.other}" is not the other gender`);
    }
    assert.ok(n > 100, `only ${n} nouns get article questions`);
  });

  test(`${id}: most examples can be put together from tiles`, () => {
    const vocab = vocabOf(id);
    const ok = vocab.filter((v) => sentenceTiles(v.ex?.plain)).length;
    assert.ok(ok / vocab.length > 0.8, `${ok} / ${vocab.length}`);
  });
}

test('a word met for the first time is recognised, not produced', () => {
  assert.equal(pickExercise({}, null), 'recog');
  assert.equal(stageOf({ state: State.New }), 'new');
});

test('every stage asks something it can show, and every exercise type comes up', () => {
  const swap = courses.fr.articles.swap;
  const noun = { type: 'f', fr: 'la maison', ex: { plain: 'La maison est très grande.', target: 'maison' } };
  const bare = { type: 'adv', fr: 'bien' }; // no example sentence
  const rand = seeded(7);
  const seen = new Set();
  for (const [stage, c] of Object.entries(STAGES)) {
    for (let i = 0; i < 400; i++) {
      const withAudio = pickExercise(noun, c, { audio: true, swap, rand });
      assert.ok(withAudio in WEIGHTS[stage], `${stage}: ${withAudio}`);
      seen.add(withAudio);
      const silent = pickExercise(noun, c, { audio: false, swap, rand });
      assert.ok(!['listen', 'dictation', 'hear'].includes(silent), `${stage} without audio: ${silent}`);
      const plain = pickExercise(bare, c, { audio: true, swap, rand });
      assert.ok(!['cloze', 'build', 'hear', 'gender'].includes(plain), `${stage} without example: ${plain}`);
    }
  }
  assert.deepEqual([...seen].sort(), ['build', 'choose', 'cloze', 'dictation', 'gender', 'hear', 'listen', 'produce', 'recog'].sort());
});

test('the same exercise type never comes twice in a row when there is a choice', () => {
  const swap = courses.fr.articles.swap;
  const noun = { type: 'f', fr: 'la maison', ex: { plain: 'La maison est très grande.', target: 'maison' } };
  const rand = seeded(3);
  for (const c of Object.values(STAGES)) {
    let last = null;
    for (let i = 0; i < 300; i++) {
      const type = pickExercise(noun, c, { audio: true, swap, last, rand });
      assert.notEqual(type, last);
      last = type;
    }
  }
});

test('known words are mostly typed, but not only typed', () => {
  const swap = courses.fr.articles.swap;
  const noun = { type: 'm', fr: 'le chat', ex: { plain: 'Le chat dort sur le lit.', target: 'chat' } };
  const rand = seeded(11);
  for (const stage of ['young', 'mature']) {
    let typed = 0;
    let last = null;
    for (let i = 0; i < 2000; i++) {
      last = pickExercise(noun, STAGES[stage], { audio: true, swap, last, rand });
      if (TYPING.includes(last)) typed++;
    }
    assert.ok(typed / 2000 > 0.4 && typed / 2000 < 0.7, `${stage}: ${typed / 20}% typed`);
  }
});

test('quick mode never asks for typing, and known words are mostly said aloud or put in context', () => {
  const swap = courses.it.articles.swap;
  const noun = { type: 'f', fr: 'la casa', ex: { plain: 'La casa è molto grande.', target: 'casa' } };
  const rand = seeded(13);
  for (const [stage, c] of Object.entries(STAGES)) {
    let spoken = 0;
    for (let i = 0; i < 1000; i++) {
      const type = pickExercise(noun, c, { audio: i % 2 === 0, swap, quick: true, rand });
      assert.ok(type in QUICK_WEIGHTS[stage] && ![...TYPING, 'build'].includes(type), `${stage}: ${type}`);
      if (type === 'say' || type === 'saySentence') spoken++;
    }
    if (stage !== 'first') assert.ok(spoken > 300, `${stage}: ${spoken / 10}% spoken`);
  }
});

test('the daily queue introduces every new word before testing it, sometimes as matching pairs', () => {
  const due = ['r1', 'r2', 'r3', 'r4', 'r5', 'r6'];
  const news = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7'];
  const q = buildQueue(due, news, { rand: seeded(5) });
  const tested = q.flatMap((e) => (e.kind === 'test' ? [e.id] : e.kind === 'match' ? e.ids : []));
  assert.deepEqual([...tested].sort(), [...due, ...news].sort());
  for (const id of news) {
    const intro = q.findIndex((e) => e.kind === 'intro' && e.id === id);
    const test = q.findIndex((e) => (e.kind === 'test' && e.id === id) || (e.kind === 'match' && e.ids.includes(id)));
    assert.ok(intro >= 0 && intro < test, id);
  }
  assert.equal(q.reduce((n, e) => n + answersIn(e), 0), due.length + news.length);
  assert.ok(buildQueue(due, news, { matchShare: 1 }).some((e) => e.kind === 'match'));
  assert.ok(!buildQueue(due, news, { matchShare: 0 }).some((e) => e.kind === 'match'));
  // A lone new word is never a "matching round" of one.
  assert.ok(!buildQueue([], ['a'], { matchShare: 1 }).some((e) => e.kind === 'match'));
});

test('a grammar break never comes between meeting new words and their test', () => {
  const q = buildQueue(['r1', 'r2'], ['n1', 'n2', 'n3', 'n4', 'n5', 'n6'], { matchShare: 0 });
  for (let after = 0; after < q.length; after++) {
    const i = breakIndex(q, after);
    assert.ok(i >= Math.min(after, q.length) && i <= q.length);
    assert.notEqual(q[i - 1]?.kind, 'intro', `break after an intro (after=${after})`);
  }
  assert.equal(breakIndex([], 6), 0);
});

test('the session brings in a grammar lesson once the unit it follows is finished', () => {
  initContent(courses.fr);
  load(courses.fr);
  const first = LESSONS[0];
  const unit = UNIT_LIST.findIndex((u) => u.id === first.after);
  assert.equal(lessonForSession(), null, 'nothing before the unit is finished');
  markKnown(UNIT_LIST.slice(0, unit + 1).flatMap((u) => u.items.map((v) => v.id)));
  assert.equal(lessonForSession()?.id, first.id);
  // Once every exercise was practised, the next lesson is offered instead.
  for (const id of lessonExerciseIds(first.id)) getState().cards[id] = { id, state: State.Review, due: 0, s: 1 };
  assert.notEqual(lessonForSession()?.id, first.id);
  getState().lessons[first.id] = { done: true };
  assert.notEqual(lessonForSession()?.id, first.id);
});

test('a later unit studied first does not bring in the lessons of units skipped over', async () => {
  const it = await loadCourse('it');
  initContent(it);
  load({ storageKey: 'test.jump' });
  prioritize(UNIT_LIST[9].items.map((v) => v.id));
  assert.equal(lessonForSession(), null);
});
