// Graded stories: listen sentence by sentence, tap words to look them up, then a short quiz.
import { h, clear, sample, speakBtn, pageHeader, multipleChoice, meaning } from '../ui.js';
import { icon } from '../icons.js';
import { t, tr, PRAISE } from '../i18n.js';
import { STORIES, BEYOND, LANG } from '../content.js';
import { UNIT_LIST, lookupWord, prepareLookup } from '../content.js';
import { suggestedStory } from '../srs.js';
import { courseLevels, levelStatus } from '../levels.js';
import { levelHeading } from './levels.js';
import { fold } from './course.js';
import { getState, save, settings } from '../store.js';
import { speak, stopSpeaking } from '../speech.js';
import { noVoiceWarning } from './sounds.js';
import { explainBlocks } from './explain.js';

/** "Story · 180 words · Best after unit 12" */
const about = (s) =>
  [s.kind ? t(`kind.${s.kind}`) : null, t('r.words', { n: s.words }), s.after ? t('c.after', { n: UNIT_LIST.findIndex((u) => u.id === s.after) + 1 }) : null].filter(Boolean).join(' · ');

export function renderStories(root) {
  clear(root);
  const st = getState();
  const lv = courseLevels().length ? levelStatus() : null;
  const next = suggestedStory();
  const openLevel = (next ?? STORIES.findLast((s) => st.stories[s.id]?.read) ?? STORIES[0]).level;
  const row = (s) => {
    const rec = st.stories[s.id];
    return h(
      'a',
      { class: `link-card ${s === next ? 'now' : ''}`, href: `#/read/${s.id}`, 'aria-current': s === next ? 'step' : null },
      h('span', { class: 'emoji' }, s.emoji),
      h('span', { class: 'grow' }, h('b', { lang: LANG }, s.title), h('small', {}, about(s))),
      rec?.read ? h('span', { class: 'chip status-known' }, '✓ ', t('r.read')) : h('span', { class: 'chev' }, '›'),
    );
  };
  root.append(
    pageHeader(t('p.read'), { back: '#/practice' }),
    h('p', { class: 'muted' }, t('p.readSub')),
    ...[...new Set(STORIES.map((s) => s.level))].map((level) => {
      const list = h('div', { class: 'link-list' }, STORIES.filter((s) => s.level === level).map(row));
      return lv ? fold(`read:${level}`, level === openLevel, levelHeading(lv.levels.find((l) => l.id === level), lv), list) : list;
    }),
  );
}

/** Interface text with 💬 drawn as the icon on the button it stands for. */
const withIcon = (text) => text.split('💬').flatMap((part, i) => (i ? [icon('translate'), part] : [part]));

const translationOf = ([, en, pl]) => meaning({ en, pl });

/** Split a sentence into word and non-word tokens, keeping elisions like "j’" attached. */
function tokenize(sentence) {
  return sentence.match(/[\p{L}’'-]+|[^\p{L}’'-]+/gu) ?? [];
}

/** A text on its own screen: a graded story, or an original work from Beyond. */
export function renderStory(root, { id }) {
  clear(root);
  const work = BEYOND.works.find((w) => w.id === id);
  const story = work ?? STORIES.find((s) => s.id === id);
  if (!story) return root.append(pageHeader('?', { back: '#/read' }));
  const back = work ? '#/beyond' : '#/read';
  root.classList.add('reader');
  root.append(
    pageHeader(`${story.emoji} ${story.title}`, { back }),
    noVoiceWarning() ?? '',
    work ? h('div', { class: 'work-intro' }, h('h2', {}, story.by, ', ', String(story.year)), h('p', {}, tr(story.about))) : h('p', { class: 'muted' }, about(story)),
    ...storyReader(story, { onFinish: () => (location.hash = back) }),
  );
}

/**
 * The text itself with its tools and questions. Prose is set in paragraphs, dialogues and poems one
 * line at a time. onFinish() is called once the learner is done and the result is saved.
 */
