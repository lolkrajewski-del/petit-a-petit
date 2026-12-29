// Short ways to write the practice exams (data/<course>/papers.js).
//
// Texts for the learner: ['English', 'Polski'], or 'Polski' alone in a course without English.
const both = (x) => (Array.isArray(x) ? { en: x[0], pl: x[1] } : { pl: x });

/** French puts a space before ? ! : ; and inside « »: one that never breaks the line there. */
const tidy = (x) =>
  typeof x === 'string'
    ? x.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
    : Array.isArray(x)
      ? x.map(tidy)
      : x && typeof x === 'object'
        ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, tidy(v)]))
        : x;

/**
 * A question with a choice of answers. The first option is right; they are mixed on screen (letters and
 * true / false keep their order). `at`: the words of the text or recording that give the answer.
 */
export const q = (ask, options, at) => tidy({ ask, options, at });

/** Something to hear. Script: a line for each turn, "A: Bonjour !". `plays`: how often, twice as a rule. */
export const hear = (intro, script, questions, { plays = 2 } = {}) => tidy({ intro: both(intro), script, questions, plays });

/** Something to read. */
export const read = (intro, title, text, questions) => tidy({ intro: both(intro), title, text, questions });

/** A text with gaps to fill by choosing: "la {porta|portone|porto#why}", the right one first. */
export const gaps = (intro, title, text) => tidy({ intro: both(intro), title, gaps: text });

/** Something to write. `docs`: texts to work from, [{ title, text }]. */
export const write = (task, min, help, points, model, docs) => tidy({ task, min, help: both(help), points: points.map(both), model, docs });

/** Speaking: answering questions, acting a situation out with the examiner, or talking on one's own. */
export const interview = (turns, points, model) => tidy({ kind: 'interview', turns, points: points.map(both), model });
export const roleplay = (task, help, turns, points, model) => tidy({ kind: 'roleplay', task, help: both(help), turns, points: points.map(both), model });
export const talk = (task, { prep = 0, seconds }, help, points, model, docs) => tidy({ kind: 'talk', task, prep, seconds, help: both(help), points: points.map(both), model, docs });
