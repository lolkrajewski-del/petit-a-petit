// App shell: hash router, bottom navigation, theme, offline support.
import { settings, flush, syncFrom } from './store.js';
import { COURSES, chosenCourseId, activateCourse, switchCourse } from './course.js';
import { t, lang } from './i18n.js';
import { COURSE } from './content.js';
import { h, clear, toast } from './ui.js';
import { icon } from './icons.js';
import { setKeyHandler } from './router.js';
import { stopSpeaking, stopListening } from './speech.js';
import { applyTheme, tintBrowser } from './theme.js';
import { renderHome } from './views/home.js';
import { renderSession } from './views/session.js';
import { renderCourse, renderUnit } from './views/course.js';
import { renderKnown } from './views/known.js';
import { renderGrammarList, renderLesson, renderLessonPractice } from './views/grammar.js';
import { renderVerbs, renderVerb, renderVerbPractice } from './views/verbs.js';
import { renderPractice } from './views/practice.js';
import { renderPlacement, renderStepBack } from './views/placement.js';
import { renderSounds, renderSound } from './views/sounds.js';
import { renderNumbers, renderNumberDrill } from './views/numbers.js';
import { renderStories, renderStory } from './views/read.js';
import { renderExtra, renderBeyond, renderGuide, renderSetPractice } from './views/extra.js';
import { renderExams, renderExam, renderExamPart } from './views/exam.js';
import { renderShadow } from './views/shadow.js';
import { renderStats } from './views/stats.js';
import { renderSettings } from './views/settings.js';
import { renderScience } from './views/science.js';

// [pattern, render(root, params), nav tab, focus mode (hide navigation)]
const ROUTES = [
  [/^\/?$/, (r) => renderHome(r), 'today'],
  [/^\/session(?:\/(\d+))?$/, (r, [extra]) => renderSession(r, { extra }), 'today', true],
  [/^\/course$/, (r) => renderCourse(r), 'course'],
  [/^\/unit\/([\w-]+)$/, (r, [id]) => renderUnit(r, { id }), 'course'],
  [/^\/known(?:\/([\w-]+))?$/, (r, [id]) => renderKnown(r, { id }), 'course', true],
  [/^\/grammar$/, (r) => renderGrammarList(r), 'course'],
  [/^\/grammar\/([\w-]+)$/, (r, [id]) => renderLesson(r, { id }), 'course'],
  [/^\/lesson-practice\/([\w-]+)$/, (r, [id]) => renderLessonPractice(r, { id }), 'course', true],
  [/^\/verbs$/, (r) => renderVerbs(r), 'course'],
  [/^\/verbs\/([\w-]+)$/, (r, [id]) => renderVerb(r, { id }), 'course'],
  [/^\/verb-practice\/([\w-]+)\/(\w+)$/, (r, [id, tense]) => renderVerbPractice(r, { id, tense }), 'course', true],
  [/^\/placement$/, (r) => renderPlacement(r), 'today', true],
  [/^\/placement\/back$/, (r) => renderStepBack(r), 'today'],
  [/^\/practice$/, (r) => renderPractice(r), 'practice'],
  [/^\/sounds$/, (r) => renderSounds(r), 'practice'],
  [/^\/sounds\/([\w-]+)$/, (r, [id]) => renderSound(r, { id }), 'practice'],
  [/^\/numbers$/, (r) => renderNumbers(r), 'practice'],
  [/^\/numbers\/(\w+)$/, (r, [level]) => renderNumberDrill(r, { level }), 'practice', true],
  [/^\/read$/, (r) => renderStories(r), 'practice'],
  [/^\/read\/([\w-]+)$/, (r, [id]) => renderStory(r, { id }), 'practice'],
  [/^\/extra$/, (r) => renderExtra(r), 'practice'],
  [/^\/extra\/([\w-]+)$/, (r, [id]) => renderSetPractice(r, { id }), 'practice', true],
  [/^\/beyond$/, (r) => renderBeyond(r), 'practice'],
  [/^\/beyond\/([\w-]+)$/, (r, [id]) => renderGuide(r, { id }), 'practice'],
  [/^\/exam$/, (r) => renderExams(r), 'practice'],
  [/^\/exam\/(\w+)$/, (r, [level]) => renderExam(r, { level }), 'practice'],
  [/^\/exam\/(\w+)\/(\w+)$/, (r, [level, skill]) => renderExamPart(r, { level, skill }), 'practice', true],
  [/^\/shadow$/, (r) => renderShadow(r), 'practice'],
  [/^\/progress$/, (r) => renderStats(r), 'progress'],
  [/^\/settings$/, (r) => renderSettings(r), 'settings'],
  [/^\/science$/, (r) => renderScience(r), 'settings'],
];

const NAV = [
  ['today', '#/', 'home', 'nav.today'],
  ['course', '#/course', 'book', 'nav.course'],
  ['practice', '#/practice', 'practice', 'nav.practice'],
  ['progress', '#/progress', 'chart', 'nav.progress'],
  ['settings', '#/settings', 'settings', 'nav.settings'],
];

let updateWaiting = false; // set when a new version of the app has been installed
const main = document.getElementById('app');
const nav = document.getElementById('nav');

