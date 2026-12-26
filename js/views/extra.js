// What a course has besides its lessons: additional exercises for every level, and Beyond, with
// original works to read and guides to the language that textbooks leave out.
import { h, clear, shuffle, pageHeader, wireSayables, fit } from '../ui.js';
import { t, tr } from '../i18n.js';
import { EXTRA, BEYOND, LANG, UNIT_LIST, getItem, findSet, setExerciseIds } from '../content.js';
import { getState, save } from '../store.js';
import { suggestedSet } from '../srs.js';
import { canSpeak, targetVoices } from '../speech.js';
import { courseLevels, levelStatus, lessonLevel } from '../levels.js';
import { levelHeading } from './levels.js';
import { fold } from './course.js';
import { renderSession } from './session.js';

const scoreChip = (id) => {
  const rec = getState().extra[id];
  return rec ? h('span', { class: 'chip status-known' }, `✓ ${Math.round(rec.score * 100)}%`) : h('span', { class: 'chev' }, '›');
};

export function renderExtra(root) {
  clear(root);
  const lv = courseLevels().length ? levelStatus() : null;
  const next = suggestedSet();
  const openLevel = next ? lessonLevel(next) : lv?.current.id;
  const row = (s) =>
    h(
      'a',
      { class: `link-card ${s === next ? 'now' : ''}`, href: `#/extra/${s.id}`, 'aria-current': s === next ? 'step' : null },
      h('span', { class: 'emoji' }, s.emoji),
      h('span', { class: 'grow' }, h('b', {}, tr(s.title)), h('small', {}, t('c.after', { n: UNIT_LIST.findIndex((u) => u.id === s.after) + 1 }))),
      scoreChip(s.id),
    );
  root.append(
    pageHeader(t('p.extra'), { back: '#/practice' }),
    h('p', { class: 'muted' }, t('p.extraSub')),
    ...[...new Set(EXTRA.map(lessonLevel))].map((level) => {
      const list = h('div', { class: 'link-list' }, EXTRA.filter((s) => lessonLevel(s) === level).map(row));
      return lv && level ? fold(`extra:${level}`, level === openLevel, levelHeading(lv.levels.find((l) => l.id === level), lv), list) : list;
    }),
  );
}

/** One set, from its first exercise to its score. */
export function renderSetPractice(root, { id }) {
  const set = findSet(id);
  if (!set) return renderExtra(root);
  const guide = BEYOND.guides.includes(set);
  const list = guide ? BEYOND.guides : EXTRA;
  const following = list[list.indexOf(set) + 1];
  // Without a voice for the language there is nothing to hear.
  const audio = canSpeak() && targetVoices().length > 0;
  const ids = setExerciseIds(set).filter((x) => audio || getItem(x).exType !== 'listen');
  renderSession(root, {
    ids: shuffle(ids),
    free: true,
    backHref: guide ? '#/beyond' : '#/extra',
    more: following ? { href: guide ? `#/beyond/${following.id}` : `#/extra/${following.id}`, label: t('x.next', { title: tr(following.title) }) } : null,
    onComplete: (stats) => {
      if (!ids.every((x) => stats.seen.has(x))) return; // left halfway
      getState().extra[id] = { at: Date.now(), score: stats.firstTry / ids.length };
      save(true);
    },
  });
}

export function renderBeyond(root) {
  clear(root);
  const st = getState();
  const work = (w) =>
    h(
      'a',
      { class: 'work', href: `#/read/${w.id}` },
      h('span', { class: 'by' }, w.by, st.stories[w.id]?.read ? h('span', {}, '✓ ', t('r.read')) : h('span', {}, w.level)),
      // The opening words are the picture.
      h('b', { lang: LANG, style: fit(w.opening) }, w.opening),
      h('small', {}, h('span', { lang: LANG }, w.title), ` · ${t(`kind.${w.kind}`)} · ${w.year}`),
    );
  root.append(
    pageHeader(t('p.beyond'), { back: '#/practice' }),
    h('p', { class: 'muted' }, t('p.beyondSub')),
    h('h2', { class: 'section-title' }, t('b.guides')),
    h('p', { class: 'muted' }, t('b.guidesSub')),
    h(
      'div',
      { class: 'link-list' },
      BEYOND.guides.map((g) =>
        h('a', { class: 'link-card', href: `#/beyond/${g.id}` }, h('span', { class: 'emoji' }, g.emoji), h('span', { class: 'grow' }, h('b', {}, tr(g.title)), h('small', {}, `${g.level} · ${tr(g.sub)}`)), scoreChip(g.id)),
      ),
    ),
    h('h2', { class: 'section-title' }, t('b.works')),
    h('p', { class: 'muted' }, t('b.worksSub')),
    h('div', { class: 'works' }, BEYOND.works.map(work)),
  );
}

export function renderGuide(root, { id }) {
  clear(root);
  const guide = BEYOND.guides.find((g) => g.id === id);
  if (!guide) return root.append(pageHeader('?', { back: '#/beyond' }));
  const body = h('article', { class: 'lesson-body', html: tr(guide.body) });
  wireSayables(body);
  root.append(
    pageHeader(`${guide.emoji} ${tr(guide.title)}`, { back: '#/beyond' }),
    body,
    h('div', { class: 'stack sticky-actions' }, h('a', { class: 'btn primary block big', href: `#/extra/${id}` }, t('c.practise'), ` (${guide.exercises.length})`)),
  );
}
