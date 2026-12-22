// Placement test: short, adaptive, nothing to type. Ends with a suggested starting unit that the
// learner can change before anything is saved.
import { h, clear, shuffle, progressBar, speakBtn, meaningEl, meaning, meaningParts, exampleTranslation } from '../ui.js';
import { t, tr } from '../i18n.js';
import { UNIT_LIST, LESSONS, LANG, getItem } from '../content.js';
import { speak, canSpeak, targetVoices, voicesReady, stopSpeaking } from '../speech.js';
import { settings, updateSettings, getState } from '../store.js';
import { nearby, distractors, gapOptions } from '../quiz.js';
import { createTest, nextUnit, answer, estimate, isDone, pickQuestion, applyPlacement, MAX_QUESTIONS } from '../placement.js';
import { LEVEL_INFO } from '../levels.js';
import { levelBadge } from './levels.js';
import { setKeyHandler, navigate } from '../router.js';

export function renderPlacement(root) {
  clear(root);
  setKeyHandler((e) => e.key === 'Enter' && runTest(root));
  root.append(
    h(
      'div',
      { class: 'onboarding' },
      h('div', { class: 'big-emoji' }, '🎯'),
      h('h1', {}, t('plc.title')),
      h('p', { class: 'lead' }, t('plc.intro')),
      h('ul', { class: 'how' }, ['plc.how1', 'plc.how2', 'plc.how3'].map((k) => h('li', {}, t(k)))),
      h('button', { class: 'btn primary block big', type: 'button', onclick: () => runTest(root) }, '▶ ', t('plc.start')),
      h('a', { class: 'btn ghost block', href: '#/' }, t('s.later')),
    ),
  );
  voicesReady(); // Chrome lists its voices late: have them ready for the first question
}

function runTest(root) {
  const test = createTest(UNIT_LIST.length);
  const used = new Set();
  const answers = []; // { id, u, ok }
  const audio = canSpeak() && targetVoices().length > 0;
  let last = null;

  const bar = progressBar(0);
  const stage = h('div', { class: 'stage' });
  clear(root).append(
    h('div', { class: 'session' }, h('div', { class: 'session-header' }, h('a', { class: 'btn ghost small', href: '#/' }, '✕ ', t('s.quit')), bar), stage),
  );

  function next() {
    stopSpeaking();
    if (isDone(test)) return finish();
    let u = nextUnit(test);
    let q = pickQuestion(u, { used, last, audio });
    // A unit can run out of questions: take the closest one that still has some.
    for (let d = 1; !q && d < test.n; d++) {
      for (const v of [u - d, u + d]) if (!q && v >= 0 && v < test.n && (q = pickQuestion(v, { used, last, audio }))) u = v;
    }
    if (!q) return finish();
    used.add(q.id);
    last = q.type;
    bar.firstChild.style.width = `${Math.round((test.count / MAX_QUESTIONS) * 100)}%`;
    ask(q, u);
  }

  function ask({ id, type }, u) {
    const item = getItem(id);
    const { head, options, correct, play } = question(item, type);
    const pick = (i) => {
      if (stage.dataset.busy) return;
      stage.dataset.busy = '1';
      const ok = i === correct;
      answers.push({ id, u, ok });
      answer(test, u, ok);
      buttons[i]?.classList.add('selected'); // no right or wrong yet: results come at the end
      setTimeout(() => stage.isConnected && next(), 220);
    };
    const buttons = options.map((o, i) =>
      h(
        'button',
        { class: 'option', type: 'button', onclick: () => pick(i) },
        h('span', { class: 'key' }, String(i + 1)),
        h('span', { class: 'opt-text', lang: o.fr ? LANG : null }, o.main, o.sub ? h('small', {}, o.sub) : null),
      ),
    );
    clear(stage);
    delete stage.dataset.busy;
    window.scrollTo(0, 0);
    stage.append(
      h('div', { class: 'prompt' }, head),
      h('div', { class: 'options' }, buttons),
      h('button', { class: 'btn ghost block', type: 'button', onclick: () => pick(-1) }, '🤷 ', t('s.dontKnow')),
    );
    if (play) speak(play);
    setKeyHandler((e) => {
      const n = Number(e.key);
      if (n >= 1 && n <= buttons.length) pick(n - 1);
      else if (e.key === '0') pick(-1);
      else if (e.key === ' ' && play) {
        e.preventDefault();
        speak(play);
      }
    });
  }

  function finish() {
    stopSpeaking();
    setKeyHandler(null);
    renderResult(root, { k: estimate(test), answers });
  }

  next();
}

const gapped = (s) => {
  const [a, b = ''] = s.split(/\{[^}]+\}/);
  return [a, h('span', { class: 'gap' }, '_____'), b];
};