export function storyReader(story, { onFinish }) {
  let playing = false;
  let run = 0; // which call of playFrom is reading: an earlier one stops when another begins
  let showAll = false;
  const popover = h('div', { class: 'popover', hidden: true, role: 'dialog' });
  const rows = []; // one per sentence: { el, text, show(on) }
  const prose = story.starts.size > 0;

  const closePopover = () => (popover.hidden = true);

  function showWord(word, anchor, i) {
    const hit = lookupWord(word, story.glossary);
    clear(popover);
    const clean = word.replace(/^[’'-]+|[’'-]+$/g, '');
    popover.append(
      h('div', { class: 'row gap' }, h('b', { lang: LANG }, hit?.fr ?? clean), speakBtn(clean), h('span', { class: 'spacer' }), h('button', { class: 'icon-btn', type: 'button', 'aria-label': t('ui.close'), onclick: closePopover }, icon('close'))),
      hit ? h('div', {}, hit.gloss ?? translationOf([null, hit.en, hit.pl])) : h('div', { class: 'muted small inline-icon' }, withIcon(t('r.notFound'))),
    );
    // Running text and verse have no buttons beside the lines: they are here instead.
    if (prose || story.verse) {
      const whole = h('p', { class: 'translation', hidden: true }, translationOf(story.sentences[i]));
      popover.append(
        h(
          'div',
          { class: 'sentence-tools' },
          h('button', { class: 'icon-btn', type: 'button', 'aria-label': t('s.replay'), onclick: () => playFrom(i, true) }, icon('sound')),
          h('button', { class: 'icon-btn', type: 'button', 'aria-label': t('r.translations'), onclick: () => (whole.hidden = !whole.hidden) }, icon('translate')),
        ),
        whole,
      );
    }
    popover.hidden = false;
    const r = anchor.getBoundingClientRect();
    const host = popover.offsetParent.getBoundingClientRect();
    // Below the word, or above it when the bottom of the screen (and the navigation) would cover it.
    const height = popover.offsetHeight;
    const navTop = document.getElementById('nav').getBoundingClientRect().top || window.innerHeight; // 0: at the side
    const below = r.bottom + 6 + height < navTop;
    popover.style.top = `${(below ? r.bottom + 6 : r.top - height - 6) - host.top}px`;
    popover.style.left = `${Math.max(0, Math.min(r.left - host.left - 20, host.width - 260))}px`;
  }

  const wordsOf = (text, i) =>
    tokenize(text).map((tok) =>
      /\p{L}/u.test(tok)
        ? h(
            'span',
            {
              class: 'w',
              onclick: (e) => {
                e.stopPropagation();
                showWord(tok, e.currentTarget, i);
              },
            },
            tok,
          )
        : tok,
    );

  const text = h('div', { class: `story ${prose ? 'prose' : ''} ${story.verse ? 'verse' : ''}`, onclick: closePopover });
  let para = null; // the paragraph being filled: its text and its translation
  story.sentences.forEach((sent, i) => {
    if (prose) {
      if (!para || story.starts.has(i)) {
        para = { text: h('p', { class: 'sentence', lang: LANG }), trans: h('p', { class: 'translation', hidden: true }) };
        text.append(para.text, para.trans);
      }
      const { trans } = para;
      const el = h('span', { class: 'sent' }, wordsOf(sent[0], i));
      para.text.append(para.text.firstChild ? ' ' : '', el);
      trans.append(`${trans.firstChild ? ' ' : ''}${translationOf(sent)}`);
      rows.push({ el, text: sent[0], show: (on) => (trans.hidden = !on) });
      return;
    }
    const trans = h('div', { class: 'translation', hidden: true }, translationOf(sent));
    const el = h(
      'div',
      { class: `story-line ${story.stanzas?.includes(i) ? 'stanza' : ''}` },
      h('p', { class: 'sentence', lang: LANG }, wordsOf(sent[0], i)),
      story.verse
        ? null
        : h(
            'div',
            { class: 'line-tools' },
            h('button', { class: 'icon-btn', type: 'button', 'aria-label': t('s.replay'), onclick: () => playFrom(i, true) }, icon('sound')),
            h('button', { class: 'icon-btn', type: 'button', 'aria-label': t('r.translations'), onclick: () => (trans.hidden = !trans.hidden) }, icon('translate')),
          ),
      trans,
    );
    text.append(el);
    rows.push({ el, text: sent[0], show: (on) => (trans.hidden = !on) });
  });

  async function playFrom(start, single = false) {
    stopSpeaking();
    const me = ++run;
    playing = true;
    playBtn.textContent = `⏹ ${t('r.stop')}`;
    for (let i = start; i < rows.length && playing && me === run && text.isConnected; i++) {
      rows.forEach((r, j) => r.el.classList.toggle('active', j === i));
      rows[i].el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      await speak(rows[i].text);
      if (single) break;
      await new Promise((r) => setTimeout(r, story.verse ? 150 : 350));
    }
    if (me !== run) return;
    rows.forEach((r) => r.el.classList.remove('active'));
    playing = false;
    playBtn.textContent = t('r.playAll');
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
    t('r.playAll'),
  );
  const transBtn = h(
    'button',
    {
      class: 'btn ghost',
      type: 'button',
      onclick: () => {
        showAll = !showAll;
        rows.forEach((r) => r.show(showAll));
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
        playing = false;
        stopSpeaking();
        const st = getState();
        st.stories[story.id] = { read: true, at: Date.now(), score: story.questions.length ? score / story.questions.length : 1 };
        save(true);
        onFinish();
      },
    },
    '✓ ',
    t('r.finish'),
  );
  const quiz = h(
    'section',
    { class: 'quiz' },
    h('h3', { class: 'section-title' }, t('r.quiz')),
    story.questions.map((q) => {
      const line = h('div', { class: 'feedback-line' });
      const mc = multipleChoice({
        options: q.options.map((o) => ({ main: o, fr: true })),
        correct: q.answer,
        onAnswer: (right) => {
          answered++;
          if (right) score++;
          line.textContent = right ? `✓ ${sample(PRAISE)}` : '✕';
          line.className = `feedback-line ${right ? 'ok' : 'bad'}`;
          // Where the text says so, if the question knows it (`at`: numbers of its sentences).
          if (!right && q.at) line.after(explainBlocks([{ type: 'examples', title: t('e.where'), items: q.at.map((i) => ({ text: story.sentences[i][0], meaning: translationOf(story.sentences[i]) })) }]));
          if (answered === story.questions.length) finishBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        },
      });
      return h('div', { class: 'quiz-q' }, h('p', { class: 'q', lang: LANG }, q.q, ' ', speakBtn(q.q)), mc.el, line);
    }),
  );

  setTimeout(prepareLookup, 100); // once the story is on screen, so the first tap answers at once
  return [
    h('p', { class: 'muted small inline-icon' }, withIcon(t('r.tapHint'))),
    h('div', { class: 'row gap wrap toolbar' }, playBtn, transBtn),
    text,
    popover,
    quiz,
    finishBtn,
  ];
}
