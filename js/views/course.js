// Course overview: vocabulary units, unit detail, and search across all words.
import { h, clear, speakBtn, frWord, meaningEl, progressBar, pageHeader, toast } from '../ui.js';
import { t, tr } from '../i18n.js';
import { UNIT_LIST, VOCAB } from '../content.js';
import { statusOf, markKnown, prioritize } from '../srs.js';
import { normalize, stripAccents } from '../check.js';
import { assumedByUnit, unmark } from '../placement.js';
import { posTag, exampleBlock } from './session.js';
import { courseLevels, levelStatus } from '../levels.js';
import { levelHeading } from './levels.js';

/** Words / Grammar / Verbs tab bar shared by the Course screens. */
export function courseTabs(active) {
  const tab = (id, href, label) => h('a', { class: `tab ${id === active ? 'on' : ''}`, href, 'aria-current': id === active ? 'page' : null }, label);
  return h('nav', { class: 'tabs' }, tab('words', '#/course', t('c.words')), tab('grammar', '#/grammar', t('c.grammar')), tab('verbs', '#/verbs', t('c.verbs')));
}

export function renderCourse(root) {
  clear(root);
  const results = h('div', { class: 'word-list' });
  const units = h('div', { class: 'unit-list' });
  const search = h('input', {
    class: 'search',
    type: 'search',
    placeholder: t('c.search'),
    autocomplete: 'off',
    oninput: () => {
      const q = search.value.trim();
      units.hidden = !!q;
      clear(results);
      if (!q) return;
      const hits = searchVocab(q);
      if (!hits.length) results.append(h('p', { class: 'muted center' }, t('c.noResults')));
      results.append(...hits.slice(0, 50).map(wordRow));
    },
  });

  const lv = courseLevels().length ? levelStatus() : null;
  const assumed = assumedByUnit();
  UNIT_LIST.forEach((u, i) => {
    if (lv && u.level && u.level !== UNIT_LIST[i - 1]?.level) units.append(levelHeading(lv.levels.find((l) => l.id === u.level), lv));
    const learned = u.items.filter((v) => statusOf(v.id) !== 'new').length;
    units.append(
      h(
        'a',
        { class: 'unit-card', href: `#/unit/${u.id}` },
        h('span', { class: 'emoji' }, u.emoji),
        h(
          'span',
          { class: 'grow' },
          h('small', {}, t('c.unit', { n: i + 1 })),
          h('b', {}, tr(u.title)),
          progressBar(learned / u.items.length, 'thin'),
          h('small', { class: 'muted' }, t('c.learned', { a: learned, b: u.items.length }), assumed[i].length ? ` · ${t('c.assumed')}` : ''),
        ),
        learned === u.items.length ? h('span', { class: 'check' }, '✓') : h('span', { class: 'chev' }, '›'),
      ),
    );
  });

  root.append(pageHeader(t('c.title')), courseTabs('words'), search, results, units);
}

function searchVocab(q) {
  const needle = stripAccents(normalize(q));
  const score = (v) => {
    const fields = [v.fr, v.en, v.pl].map((f) => stripAccents(normalize(f)));
    if (fields.some((f) => f === needle)) return 0;
    if (fields.some((f) => f.split(/[ ;/,]+/).includes(needle))) return 1;
    if (fields.some((f) => f.includes(needle))) return 2;
    return 99;
  };
  return VOCAB.map((v) => [score(v), v])
    .filter(([s]) => s < 99)
    .sort((a, b) => a[0] - b[0] || a[1].order - b[1].order)
    .map(([, v]) => v);
}

function statusChip(id) {
  const s = statusOf(id);
  return h('span', { class: `chip status-${s}` }, t(`status.${s}`));
}

/** A word row that expands to show its example and note. */
function wordRow(item) {
  const details = h('div', { class: 'word-details', hidden: true }, exampleBlock(item), item.note ? h('p', { class: 'note' }, '💡 ', item.note) : null);
  return h(
    'div',
    { class: 'word-row' },
    h(
      'div',
      {
        class: 'word-main',
        role: 'button',
        tabindex: '0',
        onclick: () => (details.hidden = !details.hidden),
        onkeydown: (e) => {
          if (e.key === 'Enter') details.hidden = !details.hidden;
        },
      },
      h('span', { class: 'emoji' }, item.emoji),
      h('span', { class: 'grow' }, h('span', { class: 'row gap-s' }, frWord(item), posTag(item)), meaningEl(item, 'small')),
      statusChip(item.id),
      speakBtn(item.fr.split(' / ')[0]),
    ),
    details,
  );
}

export function renderUnit(root, { id }) {
  clear(root);
  const idx = UNIT_LIST.findIndex((u) => u.id === id);
  const unit = UNIT_LIST[idx];
  if (!unit) return root.append(pageHeader('?', { back: '#/course' }));
  const newIds = () => unit.items.filter((v) => statusOf(v.id) === 'new').map((v) => v.id);
  const learned = unit.items.length - newIds().length;
  const assumed = assumedByUnit()[idx];

  root.append(
    pageHeader(`${unit.emoji} ${tr(unit.title)}`, { back: '#/course' }),
    h('p', { class: 'muted' }, t('c.unit', { n: idx + 1 }), ' · ', t('c.learned', { a: learned, b: unit.items.length })),
    progressBar(learned / unit.items.length),
  );

  if (newIds().length) {
    root.append(
      h(
        'div',
        { class: 'row gap wrap actions' },
        h(
          'button',
          {
            class: 'btn',
            type: 'button',
            onclick: () => {
              prioritize(newIds());
              toast(t('c.prioritized'));
            },
          },
          '⏭️ ',
          t('c.studyNext'),
        ),
        h(
          'button',
          {
            class: 'btn ghost',
            type: 'button',
            onclick: () => {
              const ids = newIds();
              if (!confirm(t('c.knowAllConfirm', { n: ids.length }))) return;
              markKnown(ids);
              renderUnit(root, { id });
            },
          },
          '✓ ',
          t('c.knowAll'),
        ),
      ),
    );
  }

  // Marked as known by the test or by hand, but never practised: that can be taken back.
  if (assumed.length) {
    root.append(
      h('p', { class: 'muted small' }, t('c.assumedHint', { n: assumed.length })),
      h(
        'button',
        {
          class: 'btn',
          type: 'button',
          onclick: () => {
            if (!confirm(t('c.unmarkConfirm', { n: assumed.length }))) return;
            unmark(assumed);
            renderUnit(root, { id });
          },
        },
        '↩️ ',
        t('c.unmark'),
      ),
    );
  }

  root.append(h('div', { class: 'word-list' }, unit.items.map(wordRow)));
}
