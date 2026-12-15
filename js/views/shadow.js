// Shadowing: hear a sentence, say it aloud, see which words were recognised.
import { h, clear, sample, pageHeader, exampleTranslation } from '../ui.js';
import { t } from '../i18n.js';
import { VOCAB, LANG } from '../content.js';
import { STORIES } from '../content.js';
import { getState, settings } from '../store.js';
import { speak, canListen, listen, stopSpeaking } from '../speech.js';
import { normalize, stripAccents } from '../check.js';
import { noVoiceWarning } from './sounds.js';

/** Sentences to shadow: examples of words already met, plus sentences from stories. */
function sentencePool() {
  const st = getState();
  const known = VOCAB.filter((v) => st.cards[v.id]).map((v) => ({ fr: v.ex.plain, en: v.ex.en, pl: v.ex.pl }));
  const fromStories = STORIES.slice(0, 3)
    .concat(STORIES.filter((s) => st.stories[s.id]?.read))
    .flatMap((s) => s.sentences.map(([fr, en, pl]) => ({ fr: fr.replace(/^—\s*/, ''), en, pl })));
  const pool = [...known, ...fromStories].filter((s) => s.fr.split(' ').length >= 2 && s.fr.split(' ').length <= 12);
  return pool.length ? pool : VOCAB.slice(0, 30).map((v) => ({ fr: v.ex.plain, en: v.ex.en, pl: v.ex.pl }));
}

const words = (s) => stripAccents(normalize(s)).split(' ').filter(Boolean);

/** Share of the expected words found in the best transcript, and which ones. */
export function wordMatch(expected, transcripts) {
  const exp = words(expected);
  let best = { ratio: 0, hits: exp.map(() => false) };
  for (const tr of transcripts) {
    const got = new Set(words(tr));
    const hits = exp.map((w) => got.has(w));
    const ratio = exp.length ? hits.filter(Boolean).length / exp.length : 0;
    if (ratio > best.ratio) best = { ratio, hits };
  }
  return best;
}

export function renderShadow(root) {
  const pool = sentencePool();
  let current = null;

  const draw = () => {
    stopSpeaking();
    clear(root);
    let s;
    do s = sample(pool);
    while (pool.length > 1 && current && s.fr === current.fr);
    current = s;
    const trans = h('p', { class: 'translation', hidden: true }, exampleTranslation(s));
    const sentence = h('p', { class: 'sentence big', lang: LANG }, s.fr);
    const result = h('div', { class: 'feedback-line', role: 'status' });

    const speakBtn = canListen()
      ? h(
          'button',
          {
            class: 'btn primary big',
            type: 'button',
            onclick: async () => {
              speakBtn.disabled = true;
              result.className = 'feedback-line';
              result.textContent = t('fb.listening');
              try {
                const heard = await listen();
                const m = wordMatch(s.fr, heard);
                const tokens = s.fr.split(' ');
                // Colour each word by whether it was recognised.
                let k = 0;
                clear(sentence).append(
                  ...tokens.flatMap((tok, i) => {
                    const n = words(tok).length;
                    const ok = n === 0 || m.hits.slice(k, k + n).every(Boolean);
                    k += n;
                    return [h('span', { class: ok ? 'hit' : 'miss' }, tok), i < tokens.length - 1 ? ' ' : ''];
                  }),
                );
                const pct = Math.round(m.ratio * 100);
                result.className = `feedback-line ${pct >= 80 ? 'ok' : pct >= 50 ? 'almost' : 'bad'}`;
                result.textContent = `${pct >= 80 ? '✅' : pct >= 50 ? '🟡' : '🔁'} ${t('sh.match', { p: pct })}${heard[0] ? ` — “${heard[0]}”` : ''}`;
              } catch {
                result.textContent = t('fb.micError');
              }
              speakBtn.disabled = false;
            },
          },
          '🎤 ',
          t('sh.speak'),
        )
      : null;

    root.append(
      pageHeader(`🗣️ ${t('p.shadow')}`, { back: '#/practice' }),
      noVoiceWarning(),
      h('p', { class: 'muted' }, t('sh.explain')),
      canListen() && settings().speaking ? '' : h('div', { class: 'callout' }, '🎤 ', t('sh.noMic')),
      h(
        'section',
        { class: 'card shadow-card' },
        sentence,
        h('button', { class: 'btn ghost small', type: 'button', onclick: () => (trans.hidden = !trans.hidden) }, '💬 ', t('r.translations')),
        trans,
      ),
      h(
        'div',
        { class: 'row gap wrap center-row' },
        h('button', { class: 'btn big', type: 'button', onclick: () => speak(s.fr) }, '🔊 ', t('sh.listen')),
        h('button', { class: 'btn ghost', type: 'button', onclick: () => speak(s.fr, { slow: true }) }, '🐢'),
        settings().speaking ? speakBtn : null,
      ),
      result,
      h('button', { class: 'btn block', type: 'button', onclick: draw }, t('sh.next'), ' →'),
    );
    setTimeout(() => speak(s.fr), 300);
  };
  draw();
}
