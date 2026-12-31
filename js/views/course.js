// Course overview: vocabulary units, unit detail, and search across all words.
import { h, clear, speakBtn, frWord, meaningEl, progressBar, pageHeader, toast, confirmDialog } from '../ui.js';
import { t, tr } from '../i18n.js';
import { UNIT_LIST, VOCAB, isNoun } from '../content.js';
import { statusOf, prioritize, currentUnitIndex, neverAnswered } from '../srs.js';
import { normalize, stripAccents } from '../check.js';
import { assumedByUnit, unmark, setKnown } from '../placement.js';
import { posTag, exampleBlock } from './session.js';
import { courseLevels, levelStatus } from '../levels.js';
import { levelHeading } from './levels.js';

/** Words / Grammar / Verbs tab bar shared by the Course screens. */
export function courseTabs(active) {
  const tab = (id, href, label) => h('a', { class: `tab ${id === active ? 'on' : ''}`, href, 'aria-current': id === active ? 'page' : null }, label);
  return h('nav', { class: 'tabs' }, tab('words', '#/course', t('c.words')), tab('grammar', '#/grammar', t('c.grammar')), tab('verbs', '#/verbs', t('c.verbs')));
}

/** A folding part of a list. It stays as the learner left it while the app is open. */
const folds = new Map();
export function fold(id, open, summary, ...content) {
  return h(
    'details',
    { class: 'fold', open: folds.get(id) ?? open, ontoggle: (e) => folds.set(id, e.target.open) },
    h('summary', {}, summary),
    ...content,
  );
}

