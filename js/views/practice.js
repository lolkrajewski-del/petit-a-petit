// Practice hub: skills outside the daily review (listening, pronunciation, reading, speaking).
import { h, clear, pageHeader, fit } from '../ui.js';
import { t } from '../i18n.js';
import { getState } from '../store.js';
import { SOUNDS } from '../content.js';
import { STORIES, VERBS, LESSONS } from '../content.js';

export function renderPractice(root) {
  clear(root);
  const st = getState();
  const soundsDone = SOUNDS.filter((s) => st.sounds[s.id]?.n).length;
  const storiesRead = STORIES.filter((s) => st.stories[s.id]?.read).length;
  const lessonsDone = LESSONS.filter((l) => st.lessons[l.id]?.done).length;
  // done: [finished, all of them]
  const tile = (href, kind, emoji, title, sub, done) =>
    h(
      'a',
      { class: `skill ${kind}`, href },
      h('span', { class: 'emoji' }, emoji),
      h('b', { style: fit(title) }, title),
      h('small', {}, sub),
      done ? h('span', { class: 'count' }, `${done[0]} / ${done[1]}`) : null,
    );
  const row = (href, emoji, title, note, sub) =>
    h(
      'a',
      { class: 'link-card', href },
      h('span', { class: 'emoji' }, emoji),
      h('span', { class: 'grow' }, h('b', {}, title), sub ? h('small', {}, sub) : null),
      note ? h('small', { class: 'muted' }, note) : null,
      h('span', { class: 'chev' }, '›'),
    );
  root.append(
    pageHeader(t('p.title')),
    h(
      'div',
      { class: 'skills' },
      tile('#/sounds', 'sounds', '👄', t('p.sounds'), t('p.soundsSub'), [soundsDone, SOUNDS.length]),
      tile('#/read', 'read', '📖', t('p.read'), t('p.readSub'), [storiesRead, STORIES.length]),
      tile('#/numbers', 'numbers', '🔢', t('p.numbers'), t('p.numbersSub')),
      tile('#/shadow', 'shadow', '🗣️', t('p.shadow'), t('p.shadowSub')),
    ),
    h(
      'div',
      { class: 'link-list' },
      row('#/grammar', '📘', t('c.grammar'), `${lessonsDone} / ${LESSONS.length}`),
      row('#/verbs', '🔁', t('c.verbs'), String(VERBS.length)),
      row('#/placement', '🎯', t('plc.title'), null, t('plc.sub')),
    ),
  );
}
