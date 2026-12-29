// CEFR level widgets: the badge, the home-screen card, the level-up card, the list on the
// Progress screen and the level headings in the Course lists.
import { h, progressBar } from '../ui.js';
import { t, tr } from '../i18n.js';

const pct = (f) => `${Math.floor(f * 100)}%`;

export function levelBadge(id, cls = '') {
  return h('span', { class: `level-badge ${cls}`, 'aria-hidden': 'true' }, id);
}

/** The level's name, with a note (reached, you are here) after it, or under it where the line is too short. */
const levelName = (level, note) => h('span', { class: 'level-name' }, h('b', {}, tr(level.info.name)), note);

/** Home screen: the course's levels as a staircase of giant letters, each filled as far as the learner has come. */
export function levelSummary(status) {
  const { current, finished } = status;
  const label = status.levels.map((l) => `${l.id}${l.reached ? ' ✓' : ` ${pct(l.fraction)}`}`).join(', ');
  return h(
    'div',
    { class: 'level-summary' },
    h(
      'div',
      { class: 'glyphs', role: 'img', style: `--n:${status.levels.length}`, 'aria-label': `${t('lvl.levels')}: ${label}` },
      status.levels.map((l, i) =>
        h(
          'span',
          { class: `glyph-step ${l.reached ? 'reached' : l === current ? 'current' : ''}`, style: `--i:${i}` },
          h('span', { class: 'glyph', style: `--fill:${l.reached ? 100 : Math.floor(l.fraction * 100)}%` }, l.id),
        ),
      ),
    ),
    h('p', {}, h('b', {}, tr(current.info.name)), ' ', finished ? t('lvl.finished', { lvl: current.id }) : t('lvl.of', { p: Math.floor(current.fraction * 100), lvl: current.id })),
  );
}

/** Shown once, the first time the home screen opens after a level is reached. */
export function levelUpCard(level, next) {
  return h(
    'section',
    { class: 'level-up', role: 'status' },
    levelBadge(level.id, 'big done'),
    h('h2', {}, t(level.exam ? 'lvl.up' : 'lvl.upNoExam', { lvl: level.id })),
    h('p', {}, t(level.exam ? 'lvl.upSub' : 'lvl.upSubNoExam')),
    next ? h('p', { class: 'muted' }, t('lvl.upNext', { lvl: next.id, name: tr(next.info.name) })) : '',
  );
}

const reachedNote = (l) => t(l.exam ? 'lvl.reached' : 'lvl.reachedNoExam', { lvl: l.id });

/** The parts of a level's practice exam: a step for each, filled when it is passed. */
const examLine = (l) =>
  h(
    'a',
    { class: `exam-line ${l.covered && !l.reached ? 'due' : ''}`, href: `#/exam/${l.id}` },
    h('span', {}, `${t('lvl.exam')} ${l.exam.name}`),
    h('span', { class: 'exam-steps', 'aria-hidden': 'true' }, l.exam.parts.map((p) => h('span', { class: p.passed ? 'on' : '' }))),
    h('span', {}, l.examPassed ? '✓' : `${l.exam.passed}/${l.exam.total}`),
  );

/** Progress screen: every level with its words, grammar, exam and what it lets you do. */
export function levelList(status) {
  return h(
    'div',
    { class: 'card level-list' },
    status.levels.map((l) => {
      const isCurrent = l === status.current && !status.finished;
      const state = l.reached
        ? h('span', { class: 'chip status-known' }, '✓ ', reachedNote(l))
        : l.covered
          ? h('span', { class: 'chip here' }, t('lvl.covered'))
          : isCurrent
            ? h('span', { class: 'chip here' }, t('lvl.here'))
            : '';
      const can = h('p', { class: 'small' }, tr(l.info.can));
      return h(
        'div',
        { class: `level-row ${l.reached ? 'reached' : isCurrent ? 'current' : 'next'}` },
        levelBadge(l.id, l.reached ? 'done' : isCurrent ? '' : 'muted'),
        h(
          'div',
          { class: 'grow' },
          h('div', { class: 'row gap' }, levelName(l, state), h('small', { class: 'muted' }, pct(l.fraction))),
          progressBar(l.fraction, 'thin'),
          h('small', { class: 'muted' }, `${t('lvl.words')} ${l.words.done}/${l.words.total} · ${t('lvl.grammar')} ${l.grammar.done}/${l.grammar.total}`),
          l.exam ? examLine(l) : null,
          isCurrent ? h('div', {}, h('small', { class: 'stat-label' }, t('lvl.canDo')), can) : h('details', {}, h('summary', {}, t('lvl.canDo')), can),
        ),
      );
    }),
    h('p', { class: 'muted small' }, t(status.levels.some((l) => l.exam) ? 'lvl.note' : 'lvl.noteNoExam')),
  );
}

/** Heading for a level's group in the Course lists (words, grammar). */
export function levelHeading(level, status) {
  const isCurrent = level.id === status.current.id && !status.finished;
  return h(
    'div',
    { class: `level-heading ${isCurrent ? 'current' : ''}` },
    levelBadge(level.id, level.reached ? 'done small' : isCurrent ? 'small' : 'small muted'),
    levelName(level, level.reached ? h('span', { class: 'chip status-known' }, '✓') : level.covered ? h('span', { class: 'chip here' }, t('lvl.covered')) : isCurrent ? h('span', { class: 'chip here' }, t('lvl.here')) : null),
    h('small', { class: 'muted' }, pct(level.fraction)),
  );
}
