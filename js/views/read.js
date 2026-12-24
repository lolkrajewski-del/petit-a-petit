// Graded stories: listen sentence by sentence, tap words to look them up, then a short quiz.
import { h, clear, sample, speakBtn, pageHeader, multipleChoice, meaning } from '../ui.js';
import { icon } from '../icons.js';
import { t, PRAISE } from '../i18n.js';
import { STORIES, LANG } from '../content.js';
import { UNIT_LIST, lookupWord, prepareLookup } from '../content.js';
import { getState, save, settings } from '../store.js';
import { speak, stopSpeaking } from '../speech.js';
import { noVoiceWarning } from './sounds.js';

export function renderStories(root) {
  clear(root);
  const st = getState();
  root.append(
    pageHeader(t('p.read'), { back: '#/practice' }),
    h('p', { class: 'muted' }, t('p.readSub')),
    h(
      'div',
      { class: 'link-list' },
      STORIES.map((s) => {
        const rec = st.stories[s.id];
        const unitN = UNIT_LIST.findIndex((u) => u.id === s.after) + 1;
        return h(
          'a',
          { class: 'link-card', href: `#/read/${s.id}` },
          h('span', { class: 'emoji' }, s.emoji),
          h('span', { class: 'grow' }, h('b', { lang: LANG }, s.title), h('small', {}, `${s.level} · ${t('c.after', { n: unitN })}`)),
          rec?.read ? h('span', { class: 'chip status-known' }, '✓ ', t('r.read')) : h('span', { class: 'chev' }, '›'),
        );
      }),
    ),
  );
}

/** Interface text with 💬 drawn as the icon on the button it stands for. */
const withIcon = (text) => text.split('💬').flatMap((part, i) => (i ? [icon('translate'), part] : [part]));

const translationOf = ([, en, pl]) => meaning({ en, pl });

/** Split a sentence into word and non-word tokens, keeping elisions like "j’" attached. */
function tokenize(sentence) {
  return sentence.match(/[\p{L}’'-]+|[^\p{L}’'-]+/gu) ?? [];
}

