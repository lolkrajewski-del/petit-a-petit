// Longer explanations. After an answer they stay closed behind "Explain more", and open over the exercise,
// so that it is still there afterwards; under a grammar lesson and on a verb's page they are part of the page. A course says what goes in them (data/<id>/explain.js),
// as a list of blocks; this file draws the blocks.
//
//   { type: 'text', title, text }
//   { type: 'steps', items: [text] }                       how to get to the right answer
//   { type: 'errors', items: [{ no, yes, why }] }          what often goes wrong
//   { type: 'examples', items: [{ text, meaning }] }
//   { type: 'forms', rows: [{ person, form, say, mark }] } mark: 'right' | 'yours'
//   { type: 'options', items: [{ text, note, mark }] }     words or answers side by side
//   { type: 'html', html }                                 part of a lesson, as it is there
// Every block may have a title. Texts are strings or { en, pl }, with *French to hear*, _italics_ and <b>bold</b>.
import { h, speakBtn, wireSayables, readOver } from '../ui.js';
import { t, tr } from '../i18n.js';
import { COURSE, LANG, LESSONS, findSet } from '../content.js';
import { compare } from '../explain.js';

// Endings, stems and sums (*-er*, *parl-*, *de + le*) are shown like the rest but not read aloud.
const speakable = (s) => /\p{L}/u.test(s) && !/(^|\s)-|-($|[\s,;])|[+=→]/.test(s);

/** A text with its markup, as nodes. */
export function rich(text) {
  return tr(text)
    .split(/(\*[^*]+\*|_[^_]+_|<b>.*?<\/b>)/)
    .filter(Boolean)
    .map((part) => {
      if (/^\*.+\*$/.test(part)) {
        const s = part.slice(1, -1);
        if (!speakable(s)) return h('b', { class: s.length < 14 ? 'bit' : null, lang: LANG }, s);
        // "tu es parti(e)": the brackets are for the eye only.
        return h('b', { class: 'say quiet', lang: LANG, 'data-say': s.includes('(') ? s.replace(/\(.*?\)/g, '') : null }, s);
      }
      if (/^_.+_$/.test(part)) return h('i', {}, part.slice(1, -1));
      if (part.startsWith('<b>')) return h('b', {}, part.slice(3, -4));
      return part;
    });
}

/** A short reason with its markup, ready to be tapped. */
export function reason(text) {
  const el = h('p', { class: 'note' }, rich(text));
  wireSayables(el);
  return el;
}

const pieces = (list, cls) => list.map((p) => (p.off ? h('mark', { class: cls }, p.text) : p.text));

const DRAW = {
  text: (b) => h('p', {}, rich(b.text)),
  steps: (b) => h('ol', { class: 'steps' }, b.items.map((x, i) => h('li', { style: `--i:${i}` }, h('span', {}, rich(x))))),
  errors: (b) =>
    b.items.map((x) =>
      h(
        'div',
        { class: 'slip' },
        h('s', { lang: LANG }, x.no),
        h('div', { class: 'row gap' }, h('b', { lang: LANG }, x.yes), speakBtn(x.yes.replace(/[«»]/g, ''))),
        h('p', {}, rich(x.why)),
      ),
    ),
  examples: (b) => b.items.map((x) => h('div', { class: 'sample' }, h('div', { class: 'row gap' }, h('b', { lang: LANG }, x.text), speakBtn(x.text)), h('p', {}, tr(x.meaning)))),
  forms: (b) =>
    h(
      'div',
      { class: 'conj-table' },
      b.rows.map((r) => h('div', { class: `conj-row ${r.mark ?? ''}` }, h('span', { class: 'person' }, r.person), h('span', { class: 'form', lang: LANG }, r.form), speakBtn(r.say ?? r.form))),
    ),
  options: (b) =>
    b.items.map((x) =>
      h('div', { class: `choice ${x.mark ?? ''}` }, x.mark ? h('small', {}, t(x.mark === 'right' ? 'e.right' : 's.yourAnswer')) : null, h('b', { lang: LANG }, x.text), x.note ? h('p', {}, rich(x.note)) : null),
    ),
  html: (b) => h('div', { class: 'lesson-body', html: b.html }),
  compare: (b) =>
    h(
      'div',
      { class: 'compare' },
      h('small', {}, t('s.yourAnswer')),
      h('p', { lang: LANG }, pieces(b.given, 'bad')),
      h('small', {}, t('e.right')),
      h('p', { lang: LANG }, pieces(b.right, 'ok')),
    ),
};

