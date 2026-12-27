// The longer explanations of the Italian course: every exercise has one, and the rules get the forms right.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadCourse } from './_env.js';
import { initContent, VOCAB, LESSONS, EXTRA, BEYOND, UNIT_LIST, NUMBER_LEVELS, SOUNDS, STORIES, TENSES, getItem, lessonExerciseIds, setExerciseIds } from '../js/content.js';
import { setArticleRules } from '../js/check.js';
import { VERBS, conj } from '../data/it/verbs.js';
import {
  LESSON_NOTES, SET_NOTES, explain, otherForm, explainRule, explainLesson, explainTense, explainNumber, explainSound, noteFor, describeForm, presentOf, adjectiveForms, readingRules, genderReason, articleReason, numberParts,
} from '../data/it/explain.js';

const it = await loadCourse('it');
setArticleRules(it.articles);
initContent(it);

const sets = [...EXTRA, ...BEYOND.guides];
const TYPES = ['text', 'steps', 'errors', 'examples', 'forms', 'options'];

/** Every text in a list of blocks. */
const textsOf = (x) => (typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(textsOf) : []);

function checkBlocks(blocks, where) {
  assert.ok(blocks.length, `${where}: nothing to say`);
  for (const b of blocks) {
    assert.ok(TYPES.includes(b.type), `${where}: ${b.type}`);
    const rows = b.items ?? b.rows;
    if (b.type === 'text') assert.ok(b.text, where);
    else assert.ok(rows.length, `${where}: empty ${b.type}`);
    for (const s of textsOf(b)) {
      assert.ok(!/\b(undefined|null|NaN)\b|\[object/.test(s), `${where}: ${s}`);
      const parts = s.split('*');
      assert.equal(parts.length % 2, 1, `${where}: unpaired * in "${s}"`);
      parts.forEach((p, i) => i % 2 && assert.ok(p.trim() && !/[<>]/.test(p), `${where}: "${p}" in "${s}"`));
      assert.equal((s.match(/<b>/g) ?? []).length, (s.match(/<\/b>/g) ?? []).length, `${where}: ${s}`);
    }
  }
}

test('every lesson has its rule explained again, and a reason for each exercise', () => {
  assert.deepEqual(Object.keys(LESSON_NOTES).sort(), LESSONS.map((l) => l.id).sort());
  for (const l of LESSONS) {
    const { more, why } = LESSON_NOTES[l.id];
    assert.equal(why.length, l.exercises.length, `${l.id}: one reason per exercise`);
    assert.ok(more.steps.length >= 3 && more.errors.length >= 2 && more.examples.length >= 4 && more.note, l.id);
    checkBlocks(explainLesson(l), l.id);
    l.exercises.forEach((ex, i) => assert.ok(ex.why?.pl, `${l.id} #${i}: shown with the answer`));
  }
});

test('every lesson opens with its rule in short, and its tables and tappable words are sound', () => {
  const bare = (s) => s.replace(/<[^>]+>/g, '').trim();
  const PERSON = { io: 0, tu: 1, 'lui / lei': 2, 'lui, lei': 2, noi: 3, voi: 4, loro: 5 };
  let forms = 0;
  for (const l of LESSONS) {
    const short = l.body.trim().match(/^<div class="callout tip">📌 <b>Najkrócej:<\/b> (.+)<\/div>/)?.[1];
    assert.ok(short && bare(short).length <= 260, `${l.id}: the rule in short comes first`);
    assert.ok((l.body.match(/<h3>/g) ?? []).length >= 1 && l.body.includes('class="callout pl"'), `${l.id}: sections, and a comparison with Polish`);
    for (const [, x] of l.body.matchAll(/<b class="say(?: quiet)?">(.*?)<\/b>/g)) {
      assert.ok(bare(x) && !/[ąćęłńśźż→+=(]|(^|\s)-|-(\s|$)/i.test(bare(x)), `${l.id}: "${x}" is read aloud`);
    }
    for (const table of l.body.match(/<table>[\s\S]*?<\/table>/g) ?? []) {
      const rows = table.match(/<tr>.*?<\/tr>/g).map((r) => [...r.matchAll(/<t[dh]>(.*?)<\/t[dh]>/g)].map((m) => m[1]));
      assert.equal(new Set(rows.map((r) => r.length)).size, 1, `${l.id}: columns of ${bare(table).slice(0, 60)}`);
      // Where the heading names a verb of the course, its forms are those of the conjugation drills.
      rows[0].forEach((title, col) => {
        const verb = VERBS.find((v) => v.inf === bare(title).split(',')[0]);
        if (!verb) return;
        for (const r of rows) {
          const person = PERSON[bare(r[0])];
          const form = r[col].match(/<b class="say(?: quiet)?">(.*?)<\/b>/)?.[1];
          if (person === undefined || !form) continue;
          assert.ok(TENSES.some((tense) => conj(verb, tense.id, person).accept.includes(form.replace(/’/g, "'"))), `${l.id}: ${verb.inf}, ${bare(r[0])}: ${form}`);
          forms++;
        }
      });
    }
  }
  assert.ok(forms > 120, `${forms} verb forms compared`);
});

test('every additional exercise has a reason and a rule that exists', () => {
  assert.deepEqual(Object.keys(SET_NOTES).sort(), sets.map((s) => s.id).sort());
  for (const s of sets) {
    assert.equal(SET_NOTES[s.id].why.length, s.exercises.length, `${s.id}: one reason per exercise`);
    for (const id of setExerciseIds(s)) {
      const rule = explainRule(getItem(id));
      assert.ok(rule === null || LESSON_NOTES[rule], `${id}: ${rule}`);
    }
  }
});

// A reason that names another answer than the right one would sit beside the wrong exercise.
test('the reasons are in the order of the exercises', () => {
  const words = (s) => s.toLowerCase().replace(/’/g, "'").match(/[\p{L}']+/gu) ?? [];
  const off = [];
  // Checked by hand: idioms explained word by word in Polish, with no word in common.
  const checked = new Set(['g:g52:5', 'x:ix10:10', 'x:ix22:5', 'x:ix22:6', 'x:ix22:7', 'x:ix25:1', 'x:ig06:0', 'x:ig07:1', 'x:ig07:2', 'x:ig07:4']);
  for (const id of [...LESSONS.flatMap((l) => lessonExerciseIds(l.id)), ...sets.flatMap(setExerciseIds)]) {
    const item = getItem(id);
    const why = item.set ? SET_NOTES[item.set].why[Number(id.split(':').pop())][1] : LESSON_NOTES[item.lesson].why[Number(id.split(':').pop())];
    const all = [item.fr, item.answer, item.q?.pl ?? item.q, item.pl, item.hint, item.fix, ...(item.also ?? [])].filter((x) => typeof x === 'string').join(' ');
    const stem = (w) => w.slice(0, 6); // conosco, conoscere
    const about = new Set(words(all).filter((w) => w.length > 1).map(stem));
    if (!checked.has(id) && !words(why).some((w) => about.has(stem(w)))) off.push(`${id}: ${why}`);
  }
  assert.deepEqual(off, []);
});

test('every wrong option is explained, and never as a form that the right one is', () => {
  for (const id of [...LESSONS.flatMap((l) => lessonExerciseIds(l.id)), ...sets.flatMap(setExerciseIds)]) {
    const item = getItem(id);
    if (!['mc', 'cloze'].includes(item.exType) || !item.options) continue;
    const right = item.exType === 'cloze' ? item.fr.match(/\{([^}]+)\}/)[1] : item.answer;
    for (const o of item.options) {
      const note = noteFor(item, o, 'C1');
      if (o === right) assert.ok(!/nie istnieje|nie pasuje|zła końcówka|zła kolejność/.test(note ?? ''), `${id} ${o}: ${note}`);
      else assert.ok(note, `${id}: "${o}" is not explained`);
    }
    const chosen = item.options.find((o) => o !== right);
    const blocks = explain(item, { ok: false, chosen, answer: right, expected: right });
    checkBlocks(blocks, id);
    const marks = blocks.find((b) => b.type === 'options').items.map((x) => x.mark);
    assert.deepEqual(marks.slice(0, 2), ['yours', 'right'], id);
  }
});

test('every word, whatever was picked instead of it', () => {
  VOCAB.forEach((item, i) => {
    const other = VOCAB[(i + 7) % VOCAB.length];
    checkBlocks(explain(item, { ok: true, answer: item.fr }), item.id);
    checkBlocks(explain(item, { ok: false, chosen: other }), item.id);
    checkBlocks(explain(item, { ok: false, chosen: other, flash: [item.ex.plain, item.ex.pl] }), item.id);
    checkBlocks(explain(item, { ok: false, chosen: other.ex.target, expected: item.ex.target, flash: [item.ex.plain, item.ex.pl] }), item.id);
  });
});

test('every noun: its gender and its article', () => {
  for (const v of VOCAB.filter((x) => /^[mf](pl)?$/.test(x.type))) {
    assert.ok(genderReason(v) && articleReason(v), v.fr);
    const said = genderReason(v);
    if (/^Końcówka -o|^Słowa .* są (najczęściej )?męskie/.test(said)) assert.equal(v.type[0], 'm', `${v.fr}: ${said}`);
    if (/^Końcówka -a |^Słowa .* są (prawie zawsze )?żeńskie/.test(said)) assert.equal(v.type[0], 'f', `${v.fr}: ${said}`);
  }
  const noun = (fr) => VOCAB.find((v) => v.fr === fr);
  assert.match(genderReason(noun('la mano')), /wyjątek/);
  assert.match(genderReason(noun('il problema')), /greki/);
  assert.match(articleReason(noun('lo zucchero')), /„z”/);
});

test('verb forms: whose they are, by the level of the lesson', () => {
  assert.match(describeForm('parla', 'A1'), /„on, ona; pan, pani” od \*parlare\*/);
  assert.match(describeForm('sono', 'A1'), /„ja” i „oni, one”/);
  assert.ok(!/congiuntivo/.test(describeForm('parli', 'A1')) && /congiuntivo/.test(describeForm('parli', 'B1')));
  assert.match(describeForm('facendo'), /gerundio/);
  assert.match(describeForm('preso'), /imiesłów/);
  assert.equal(describeForm('finuto'), null);
});

test('another form of a verb is not a typo', () => {
  assert.ok(otherForm('parla', 'parlo') && otherForm('Prende', ['prendo', 'io prendo']));
  assert.ok(!otherForm('parlo', 'parlo') && !otherForm('parllo', 'parlo') && !otherForm('casa', 'case'));
});

test('the present tense of the course verbs', () => {
  for (const v of VERBS) assert.deepEqual(presentOf(v.inf), v.pres);
  assert.deepEqual(presentOf('alzarsi'), ['mi alzo', 'ti alzi', 'si alza', 'ci alziamo', 'vi alzate', 'si alzano']);
  assert.deepEqual(presentOf('viaggiare'), ['viaggio', 'viaggi', 'viaggia', 'viaggiamo', 'viaggiate', 'viaggiano']);
  assert.deepEqual(presentOf('pulire').slice(0, 4), ['pulisco', 'pulisci', 'pulisce', 'puliamo']);
  assert.equal(presentOf('proporre'), null, 'irregular and not in the tables: not guessed');
});

test('a conjugation mistake says whose form was picked, and builds the right one', () => {
  for (const verb of VERBS) for (const t of TENSES) {
    checkBlocks(explainTense(verb, t.id), `${verb.inf} ${t.id}`);
    for (let p = 0; p < 6; p++) {
      const item = getItem(`c:${verb.id}:${t.id}:${p}`);
      const other = [0, 1, 2, 3, 4, 5].find((q) => conj(verb, t.id, q).form !== item.form);
      const wrong = conj(verb, t.id, other).form;
      const blocks = explain(item, { ok: false, chosen: wrong, expected: item.form, answer: item.full });
      checkBlocks(blocks, item.id);
      assert.deepEqual(blocks[0].items.map((x) => [x.text, x.mark]), [[wrong, 'yours'], [item.form, 'right']], item.id);
      const table = blocks.find((b) => b.type === 'forms').rows;
      assert.equal(table[p].mark, 'right', item.id);
      assert.equal(table[other].mark, 'yours', item.id);
    }
  }
});

test('adjectives', () => {
  const four = (fr) => adjectiveForms({ fr }).join(' ');
  assert.equal(four('bianco / bianca'), 'bianco bianca bianchi bianche');
  assert.equal(four('polacco / polacca'), 'polacco polacca polacchi polacche');
  assert.equal(four('simpatico / simpatica'), 'simpatico simpatica simpatici simpatiche');
  assert.equal(four('saggio / saggia'), 'saggio saggia saggi sagge');
  assert.equal(four('grande'), 'grande grande grandi grandi');
  assert.equal(adjectiveForms({ fr: 'blu' }), null);
});

test('reading rules', () => {
  const says = (w, re) => assert.match(readingRules(w).join('; '), re, w);
  says('chiesa', /\[ki\]/);
  says('ciao', /\[cza\]/);
  says('pesce', /\[sze\]/);
  says('la farmacia', /\[czi-a\]/);
  assert.equal(readingRules('la farmacia').length, 1);
  says('perché', /\[ke\]/);
  says('nonno', /podwójne „nn”/);
  assert.deepEqual(readingRules('uno'), []);
});

test('numbers are taken apart, and a wrong pick is read out', () => {
  assert.deepEqual(numberParts(1986).map((x) => x.text), ['mille', 'novecento', 'ottanta', 'sei']);
  assert.deepEqual(numberParts(2015).map((x) => x.note), ['2000', '15']);
  for (const level of NUMBER_LEVELS.filter((l) => l.gen)) for (let i = 0; i < 60; i++) {
    const q = level.gen(Math.random);
    checkBlocks(explainNumber(q), `${level.id} ${q.show}`);
    checkBlocks(explainNumber(q, { ok: false, chosen: q.show.replace(/\d/, '9') }), `${level.id} ${q.show}`);
  }
  const wrong = explainNumber({ say: 'settantasei', answer: '76', show: '76' }, { ok: false, chosen: '67' });
  assert.equal(wrong[0].items[0].note, '*sessantasette*');
});

test('the listening drill explains both words', () => {
  for (const s of SOUNDS) for (const group of s.pairs) {
    const words = group.map((x) => x.split('|')[0]);
    const blocks = explainSound(s, words[0], words[1]);
    checkBlocks(blocks, `${s.id} ${words}`);
    assert.deepEqual(blocks[0].items.slice(0, 2).map((x) => x.mark).sort(), ['right', 'yours']);
  }
});

test('beginners are not told about tenses that come later', () => {
  const later = /congiuntivo|condizionale|passato remoto|trapassato/;
  for (const l of LESSONS.filter((x) => UNIT_LIST.find((u) => u.id === x.after).level === 'A1')) {
    for (const id of lessonExerciseIds(l.id)) {
      const item = getItem(id);
      const options = explain(item, { ok: true, answer: '' }).filter((b) => b.type === 'options');
      for (const s of textsOf(options)) assert.ok(!later.test(s), `${id}: ${s}`);
    }
  }
  const eat = VOCAB.find((v) => v.fr === 'mangiare');
  const [words] = explain(eat, { ok: false, chosen: 'Mangio', expected: 'Mangiamo', flash: [eat.ex.plain, eat.ex.pl] });
  assert.deepEqual(words.items.map((x) => x.note.match(/forma „(\p{L}+)”/u)[1]), ['ja', 'my']);
  assert.ok(!textsOf(words).some((s) => later.test(s)));
});

test('every question about a text knows where the answer is', () => {
  for (const s of [...STORIES, ...BEYOND.works]) for (const q of s.questions) {
    assert.ok(q.at?.length && q.at.every((i) => s.sentences[i]), `${s.id}: ${q.q}`);
  }
});
