// Content checks for every course: catches typos in the data files before they reach a learner.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { parseVocab } from '../js/parse.js';
import { expandAnswers } from '../js/check.js';
import { COURSE_IDS, loadCourse } from './_env.js';
import { DICT } from '../js/i18n.js';
import { sentenceTiles } from '../js/exercises.js';
import { initContent, lookupWord, STORIES, BEYOND } from '../js/content.js';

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
    // A few nouns are rightly learned bare (French "monsieur", "midi", "Noël", the days and the months).
    const calendar = /^(lun|mar|mercre|jeu|vendre|same)di$|^dimanche$|^(janvier|février|mars|avril|mai|juin|juillet|août|(septem|octo|novem|décem)bre|(genn|febbr)aio|marzo|aprile|maggio|giugno|luglio|agosto|(settem|otto|novem|dicem)bre)$/;
    const bare = nouns.filter((v) => !c.articles.re.test(v.fr) && !calendar.test(v.fr));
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

  test(`${id}: every lesson opens with its rule in short, and its tables and tappable words are sound`, () => {
    const bare = (s) => s.replace(/<[^>]+>/g, '').replaceAll('&nbsp;', ' ').trim();
    const plain = (s) => bare(s).replaceAll('’', "'").toLowerCase();
    const sayable = /<b class="say(?: quiet)?">(.*?)<\/b>/g;
    // "lui / lei" and "lui, lei" are the same row of a conjugation table.
    const first = (s) => plain(s).split(/ \/ |, /)[0];
    const persons = c.PERSONS.map(first);
    let forms = 0;
    for (const l of c.LESSONS) {
      const short = l.body.trim().match(/^<div class="callout tip">📌 <b>(?:In short|Najkrócej):<\/b> (.+)<\/div>/)?.[1];
      assert.ok(short && bare(short).length <= 300, `${l.id}: the rule in short comes first`);
      assert.ok(l.body.includes('<h3>') && l.body.includes('class="callout pl"'), `${l.id}: sections, and a comparison with a language the learner knows`);
      for (const [, x] of l.body.matchAll(sayable)) assert.ok(bare(x) && !/[→+=]|(^|\s)-\p{L}|\p{L}-(\s|$)/u.test(bare(x)), `${l.id}: "${x}" is read aloud`);
      for (const table of l.body.match(/<table>[\s\S]*?<\/table>/g) ?? []) {
        const rows = table.match(/<tr>.*?<\/tr>/g).map((r) => [...r.matchAll(/<t[dh]>(.*?)<\/t[dh]>/g)].map((m) => m[1]));
        assert.equal(new Set(rows.map((r) => r.length)).size, 1, `${l.id}: columns of ${bare(table).slice(0, 60)}`);
        // Where the heading names a verb of the course, its forms are those of the conjugation drills.
        rows[0].forEach((title, col) => {
          const verb = c.VERBS.find((v) => plain(v.inf) === plain(title).split(/[,(]/)[0].trim());
          if (!verb) return;
          for (const r of rows) {
            const person = persons.indexOf(first(r[0]));
            const form = r[col].match(/<b class="say(?: quiet)?">(.*?)<\/b>/)?.[1];
            if (person < 0 || !form || bare(form).endsWith('!')) continue; // commands are not in the drills
            const known = c.TENSES.flatMap((tense) => {
              try {
                return c.conj(verb, tense.id, person).accept.map(plain);
              } catch {
                return []; // a verb without this tense
              }
            });
            assert.ok(known.includes(plain(form)), `${l.id}: ${verb.inf}, ${bare(r[0])}: ${form}`);
            forms++;
          }
        });
      }
    }
    assert.ok(forms >= 60, `${forms} verb forms compared`);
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

  test(`${id}: stories and original works`, () => {
    const works = c.BEYOND?.works ?? [];
    unique([...c.STORIES, ...works].map((s) => s.id), 'story id');
    for (const w of works) {
      assert.ok(w.by && w.year && w.opening && w.kind && w.level, `${w.id}: author, year, opening words, kind and level`);
      // Only works long out of copyright: the author died more than 70 years ago, and the text is older still.
      assert.ok(w.year < 1930, `${w.id}: ${w.year}`);
      assert.ok(c.uiLangs.every((l) => w.about[l]), `${w.id}: introduction`);
    }
    for (const s of [...c.STORIES, ...works]) {
      if (s.kind) assert.ok(DICT.en[`kind.${s.kind}`], `${s.id}: unknown kind ${s.kind}`);
      if (!works.includes(s)) {
        assert.ok(unitIds.has(s.after), `${s.id}: unknown unit ${s.after}`);
        assert.equal(s.level, c.vocab.UNITS.find((u) => u.id === s.after).level, `${s.id}: level of its unit`);
      }
      // Running prose starts with a paragraph; a paragraph mark is always at the start of a sentence.
      if (s.sentences.some((x) => x[0].includes('¶'))) assert.ok(s.sentences[0][0].startsWith('¶ '), `${s.id}: first paragraph`);
      assert.ok(s.sentences.every((x) => !x[0].slice(1).includes('¶') && !x.slice(1).join('').includes('¶')), `${s.id}: stray ¶`);
      assert.ok(s.sentences.length >= (works.includes(s) ? 5 : 6), `${s.id}: sentences`);
      for (const x of s.sentences) {
        assert.equal(x.length, polishOnly ? 2 : 3, `${s.id}: ${x[0]}`);
        assert.ok(x.every(Boolean), `${s.id}: empty translation for ${x[0]}`);
      }
      const text = s.sentences.map((x) => x[0].toLowerCase().replace(/’/g, "'")).join(' ');
      for (const word of Object.keys(s.glossary)) assert.ok(text.includes(word.toLowerCase().replace(/’/g, "'")), `${s.id}: glossary word "${word}" is not in the story`);
      for (const q of s.questions) {
        assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `${s.id}: ${q.q}`);
        unique(q.options, `${s.id} option`);
      }
    }
  });

  const sets = [...(c.EXTRA ?? []), ...(c.BEYOND?.guides ?? [])];
  if (sets.length) test(`${id}: additional exercises and guides`, () => {
    unique(sets.map((s) => s.id), 'set id');
    const hasAll = (x) => x && c.uiLangs.every((l) => x[l]) && (polishOnly || x.en);
    const tiles = (text) => sentenceTiles(text, { min: 1, max: 99 }) ?? [];
    for (const s of sets) {
      assert.ok(hasAll(s.title), `${s.id}: title`);
      if (c.EXTRA.includes(s)) {
        assert.ok(unitIds.has(s.after), `${s.id}: unknown unit ${s.after}`);
        for (const l of s.lessons ?? []) assert.ok(c.LESSONS.some((x) => x.id === l), `${s.id}: unknown lesson ${l}`);
      } else {
        assert.ok(hasAll(s.body) && hasAll(s.sub) && s.level, `${s.id}: body, subtitle and level`);
        for (const l of c.uiLangs) for (const tag of ['div', 'b', 'li', 'p', 'table', 'tr', 'td', 'ul', 'i', 'h3']) {
          const n = (re) => (s.body[l].match(re) ?? []).length;
          assert.equal(n(new RegExp(`<${tag}[ >]`, 'g')), n(new RegExp(`</${tag}>`, 'g')), `${s.id} ${l}: unbalanced <${tag}>`);
        }
      }
      assert.ok(s.exercises.length >= 6, `${s.id}: at least 6 exercises`);
      s.exercises.forEach((ex, i) => {
        const where = `${id} ${s.id} #${i} (${ex.type})`;
        if (ex.why) assert.ok(hasAll(ex.why), `${where}: explanation in every language`);
        if (!['mc', 'means'].includes(ex.type)) assert.ok(ex.pl && (polishOnly || ex.en), `${where}: translation`);
        if (ex.type === 'mc') {
          assert.ok(typeof ex.q === 'string' ? ex.q : hasAll(ex.q), `${where}: question`);
          assert.ok(ex.options.length >= 2 && (String(ex.q).match(/___/g) ?? []).length <= 1, where);
          unique(ex.options, `${where} option`);
        } else if (ex.type === 'cloze') {
          assert.ok(oneGap(ex.text) && ex.options.length >= 3, `${where}: one {gap} and 3+ options`);
          unique(ex.options, `${where} option`);
        } else if (ex.type === 'type') assert.ok(expandAnswers(ex.answer).length, where);
        else if (ex.type === 'order') {
          const words = tiles(ex.text).map((w) => w.toLowerCase());
          assert.ok(words.length >= 3 && words.length <= 12, `${where}: ${words.length} words`);
          for (const w of ex.spare) assert.ok(!words.includes(w.toLowerCase()), `${where}: "${w}" is already in the sentence`);
          for (const a of ex.also) assert.deepEqual(tiles(a).map((w) => w.toLowerCase()).toSorted(), words.toSorted(), `${where}: "${a}" uses other words`);
        } else if (ex.type === 'spot') {
          assert.ok(oneGap(ex.text) && !/\{[^}]*\s[^}]*\}/.test(ex.text), `${where}: exactly one {word}`);
          assert.ok(ex.fix !== ex.text.match(/\{(.+)\}/)[1], where);
        } else if (ex.type === 'listen') {
          assert.ok(ex.options.length >= 3, where);
          unique(ex.options, `${where} option`);
        } else if (ex.type === 'means') {
          assert.ok(ex.meanings.length >= 3 && ex.meanings.every(hasAll), where);
          unique(ex.meanings.map((m) => m.pl), `${where} meaning`);
        } else assert.fail(`${where}: unknown type`);
      });
    }
  });

  // Every word of the added French texts can be looked up: a tap never ends in "not in the dictionary".
  if (c.dailyReading || c.BEYOND) test(`${id}: every word of the added texts is explained`, () => {
    initContent(c);
    const missing = [];
    for (const s of [...STORIES.filter((x) => x.kind), ...BEYOND.works]) {
      const words = new Set(s.sentences.flatMap(([text]) => text.match(/[\p{L}’'-]+/gu) ?? []));
      for (const w of words) if (/\p{L}/u.test(w) && !lookupWord(w, s.glossary)) missing.push(`${s.id}: ${w}`);
    }
    assert.deepEqual(missing, []);
  });
}
