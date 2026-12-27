// Practice exams: one for each level, built like the real certificate (DELF / DALF, CILS). They decide
// whether a level counts as reached: knowing its words and grammar is not yet being able to sit the exam.
//
// A course that has them brings `exam` (data/<course>/exam.js: what each level's exam is made of) and
// `loadPapers()` (data/<course>/papers.js: the papers, fetched only when an exam is opened).
import { COURSE } from './content.js';
import { getState, save } from './store.js';

/**
 * What every part must reach. The real exams ask for less (DELF: 50 of 100 in all, and 5 of 25 in each
 * part; CILS: 11 of 20 in each), so there is room for a bad day and for marking oneself too kindly.
 */
export const PASS_AT = 0.6;

/** A paper seen in the last days is remembered, not understood: until then a part of it is only practice. */
export const FRESH_DAYS = 14;
const FRESH = FRESH_DAYS * 86_400_000;

/** What the level's exam is made of, or null in a course without practice exams. */
export const examInfo = (level) => COURSE.exam?.[level] ?? null;
export const hasExams = () => !!COURSE.exam;

let papers = null; // { course, list } once loaded
/** The papers of a level, in order. */
export async function loadPapers(level) {
  if (papers?.course !== COURSE.id) papers = { course: COURSE.id, list: (await COURSE.loadPapers()).PAPERS };
  return papers.list.filter((p) => p.level === level);
}

/** What was done for one part of a level's exam: { best, passed, tries: [{ paper, at, score, counts }] } */
const record = (level, skill) => getState().exams?.[level]?.[skill] ?? { best: null, passed: null, tries: [] };

/** From when on this part of this paper counts again (a time in the past, or 0: it counts now). */
export function countsFrom(level, paper, skill) {
  const last = record(level, skill).tries.findLast((x) => x.paper === paper);
  return last ? last.at + FRESH : 0;
}

/** The paper to sit next: one never seen, or else the one seen longest ago. */
export function nextPaper(list, level, skill) {
  const lastSeen = (p) => record(level, skill).tries.findLast((x) => x.paper === p.id)?.at ?? 0;
  return list.toSorted((a, b) => lastSeen(a) - lastSeen(b))[0];
}

/** Save the result of a part. Returns { score, passed, counts, first }: first = passed for the first time. */
export function recordPart(level, skill, paper, score, now = Date.now()) {
  const st = getState();
  const counts = countsFrom(level, paper, skill) <= now;
  const rec = record(level, skill);
  const passed = score >= PASS_AT;
  const first = passed && counts && !rec.passed;
  const tries = [...rec.tries, { paper, at: now, score, counts }].slice(-20);
  ((st.exams ??= {})[level] ??= {})[skill] = {
    best: counts ? Math.max(rec.best ?? 0, score) : rec.best,
    passed: first ? now : rec.passed,
    tries,
  };
  save(true);
  return { score, passed, counts, first };
}

/** How far the learner is with a level's exam: each part, how many are passed, and whether all are. */
export function examProgress(level) {
  const info = examInfo(level);
  if (!info) return null;
  const parts = info.parts.map((p) => ({ ...p, ...record(level, p.skill) }));
  const passed = parts.filter((p) => p.passed).length;
  return { level, name: info.name, parts, passed, total: parts.length, done: passed === parts.length };
}

// ---- Marking ----

/** Share of right answers. answers: the index chosen for each question, null when left open. */
export const markChoices = (questions, answers) => questions.filter((q, i) => answers[i] === q.answer).length / questions.length;

export const countWords = (text) => text.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)?.length ?? 0;

/** How well the length fits: 1 from 90% of what is asked for, less below. */
export const lengthMark = (n, min) => Math.min(1, n / (min * 0.9));

/**
 * The mark of a written or spoken answer. Half of it is for doing what the task asks (each point, and the
 * length), half for the language. points, criteria: 0, 0.5 or 1 each. An answer much too short can't pass.
 */
export function markAnswer({ points, criteria, length }) {
  const mean = (list) => (list.length ? list.reduce((a, b) => a + b, 0) / list.length : 1);
  const score = 0.4 * mean(points) + 0.1 * length + 0.5 * mean(criteria);
  return length < 0.6 ? Math.min(score, PASS_AT - 0.1) : score;
}

// ---- Texts of the papers ----

/** "A: Bonjour !\nB: …" as lines with the number of the speaker (0 when there is only one). */
export function scriptLines(script) {
  const names = [];
  return script
    .trim()
    .split('\n')
    .map((line) => {
      const [, name, text] = line.trim().match(/^(?:([A-Z]): )?(.+)$/);
      if (name && !names.includes(name)) names.push(name);
      return { speaker: name ? names.indexOf(name) : 0, name: name ?? null, text };
    });
}

/** A text with gaps, "porta {la|il|lo#why}": its pieces, and a question for each gap. */
export function gapText(text) {
  const questions = [];
  const pieces = text.trim().split(/(\{[^{}]+\})/).map((piece) => {
    if (!piece.startsWith('{')) return piece;
    const [options, why] = piece.slice(1, -1).split('#');
    const list = options.split('|');
    questions.push({ options: list, right: list[0], why: why ?? null });
    return questions.length; // its number
  });
  return { pieces, questions };
}