/** What to show for a question: { head, options, correct, play }. */
function question(item, type) {
  const label = (text) => h('div', { class: 'label' }, text);
  const listenTo = (text) =>
    h(
      'div',
      { class: 'big-listen' },
      h('button', { class: 'listen-btn', type: 'button', 'aria-label': t('s.replay'), onclick: () => speak(text) }, '🔊'),
      h('button', { class: 'btn ghost small', type: 'button', onclick: () => speak(text, { slow: true }) }, '🐢 ', t('s.slow')),
    );
  const strings = (list, right) => ({ options: list.map((o) => ({ main: o, fr: true })), correct: list.indexOf(right) });

  if (type === 'grammar') {
    if (item.exType === 'mc') {
      return { head: [label(t('s.choose')), h('p', { class: 'sentence', lang: LANG }, item.q)], ...strings(shuffle(item.options), item.answer) };
    }
    return {
      head: [
        label(t('s.cloze')),
        h('p', { class: 'sentence', lang: LANG }, gapped(item.fr)),
        item.hint ? h('p', { class: 'sublabel' }, '(', item.hint, ')') : null,
        h('p', { class: 'translation' }, exampleTranslation(item)),
      ],
      ...strings(shuffle(item.options), item.fr.match(/\{([^}]+)\}/)[1]),
    };
  }
  if (type === 'gap') {
    return {
      head: [label(t('s.cloze')), h('p', { class: 'sentence', lang: LANG }, gapped(item.ex.fr)), h('p', { class: 'translation' }, exampleTranslation(item.ex))],
      ...strings(gapOptions(item), item.ex.target),
    };
  }
  if (type === 'hear') {
    const others = shuffle(nearby(item, (v) => v.ex?.plain && meaning(v.ex) !== meaning(item.ex))).slice(0, 3);
    const list = shuffle([item, ...others]);
    return { head: [label(t('s.hear')), listenTo(item.ex.plain)], options: list.map((v) => meaningParts(v.ex)), correct: list.indexOf(item), play: item.ex.plain };
  }
  const list = shuffle([item, ...distractors(item)]);
  if (type === 'listen') return { head: [label(t('s.listenChoose')), listenTo(item.fr)], options: list.map((v) => meaningParts(v)), correct: list.indexOf(item), play: item.fr };
  return { head: [label(t('s.chooseFr')), meaningEl(item, 'large')], options: list.map((v) => ({ main: v.fr, fr: true })), correct: list.indexOf(item) };
}

function renderResult(root, { k, answers }) {
  clear(root);
  window.scrollTo(0, 0);
  const n = UNIT_LIST.length;
  const correct = answers.filter((a) => a.ok).length;
  const missed = answers.filter((a) => !a.ok);
  const levelAt = (i) => UNIT_LIST[Math.min(i, n - 1)].level;
  const level = levelAt(k);
  const unitName = (i) => `${i + 1}. ${tr(UNIT_LIST[i].title)}`;
  const returning = Object.keys(getState().cards).length > 0;

  let start = k;
  const advice = h('p', { class: 'lead' });
  const apply = h('button', {
    class: 'btn primary block big',
    type: 'button',
    onclick: () => {
      applyPlacement(start, { missed: missed.map((a) => a.id), asked: answers.length, correct });
      if (!settings().onboarded) updateSettings({ onboarded: true });
      navigate('#/');
    },
  });
  const draw = () => {
    advice.textContent = start >= n ? t('plc.all') : start === 0 ? t('plc.zero') : t('plc.advice', { n: start });
    apply.textContent = start >= n ? `▶ ${t('plc.applyAll')}` : `▶ ${t('plc.apply', { unit: unitName(start) })}`;
  };
  // The learner decides: any unit can be the starting point.
  const levels = [...new Set(UNIT_LIST.map((u) => u.level))];
  const select = h(
    'select',
    {
      'aria-label': t('plc.choose'),
      onchange: (e) => {
        start = Number(e.target.value);
        draw();
      },
    },
    levels.map((lvl) =>
      h(
        'optgroup',
        { label: `${lvl} · ${tr(LEVEL_INFO[lvl].name)}` },
        UNIT_LIST.map((u, i) => (u.level === lvl ? h('option', { value: String(i), selected: i === k }, `${unitName(i)}${i === k ? ` ← ${t('plc.suggested')}` : ''}`) : null)),
      ),
    ),
    h('option', { value: String(n), selected: k === n }, t('plc.allOption')),
  );
  draw();

  const rows = levels.map((lvl) => {
    const of = answers.filter((a) => levelAt(a.u) === lvl);
    if (!of.length) return null;
    const ok = of.filter((a) => a.ok).length;
    return h('div', { class: 'plc-row' }, levelBadge(lvl, 'small'), h('div', { class: 'grow' }, progressBar(ok / of.length, 'thin')), h('small', { class: 'muted' }, `${ok} / ${of.length}`));
  });

  root.append(
    h(
      'div',
      { class: 'onboarding' },
      levelBadge(level, 'big'),
      h('h1', {}, k >= n ? t('plc.resultTop', { lvl: level }) : t('plc.result', { lvl: level })),
      h('p', { class: 'muted plc-score' }, t('plc.score', { ok: correct, n: answers.length })),
      h('div', { class: 'card plc-levels' }, rows),
      advice,
      h('label', { class: 'field plc-choose' }, h('span', { class: 'label' }, t('plc.choose')), select),
      apply,
      h('p', { class: 'muted small' }, t(returning ? 'plc.keepNote' : 'plc.checkNote')),
      missed.length ? h('details', { class: 'plc-missed' }, h('summary', {}, t('plc.missed', { n: missed.length })), missed.map((a) => missedRow(getItem(a.id)))) : null,
      h('div', { class: 'row gap wrap center-row' }, h('button', { class: 'btn ghost small', type: 'button', onclick: () => renderPlacement(root) }, '🔁 ', t('plc.again')), h('a', { class: 'btn ghost small', href: '#/' }, t('plc.dontApply'))),
    ),
  );
}

function missedRow(item) {
  if (item.kind === 'vocab') return h('div', { class: 'plc-miss' }, speakBtn(item.fr), h('b', { lang: LANG }, item.fr), h('span', {}, meaning(item)));
  const text = item.exType === 'mc' ? (item.q.includes('___') ? item.q.replace('___', item.answer) : `${item.q} → ${item.answer}`) : item.fr.replace(/[{}]/g, '');
  const lesson = LESSONS.find((l) => l.id === item.lesson);
  return h('div', { class: 'plc-miss' }, speakBtn(text.replace(/\(.*?\)/g, '')), h('b', { lang: LANG }, text), h('a', { href: `#/grammar/${lesson.id}` }, `📘 ${tr(lesson.title)}`));
}
