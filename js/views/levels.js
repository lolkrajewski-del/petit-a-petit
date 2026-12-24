// CEFR level widgets: the badge, the home-screen card, the level-up card, the list on the
// Progress screen and the level headings in the Course lists.
import { h, progressBar } from '../ui.js';
import { t, tr } from '../i18n.js';

const pct = (f) => `${Math.floor(f * 100)}%`;

export function levelBadge(id, cls = '') {
  return h('span', { class: `level-badge ${cls}`, 'aria-hidden': 'true' }, id);
}

/** A1 ✓ — A2 — B1: where the learner is on the course's ladder. */
function ladder(status) {
  const label = status.levels
    .map((l) => `${l.id}${l.reached ? ' ✓' : l === status.current ? ` (${t('lvl.here')})` : ''}`)
    .join(', ');
  return h(
    'ol',
    { class: 'level-ladder', 'aria-label': `${t('lvl.levels')}: ${label}` },
    status.levels.map((l) =>
      h(
        'li',
        { class: l.reached ? 'reached' : l === status.current ? 'current' : 'next', 'aria-hidden': 'true' },
        progressBar(l.reached ? 1 : l.fraction, 'thin'),
        l.reached ? `${l.id} ✓` : l.id,
      ),
    ),
  );
}

/** Home screen: the level being worked on, how far along it is, and the ladder. */
export function levelCard(status) {
  const { current, reached, finished } = status;
  const sub = finished
    ? t('lvl.finished', { lvl: current.id })
    : [t('lvl.of', { p: Math.floor(current.fraction * 100), lvl: current.id }), reached ? `${t('lvl.reached', { lvl: reached.id })} ✓` : t('lvl.first')].join(' · ');
  return h(
    'a',
    { class: 'card level-card', href: '#/progress' },
    h(
      'div',
      { class: 'row gap' },
      levelBadge(current.id, finished ? 'done' : ''),
      h(
        'span',
        { class: 'grow' },
        h('small', { class: 'stat-label' }, t('lvl.title')),
        h('b', { class: 'level-name' }, `${current.id} · ${tr(current.info.name)}`),
        status.levels.length > 1 ? '' : progressBar(finished ? 1 : current.fraction),
        h('small', { class: 'muted' }, sub),
      ),
      h('span', { class: 'chev' }, '›'),
    ),
    status.levels.length > 1 ? ladder(status) : '',
  );
}

/** Shown once, the first time the home screen opens after a level is reached. */
export function levelUpCard(level, next) {
  return h(
    'section',
    { class: 'card level-up', role: 'status' },
    levelBadge(level.id, 'big done'),
    h('h2', {}, '🎉 ', t('lvl.up', { lvl: level.id })),
    h('p', {}, t('lvl.upSub', { lvl: level.id })),
    next ? h('p', { class: 'muted' }, t('lvl.upNext', { lvl: next.id, name: tr(next.info.name) })) : '',
  );
}

/** Progress screen: every level with its words, grammar and what it lets you do. */
export function levelList(status) {
  return h(
    'div',
    { class: 'card level-list' },
    status.levels.map((l) => {
      const isCurrent = l === status.current && !status.finished;
      const state = l.reached ? h('span', { class: 'chip status-known' }, '✓ ', t('lvl.reached', { lvl: l.id })) : isCurrent ? h('span', { class: 'chip here' }, t('lvl.here')) : '';
      const can = h('p', { class: 'small' }, tr(l.info.can));
      return h(
        'div',
        { class: `level-row ${l.reached ? 'reached' : isCurrent ? 'current' : 'next'}` },
        levelBadge(l.id, l.reached ? 'done' : isCurrent ? '' : 'muted'),
        h(
          'div',
          { class: 'grow' },
          h('div', { class: 'row gap-s wrap' }, h('b', { class: 'grow' }, tr(l.info.name)), state, h('small', { class: 'muted' }, pct(l.fraction))),
          progressBar(l.fraction, 'thin'),
          h('small', { class: 'muted' }, `${t('lvl.words')} ${l.words.done}/${l.words.total} · ${t('lvl.grammar')} ${l.grammar.done}/${l.grammar.total}`),
          isCurrent ? h('div', {}, h('small', { class: 'stat-label' }, t('lvl.canDo')), can) : h('details', {}, h('summary', {}, t('lvl.canDo')), can),
        ),
      );
    }),
    h('p', { class: 'muted small' }, t('lvl.note')),
  );
}

/** Heading for a level's group in the Course lists (words, grammar). */
export function levelHeading(level, status) {
  const isCurrent = level.id === status.current.id && !status.finished;
  return h(
    'div',
    { class: `level-heading ${isCurrent ? 'current' : ''}` },
    levelBadge(level.id, level.reached ? 'done small' : isCurrent ? 'small' : 'small muted'),
    h('b', { class: 'grow' }, tr(level.info.name)),
    level.reached ? h('span', { class: 'chip status-known' }, '✓') : isCurrent ? h('span', { class: 'chip here' }, t('lvl.here')) : '',
    h('small', { class: 'muted' }, pct(level.fraction)),
  );
}
