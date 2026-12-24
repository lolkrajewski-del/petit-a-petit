// Grammar micro-lessons. Practising a lesson sends its exercises into spaced repetition.
import { h, clear, shuffle, pageHeader, wireSayables } from '../ui.js';
import { t, tr } from '../i18n.js';
import { LESSONS, UNIT_LIST, lessonExerciseIds } from '../content.js';
import { getState, save } from '../store.js';
import { courseTabs } from './course.js';
import { renderSession } from './session.js';
import { courseLevels, levelStatus, lessonLevel } from '../levels.js';
import { levelHeading } from './levels.js';
import { assumedKnown } from '../srs.js';
import { unmark } from '../placement.js';

const unitNumber = (unitId) => UNIT_LIST.findIndex((u) => u.id === unitId) + 1;

export function renderGrammarList(root) {
  clear(root);
  const done = getState().lessons;
  const lv = courseLevels().length ? levelStatus() : null;
  root.append(
    pageHeader(t('c.title')),
    courseTabs('grammar'),
    h('p', { class: 'muted' }, t('c.grammarIntro')),
    h(
      'div',
      { class: 'link-list' },
      LESSONS.map((l, i) => {
        const rec = done[l.id];
        const level = lessonLevel(l);
        const heading = lv && level && level !== lessonLevel(LESSONS[i - 1] ?? {}) ? levelHeading(lv.levels.find((x) => x.id === level), lv) : '';
        return [heading, h(
          'a',
          { class: 'link-card', href: `#/grammar/${l.id}` },
          h('span', { class: 'emoji' }, l.emoji),
          h('span', { class: 'grow' }, h('b', {}, tr(l.title)), h('small', {}, t('c.after', { n: unitNumber(l.after) }))),
          rec?.done ? h('span', { class: 'chip status-known' }, rec.score == null ? '✓' : `✓ ${Math.round(rec.score * 100)}%`) : h('span', { class: 'chev' }, '›'),
        )];
      }),
    ),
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
    h(
      'div',
      { class: 'stack sticky-actions' },
      h('a', { class: 'btn primary block big', href: `#/lesson-practice/${id}` }, '✍️ ', t('c.practise'), ` (${lesson.exercises.length})`),
      rec?.done && nextLesson ? h('a', { class: 'btn block', href: `#/grammar/${nextLesson.id}` }, nextLesson.emoji, ' ', tr(nextLesson.title), ' →') : null,
      assumed.length
        ? h(
            'button',
            {
              class: 'btn ghost block',
              type: 'button',
              onclick: () => {
                if (!confirm(t('c.unmarkConfirm', { n: assumed.length }))) return;
                unmark(assumed);
                renderLesson(root, { id });
              },
            },
            '↩️ ',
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
      st.lessons[id] = { done: true, at: Date.now(), score: stats.answered ? stats.correct / stats.answered : 0 };
      save(true);
    },
  });
}
