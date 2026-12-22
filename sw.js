// Offline support: serve files from the cache at once and refresh them in the
// background (stale-while-revalidate). The deploy replaces 'v1' with the commit id,
// so every release gets a new cache. Leave it as 'v1' here.
const VERSION = 'v1';
const CACHE = `petit-a-petit-${VERSION}`;

const CORE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'manifest-it.webmanifest',
  'manifest-es.webmanifest',
  'manifest-el.webmanifest',
  'manifest-pl.webmanifest',
  'css/style.css',
  'icons/icon.svg',
  'icons/fr-180.png',
  'icons/fr-192.png',
  'icons/it-180.png',
  'icons/it-192.png',
  'icons/es-180.png',
  'icons/es-192.png',
  'icons/el-180.png',
  'icons/el-192.png',
  'icons/pl-180.png',
  'icons/pl-192.png',
  'js/app.js',
  'js/check.js',
  'js/content.js',
  'js/course.js',
  'js/exercises.js',
  'js/fsrs.js',
  'js/i18n.js',
  'js/levels.js',
  'js/numbers.js',
  'js/parse.js',
  'js/placement.js',
  'js/quiz.js',
  'js/router.js',
  'js/speech.js',
  'js/srs.js',
  'js/store.js',
  'js/theme.js',
  'js/ui.js',
  'js/views/course.js',
  'js/views/grammar.js',
  'js/views/home.js',
  'js/views/levels.js',
  'js/views/numbers.js',
  'js/views/placement.js',
  'js/views/practice.js',
  'js/views/read.js',
  'js/views/science.js',
  'js/views/session.js',
  'js/views/settings.js',
  'js/views/shadow.js',
  'js/views/sounds.js',
  'js/views/stats.js',
  'js/views/verbs.js',
  'data/science.js',
  ...['index', 'vocab', 'grammar', 'sounds', 'stories', 'verbs', 'numbers'].flatMap((f) => [`data/fr/${f}.js`, `data/it/${f}.js`, `data/es/${f}.js`, `data/el/${f}.js`, `data/pl/${f}.js`]),
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      // cache: 'reload' skips the browser's HTTP cache, which could still hold the previous version's files.
      .then((cache) => Promise.allSettled(CORE.map((url) => cache.add(new Request(url, { cache: 'reload' })))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('petit-a-petit-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      // ?course=… start URLs share the cached page.
      const cached = await cache.match(req, { ignoreSearch: req.mode === 'navigate' });
      // Revalidate with the server (a cheap 304 when nothing changed) instead of trusting the HTTP cache.
      const fresh = fetch(req.mode === 'navigate' ? new Request(req.url, { cache: 'no-cache' }) : new Request(req, { cache: 'no-cache' }))
        .then((res) => {
          if (res.ok) cache.put(req.mode === 'navigate' ? './' : req, res.clone());
          return res;
        })
        .catch(() => cached);
      if (cached) {
        event.waitUntil(fresh);
        return cached;
      }
      return fresh;
    }),
  );
});
