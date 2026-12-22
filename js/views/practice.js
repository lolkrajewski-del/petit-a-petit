// Practice hub: skills outside the daily review (listening, pronunciation, reading, speaking).
import { h, clear, pageHeader } from '../ui.js';
import { t } from '../i18n.js';
import { getState } from '../store.js';
import { SOUNDS } from '../content.js';
import { STORIES, VERBS } from '../content.js';
import { canListen } from '../speech.js';

export function renderPractice(root) {
  clear(root);
  const st = getState();
  const soundsDone = SOUNDS.filter((s) => st.sounds[s.id]?.n).length;
  const storiesRead = STORIES.filter((s) => st.stories[s.id]?.read).length;
  const item = (href, emoji, title, sub, meta) =>
    h(
      'a',
      { class: 'practice-card', href },
      h('span', { class: 'emoji big' }, emoji),
      h('span', { class: 'grow' }, h('b', {}, title), h('small', {}, sub), meta ? h('small', { class: 'muted' }, meta) : null),
      h('span', { class: 'chev' }, '›'),
    );
  root.append(
    pageHeader(t('p.title')),
    h(
      'div',
      { class: 'stack' },
      item('#/placement', '🎯', t('plc.title'), t('plc.sub')),
      item('#/sounds', '👄', t('p.sounds'), t('p.soundsSub'), `${soundsDone} / ${SOUNDS.length}`),
      item('#/read', '📖', t('p.read'), t('p.readSub'), `${storiesRead} / ${STORIES.length}`),
      item('#/numbers', '🔢', t('p.numbers'), t('p.numbersSub')),
      item('#/shadow', '🗣️', t('p.shadow'), t('p.shadowSub'), canListen() ? null : '🎤 ✕'),
      item('#/grammar', '📘', t('c.grammar'), t('c.grammarIntro')),
      item('#/verbs', '🔁', t('c.verbs'), t('v.intro', { n: VERBS.length })),
    ),
  );
}