export function renderCourse(root) {
  clear(root);
  const results = h('div', { class: 'word-list' });
  const units = h('div');
  const search = h('input', {
    class: 'search',
    type: 'search',
    placeholder: t('c.search'),
    'aria-label': t('c.search'),
    autocomplete: 'off',
    oninput: () => {
      const q = search.value.trim();
      units.hidden = !!q;
      clear(results);
      if (!q) return;
      const hits = searchVocab(q);
      if (!hits.length) results.append(h('p', { class: 'muted center' }, t('c.noResults')));
      results.append(...hits.slice(0, 50).map((v) => wordRow(v)));
    },
  });

  const lv = courseLevels().length ? levelStatus() : null;
  const assumed = assumedByUnit();
  const now = currentUnitIndex(); // where the next new words come from
  const card = (u, i, learned) =>
    h(
      'a',
      { class: `unit-card ${i === now ? 'now' : ''}`, href: `#/unit/${u.id}`, 'aria-current': i === now ? 'step' : null },
      h('span', { class: 'emoji' }, u.emoji),
      h(
        'span',
        { class: 'grow' },
        h('small', { class: 'muted' }, t('c.unit', { n: i + 1 }), i === now ? h('span', { class: 'chip here' }, t('c.current')) : ''),
        h('b', {}, tr(u.title)),
        learned && learned < u.items.length ? progressBar(learned / u.items.length, 'thin') : '',
        h('small', { class: 'muted' }, t('c.learned', { a: learned, b: u.items.length }), assumed[i].length ? ` · ${t('c.assumed')}` : ''),
      ),
      learned === u.items.length ? h('span', { class: 'check' }, '✓') : h('span', { class: 'chev' }, '›'),
    );
  // One folding group per level, open where the learner is; the units already finished fold up inside it.
  const openLevel = UNIT_LIST[Math.min(now, UNIT_LIST.length - 1)].level;
  for (const level of new Set(UNIT_LIST.map((u) => u.level))) {
    const finished = [];
    const rest = [];
    UNIT_LIST.forEach((u, i) => {
      if (u.level !== level) return;
      const learned = u.items.filter((v) => statusOf(v.id) !== 'new').length;
      (learned === u.items.length ? finished : rest).push(card(u, i, learned));
    });
    const foldFinished = finished.length > 1 && rest.length > 0;
    const list = [
      foldFinished ? fold(`done:${level}`, false, h('span', { class: 'fold-done' }, h('span', { class: 'check' }, '✓ '), t('c.finished', { n: finished.length })), h('div', { class: 'unit-list' }, finished)) : finished,
      rest,
    ];
    if (lv && level) units.append(fold(`level:${level}`, level === openLevel, levelHeading(lv.levels.find((l) => l.id === level), lv), h('div', { class: 'unit-list' }, list)));
    else units.append(h('div', { class: 'unit-list' }, list));
  }

  const pick =
    now < UNIT_LIST.length
      ? h('a', { class: 'link-card', href: '#/known' }, h('span', { class: 'emoji' }, '✅'), h('span', {}, h('small', {}, t('c.pickTitle')), h('b', {}, t('c.pick'))), h('span', { class: 'chev' }, '›'))
      : null;
  if (pick) units.prepend(h('div', { class: 'link-list pick-link' }, pick));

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

/** "I already know this" for one word, or taking that back. Nothing for a word that was really practised. */
function knowButton(item, onChange) {
  if (!neverAnswered([item.id]).length) return null;
  const known = () => statusOf(item.id) !== 'new';
  const label = () => t(known() ? 'c.unmark' : 's.known');
  const button = h('button', {
    class: 'btn small',
    type: 'button',
    onclick: () => {
      setKnown([item.id], !known());
      button.textContent = label();
      onChange();
    },
  }, label());
  return button;
}

/** A word row that expands to show its example and note. `onChange`: the word was marked as known, or unmarked. */
function wordRow(item, onChange = null) {
  let opened = false;
  const toggle = (e) => {
    if (!opened) details.append(knowButton(item, changed) ?? '');
    opened = true;
    details.hidden = !details.hidden;
    e.currentTarget.setAttribute('aria-expanded', String(!details.hidden));
  };
  let chip = statusChip(item.id);
  const changed = () => {
    const now = statusChip(item.id);
    chip.replaceWith(now);
    chip = now;
    onChange?.();
  };
  const details = h('div', { class: 'word-details', hidden: true }, isNoun(item) ? null : posTag(item), exampleBlock(item), item.note ? h('p', { class: 'note' }, item.note) : null);
  return h(
    'div',
    { class: 'word-row' },
    h(
      'div',
      {
        class: 'word-main',
        role: 'button',
        tabindex: '0',
        'aria-expanded': 'false',
        onclick: toggle,
        onkeydown: (e) => {
          if (e.target !== e.currentTarget || (e.key !== 'Enter' && e.key !== ' ')) return;
          e.preventDefault();
          toggle(e);
        },
      },
      h('span', { class: 'emoji' }, item.emoji),
      h('span', { class: 'grow' }, h('span', { class: 'row gap-s' }, frWord(item), isNoun(item) ? posTag(item) : null), meaningEl(item, 'small')),
      chip,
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
  const words = unit.items.map((v) => v.id);
  const summary = h('div'); // figures and buttons: they change when a word below is marked
  const draw = () => {
    const newIds = words.filter((w) => statusOf(w) === 'new');
    const learned = words.length - newIds.length;
    const assumed = assumedByUnit()[idx];
    clear(summary).append(
      h('p', { class: 'muted' }, t('c.unit', { n: idx + 1 }), ' · ', t('c.learned', { a: learned, b: words.length })),
      progressBar(learned / words.length),
      h(
        'div',
        { class: 'row gap wrap actions' },
        newIds.length
          ? h(
              'button',
              {
                class: 'btn',
                type: 'button',
                onclick: () => {
                  prioritize(newIds);
                  toast(t('c.prioritized'));
                },
              },
              t('c.studyNext'),
            )
          : null,
        neverAnswered(words).length ? h('a', { class: 'btn ghost', href: `#/known/${id}` }, '✓ ', t('c.pick')) : null,
      ),
    );
    // Marked as known by the test or by hand, but never practised: that can be taken back.
    if (assumed.length) {
      summary.append(
        h('p', { class: 'muted small' }, t('c.assumedHint', { n: assumed.length })),
        h(
          'button',
          {
            class: 'btn',
            type: 'button',
            onclick: async () => {
              if (!(await confirmDialog(t('c.unmarkConfirm', { n: assumed.length }), { ok: t('c.unmark') }))) return;
              unmark(assumed);
              renderUnit(root, { id });
            },
          },
          t('c.unmark'),
        ),
      );
    }
  };
  draw();
  root.append(pageHeader(`${unit.emoji} ${tr(unit.title)}`, { back: '#/course' }), summary, h('div', { class: 'word-list' }, unit.items.map((v) => wordRow(v, draw))));
}
