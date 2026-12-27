// Pronunciation lessons with minimal-pair listening drills (High Variability Phonetic
// Training: many words, several voices, immediate feedback) and a speaking check.
import { h, clear, shuffle, sample, pageHeader, wireSayables, sayIt, progressBar, multipleChoice, speakBtn } from '../ui.js';
import { icon } from '../icons.js';
import { t, tr, PRAISE } from '../i18n.js';
import { SOUNDS, LANG, COURSE } from '../content.js';
import { getState, save, settings } from '../store.js';
import { speak, canSpeak, targetVoices, canListen, stopSpeaking } from '../speech.js';
import { setKeyHandler } from '../router.js';
import { explainDrill } from './explain.js';

const TRIALS = 12;

/** "word|meaning" → { word, meaning } */
const parsePairWord = (s) => {
  const [word, meaning = ''] = s.split('|');
  return { word, meaning };
};

export function noVoiceWarning() {
  // An empty string, not null: callers pass this straight to Element.append, which would print "null".
  return canSpeak() && targetVoices().length ? '' : h('div', { class: 'callout warn' }, '🔇 ', t('snd.noVoice'));
}

const accuracy = (rec) => (rec?.n ? Math.round((rec.ok / rec.n) * 100) : null);

export function renderSounds(root) {
  clear(root);
  const st = getState();
  root.append(
    pageHeader(t('p.sounds'), { back: '#/practice' }),
    noVoiceWarning(),
    h('p', { class: 'muted' }, t('p.soundsSub')),
    h(
      'div',
      { class: 'link-list' },
      SOUNDS.map((s) => {
        const acc = accuracy(st.sounds[s.id]);
        return h(
          'a',
          { class: 'link-card', href: `#/sounds/${s.id}` },
          h('span', { class: 'emoji' }, s.emoji),
          h('span', { class: 'grow' }, h('b', {}, tr(s.title)), h('small', { lang: LANG }, s.ipa)),
          acc != null ? h('span', { class: 'chip status-known' }, `${acc}%`) : h('span', { class: 'chev' }, '›'),
        );
      }),
    ),
  );
}

export function renderSound(root, { id }) {
  clear(root);
  const lesson = SOUNDS.find((s) => s.id === id);
  if (!lesson) return root.append(pageHeader('?', { back: '#/sounds' }));
  const body = h('article', { class: 'lesson-body', html: lesson.body });
  wireSayables(body);
  const acc = accuracy(getState().sounds[id]);

  root.append(
    pageHeader(`${lesson.emoji} ${tr(lesson.title)}`, { back: '#/sounds' }),
    noVoiceWarning(),
    h('div', { class: 'callout pl' }, `${COURSE.nativeFlag ?? '🇵🇱'} `, lesson.pl),
    body,
    h('h3', { class: 'section-title' }, t('snd.examples')),
    h(
      'div',
      { class: 'chips' },
      lesson.words.map((w) => h('button', { class: 'chip-btn', type: 'button', lang: LANG, onclick: () => speak(w) }, w)),
    ),
  );

  const actions = h('div', { class: 'stack sticky-actions' });
  if (lesson.pairs.length) {
    actions.append(
      h(
        'button',
        { class: 'btn primary block big', type: 'button', onclick: () => runDrill(root, lesson) },
        t('snd.drill'),
        acc != null ? ` · ${acc}%` : '',
      ),
    );
  }
  if (canListen() && settings().speaking) {
    actions.append(h('button', { class: 'btn block', type: 'button', onclick: () => runSpeaking(root, lesson) }, t('snd.speak')));
  }
  root.append(actions);
}

