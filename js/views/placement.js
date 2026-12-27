// Placement test: short, adaptive, nothing to type. First tap the words one knows, then answer
// questions. Ends with a suggested starting unit that the learner can change before anything is saved.
import { h, clear, shuffle, progressBar, speakBtn, meaningEl, meaning, meaningParts, exampleTranslation, pageHeader, toast, fit } from '../ui.js';
import { icon } from '../icons.js';
import { t, tr } from '../i18n.js';
import { UNIT_LIST, LESSONS, LANG, getItem } from '../content.js';
import { speak, canSpeak, targetVoices, voicesReady, stopSpeaking } from '../speech.js';
import { settings, updateSettings, getState } from '../store.js';
import { gapOptions } from '../quiz.js';
import { displayAlternatives } from '../check.js';
import {
  createTest, pickWords, answerWords, wordsDone, nextQuestion, answer, isDone, estimate, range, likelyLevels, knownByUnit, wrongOptions,
  applyPlacement, assumedByUnit, stepBack, isCognate, WORD_SCREENS, MAX_QUESTIONS,
} from '../placement.js';
import { LEVEL_INFO } from '../levels.js';
import { levelBadge } from './levels.js';
import { setKeyHandler, navigate } from '../router.js';
import { lessonLink } from './explain.js';

export function renderPlacement(root) {
  clear(root);
  setKeyHandler((e) => e.key === 'Enter' && runTest(root));
  root.append(
    h(
      'div',
      { class: 'onboarding' },
      h('div', { class: 'big-emoji' }, '🎯'),
      h('h1', { style: fit(t('plc.title')) }, t('plc.title')),
      h('p', { class: 'lead' }, t('plc.intro')),
      h('ul', { class: 'how' }, ['plc.how1', 'plc.how2', 'plc.how3'].map((k) => h('li', {}, t(k)))),
      h('button', { class: 'btn primary block big', type: 'button', onclick: () => runTest(root) }, t('plc.start')),
      h('a', { class: 'btn ghost block', href: '#/' }, t('s.later')),
    ),
  );
  voicesReady(); // Chrome lists its voices late: have them ready for the first question
}

