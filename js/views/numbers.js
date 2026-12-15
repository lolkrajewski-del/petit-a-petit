// Number listening drills: hear a number, type the digits.
import { LANG } from '../content.js';
import { h, clear, sample, pageHeader, progressBar } from '../ui.js';
import { t, tr, PRAISE } from '../i18n.js';
import { generateNumber, numberAnswerMatches } from '../numbers.js';
import { NUMBER_LEVELS } from '../content.js';
import { getState, save } from '../store.js';
import { speak, stopSpeaking } from '../speech.js';
import { setKeyHandler } from '../router.js';
import { noVoiceWarning } from './sounds.js';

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
      answered = true;
      round++;
      const right = numberAnswerMatches(input.value, q.answer);
      if (right) ok++;
      input.disabled = true;
      checkBtn.disabled = true;
      fb.className = `feedback-line ${right ? 'ok' : 'bad'}`;
      clear(fb).append(
        h('div', {}, right ? `✅ ${sample(PRAISE)}` : `❌ ${q.show}`),
        h('div', { class: 'words', lang: LANG }, `${t('num.words')}: `, h('b', {}, q.say)),
      );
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

    root.append(
      h('div', { class: 'session-header' }, h('a', { class: 'btn ghost small', href: '#/numbers' }, '✕'), progressBar(round / ROUNDS), h('span', { class: 'counter' }, `${round + 1} / ${ROUNDS}`)),
      h('div', { class: 'prompt' }, h('div', { class: 'label' }, t('num.type')), h('p', { class: 'sublabel' }, tr(lvl))),
      h(
        'div',
        { class: 'big-listen' },
        h('button', { class: 'listen-btn', type: 'button', 'aria-label': t('s.replay'), onclick: () => play() }, '🔊'),
        h('button', { class: 'btn ghost small', type: 'button', onclick: () => play(true) }, '🐢 ', t('s.slow')),
      ),
      h('div', { class: 'row gap' }, input, checkBtn),
      fb,
      cont,
    );
    setKeyHandler((e) => {
      if (e.key === ' ') {
        e.preventDefault();
        play();
      }
    });
    setTimeout(() => {
      input.focus({ preventScroll: true });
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
          h('button', { class: 'btn primary block', type: 'button', onclick: () => renderNumberDrill(root, { level }) }, '🔁 ', t('snd.again')),
          h('a', { class: 'btn block', href: '#/numbers' }, t('c.back')),
        ),
      ),
    );
  };

  nextRound();
}
