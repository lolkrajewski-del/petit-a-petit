// Courses: which language is being learned. Each course has its own content, voice,
// answer rules and saved progress; switching course reloads the app.
import { initContent } from './content.js';
import { setArticleRules } from './check.js';
import { setVoiceLanguage } from './speech.js';
import { setCourseText } from './i18n.js';
import { load } from './store.js';
import { syncWithCourse } from './placement.js';

const COURSE_KEY = 'petit-a-petit.course';

export const COURSES = [
  {
    id: 'fr',
    flag: '🇫🇷',
    native: 'Français',
    name: { en: 'French', pl: 'Francuski' },
    for: { en: 'for speakers of Polish and English', pl: 'dla osób mówiących po polsku i angielsku' },
    load: () => import('../data/fr/index.js'),
  },
  {
    id: 'it',
    flag: '🇮🇹',
    native: 'Italiano',
    name: { en: 'Italian', pl: 'Włoski' },
    for: { en: 'for speakers of Polish (everything in Polish)', pl: 'dla osób mówiących po polsku (wszystko po polsku)' },
    load: () => import('../data/it/index.js'),
  },
  {
    id: 'es',
    flag: '🇪🇸',
    native: 'Español',
    name: { en: 'Spanish', pl: 'Hiszpański' },
    for: { en: 'for speakers of Polish and English', pl: 'dla osób mówiących po polsku i angielsku' },
    load: () => import('../data/es/index.js'),
  },
  {
    id: 'el',
    flag: '🇬🇷',
    native: 'Ελληνικά',
    name: { en: 'Greek', pl: 'Grecki' },
    for: { en: 'for speakers of Polish and English', pl: 'dla osób mówiących po polsku i angielsku' },
    load: () => import('../data/el/index.js'),
  },
  {
    id: 'pl',
    flag: '🇵🇱',
    native: 'Polski',
    name: { en: 'Polish', pl: 'Polski' },
    for: { en: 'for speakers of Greek and English', pl: 'dla osób mówiących po grecku i angielsku' },
    load: () => import('../data/pl/index.js'),
  },
];

const known = (id) => COURSES.some((c) => c.id === id);

// Every home-screen icon starts at its own ?course=…, whatever was chosen since. So a course chosen in
// Settings is also remembered for the icon (or link) the app was opened from, and that one opens it from then on.
const fromUrl = () => new URLSearchParams(location.search).get('course');
const iconKey = (icon) => `${COURSE_KEY}.${icon}`;

/** The course to open: the one chosen for this ?course=… icon, or its own, or else the last one used. */
export function chosenCourseId() {
  const icon = fromUrl();
  if (known(icon)) {
    const chosen = localStorage.getItem(iconKey(icon));
    const id = known(chosen) ? chosen : icon;
    localStorage.setItem(COURSE_KEY, id);
    return id;
  }
  const saved = localStorage.getItem(COURSE_KEY);
  if (known(saved)) return saved;
  return null;
}

export function switchCourse(id) {
  if (!known(id)) return;
  localStorage.setItem(COURSE_KEY, id);
  const icon = known(fromUrl()) ? fromUrl() : null;
  if (icon) localStorage.setItem(iconKey(icon), id);
  // ?course=… stays: it says which icon this is, should the learner switch again.
  history.replaceState(null, '', `${location.pathname}${icon ? `?course=${icon}` : ''}#/`);
  location.reload();
}

/** Load a course and point every module at it. Call before rendering anything. */
export async function activateCourse(id) {
  const course = (await COURSES.find((c) => c.id === id).load()).default;
  setArticleRules(course.articles);
  setVoiceLanguage(course.voiceRe, course.bcp47);
  initContent(course);
  setCourseText(course);
  load(course);
  syncWithCourse();
  document.title = course.app;
  document.documentElement.dataset.course = id; // the colour of its icon, for the main panels
  document.querySelector('link[rel="manifest"]')?.setAttribute('href', course.manifest);
  document.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute('content', course.app);
  document.querySelector('link[rel="apple-touch-icon"]')?.setAttribute('href', course.touchIcon);
  return course;
}