/** Minimal-pair identification: hear one word, pick it from its group. */
function runDrill(root, lesson) {
  let trial = 0;
  let ok = 0;
  const groups = lesson.pairs.map((g) => g.map(parsePairWord));

  const nextTrial = () => {
    stopSpeaking();
    clear(root);
    if (trial >= TRIALS) return showResult();
    const group = sample(groups);
    const options = shuffle(group);
    const correct = Math.floor(Math.random() * options.length);
    const target = options[correct].word;
    const play = (slow = false) => speak(target, { voice: settings().voice === 'auto' ? 'vary' : settings().voice, slow });

    const cont = h('button', { class: 'btn primary block', type: 'button', hidden: true, onclick: () => nextTrial() }, t('s.continue'));
    const verdict = h('div', { class: 'feedback-line', role: 'status' });
    const compare = h('div', { class: 'chips' });
    const mc = multipleChoice({
      options: options.map((o) => ({ main: o.word, sub: o.meaning, fr: true })),
      correct,
      onAnswer: (right, i) => {
        trial++;
        if (right) ok++;
        verdict.textContent = right ? `✓ ${sample(PRAISE)}` : `✕ ${target}`;
        verdict.className = `feedback-line ${right ? 'ok' : 'bad'}`;
        // Let the learner hear the contrast between the words of the group.
        compare.append(...options.map((o) => h('button', { class: 'chip-btn', type: 'button', lang: LANG, onclick: () => speak(o.word) }, o.word)));
        if (!right) cont.before(explainDrill(COURSE.explainSound?.(lesson, target, options[i].word), { title: target, next: nextTrial }) ?? '');
        cont.hidden = false;
        setKeyHandler((e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            nextTrial();
          }
        });
      },
    });
    root.append(
      h('div', { class: 'session-header' }, h('a', { class: 'icon-btn quit', href: `#/sounds/${lesson.id}`, 'aria-label': t('s.quit') }, icon('close')), progressBar(trial / TRIALS, 'stairs'), h('span', { class: 'counter' }, `${trial + 1} / ${TRIALS}`)),
      h('div', { class: 'prompt' }, h('div', { class: 'label' }, t('s.listenChoose')), h('p', { class: 'sublabel' }, t('snd.drillSub'))),
      h(
        'div',
        { class: 'big-listen' },
        h('button', { class: 'listen-btn', type: 'button', 'aria-label': t('s.replay'), onclick: () => play() }, icon('sound')),
        h('button', { class: 'slow-btn', type: 'button', onclick: () => play(true) }, h('span', { 'aria-hidden': 'true' }, '🐢'), t('s.slow')),
      ),
      mc.el,
      verdict,
      compare,
      cont,
    );
    setKeyHandler((e) => {
      if (e.key === ' ') {
        e.preventDefault();
        play();
      } else if (/^[1-9]$/.test(e.key)) mc.choose(Number(e.key) - 1);
    });
    setTimeout(() => verdict.isConnected && play(), 250);
  };

  const showResult = () => {
    setKeyHandler(null);
    const st = getState();
    const rec = (st.sounds[lesson.id] ??= { n: 0, ok: 0 });
    rec.n += TRIALS;
    rec.ok += ok;
    save(true);
    root.append(
      h(
        'div',
        { class: 'summary' },
        h('div', { class: 'big-emoji' }, ok >= TRIALS * 0.8 ? '🎉' : '👂'),
        h('h1', {}, t('snd.result', { ok, n: TRIALS })),
        h('p', { class: 'center muted' }, t('snd.accuracy', { p: accuracy(rec) })),
        h(
          'div',
          { class: 'stack' },
          h('button', { class: 'btn primary block', type: 'button', onclick: () => runDrill(root, lesson) }, t('snd.again')),
          h('a', { class: 'btn block', href: `#/sounds/${lesson.id}` }, t('c.back')),
        ),
      ),
    );
  };

  nextTrial();
}

/** Say each example word; speech recognition gives feedback. */
function runSpeaking(root, lesson) {
  clear(root);
  root.append(
    pageHeader(t('snd.speak'), { back: `#/sounds/${lesson.id}` }),
    h('p', { class: 'muted' }, t('sh.explain')),
    h(
      'div',
      { class: 'stack' },
      lesson.words.map((w) =>
        h(
          'div',
          { class: 'card speak-row' },
          h('div', { class: 'row gap' }, h('b', { class: 'fr big', lang: LANG }, w), h('span', { class: 'spacer' }), speakBtn(w)),
          sayIt(w),
        ),
      ),
    ),
  );
}
