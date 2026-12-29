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
  assert.deepEqual(preloaded.toSorted(), CORE.filter((f) => /^js\/|^data\/[^/]+\.js$/.test(f) && f !== 'data/exam-kit.js').toSorted());
  const [courses, files, fr, it] = [...html.matchAll(/\[('[\w-]+'(?:, '[\w-]+')+)\]/g)].map((m) => m[1].replaceAll("'", '').split(', '));
  // The exam papers are only fetched when an exam is opened: they would slow the start down.
  const expected = CORE.filter((f) => /^data\/\w+\//.test(f) && !f.includes('/papers')).toSorted();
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

test('a file opened in a tab is never kept as the page of the app', async () => {
  const origin = 'https://example.test';
  const listeners = {};
  const kept = [];
  const caches = { open: async () => ({ match: async () => undefined, put: async (key) => kept.push(key) }) };
  const scope = { addEventListener: (type, fn) => (listeners[type] = fn) };
  new Function('self', 'caches', 'fetch', 'location', sw)(scope, caches, async () => new Response('x'), new URL(`${origin}/app/sw.js`));
  const open = async (url, mode) => {
    let response;
    listeners.fetch({ request: { method: 'GET', url: origin + url, mode }, respondWith: (p) => (response = p), waitUntil: () => {} });
    await response;
    return kept.pop();
  };
  assert.equal(await open('/app/?course=it', 'navigate'), './');
  assert.equal(await open('/app/icons/fr-512.png', 'navigate'), `${origin}/app/icons/fr-512.png`);
  assert.equal(await open('/app/icons/fr-512.png', 'no-cors'), `${origin}/app/icons/fr-512.png`);
});
