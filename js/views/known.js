// Ticking the words one already knows, unit by unit. Knowing a whole unit is rare; knowing half of its
// words is not. The meaning only shows once a word is ticked: next to its translation every word looks
// familiar, and the learner should first say it to themselves, then see whether it was right.
import { h, clear, meaningEl, pageHeader } from '../ui.js';
import { t, tr } from '../i18n.js';
import { UNIT_LIST, VOCAB, LANG } from '../content.js';
import { statusOf, neverAnswered, currentUnitIndex } from '../srs.js';
import { setKnown } from '../placement.js';
import { setKeyHandler, navigate } from '../router.js';

export function renderKnown(root, { id }) {
  clear(root);
  // Without a unit: the one the next new words come from.
  const at = id ? UNIT_LIST.findIndex((u) => u.id === id) : Math.min(currentUnitIndex(), UNIT_LIST.length - 1);
  const unit = UNIT_LIST[at];
  if (!unit) return root.append(pageHeader('?', { back: '#/course' }));

  const free = new Set(neverAnswered(VOCAB.map((v) => v.id)));
  const known = (v) => statusOf(v.id) !== 'new';
  const rows = unit.items
    .filter((v) => free.has(v.id))
    .map((item) => {
      const meaning = meaningEl(item, 'small');
      const button = h('button', { class: 'pick-word', type: 'button', onclick: () => tick([item], !known(item)) }, h('b', { lang: LANG }, item.fr), meaning);
      const draw = () => {
        const on = known(item);
        button.setAttribute('aria-pressed', String(on));
        if (on) meaning.classList.add('seen'); // it stays when the word is unticked: that is the one to learn
      };
      draw();
      return { item, button, draw };
    });

  const all = h('button', {
    class: 'btn small',
    type: 'button',
    onclick: () => {
      const on = !rows.every((r) => known(r.item));
      tick(rows.map((r) => r.item).filter((v) => known(v) !== on), on);
    },
  });
  const labelAll = () => (all.textContent = t(rows.every((r) => known(r.item)) ? 'k.none' : 'k.all'));
  function tick(items, on) {
    setKnown(items.map((v) => v.id), on);
    for (const r of rows) r.draw();
    labelAll();
  }
  labelAll();

  const next = UNIT_LIST.slice(at + 1).find((u) => u.items.some((v) => free.has(v.id)));
  const forward = () => navigate(next ? `#/known/${next.id}` : '#/course');
  const practised = unit.items.length - rows.length;

  // No picture, and little text: going through several units, the words should be on screen right away.
  root.append(
    pageHeader(tr(unit.title), { back: `#/unit/${unit.id}` }),
    h('div', { class: 'row gap pick-head' }, h('p', { class: 'muted grow' }, t('c.unit', { n: at + 1 }), unit.level ? ` · ${unit.level}` : ''), rows.length ? all : null),
    h('p', {}, t(rows.length ? 'k.hint' : 'k.nothing')),
    h('div', { class: 'pick-list' }, rows.map((r) => r.button)),
    h('p', { class: 'muted small' }, t('k.after'), practised && rows.length ? ` ${t('k.practised', { n: practised })}` : ''),
    h(
      'div',
      { class: 'action-bar pick-bar' },
      next ? h('a', { class: 'btn', href: '#/course' }, t('k.done')) : null,
      h('button', { class: 'btn primary main', type: 'button', onclick: forward }, next ? `${t('k.next')} →` : t('k.done')),
    ),
  );
  // Enter on a word ticks that word; anywhere else it goes on.
  setKeyHandler((e) => e.key === 'Enter' && !root.contains(document.activeElement?.closest('button, a')) && forward());
}
