// Progress: stat tiles, review history, forecast, study calendar and unit progress.
import { h, clear, progressBar } from '../ui.js';
import { courseLevels, levelStatus } from '../levels.js';
import { levelList } from './levels.js';
import { t, tr, lang } from '../i18n.js';
import { getState, streak, dayKey } from '../store.js';
import { vocabStats, coverage, forecast, trueRetention, statusOf } from '../srs.js';
import { UNIT_LIST, LESSONS } from '../content.js';
import { STORIES, EXTRA } from '../content.js';
import { DAY } from '../fsrs.js';

const fmtDay = (ts) => new Intl.DateTimeFormat(lang() === 'pl' ? 'pl-PL' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(ts);
const fmtNum = (n) => new Intl.NumberFormat(lang() === 'pl' ? 'pl-PL' : 'en-GB').format(n);

function tile(value, label, note) {
  return h('div', { class: 'stat-tile' }, h('span', { class: 'stat-label' }, label), h('b', { class: 'stat-value' }, value, note ? h('small', {}, ` ${note}`) : null));
}

/** Round up to a clean axis maximum (1, 2, 5 × 10^k). */
function niceMax(v) {
  if (v <= 5) return 5;
  const p = 10 ** Math.floor(Math.log10(v));
  return [1, 2, 5, 10].map((m) => m * p).find((m) => m >= v);
}

/**
 * Single-series column chart. Every column is focusable and reports its value in the
 * readout line (hover, tap or keyboard); a table view carries all values too.
 */
function columnChart({ title, points, unit, emphasis }) {
  const max = niceMax(Math.max(1, ...points.map((p) => p.value)));
  const readout = h('div', { class: 'chart-readout', 'aria-live': 'polite' }, ' ');
  const show = (p) => {
    clear(readout).append(h('b', {}, fmtNum(p.value)), ` ${unit} · ${p.label}`);
  };
  const reset = () => {
    const p = points[emphasis];
    if (p) show(p);
  };
  const cols = points.map((p, i) =>
    h(
      'button',
      {
        class: `col ${i === emphasis ? 'em' : ''}`,
        type: 'button',
        'aria-label': `${p.label}: ${p.value} ${unit}`,
        onpointerenter: () => show(p),
        onfocus: () => show(p),
        onclick: () => show(p),
      },
      h('span', { class: 'bar', style: { height: `${(p.value / max) * 100}%` } }),
    ),
  );
  const table = h(
    'details',
    { class: 'table-view' },
    h('summary', {}, '⋯'),
    h('table', {}, h('tbody', {}, points.map((p) => h('tr', {}, h('td', {}, p.label), h('td', { class: 'num' }, fmtNum(p.value)))))),
  );
  const chart = h(
    'div',
    { class: 'col-chart', onpointerleave: reset },
    h('div', { class: 'axis-max' }, fmtNum(max)),
    h('div', { class: 'plot' }, h('div', { class: 'grid-max' }), cols),
    h('div', { class: 'axis-x' }, h('span', {}, points[0].short), h('span', {}, points[points.length - 1].short)),
  );
  reset();
  return h('section', { class: 'card chart-card' }, h('h3', {}, title), readout, chart, table);
}

/** Study calendar: one cell per day for the last 18 weeks, darker = more answers. */
function heatmap(days) {
  const weeks = 18;
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const dow = (today.getDay() + 6) % 7; // Monday = 0
  const start = today.getTime() - (weeks * 7 - 7 + dow) * DAY;
  const counts = [];
  for (let ts = start; ts <= today.getTime(); ts += DAY) counts.push({ ts, n: days[dayKey(ts)]?.rev ?? 0 });
  const max = Math.max(1, ...counts.map((c) => c.n));
  const level = (n) => (n === 0 ? 0 : Math.min(4, 1 + Math.floor((n / max) * 3.999)));
  const readout = h('div', { class: 'chart-readout', 'aria-live': 'polite' }, ' ');
  const show = (c) => clear(readout).append(h('b', {}, fmtNum(c.n)), ` ${t('s.answered')} · ${fmtDay(c.ts)}`);
  const cells = counts.map((c) =>
    h('button', {
      class: `cell l${level(c.n)}`,
      type: 'button',
      'aria-label': `${fmtDay(c.ts)}: ${c.n}`,
      onpointerenter: () => show(c),
      onfocus: () => show(c),
      onclick: () => show(c),
    }),
  );
  const legend = h('div', { class: 'heat-legend' }, h('span', {}, '0'), [0, 1, 2, 3, 4].map((l) => h('span', { class: `cell l${l}` })), h('span', {}, fmtNum(max)));
  return h('section', { class: 'card chart-card' }, h('h3', {}, t('st.calendar')), readout, h('div', { class: 'heatmap' }, cells), legend);
}

export function renderStats(root) {
  clear(root);
  const st = getState();
  const vs = vocabStats();
  const ret = trueRetention(30);
  const allDays = Object.values(st.days);
  const totalAnswers = allDays.reduce((a, d) => a + (d.rev ?? 0), 0);
  const minutes = Math.round(allDays.reduce((a, d) => a + (d.ms ?? 0), 0) / 60000);
  const lessonsDone = LESSONS.filter((l) => st.lessons[l.id]?.done).length;
  const storiesRead = STORIES.filter((s) => st.stories[s.id]?.read).length;
  const snd = Object.values(st.sounds).reduce((a, r) => ({ n: a.n + r.n, ok: a.ok + r.ok }), { n: 0, ok: 0 });

  root.append(
    h(
      'header',
      { class: 'page-header flood hero-figure' },
      h('h1', {}, t('nav.progress')),
      h('p', {}, h('b', {}, `${Math.round(coverage(vs.known) * 100)}%`), ' ', t('st.coverage')),
      progressBar(coverage(vs.known), 'stairs'),
      h('small', {}, t('st.coverageNote')),
    ),
    h(
      'div',
      { class: 'stat-grid' },
      tile(fmtNum(vs.known), t('st.words'), `/ ${fmtNum(vs.total)}`),
      tile(fmtNum(vs.mastered), t('st.mastered')),
      tile(`${streak()}`, t('st.streak')),
      tile(ret == null ? '—' : `${Math.round(ret * 100)}%`, t('st.retention')),
      tile(fmtNum(minutes), t('st.time')),
      tile(fmtNum(totalAnswers), t('st.total')),
      tile(`${lessonsDone} / ${LESSONS.length}`, t('st.lessons')),
      tile(`${storiesRead} / ${STORIES.length}`, t('st.stories')),
      EXTRA.length ? tile(`${EXTRA.filter((s) => st.extra[s.id]).length} / ${EXTRA.length}`, t('x.sets')) : null,
      snd.n ? tile(`${Math.round((snd.ok / snd.n) * 100)}%`, t('st.sounds')) : null,
    ),
  );

  // CEFR levels
  if (courseLevels().length) root.append(h('h2', { class: 'section-title' }, t('lvl.levels')), levelList(levelStatus()));

  // Reviews over the last 30 days (today emphasised).
  const now = Date.now();
  const past = [];
  for (let i = 29; i >= 0; i--) {
    const ts = now - i * DAY;
    past.push({ value: st.days[dayKey(ts)]?.rev ?? 0, label: fmtDay(ts), short: i === 0 ? '↑' : new Date(ts).toLocaleDateString(lang(), { day: 'numeric', month: 'short' }) });
  }
  past[past.length - 1].short = lang() === 'pl' ? 'dziś' : 'today';
  root.append(columnChart({ title: t('st.reviews30'), points: past, unit: t('s.answered'), emphasis: past.length - 1 }));

  // Forecast for the next 14 days.
  const fc = forecast(14).map((value, i) => {
    const ts = now + i * DAY;
    return { value, label: fmtDay(ts), short: new Date(ts).toLocaleDateString(lang(), { day: 'numeric', month: 'short' }) };
  });
  fc[0].short = lang() === 'pl' ? 'dziś' : 'today';
  root.append(columnChart({ title: t('st.forecast'), points: fc, unit: t('home.reviews'), emphasis: 0 }));

  root.append(heatmap(st.days));

  // Units
  root.append(
    h('h2', { class: 'section-title' }, t('st.units')),
    h(
      'div',
      { class: 'card unit-progress' },
      UNIT_LIST.map((u) => {
        const learned = u.items.filter((v) => statusOf(v.id) !== 'new').length;
        return h(
          'a',
          { class: 'unit-row', href: `#/unit/${u.id}` },
          h('span', { class: 'emoji' }, u.emoji),
          h('span', { class: 'grow' }, h('span', { class: 'row' }, h('span', { class: 'grow' }, tr(u.title)), h('small', { class: 'muted' }, `${learned}/${u.items.length}`)), progressBar(learned / u.items.length, 'thin')),
        );
      }),
    ),
  );
}
