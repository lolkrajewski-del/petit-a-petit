// Number listening drills: hear a number, type the digits (or choose them, in quick mode).
import { LANG } from '../content.js';
import { h, clear, sample, pageHeader, progressBar, multipleChoice } from '../ui.js';
import { icon } from '../icons.js';
import { t, tr, PRAISE } from '../i18n.js';
import { generateNumber, numberAnswerMatches, numberOptions } from '../numbers.js';
import { NUMBER_LEVELS, COURSE } from '../content.js';
import { getState, save, settings } from '../store.js';
import { speak, stopSpeaking } from '../speech.js';
import { setKeyHandler } from '../router.js';
import { noVoiceWarning } from './sounds.js';
import { explainDrill } from './explain.js';

const ROUNDS = 10;

export function renderNumbers(root) {
  clear(root);
  const st = getState();
  root.append(
    pageHeader(t('p.numbers'), { back: '#/practice' }),
    noVoiceWarning(),
    h('p', { class: 'muted' }, t('p.numbersSub')),
    h('h3', { class: 'section-title' }, t('num.level')),
    h(
      'div',
      { class: 'link-list' },
      NUMBER_LEVELS.map((l) => {
        const rec = st.numbers[l.id];
        return h(
          'a',
          { class: 'link-card', href: `#/numbers/${l.id}` },
          h('span', { class: 'emoji' }, '🔢'),
          h('span', { class: 'grow' }, h('b', {}, tr(l))),
          rec?.n ? h('span', { class: 'chip status-known' }, `${Math.round((rec.ok / rec.n) * 100)}%`) : h('span', { class: 'chev' }, '›'),
        );
      }),
    ),
  );
}

export function renderNumberDrill(root, { level }) {
  const lvl = NUMBER_LEVELS.find((l) => l.id === level);
  if (!lvl) return renderNumbers(root);
  let round = 0;
  let ok = 0;
  let last = null;

  const nextRound = () => {
    stopSpeaking();
    clear(root);
    if (round >= ROUNDS) return showResult();
    let q;
    do q = generateNumber(NUMBER_LEVELS, level);
    while (last && q.answer === last.answer);
    last = q;
    const play = (slow = false) => speak(q.say, { slow });
    let answered = false;

    const input = h('input', {
      class: 'answer-input number-input',
      type: 'text',
      inputmode: 'decimal',
      autocomplete: 'off',
      placeholder: '123',
      enterkeyhint: 'done',
    });
    const fb = h('div', { class: 'feedback-line', role: 'status' });
    const checkBtn = h('button', { class: 'btn primary', type: 'button', onclick: () => check() }, t('s.check'));
    const cont = h('button', { class: 'btn primary block', type: 'button', hidden: true, onclick: () => nextRound() }, t('s.continue'));

    function check() {
      if (answered || !input.value.trim()) return;
      grade(numberAnswerMatches(input.value, q.answer), input.value.trim());
    }
    function grade(right, chosen) {
      answered = true;
      round++;
      if (right) ok++;
      input.disabled = true;
      checkBtn.disabled = true;
      fb.className = `feedback-line ${right ? 'ok' : 'bad'}`;
      clear(fb).append(
        h('div', {}, right ? `✓ ${sample(PRAISE)}` : `✕ ${q.show}`),
        h('div', { class: 'words', lang: LANG }, `${t('num.words')}: `, h('b', {}, q.say)),
      );
      if (quick && right) {
        setTimeout(() => fb.isConnected && nextRound(), 1300);
        return;
      }
      cont.before(explainDrill(COURSE.explainNumber?.(q, { ok: right, chosen }), { title: q.show, next: nextRound }) ?? '');
      cont.hidden = false;
      setTimeout(() => setKeyHandler((e) => e.key === 'Enter' && nextRound()), 50);
    }
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        check();
      }
    });

    const quick = settings().quick;
    const opts = quick ? numberOptions(q) : [];
    const mc = quick ? multipleChoice({ options: opts.map((o) => ({ main: o })), correct: opts.indexOf(q.show), onAnswer: (right, i) => grade(right, opts[i]) }) : null;

    root.append(
      h('div', { class: 'session-header' }, h('a', { class: 'icon-btn quit', href: '#/numbers', 'aria-label': t('s.quit') }, icon('close')), progressBar(round / ROUNDS, 'stairs'), h('span', { class: 'counter' }, `${round + 1} / ${ROUNDS}`)),
      h('div', { class: 'prompt' }, h('div', { class: 'label' }, quick ? t('num.choose') : t('num.type')), h('p', { class: 'sublabel' }, tr(lvl))),
      h(
        'div',
        { class: 'big-listen' },
        h('button', { class: 'listen-btn', type: 'button', 'aria-label': t('s.replay'), onclick: () => play() }, icon('sound')),
        h('button', { class: 'slow-btn', type: 'button', onclick: () => play(true) }, h('span', { 'aria-hidden': 'true' }, '🐢'), t('s.slow')),
      ),
      quick ? mc.el : h('div', { class: 'row gap even' }, input, checkBtn),
      fb,
      cont,
    );
    setKeyHandler((e) => {
      if (e.key === ' ') {
        e.preventDefault();
        play();
      } else if (mc && Number(e.key) >= 1) mc.choose(Number(e.key) - 1);
    });
    setTimeout(() => {
      if (!fb.isConnected) return; // left already
      if (!quick) input.focus({ preventScroll: true });
      play();
    }, 250);
  };

  const showResult = () => {
    setKeyHandler(null);
    const st = getState();
    const rec = (st.numbers[level] ??= { n: 0, ok: 0 });
    rec.n += ROUNDS;
    rec.ok += ok;
    save(true);
    root.append(
      h(
        'div',
        { class: 'summary' },
        h('div', { class: 'big-emoji' }, ok >= 8 ? '🎉' : '🔢'),
        h('h1', {}, t('snd.result', { ok, n: ROUNDS })),
        h(
          'div',
          { class: 'stack' },
          h('button', { class: 'btn primary block', type: 'button', onclick: () => renderNumberDrill(root, { level }) }, t('snd.again')),
          h('a', { class: 'btn block', href: '#/numbers' }, t('c.back')),
        ),
      ),
    );
  };

  nextRound();
}