export function renderStory(root, { id }) {
  clear(root);
  const story = STORIES.find((s) => s.id === id);
  if (!story) return root.append(pageHeader('?', { back: '#/read' }));
  let playing = false;
  let showAll = false;
  const popover = h('div', { class: 'popover', hidden: true, role: 'dialog' });
  const rows = [];

  const closePopover = () => (popover.hidden = true);

  function showWord(word, anchor) {
    const hit = lookupWord(word, story.glossary);
    clear(popover);
    const clean = word.replace(/^[’'-]+|[’'-]+$/g, '');
    popover.append(
      h('div', { class: 'row gap' }, h('b', { lang: LANG }, hit?.fr ?? clean), speakBtn(clean), h('span', { class: 'spacer' }), h('button', { class: 'icon-btn', type: 'button', 'aria-label': t('ui.close'), onclick: closePopover }, icon('close'))),
      hit ? h('div', {}, hit.gloss ?? translationOf([null, hit.en, hit.pl])) : h('div', { class: 'muted small inline-icon' }, withIcon(t('r.notFound'))),
    );
    popover.hidden = false;
    const r = anchor.getBoundingClientRect();
    const host = root.getBoundingClientRect();
    // Below the word, or above it when the bottom of the screen (and the navigation) would cover it.
    const height = popover.offsetHeight;
    const navTop = document.getElementById('nav').getBoundingClientRect().top || window.innerHeight; // 0: at the side
    const below = r.bottom + 6 + height < navTop;
    popover.style.top = `${(below ? r.bottom + 6 : r.top - height - 6) - host.top}px`;
    popover.style.left = `${Math.max(0, Math.min(r.left - host.left - 20, host.width - 260))}px`;
  }

  story.sentences.forEach((sent, i) => {
    const words = tokenize(sent[0]).map((tok) =>
      /\p{L}/u.test(tok)
        ? h(
            'span',
            {
              class: 'w',
              onclick: (e) => {
                e.stopPropagation();
                showWord(tok, e.currentTarget);
              },
            },
            tok,
          )
        : tok,
    );
    const trans = h('div', { class: 'translation', hidden: true }, translationOf(sent));
    const row = h(
      'div',
      { class: 'story-line' },
      h('p', { class: 'sentence', lang: LANG }, words),
      h(
        'div',
        { class: 'line-tools' },
        h('button', { class: 'icon-btn', type: 'button', 'aria-label': t('s.replay'), onclick: () => playFrom(i, true) }, icon('sound')),
        h('button', { class: 'icon-btn', type: 'button', 'aria-label': t('r.translations'), onclick: () => (trans.hidden = !trans.hidden) }, icon('translate')),
      ),
      trans,
    );
    rows.push({ row, trans, text: sent[0] });
  });

  async function playFrom(start, single = false) {
    stopSpeaking();
    playing = true;
    playBtn.textContent = `⏹ ${t('r.stop')}`;
    for (let i = start; i < rows.length && playing; i++) {
      rows.forEach((r, j) => r.row.classList.toggle('active', j === i));
      rows[i].row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      await speak(rows[i].text);
      if (single) break;
      await new Promise((r) => setTimeout(r, 350));
    }
    rows.forEach((r) => r.row.classList.remove('active'));
    playing = false;
    playBtn.textContent = `▶ ${t('r.playAll')}`;
  }

  const playBtn = h(
    'button',
    {
      class: 'btn primary',
      type: 'button',
      onclick: () => {
        if (playing) {
          playing = false;
          stopSpeaking();
        } else playFrom(0);
      },
    },
    `▶ ${t('r.playAll')}`,
  );
  const transBtn = h(
    'button',
    {
      class: 'btn ghost',
      type: 'button',
      onclick: () => {
        showAll = !showAll;
        rows.forEach((r) => (r.trans.hidden = !showAll));
        transBtn.classList.toggle('on', showAll);
      },
    },
    icon('translate'),
    t('r.translations'),
  );

  // Quiz
  let score = 0;
  let answered = 0;
  const finishBtn = h(
    'button',
    {
      class: 'btn primary block big',
      type: 'button',
      onclick: () => {
        stopSpeaking();
        const st = getState();
        st.stories[id] = { read: true, at: Date.now(), score: story.questions.length ? score / story.questions.length : 1 };
        save(true);
        location.hash = '#/read';
      },
    },
    '✓ ',
    t('r.finish'),
  );
  const quiz = h(
    'section',
    { class: 'quiz' },
    h('h3', { class: 'section-title' }, '❓ ', t('r.quiz')),
    story.questions.map((q) => {
      const line = h('div', { class: 'feedback-line' });
      const mc = multipleChoice({
        options: q.options.map((o) => ({ main: o, fr: true })),
        correct: q.answer,
        onAnswer: (right) => {
          answered++;
          if (right) score++;
          line.textContent = right ? `✅ ${sample(PRAISE)}` : '❌';
          line.className = `feedback-line ${right ? 'ok' : 'bad'}`;
          if (answered === story.questions.length) finishBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        },
      });
      return h('div', { class: 'quiz-q' }, h('p', { class: 'q', lang: LANG }, q.q, ' ', speakBtn(q.q)), mc.el, line);
    }),
  );

  root.classList.add('reader');
  root.append(
    pageHeader(`${story.emoji} ${story.title}`, { back: '#/read' }),
    noVoiceWarning(),
    h('p', { class: 'muted small inline-icon' }, withIcon(t('r.tapHint'))),
    h('div', { class: 'row gap wrap toolbar' }, playBtn, transBtn),
    h('div', { class: 'story', onclick: closePopover }, rows.map((r) => r.row)),
    popover,
    quiz,
    finishBtn,
  );
  setTimeout(prepareLookup, 100); // once the story is on screen, so the first tap answers at once
}
