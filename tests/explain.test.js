// The longer explanations: the comparison of two answers, and what the French course says about a mistake.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadCourse } from './_env.js';
import { initContent, LESSONS, VOCAB, STORIES, BEYOND, getItem, lessonExerciseIds, isNoun } from '../js/content.js';
import { compare, closest } from '../js/explain.js';
import { VERBS, TENSES, conjugate } from '../data/fr/verbs.js';
import { formation, genderOf } from '../data/fr/explain.js';

const fr = await loadCourse('fr');
initContent(fr);

const TYPES = ['text', 'steps', 'errors', 'examples', 'forms', 'options', 'html'];
/** Every text of a block, in both languages, with a word on where it is from. */
function check(blocks, where) {
  assert.ok(blocks.length, `${where}: nothing to say`);
  const texts = [];
  for (const b of blocks) {
    assert.ok(TYPES.includes(b.type), `${where}: ${b.type}`);
    if (b.title) texts.push(b.title);
    if (b.type === 'text') texts.push(b.text);
    if (b.type === 'steps') texts.push(...b.items);
    if (b.type === 'errors') texts.push(...b.items.map((x) => x.why));
    if (b.type === 'options') texts.push(...b.items.map((x) => x.note).filter((x) => typeof x === 'object'));
    if (b.type === 'examples') texts.push(...b.items.map((x) => x.meaning));
  }
  for (const x of texts) {
    assert.ok(x?.en && x?.pl, `${where}: a text in both languages: ${JSON.stringify(x)}`);
    for (const s of [x.en, x.pl]) assert.ok(!/\bundefined\b|\bNaN\b|\*null\b|\bnull\*|\[object/.test(s), `${where}: ${s}`);
  }
}
const marked = (list) => list.filter((p) => p.off).map((p) => p.text);

test('a typed answer is compared with the closest right one, down to the letter', () => {
  assert.equal(closest('je ne suis pas fatiguee', 'je ne suis pas fatigué / je ne suis pas fatiguée'), 'je ne suis pas fatiguée');
  assert.equal(closest('petite', 'petit(e)'), 'petite');
  const missing = compare('je ne suis fatigué', 'je ne suis pas fatigué');
  assert.deepEqual(marked(missing.given), []);
  assert.deepEqual(marked(missing.right).map((s) => s.trim()), ['pas']);
  assert.deepEqual(marked(compare('tu parle', 'tu parles').right), ['s']);
  assert.deepEqual(marked(compare('la maisson', 'la maison').given), ['s']);
  assert.deepEqual(marked(compare('cafe', 'café').right), ['é']);
  const other = compare('chien', 'le chat');
  assert.deepEqual([marked(other.given), marked(other.right)], [['chien'], ['le chat']]);
  // Capitals and punctuation are never a mistake.
  assert.deepEqual(marked(compare('où est la gare', 'Où est la gare ?').right), []);
  // Nothing is lost on the way.
  for (const [a, b] of [['Je vais au cinema demain', 'Demain, je vais au cinéma.'], ['x', 'je ne sais pas'], ['il a dit que', "il a dit qu'il viendrait"]]) {
    const { given, right } = compare(a, b);
    assert.equal(given.map((p) => p.text).join(''), a);
    assert.equal(right.map((p) => p.text).join(''), b);
  }
});

test('every French grammar exercise has its reason, and every lesson its steps and usual mistakes', () => {
  // *French to hear* never holds Polish, and the marks come in pairs.
  const clean = (x, where) => {
    assert.ok(x?.en && x?.pl, `${where}: both languages`);
    for (const s of [x.en, x.pl]) {
      assert.equal((s.match(/\*/g) ?? []).length % 2, 0, `${where}: unpaired * in ${s}`);
      assert.equal((s.match(/_/g) ?? []).length % 2, 0, `${where}: unpaired _ in ${s}`);
      for (const [, french] of s.matchAll(/\*([^*]+)\*/g)) assert.ok(!/[ąęłńśźż_]/i.test(french), `${where}: Polish marked as French: ${french}`);
    }
  };
  for (const l of fr.LESSONS) {
    assert.ok(l.how?.length >= 2, `${l.id}: steps`);
    assert.ok(l.traps?.length >= 2, `${l.id}: usual mistakes`);
    l.how.forEach((x, i) => clean(x, `${l.id} step ${i + 1}`));
    for (const x of l.traps) {
      assert.ok(x.no && x.yes && x.no !== x.yes, `${l.id}: ${x.no}`);
      clean(x, `${l.id} "${x.no}"`);
    }
    l.exercises.forEach((ex, i) => clean(ex.why, `${l.id} #${i}`));
  }
});

test('a wrong answer to any French grammar exercise can be explained', () => {
  for (const l of LESSONS) {
    for (const id of lessonExerciseIds(l.id)) {
      const item = getItem(id);
      const right = item.exType === 'cloze' ? item.fr.match(/\{(.+)\}/)[1] : item.answer;
      check(fr.explain(item, { ok: false, verdict: 'wrong', given: 'xyz', expected: right }), id);
      for (const chosen of item.options ?? []) check(fr.explain(item, { ok: chosen === right, chosen, expected: right }), `${id} ${chosen}`);
    }
  }
});

test('every verb form can be built step by step, and ends in the right form', () => {
  for (const verb of VERBS) {
    for (const { id: tense } of TENSES) {
      check(fr.explainTense(verb, tense), `${verb.inf} ${tense}`);
      for (let p = 0; p < 6; p++) {
        const steps = formation(verb, tense, p);
        const form = conjugate(verb, tense, p);
        assert.ok(steps.length >= 2 && steps.at(-1).en.includes(form), `${verb.inf} ${tense} ${p}`);
        // A stem and an ending named one after the other make up the form.
        const [stem, end] = [steps.map((s) => s.en.match(/\*([\p{L}]+)-\*/u)?.[1]).filter(Boolean).at(-1), steps.map((s) => s.en.match(/ending[^:]*: \*-(\p{L}+)\*/u)?.[1]).filter(Boolean).at(-1)];
        if (stem && end && tense !== 'imp' && !['ps', 'subj'].includes(tense) && verb.pres[3] !== form) assert.equal(stem + end, form, `${verb.inf} ${tense} ${p}: ${stem} + ${end}`);
      }
      const item = getItem(`c:${verb.id}:${tense}:1`);
      check(fr.explain(item, { ok: false, verdict: 'wrong', given: conjugate(verb, tense, 3), expected: item.accept }), item.id);
    }
  }
});

test('a wrong verb form is recognised', () => {
  const said = (id, given) => fr.explain(getItem(id), { ok: false, verdict: 'wrong', given, expected: getItem(id).accept })[0].text.en;
  assert.match(said('c:etre:pres:5', 'ont'), /\*ils\* form of \*avoir\*/);
  assert.match(said('c:parler:pres:3', 'je parle'), /\*je, il\* form of \*parler\*.*asks for \*nous\*/);
  assert.match(said('c:parler:fut:0', 'parlais'), /the imparfait.*need the futur simple/);
  assert.match(said('c:partir:pc:1', 'a parti'), /\*partir\* builds this tense with \*être\*/);
  assert.ok(fr.otherForm('ont', 'sont') && fr.otherForm('parle', ['parles', 'tu parles']));
  assert.ok(!fr.otherForm('maisson', 'maison') && !fr.otherForm('parlles', 'parles'));
});

// Every word of the course; in parts that can run side by side.
for (const part of [1, 2, 3]) {
  test(`words, part ${part} of 3: each can be explained`, () => {
    for (const v of VOCAB.filter((_, i) => i % 3 === part - 1)) {
      if (isNoun(v)) check([genderOf(v)], v.id);
      for (const info of [{ ok: false, chosen: VOCAB[(v.order + 1) % VOCAB.length] }, { ok: false, verdict: 'wrong', given: 'xyz', expected: v.ex.target }]) {
        const blocks = fr.explain(v, info);
        if (blocks.length) check(blocks, v.id);
      }
    }
  });
}

test('words: gender, accents, the form in the sentence', () => {
  const word = (s) => VOCAB.find((v) => v.fr === s);
  assert.match(genderOf(word('le fromage')).text.en, /masculine, like most nouns in \*-age\*/);
  assert.match(genderOf(word('la plage')).text.en, /\*la plage\* is an exception/);
  assert.match(genderOf(word("l'eau")).text.en, /\*une eau\*/);
  const cafe = fr.explain(word('le café'), { ok: false, verdict: 'accent', given: 'le cafe' });
  assert.match(cafe[0].text.en, /closed e/);
});

test('numbers are taken apart', () => {
  const notes = (q, info) => fr.explainNumber(q, info).flatMap((b) => (b.type === 'options' ? b.items.map((x) => x.note) : []));
  assert.deepEqual(notes({ say: 'quatre-vingt-dix-sept', answer: '97', show: '97' }, { ok: true }), ['4 × 20 + 17 = <b>97</b>']);
  assert.deepEqual(notes({ say: 'mille neuf cent soixante-douze', answer: '1972', show: '1972' }, { ok: true }), ['<b>1000</b>', '9 × 100 = <b>900</b>', '60 + 12 = <b>72</b>']);
  assert.equal(notes({ say: 'soixante-dix', answer: '70', show: '70' }, { ok: false, chosen: '60' })[0], '<b>60</b>');
  for (const level of fr.NUMBER_LEVELS) if (level.gen) for (let i = 0; i < 40; i++) check(fr.explainNumber(level.gen(Math.random), { ok: false, chosen: '12' }), level.id);
});

test('every question about a French text knows where the answer is', () => {
  for (const s of [...STORIES, ...BEYOND.works]) {
    for (const q of s.questions) assert.ok(q.at?.length && q.at.every((i) => s.sentences[i]), `${s.id}: ${q.q}`);
  }
});