function drawNav(active) {
  clear(nav).append(
    h('div', { class: 'nav-brand' }, COURSE.app), // wide screens only
    ...NAV.map(([id, href, glyph, key]) =>
      h('a', { href, class: id === active ? 'on' : '', 'aria-current': id === active ? 'page' : null }, icon(glyph), h('span', {}, t(key))),
    ),
  );
}

// Going back to a list returns to the place it was left at; any other screen opens at the top.
const scrolls = new Map(); // path -> how far down it was when left
const openedFrom = new Map(); // path -> the screen that led to it
let current = null; // { path, focus }
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

function placeFor(path, focus) {
  const from = current;
  current = { path, focus: !!focus };
  if (!from || from.path === path) return 0;
  scrolls.set(from.path, window.scrollY);
  const back = !from.focus && openedFrom.get(from.path) === path;
  if (back) openedFrom.delete(from.path);
  else if (!from.focus) openedFrom.set(path, from.path);
  return back ? scrolls.get(path) ?? 0 : 0;
}

function route() {
  stopSpeaking();
  stopListening();
  setKeyHandler(null);
  const path = decodeURIComponent(location.hash.replace(/^#/, '')) || '/';
  const match = ROUTES.map(([re, render, tab, focus]) => ({ m: path.match(re), render, tab, focus })).find((x) => x.m);
  const { m, render, tab, focus } = match ?? { m: [], render: renderHome, tab: 'today' };
  const onboarding = !settings().onboarded;
  if (updateWaiting && !focus) return location.reload(); // a new version is ready: load it between screens
  const top = placeFor(path, focus); // before the old screen goes away
  document.body.classList.toggle('focus-mode', !!focus || onboarding);
  main.className = 'view';
  drawNav(tab);
  try {
    render(main, m.slice(1));
  } catch (e) {
    console.error(e);
    clear(main).append(h('div', { class: 'card' }, h('h2', {}, 'Oups !'), h('p', {}, String(e.message)), h('a', { class: 'btn', href: '#/' }, 'OK')));
  }
  window.scrollTo(0, top);
  tintBrowser();
  main.focus({ preventScroll: true });
}

/** First visit: choose the language to learn (shown in Polish and English). */
function renderCoursePicker() {
  applyTheme();
  // index.html names the French app: added to the home screen from here, the icon would always open French.
  document.querySelector('link[rel="manifest"]')?.remove();
  document.body.classList.add('focus-mode');
  clear(main).append(
    h(
      'div',
      { class: 'onboarding picker' },
      h('h1', { style: '--n:6' }, 'Cześć! Hi!'),
      h('p', { class: 'lead' }, 'Jakiego języka chcesz się uczyć?', h('br'), h('small', {}, 'Which language do you want to learn?')),
      h(
        'div',
        { class: 'course-list' },
        COURSES.map((c) =>
          h(
            'button',
            { class: 'course-btn', type: 'button', 'data-course': c.id, onclick: () => switchCourse(c.id) },
            h('b', {}, c.native),
            h('small', {}, c.for.pl, h('br'), c.for.en),
          ),
        ),
      ),
    ),
  );
}

async function start() {
  const id = chosenCourseId();
  if (!id) return renderCoursePicker();
  await activateCourse(id);
  document.documentElement.lang = lang();
  applyTheme();
  window.addEventListener('hashchange', route);
  // The same course open in two windows (the installed app and a browser tab): keep them in step.
  let behind = false; // the screen shows figures from before that
  window.addEventListener('storage', (e) => (behind = syncFrom(e.key) || behind));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || !behind) return;
    behind = false;
    if (NAV.some(([, href]) => href === `#${current.path}`)) route(); // not a text or a drill: that would start over
  });
  window.addEventListener('app:relabel', () => drawNav('settings'));
  window.addEventListener('app:novoice', () => toast(`🔇 ${t('snd.noVoice')}`, 9000));
  route();
}

const started = start().catch((e) => {
  console.error(e);
  main.textContent = `Error: ${e.message}`;
});

// The last answer may still be waiting to be written when the app is closed, reloaded or swiped away.
window.addEventListener('pagehide', flush);
document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && flush());

// Ask the browser not to evict our data (helps on Safari / iOS).
navigator.storage?.persist?.().catch(() => {});

// Offline support. Skipped on localhost so development always loads fresh files.
if ('serviceWorker' in navigator && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) {
  // Installing downloads every course: let the first screen load before that.
  started
    .then(() => navigator.serviceWorker.register('./sw.js'))
    .then((reg) => {
      // An app on the home screen can stay open for days: look for a new version whenever it comes back.
      document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && reg.update().catch(() => {}));
    })
    .catch((e) => console.warn('Service worker not registered', e));
  // A new version has taken over, but this page still runs the old code. Reload now, or, in the middle
  // of a session or drill, as soon as the learner leaves it.
  let hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) {
      hadController = true; // the first install took over: this page is already current
      return;
    }
    if (updateWaiting) return;
    updateWaiting = true;
    if (!document.body.classList.contains('focus-mode')) location.reload();
  });
}
