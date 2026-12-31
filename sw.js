// Offline support: serve files from the cache, without asking the server again. The deploy
// replaces 'v1' with the commit id, so every release installs a new worker with a fresh, complete
// cache, and the files within one version never change. Leave it as 'v1' here.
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
  'css/fonts/display-latin.woff2',
  'css/fonts/display-latin-ext.woff2',
  'css/fonts/display-greek.woff2',
  'css/fonts/text-latin.woff2',
  'css/fonts/text-latin-ext.woff2',
  'css/fonts/text-greek.woff2',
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
  'js/exam-grid.js',
  'js/exam.js',
  'js/exercises.js',
  'js/explain.js',
  'js/fsrs.js',
  'js/i18n.js',
  'js/icons.js',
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
  'js/views/exam.js',
  'js/views/explain.js',
  'js/views/extra.js',
  'js/views/grammar.js',
  'js/views/home.js',
  'js/views/known.js',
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
  'data/kit.js',
  'data/science.js',
  'data/exam-kit.js',
  ...['index', 'vocab', 'grammar', 'sounds', 'stories', 'b2', 'c1', 'verbs', 'numbers'].flatMap((f) => [`data/fr/${f}.js`, `data/it/${f}.js`, `data/es/${f}.js`, `data/el/${f}.js`, `data/pl/${f}.js`]),
  ...['readings', 'extra', 'beyond', 'explain', 'exam', 'words', 'words-a', 'words-b1', 'words-c', 'grammar-more', 'papers', 'papers-a', 'papers-b1', 'papers-b2', 'papers-c1'].map((f) => `data/fr/${f}.js`),
  ...['extra', 'beyond', 'explain', 'explain-a', 'explain-b', 'explain-c', 'explain-sets', 'explain-more', 'exam', 'words', 'words-a', 'words-b1', 'words-c', 'grammar-more', 'papers', 'papers-a', 'papers-b1', 'papers-b2', 'papers-c1'].map((f) => `data/it/${f}.js`),
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        Promise.allSettled(
          CORE.map(async (url) => {
            // cache: 'reload' skips the browser's HTTP cache and ?v=… the server's, which could both still
            // hold the previous version's files.
            const res = await fetch(`${url}?v=${VERSION}`, { cache: 'reload' });
            if (res.ok) await cache.put(url, res);
          }),
        ),
      )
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
      if (cached) return cached;
      // Not cached (the install missed it, or it isn't in CORE): fetch it and keep it.
      // 'no-cache' because the HTTP cache could still hold the previous version's file.
      const res = await fetch(req.mode === 'navigate' ? req.url : req, { cache: 'no-cache' });
      // The app's page is kept without its ?course=…; any other file opened in a tab, as itself.
      const page = new URL(req.url).pathname === new URL('./', location).pathname;
      if (res.ok) event.waitUntil(cache.put(page ? './' : req.url, res.clone()));
      return res;
    }),
  );
});
