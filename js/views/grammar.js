// Grammar micro-lessons. Practising a lesson sends its exercises into spaced repetition.
import { h, clear, shuffle, pageHeader, wireSayables, confirmDialog } from '../ui.js';
import { t, tr } from '../i18n.js';
import { LESSONS, UNIT_LIST, EXTRA, lessonExerciseIds } from '../content.js';
import { getState, save } from '../store.js';
import { courseTabs, fold } from './course.js';
import { renderSession } from './session.js';
import { courseLevels, levelStatus, lessonLevel } from '../levels.js';
import { levelHeading } from './levels.js';
import { assumedKnown, suggestedLesson } from '../srs.js';
import { unmark } from '../placement.js';
import { explanation, lessonBlocks } from './explain.js';

const unitNumber = (unitId) => UNIT_LIST.findIndex((u) => u.id === unitId) + 1;

export function renderGrammarList(root) {
  clear(root);
  const done = getState().lessons;
  const lv = courseLevels().length ? levelStatus() : null;
  const next = suggestedLesson();
  const openLevel = lessonLevel(next ?? LESSONS.findLast((l) => done[l.id]?.done) ?? LESSONS[0]);
  const row = (l) => {
    const rec = done[l.id];
    return h(
      'a',
      { class: `link-card ${l === next ? 'now' : ''}`, href: `#/grammar/${l.id}`, 'aria-current': l === next ? 'step' : null },
      h('span', { class: 'emoji' }, l.emoji),
      h('span', { class: 'grow' }, h('b', {}, tr(l.title)), h('small', {}, t('c.after', { n: unitNumber(l.after) }))),
      rec?.done ? h('span', { class: 'chip status-known' }, rec.score == null ? '✓' : `✓ ${Math.round(rec.score * 100)}%`) : h('span', { class: 'chev' }, '›'),
    );
  };
  root.append(
    pageHeader(t('c.title')),
    courseTabs('grammar'),
    h('p', { class: 'muted' }, t('c.grammarIntro')),
    ...[...new Set(LESSONS.map(lessonLevel))].map((level) => {
      const list = h('div', { class: 'link-list' }, LESSONS.filter((l) => lessonLevel(l) === level).map(row));
      return lv && level ? fold(`grammar:${level}`, level === openLevel, levelHeading(lv.levels.find((x) => x.id === level), lv), list) : list;
    }),
  );
}

export function renderLesson(root, { id }) {
  clear(root);
  const i = LESSONS.findIndex((l) => l.id === id);
  const lesson = LESSONS[i];
  if (!lesson) return root.append(pageHeader('?', { back: '#/grammar' }));
  const body = h('article', { class: 'lesson-body', html: lesson.body });
  wireSayables(body);
  const rec = getState().lessons[id];
  const nextLesson = LESSONS[i + 1];
  const assumed = assumedKnown(lessonExerciseIds(id));
  root.append(
    pageHeader(`${lesson.emoji} ${tr(lesson.title)}`, { back: '#/grammar' }),
    body,
    lessonBlocks(lesson).length ? explanation(lessonBlocks(lesson)) : '',
    h(
      'div',
      { class: 'stack sticky-actions' },
      h('a', { class: 'btn primary block big', href: `#/lesson-practice/${id}` }, t('c.practise'), ` (${lesson.exercises.length})`),
      rec?.done ? EXTRA.filter((s) => s.lessons?.includes(id)).map((s) => h('a', { class: 'btn block', href: `#/extra/${s.id}` }, `${t('x.more')}: ${tr(s.title)}`)) : null,
      rec?.done && nextLesson ? h('a', { class: 'btn block', href: `#/grammar/${nextLesson.id}` }, tr(nextLesson.title), ' →') : null,
      assumed.length
        ? h(
            'button',
            {
              class: 'btn ghost block',
              type: 'button',
              onclick: async () => {
                if (!(await confirmDialog(t('c.unmarkConfirm', { n: assumed.length }), { ok: t('c.unmark') }))) return;
                unmark(assumed);
                renderLesson(root, { id });
              },
            },
            t('c.unmark'),
          )
        : null,
    ),
  );
}

export function renderLessonPractice(root, { id }) {
  const ids = lessonExerciseIds(id);
  if (!ids.length) return renderGrammarList(root);
  renderSession(root, {
    ids: shuffle(ids),
    backHref: `#/grammar/${id}`,
    onComplete: (stats) => {
      const st = getState();
      // Left halfway: done only if the rest was practised before, and a full run's score stays.
      const all = ids.every((x) => stats.seen.has(x));
      if (!all && (st.lessons[id]?.done || !ids.every((x) => st.cards[x]))) return;
      st.lessons[id] = { done: true, at: Date.now(), score: stats.answered ? stats.correct / stats.answered : 0 };
      save(true);
    },
  });
}