function runTest(root) {
  const test = createTest(UNIT_LIST.length);
  const audio = canSpeak() && targetVoices().length > 0;

  const bar = progressBar(0, 'stairs');
  const stage = h('div', { class: 'stage' });
  clear(root).append(
    h('div', { class: 'session' }, h('div', { class: 'session-header' }, h('a', { class: 'icon-btn quit', href: '#/', 'aria-label': t('s.quit') }, icon('close')), bar), stage),
  );

  const WORD_PART = 0.25; // of the progress bar
  const progress = (part) => (bar.firstChild.style.width = `${Math.round(part * 100)}%`);

  function next() {
    stopSpeaking();
    if (!wordsDone(test)) {
      progress((test.screens / WORD_SCREENS) * WORD_PART);
      return askWords(pickWords(test));
    }
    const q = isDone(test) ? null : nextQuestion(test, { audio });
    if (!q) return finish();
    progress(WORD_PART + (test.answers.length / MAX_QUESTIONS) * (1 - WORD_PART));
    ask(q);
  }

  /** A screen of words: tap the ones you know. */
  function askWords(words) {
    const tapped = new Set();
    const go = h('button', { class: 'btn primary main', type: 'button', onclick: done });
    const label = () => (go.textContent = tapped.size ? t('s.continue') : t('plc.noneOfThese'));
    function done() {
      setKeyHandler(null);
      answerWords(test, words.map((w) => ({ ...w, tapped: tapped.has(w.id) })));
      next();
    }
    const buttons = words.map(({ id }) => {
      const button = h('button', { class: 'word-check-word', type: 'button', 'aria-pressed': 'false', lang: LANG, onclick: toggle }, displayAlternatives(getItem(id).fr)[0]);
      function toggle() {
        if (!tapped.delete(id)) tapped.add(id);
        button.setAttribute('aria-pressed', String(tapped.has(id)));
        label();
      }
      return button;
    });
    label();
    clear(stage);
    window.scrollTo(0, 0);
    stage.append(
      h('div', { class: 'prompt' }, h('div', { class: 'label' }, t('plc.whichKnown')), h('p', { class: 'sublabel' }, t('plc.whichKnownHint'))),
      h('div', { class: 'word-check' }, buttons),
      h('div', { class: 'action-bar' }, go),
    );
    // Enter on a word taps that word; anywhere else it goes on.
    setKeyHandler((e) => e.key === 'Enter' && !stage.contains(document.activeElement) && done());
  }

  function ask(q) {
    const { head, options, correct, play } = question(getItem(q.id), q.type);
    const pick = (i) => {
      if (stage.dataset.busy) return;
      stage.dataset.busy = '1';
      answer(test, { ...q, result: i === correct ? 'ok' : i < 0 ? 'idk' : 'wrong' });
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
      h('button', { class: 'btn ghost block', type: 'button', onclick: () => pick(-1) }, t('s.dontKnow')),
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
    renderResult(root, test);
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
      h('button', { class: 'listen-btn', type: 'button', 'aria-label': t('s.replay'), onclick: () => speak(text) }, icon('sound')),
      h('button', { class: 'slow-btn', type: 'button', onclick: () => speak(text, { slow: true }) }, h('span', { 'aria-hidden': 'true' }, '🐢'), t('s.slow')),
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
  const list = shuffle([item, ...wrongOptions(item)]);
  const correct = list.indexOf(item);
  if (type === 'listen') return { head: [label(t('s.listenChoose')), listenTo(item.fr)], options: list.map((v) => meaningParts(v)), correct, play: item.fr };
  if (type === 'means') return { head: [label(t('s.whatMeans')), h('div', { class: 'sentence big', lang: LANG }, item.fr)], options: list.map((v) => meaningParts(v)), correct };
  return { head: [label(t('s.chooseFr')), meaningEl(item, 'large')], options: list.map((v) => ({ main: v.fr, fr: true })), correct };
}

const unitName = (i) => `${i + 1}. ${tr(UNIT_LIST[i].title)}`;

/**
 * Choose a starting unit: one step earlier or later, or any unit from the list. Shows a few of the
 * unit's words without their meaning, so the learner can check whether they really know them.
 */
function unitPicker({ value, max, suggested = null, linkUnit = false, onChange }) {
  const n = UNIT_LIST.length;
  const levels = [...new Set(UNIT_LIST.slice(0, max + 1).map((u) => u.level))];
  const option = (i) => h('option', { value: String(i) }, `${unitName(i)}${i === suggested ? ` ← ${t('plc.suggested')}` : ''}`);
  const select = h(
    'select',
    { 'aria-label': t('plc.choose'), onchange: () => set(Number(select.value)) },
    levels.map((lvl) => h('optgroup', { label: `${lvl} · ${tr(LEVEL_INFO[lvl].name)}` }, UNIT_LIST.map((u, i) => (u.level === lvl && i <= max ? option(i) : null)))),
    max >= n ? h('option', { value: String(n) }, t('plc.allOption')) : null,
  );
  const step = (by, label) => h('button', { class: 'btn', type: 'button', onclick: () => set(Number(select.value) + by) }, label);
  const earlier = step(-1, `← ${t('plc.earlier')}`);
  const later = step(1, `${t('plc.later')} →`);
  const words = h('div', { class: 'plc-words' });
  const set = (i) => {
    select.value = String(i);
    earlier.disabled = i <= 0;
    later.disabled = i >= max;
    clear(words);
    if (i < n) {
      const items = UNIT_LIST[i].items;
      const fair = items.filter((v) => !isCognate(v));
      const sample = (fair.length >= 5 ? fair : items).slice(0, 5);
      words.append(h('p', { class: 'muted small' }, t('plc.sample')), h('p', { lang: LANG }, sample.map((v) => v.fr).join(' · ')), linkUnit ? h('a', { class: 'small', href: `#/unit/${UNIT_LIST[i].id}` }, t('plc.seeUnit')) : '');
    }
    onChange(i);
  };
  set(value);
  return h('div', { class: 'field plc-choose' }, h('span', { class: 'label' }, t('plc.choose')), select, h('div', { class: 'plc-steps' }, earlier, later), words);
}

/** After the test, or any time later: "I don't know this much after all". */
export function renderStepBack(root) {
  clear(root);
  setKeyHandler(null);
  const assumed = assumedByUnit();
  const last = assumed.map((ids) => ids.length > 0).lastIndexOf(true);
  root.append(pageHeader(t('plc.backTitle'), { back: '#/settings' }));
  if (last < 0) return root.append(h('p', {}, t('plc.backNone')), h('a', { class: 'btn primary block', href: '#/' }, t('plc.backHome')));

  let start;
  const effect = h('p', {});
  const apply = h('button', {
    class: 'btn primary block big',
    type: 'button',
    onclick: () => {
      stepBack(start);
      toast(t('plc.backDone', { n: start + 1 }));
      navigate('#/');
    },
  });
  const picker = unitPicker({
    value: Math.max(0, last - 2), // three units back
    max: last,
    linkUnit: true,
    onChange: (i) => {
      start = i;
      effect.textContent = t('plc.backEffect', { n: assumed.slice(i).flat().length });
      apply.textContent = t('plc.apply', { unit: unitName(i) });
      apply.setAttribute('style', fit(apply.textContent));
    },
  });
  root.append(h('div', { class: 'stack' }, h('p', {}, t('plc.backIntro')), h('div', { class: 'card' }, picker, effect), apply, h('p', { class: 'muted small' }, t('plc.backNote'))));
}

function renderResult(root, test) {
  clear(root);
  window.scrollTo(0, 0);
  const n = UNIT_LIST.length;
  const k = estimate(test);
  const [from, to] = range(test).map((i) => Math.min(i + 1, n));
  const { answers, words } = test;
  const correct = answers.filter((a) => a.result === 'ok').length;
  // Words not tapped count as missed too: those below the start come first in the next sessions.
  const missed = [...answers.filter((a) => a.result !== 'ok'), ...words.filter((w) => !w.tapped)];
  const toBrushUp = missed.filter((a) => a.u < k || a.result);
  const levelAt = (i) => UNIT_LIST[Math.min(i, n - 1)].level;
  const level = levelAt(k);
  const [lower, upper] = likelyLevels(test);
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
    apply.textContent = start >= n ? t('plc.applyAll') : t('plc.apply', { unit: unitName(start) });
    apply.setAttribute('style', fit(apply.textContent));
  };
  const levels = [...new Set(UNIT_LIST.map((u) => u.level))];
  // The learner decides: any unit can be the starting point.
  const picker = unitPicker({
    value: k,
    max: n,
    suggested: k,
    onChange: (i) => {
      start = i;
      draw();
    },
  });

  const known = knownByUnit(test);
  const rows = levels.map((lvl) => {
    const of = known.filter((_, i) => levelAt(i) === lvl);
    const part = of.reduce((a, b) => a + b, 0) / of.length;
    return h('div', { class: 'plc-row' }, levelBadge(lvl, 'small'), h('div', { class: 'grow' }, progressBar(part, 'thin')), h('small', { class: 'muted' }, `${Math.round(part * 100)}%`));
  });
  const heading = k >= n ? t('plc.resultTop', { lvl: level }) : upper ? t('plc.between', { a: lower, b: upper }) : t('plc.result', { lvl: level });

  root.append(
    h(
      'div',
      { class: 'onboarding' },
      levelBadge(level, 'big'),
      h('h1', {}, heading),
      h('div', { class: 'card plc-levels' }, h('p', { class: 'muted' }, t('plc.known')), rows),
      advice,
      picker,
      from < to && k < n ? h('p', { class: 'muted' }, t('plc.range', { a: from, b: to })) : null,
      k > 0 ? h('p', { class: 'muted' }, t('plc.kind')) : null,
      apply,
      h('p', { class: 'muted small' }, t(returning ? 'plc.keepNote' : 'plc.checkNote')),
      toBrushUp.length ? h('details', { class: 'plc-missed' }, h('summary', {}, t('plc.missed', { n: toBrushUp.length })), toBrushUp.map((a) => missedRow(getItem(a.id)))) : null,
      h('div', { class: 'row gap wrap center-row' }, h('button', { class: 'btn ghost small', type: 'button', onclick: () => renderPlacement(root) }, t('plc.again')), h('a', { class: 'btn ghost small', href: '#/' }, t('plc.dontApply'))),
    ),
  );
}

function missedRow(item) {
  if (item.kind === 'vocab') return h('div', { class: 'plc-miss' }, speakBtn(item.fr), h('b', { lang: LANG }, item.fr), h('span', {}, meaning(item)));
  const text = item.exType === 'mc' ? (item.q.includes('___') ? item.q.replace('___', item.answer) : `${item.q} → ${item.answer}`) : item.fr.replace(/[{}]/g, '');
  const lesson = LESSONS.find((l) => l.id === item.lesson);
  return h('div', { class: 'plc-miss' }, speakBtn(text.replace(/\(.*?\)/g, '')), h('b', { lang: LANG }, text), lessonLink(lesson, tr(lesson.title), { back: t('c.back') }));
}
