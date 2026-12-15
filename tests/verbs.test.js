import { test } from 'node:test';
import assert from 'node:assert/strict';
import { conjugate as itConj } from '../data/it/verbs.js';
import { loadCourse, COURSE_IDS } from './_env.js';

const it = await loadCourse('it');
const fr = await loadCourse('fr');
const V = (course, id) => course.VERBS.find((v) => v.id === id);
const table = (verb, tense) => [0, 1, 2, 3, 4, 5].map((p) => itConj(verb, tense, p)).join(', ');

test('Italian tenses', () => {
  assert.equal(table(V(it, 'parlare'), 'pres'), 'parlo, parli, parla, parliamo, parlate, parlano');
  assert.equal(table(V(it, 'capire'), 'pres'), 'capisco, capisci, capisce, capiamo, capite, capiscono');
  assert.equal(table(V(it, 'parlare'), 'imp'), 'parlavo, parlavi, parlava, parlavamo, parlavate, parlavano');
  assert.equal(table(V(it, 'fare'), 'imp'), 'facevo, facevi, faceva, facevamo, facevate, facevano');
  assert.equal(table(V(it, 'essere'), 'imp'), 'ero, eri, era, eravamo, eravate, erano');
  assert.equal(table(V(it, 'essere'), 'fut'), 'sarò, sarai, sarà, saremo, sarete, saranno');
  assert.equal(table(V(it, 'parlare'), 'fut'), 'parlerò, parlerai, parlerà, parleremo, parlerete, parleranno');
  assert.equal(table(V(it, 'avere'), 'pc'), 'ho avuto, hai avuto, ha avuto, abbiamo avuto, avete avuto, hanno avuto');
  assert.equal(table(V(it, 'andare'), 'pc'), 'sono andato/a, sei andato/a, è andato/a, siamo andati/e, siete andati/e, sono andati/e');
});

test('Italian exercises accept both genders, with or without the pronoun', () => {
  const x = it.conj(V(it, 'andare'), 'pc', 0);
  assert.deepEqual(x.accept, ['sono andato', 'sono andata', 'io sono andato', 'io sono andata']);
  assert.equal(x.say, 'io sono andato');
  const y = it.conj(V(it, 'parlare'), 'pres', 2);
  assert.deepEqual(y.accept, ['parla', 'lui parla']);
});

test('French exercises', () => {
  const x = fr.conj(V(fr, 'aller'), 'pc', 0);
  assert.equal(x.full, 'je suis allé(e)');
  assert.equal(x.say, 'je suis allé');
  assert.equal(fr.conj(V(fr, 'avoir'), 'pres', 0).full, "j'ai");
});

for (const id of COURSE_IDS) {
  test(`${id}: every verb has every form`, async () => {
    const c = await loadCourse(id);
    assert.equal(c.PERSONS.length, 6);
    for (const verb of c.VERBS) {
      assert.equal(verb.pres.length, 6, verb.id);
      assert.ok(verb.pl, `${verb.id} has a Polish meaning`);
      for (const tense of c.TENSES) {
        for (let p = 0; p < 6; p++) {
          const x = c.conj(verb, tense.id, p);
          assert.ok(x.form && x.full && x.say, `${verb.id} ${tense.id} ${p}`);
          assert.ok(x.accept.length >= 1 && x.accept.every((a) => typeof a === 'string' && a.trim() === a && a));
          assert.ok(!/undefined|null/.test(x.full), `${verb.id} ${tense.id} ${p}: ${x.full}`);
        }
      }
    }
  });
}
