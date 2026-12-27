// Local persistence. Everything stays on the device (localStorage); use Settings → Backup
// to move progress between devices.
import { dayStart } from './fsrs.js';

// Each course keeps its own progress under its own key.
let KEY = 'petit-a-petit.v1';
let courseDefaults = {};

export const DEFAULT_SETTINGS = {
  uiLang: 'en', // en | pl
  transLang: 'both', // pl | en | both
  newPerDay: 10,
  retention: 0.9,
  voice: 'auto', // auto | vary | <voice name>
  rate: 0.9,
  autoplay: true,
  speaking: true,
  quick: false, // no typing: say answers aloud or choose them, and move on by itself after right ones
  theme: 'auto', // auto | light | dark
  onboarded: false,
};

function defaults() {
  return {
    v: 1,
    created: Date.now(),
    settings: { ...DEFAULT_SETTINGS, ...courseDefaults },
    cards: {}, // id -> FSRS card
    days: {}, // 'YYYY-MM-DD' -> daily stats
    log: [], // [timestamp, id, rating, stateBefore] (capped)
    lessons: {}, // grammar lesson id -> { done, at, score }
    sounds: {}, // sound lesson id -> { n, ok }
    numbers: {}, // level -> { n, ok }
    stories: {}, // story id -> { read, at, score }
    extra: {}, // set of additional exercises -> { at, score }
    priority: [], // vocab ids to introduce first
    placement: null, // last placement test: { at, unit, uid, asked, correct } (unit: its number, uid: its id)
    units: null, // ids of the course's units when it was last opened, to notice new ones
    levels: {}, // CEFR level id -> when it was reached (and celebrated)
    exams: {}, // CEFR level id -> part of the exam -> { best, passed, tries: [{ paper, at, score, counts }] }
  };
}

let state = defaults();

export function load(course) {
  if (course) {
    KEY = course.storageKey;
    courseDefaults = course.defaults ?? {};
  }
  state = defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      const d = defaults();
      state = { ...d, ...saved, settings: { ...d.settings, ...(saved.settings || {}) } };
    }
  } catch (e) {
    console.error('Could not load saved progress', e);
  }
  return state;
}

export function getState() {
  return state;
}

export function settings() {
  return state.settings;
}

let saveTimer = null; // set while something waits to be written
function write() {
  clearTimeout(saveTimer);
  saveTimer = null;
  try {
    if (state.log.length > 20000) state.log = state.log.slice(-15000);
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Could not save progress', e);
  }
}

export function save(immediate = false) {
  if (immediate) return write();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(write, 150);
}

/** Write what is still waiting: the page is about to be closed, reloaded or put to sleep. */
export function flush() {
  if (saveTimer !== null) write();
}

/**
 * Another window of the app saved this course: take its progress over, or the next answer here would
 * write the old one back. Returns whether anything changed. An answer still waiting here wins.
 */
export function syncFrom(key) {
  if (key !== KEY || saveTimer !== null) return false;
  load();
  return true;
}

export function updateSettings(patch) {
  Object.assign(state.settings, patch);
  save(true);
}

export function dayKey(ts = Date.now()) {
  const d = new Date(dayStart(ts));
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const emptyDay = () => ({ rev: 0, ok: 0, newc: 0, ms: 0, revR: 0, okR: 0 });

export function day(key = dayKey()) {
  return state.days[key] ?? emptyDay();
}

export function bumpDay(patch, key = dayKey()) {
  const d = (state.days[key] ??= emptyDay());
  for (const [k, v] of Object.entries(patch)) d[k] = (d[k] ?? 0) + v;
}

/** Consecutive study days ending today (or yesterday, if today isn't done yet). */
export function streak(now = Date.now()) {
  let n = 0;
  let t = dayStart(now) + 43_200_000; // the middle of the day, so a clock change can't skip one
  const active = (ts) => (state.days[dayKey(ts)]?.rev ?? 0) > 0;
  if (!active(t)) t -= 86_400_000;
  while (active(t)) {
    n++;
    t -= 86_400_000;
  }
  return n;
}

export function exportData() {
  return JSON.stringify({ app: 'petit-a-petit', key: KEY, exported: new Date().toISOString(), state }, null, 1);
}

export function importData(json) {
  const parsed = JSON.parse(json);
  const incoming = parsed.state ?? parsed;
  if (!incoming || typeof incoming !== 'object' || !incoming.cards) throw new Error('Not a backup file');
  if (parsed.key && parsed.key !== KEY) throw new Error('This backup belongs to another course');
  const d = defaults();
  state = { ...d, ...incoming, settings: { ...d.settings, ...(incoming.settings || {}) } };
  save(true);
}

export function resetAll() {
  const keep = { uiLang: state.settings.uiLang, transLang: state.settings.transLang };
  state = defaults();
  Object.assign(state.settings, keep);
  save(true);
}