/** The blocks on a sheet of their own, readable on any background. */
export function explanation(blocks) {
  const el = h(
    'div',
    { class: 'sheet' },
    blocks.map((b) => {
      const title = b.title ? tr(b.title) : ['text', 'html'].includes(b.type) ? null : t(`e.${b.type}`);
      return h('section', { class: 'passage' }, title ? h('h3', {}, title) : null, DRAW[b.type](b));
    }),
  );
  wireSayables(el);
  return el;
}

const toTop = (el) => el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

/** A band that opens onto what `content()` returns; it is only drawn when first opened. */
function more(label, content, cls = '') {
  const el = h('details', { class: `explain ${cls}` }, h('summary', {}, h('span', {}, label)));
  el.addEventListener('toggle', () => {
    if (!el.open) return;
    if (!el.children[1]) el.append(content());
    toTop(el);
  });
  return el;
}

export const lessonBlocks = (lesson) => COURSE.explainLesson?.(lesson) ?? [];

/**
 * What there is to explain after an answer: a function that draws it, or null when the course has
 * nothing to add. info: { ok, verdict, given, chosen, answer, expected } (see js/views/session.js)
 */
function answerContent(item, info) {
  if (!COURSE.explain) return null;
  const blocks = [];
  if (info.given && !info.ok && info.verdict !== 'correct') blocks.push({ type: 'compare', ...compare(info.given, info.expected ?? info.answer ?? item.fr) });
  blocks.push(...COURSE.explain(item, info));
  // An additional exercise belongs to a set: the rule it practises, or those of all its lessons.
  const rule = item.set ? COURSE.explainRule?.(item) : null;
  const lessons = (rule ? [rule] : item.set ? findSet(item.set)?.lessons ?? [] : []).map((id) => LESSONS.find((l) => l.id === id)).filter((l) => l && lessonBlocks(l).length);
  if (!blocks.length && !lessons.length) return null;
  return () => {
    const sheet = explanation(blocks);
    sheet.append(...lessons.map((l) => more(`${l.emoji} ${tr(l.title)}`, () => explanation(lessonBlocks(l)), 'inner')));
    return sheet;
  };
}

/** A button that opens an explanation over the exercise. In the bar at the bottom, or a band of its own. */
const opener = (title, content, next) =>
  h(
    'button',
    { class: 'explain-btn', type: 'button', onclick: () => readOver([title ? h('h2', { lang: LANG }, title) : null, content()], { next }) },
    h('span', {}, t('e.more')),
  );

/** "Explain more" after an answer, or null. next: goes on to the next exercise, when nothing is left to do here. */
export function explainMore(item, info, { next = null } = {}) {
  const content = answerContent(item, info);
  return content && opener(info.answer ?? item.fr, content, next);
}

/** The same in a drill, about a number or a sound; null when there is nothing to explain. */
export const explainDrill = (blocks, { title, next }) => (blocks?.length ? opener(title, () => explanation(blocks), next) : null);

/** A link to a grammar lesson that opens over the exercise, instead of leaving it. */
export const lessonLink = (lesson, label, { cls = '', back } = {}) =>
  h(
    'button',
    {
      class: `lesson-link ${cls}`,
      type: 'button',
      onclick: () => {
        const body = h('article', { class: 'lesson-body', html: lesson.body });
        wireSayables(body);
        const blocks = lessonBlocks(lesson);
        const title = tr(lesson.title).replace(/(^|\s)-(?=\p{L})/gu, '$1-\u2060'); // "-ar" stays in one piece
        readOver([h('h2', {}, lesson.emoji, ' ', title), body, blocks.length ? explanation(blocks) : null], { back });
      },
    },
    label,
  );

/** The same as a part of the page: below a lesson in the session, and a question about a text. */
export const explainBlocks = (blocks, label = t('e.more')) => (blocks?.length ? more(label, () => explanation(blocks)) : null);
