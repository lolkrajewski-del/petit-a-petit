// Every interface string the code asks for exists in English and in Polish.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import './_env.js';
import { DICT } from '../js/i18n.js';
import { COURSE_IDS, loadCourse } from './_env.js';

const dir = new URL('../js/', import.meta.url);
const files = [...readdirSync(dir).filter((f) => f.endsWith('.js')), ...readdirSync(new URL('views/', dir)).map((f) => `views/${f}`)];
const used = new Set();
for (const f of files) {
  const src = readFileSync(new URL(f, dir), 'utf8');
  for (const m of src.matchAll(/\bt\(\s*'([\w.]+)'/g)) used.add(m[1]);
}

test('English and Polish have the same keys', () => {
  const en = Object.keys(DICT.en).sort();
  const pl = Object.keys(DICT.pl).sort();
  assert.deepEqual(pl.filter((k) => !DICT.en[k]), [], 'only in Polish');
  assert.deepEqual(en.filter((k) => !DICT.pl[k]), [], 'only in English');
});

test('every key used in the code is defined', () => {
  assert.ok(used.size > 50);
  const missing = [...used].filter((k) => !DICT.en[k] || !DICT.pl[k]);
  assert.deepEqual(missing, []);
});

test('placeholders match between languages', () => {
  const vars = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
  for (const k of Object.keys(DICT.en)) assert.equal(vars(DICT.pl[k] ?? ''), vars(DICT.en[k]), k);
});

for (const id of COURSE_IDS) {
  test(`${id}: course overrides only replace existing keys`, async () => {
    const c = await loadCourse(id);
    for (const [l, strings] of Object.entries(c.ui ?? {})) {
      for (const k of Object.keys(strings)) assert.ok(DICT.en[k], `${id} ${l}: unknown key ${k}`);
    }
  });
}

test('the Polish-only course never shows French in Polish text', async () => {
  const it = await loadCourse('it');
  const words = /francu|French/i;
  for (const k of Object.keys(DICT.pl)) {
    if (!words.test(DICT.pl[k])) continue;
    assert.ok(it.ui.pl[k], `Italian course needs a Polish override for "${k}": ${DICT.pl[k]}`);
  }
});
