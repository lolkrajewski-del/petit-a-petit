// Content checks for every course: catches typos in the data files before they reach a learner.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { parseVocab } from '../js/parse.js';
import { expandAnswers } from '../js/check.js';
import { COURSE_IDS, loadCourse } from './_env.js';

const root = new URL('../', import.meta.url);
const exists = (p) => existsSync(new URL(p, root));
const unique = (list, what) => {
  const seen = new Set();
  for (const x of list) {
    assert.ok(!seen.has(x), `duplicate ${what}: ${x}`);
    seen.add(x);
  }
};
const oneGap = (s) => (String(s).match(/\{[^{}]+\}/g) ?? []).length === 1 && !/\{\s*\}/.test(s);

const courses = Object.fromEntries(await Promise.all(COURSE_IDS.map(async (id) => [id, await loadCourse(id)])));

test('courses have distinct ids, storage keys and existing files', () => {
  const list = Object.values(courses);
  unique(list.map((c) => c.id), 'course id');
  unique(list.map((c) => c.storageKey), 'storage key');
  for (const c of list) {
    assert.ok(exists(c.manifest), c.manifest);
    assert.ok(exists(c.touchIcon), c.touchIcon);
    assert.ok(c.uiLangs.includes(c.defaults.uiLang ?? 'en') || c.uiLangs.length > 1);
    assert.ok(c.accents.length > 0 && c.PRAISE.length > 0 && c.TIPS.length > 0);
    // Texts the interface shows exist in every interface language of the course.
    for (const tip of c.TIPS) for (const l of c.uiLangs) assert.ok(tip[l], `every tip has ${l}`);
  }
});

for (const [id, c] of Object.entries(courses)) {
  const polishOnly = !c.transLangs.includes('en');
  const vocab = parseVocab(c.vocab.UNITS, c.vocab.FIELDS);
  const unitIds = new Set(c.vocab.UNITS.map((u) => u.id));

  test(`${id}: vocabulary`, () => {
    unique(c.vocab.UNITS.map((u) => u.id), 'unit id');
    assert.ok(vocab.length >= 300, `${vocab.length} words`);
    const numbered = vocab.filter((v) => /-\d+$/.test(v.id));
    assert.ok(numbered.length <= 3, `ids that needed numbering: ${numbered.map((v) => v.id)}`);
    for (const u of c.vocab.UNITS) for (const l of c.uiLangs) assert.ok(u.title[l], `${u.id} has a title in ${l}`);
    for (const v of vocab) {
      const where = `${id} ${v.id}`;
      assert.ok(v.pl && v.emoji, `${where}: meaning in the learner's language, and emoji`);
      if (!polishOnly) assert.ok(v.en, `${where}: English meaning`);
      assert.ok(oneGap(v.ex.fr), `${where}: example needs exactly one {target}: ${v.ex.fr}`);
      assert.ok(v.ex.pl, `${where}: example translation`);
      assert.ok(expandAnswers(v.fr).length > 0, where);
    }
  });

  // Polish has no articles: its nouns are practised with ten / ta / to instead.
  if (!c.articles.demo) test(`${id}: nouns carry an article of the right gender`, () => {
    const nouns = vocab.filter((x) => ['m', 'f', 'n', 'mpl', 'fpl', 'npl'].includes(x.type));
    // A few nouns are rightly learned bare (French "lundi", "monsieur").
    const bare = nouns.filter((v) => !c.articles.re.test(v.fr));
    assert.ok(bare.length <= 10, `${id}: nouns without article: ${bare.map((v) => v.fr)}`);
    for (const v of nouns) {
      const m = v.fr.match(c.articles.re);
      const g = m && !c.articles.femEl?.test(v.fr) && c.articles.gender[m[0].trim()];
      if (g) assert.equal(g, v.type[0], `${id} ${v.fr}: article says ${g}, type says ${v.type}`);
    }
  });

  test(`${id}: grammar lessons`, () => {
    unique(c.LESSONS.map((l) => l.id), 'lesson id');
    for (const l of c.LESSONS) {
      assert.ok(unitIds.has(l.after), `${l.id}: unknown unit ${l.after}`);
      assert.ok(c.uiLangs.every((x) => l.title[x]) && l.body.includes('<'), `${l.id}: title and body`);
      assert.equal((l.body.match(/<div/g) ?? []).length, (l.body.match(/<\/div>/g) ?? []).length, `${l.id}: unbalanced <div>`);
      assert.ok(l.exercises.length >= 5, `${l.id}: at least 5 exercises`);
      l.exercises.forEach((ex, i) => {
        const where = `${id} ${l.id} #${i}`;
        if (ex.type === 'mc') {
          assert.ok(ex.options.includes(ex.answer), `${where}: answer must be one of the options`);
          unique(ex.options, `${where} option`);
        } else if (ex.type === 'cloze') {
          assert.ok(oneGap(ex.fr ?? ex[c.lang]), `${where}: cloze needs exactly one {gap}`);
          assert.ok(ex.pl, `${where}: translation in the learner's language`);
        } else if (ex.type === 'type') {
          assert.ok(ex.pl && ex.answer, `${where}: prompt and answer`);
        } else assert.fail(`${where}: unknown type ${ex.type}`);
        if (!polishOnly && ex.type !== 'mc') assert.ok(ex.en, `${where}: English translation`);
      });
    }
  });

  test(`${id}: pronunciation lessons`, () => {
    unique(c.SOUNDS.map((s) => s.id), 'sound id');
    for (const s of c.SOUNDS) {
      assert.ok(c.uiLangs.every((x) => s.title[x]) && s.pl && s.body && s.words.length, s.id);
      assert.ok(!/class="say">[^<]*-[^<]*</.test(s.body) || id === 'fr', `${s.id}: hyphenated text marked as speakable`);
      for (const group of s.pairs) {
        assert.ok(group.length >= 2, `${s.id}: a pair group needs 2+ words`);
        for (const w of group) assert.match(w, /^[^|]+\|[^|]+$/, `${s.id}: "${w}" should be "word|meaning"`);
        unique(group.map((w) => w.split('|')[0]), `${s.id} pair word`);
      }
    }
  });

  test(`${id}: stories`, () => {
    unique(c.STORIES.map((s) => s.id), 'story id');
    for (const s of c.STORIES) {
      assert.ok(unitIds.has(s.after), `${s.id}: unknown unit ${s.after}`);
      assert.ok(s.sentences.length >= 6, `${s.id}: sentences`);
      for (const x of s.sentences) {
        assert.equal(x.length, polishOnly ? 2 : 3, `${s.id}: ${x[0]}`);
        assert.ok(x.every(Boolean), `${s.id}: empty translation for ${x[0]}`);
      }
      const text = s.sentences.map((x) => x[0].toLowerCase().replace(/’/g, "'")).join(' ');
      for (const word of Object.keys(s.glossary)) assert.ok(text.includes(word.toLowerCase().replace(/’/g, "'")), `${s.id}: glossary word "${word}" is not in the story`);
      for (const q of s.questions) {
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${s.id}: ${q.q}`);
      }
    }
  });
}
