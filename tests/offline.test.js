// The service worker must cache every file the app needs to start offline.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const sw = readFileSync(new URL('sw.js', root), 'utf8');
const coreSrc = sw.slice(sw.indexOf('const CORE'), sw.indexOf('];', sw.indexOf('const CORE')) + 2);
const CORE = new Function(`${coreSrc}; return CORE;`)();

test('every cached file exists', () => {
  for (const f of CORE) if (f !== './') assert.ok(existsSync(new URL(f, root)), f);
});

test('every module and course file is cached', () => {
  const expected = [
    ...readdirSync(new URL('js/', root)).filter((f) => f.endsWith('.js')).map((f) => `js/${f}`),
    ...readdirSync(new URL('js/views/', root)).map((f) => `js/views/${f}`),
    ...readdirSync(new URL('data/', root), { withFileTypes: true }).flatMap((d) =>
      d.isDirectory() ? readdirSync(new URL(`data/${d.name}/`, root)).map((f) => `data/${d.name}/${f}`) : [`data/${d.name}`],
    ),
  ];
  assert.deepEqual(expected.filter((f) => !CORE.includes(f)), []);
});

test('the page preloads every module, and the course files', () => {
  const html = readFileSync(new URL('index.html', root), 'utf8');
  const preloaded = [...html.matchAll(/rel="modulepreload" href="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(preloaded.toSorted(), CORE.filter((f) => /^js\/|^data\/[^/]+\.js$/.test(f)).toSorted());
  const [courses, files, fr, it] = [...html.matchAll(/\[('[\w-]+'(?:, '[\w-]+')+)\]/g)].map((m) => m[1].replaceAll("'", '').split(', '));
  const expected = CORE.filter((f) => /^data\/\w+\//.test(f)).toSorted();
  const more = { fr, it };
  assert.deepEqual(courses.flatMap((c) => [...files, ...(more[c] ?? [])].map((f) => `data/${c}/${f}.js`)).toSorted(), expected);
});

test('manifests point at existing icons and start in their course', () => {
  for (const [file, id] of [['manifest.webmanifest', 'fr'], ['manifest-it.webmanifest', 'it'], ['manifest-es.webmanifest', 'es'], ['manifest-el.webmanifest', 'el'], ['manifest-pl.webmanifest', 'pl']]) {
    const m = JSON.parse(readFileSync(new URL(file, root), 'utf8'));
    assert.equal(m.start_url, `./?course=${id}`);
    for (const icon of m.icons) assert.ok(existsSync(new URL(icon.src, root)), icon.src);
  }
});

test('the deploy copies every cached file and can stamp the cache version', () => {
  const workflow = readFileSync(new URL('.github/workflows/pages.yml', root), 'utf8');
  const copied = workflow.match(/cp -r ([^\n]+) _site\//)[1].split(/\s+/);
  for (const f of CORE) if (f !== './') assert.ok(copied.includes(f.split('/')[0]), `${f} is not copied by the deploy`);
  // The deploy replaces exactly this line with the commit id.
  assert.match(sw, /^const VERSION = 'v1';$/m);
});
