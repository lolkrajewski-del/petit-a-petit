// The daily study session: new words are introduced in small groups, then everything
// is practised with exercises that get harder as the memory gets stronger
// (recognise → choose → type → fill the gap → dictation).
import { h, clear, shuffle, sample, speakBtn, frWord, genderTag, meaning, meaningEl, meaningParts, exampleTranslation, multipleChoice, typedAnswer, sayIt, progressBar } from '../ui.js';
import { t, tr, PRAISE } from '../i18n.js';
import { speak, canSpeak, targetVoices, stopSpeaking } from '../speech.js';
import { VOCAB, LESSONS, getItem, isNoun, LANG } from '../content.js';
import { dueCards, upcomingNew, newQuotaLeft, grade, getCard } from '../srs.js';
import { State } from '../fsrs.js';
import { checkAnswer, verdictRating } from '../check.js';
import { settings, streak } from '../store.js';
import { TENSES, PERSONS } from '../content.js';
import { setKeyHandler, navigate } from '../router.js';

const audioOK = () => canSpeak() && targetVoices().length > 0;
const POS = {
  v: { en: 'verb', pl: 'czasownik' },
  adj: { en: 'adjective', pl: 'przymiotnik' },
  adv: { en: 'adverb', pl: 'przysłówek' },
  prep: { en: 'preposition', pl: 'przyimek' },
  conj: { en: 'conjunction', pl: 'spójnik' },
  pron: { en: 'pronoun', pl: 'zaimek' },
  det: { en: 'determiner', pl: 'określnik' },
  num: { en: 'number', pl: 'liczebnik' },
  int: { en: 'interjection', pl: 'wykrzyknik' },
  phr: { en: 'phrase', pl: 'zwrot' },
};

export function posTag(item) {
  if (isNoun(item)) return genderTag(item);
  return POS[item.type] ? h('span', { class: 'tag' }, tr(POS[item.type])) : null;
}

function buildQueue(due, news) {
  const reviews = due.map((c) => ({ kind: 'test', id: c.id }));
  const q = [];
  let ri = 0;
  for (let i = 0; i < news.length; i += 3) {
    q.push(...reviews.slice(ri, ri + 4));
    ri += 4;
    const group = news.slice(i, i + 3);
    group.forEach((item) => q.push({ kind: 'intro', id: item.id }));
    group.forEach((item) => q.push({ kind: 'test', id: item.id }));
  }
  q.push(...reviews.slice(ri));
  return q;
}

export function renderSession(root, params = {}) {
  // params.ids: practise a fixed list (grammar lesson, verb tense) instead of the daily queue
  const custom = Array.isArray(params.ids);
  const extra = Number(params.extra) || 0;
  const queue = custom
    ? params.ids.map((id) => ({ kind: 'test', id }))
    : buildQueue(dueCards().slice(0, 400), upcomingNew(extra || newQuotaLeft()));
  const exitHref = params.backHref ?? '#/';
  const stats = { answered: 0, correct: 0, newLearned: 0, started: Date.now() };
  const failsInSession = new Map();
  const total = () => stats.answered + queue.filter((e) => e.kind === 'test').length;

  clear(root);
  const bar = progressBar(0);
  const counter = h('span', { class: 'counter' });
  const header = h(
    'div',
    { class: 'session-header' },
    h('button', { class: 'btn ghost small', type: 'button', onclick: () => finish() }, '✕ ', t('s.quit')),
    bar,
    counter,
  );
  const stage = h('div', { class: 'stage' });
  root.append(h('div', { class: 'session' }, header, stage));

  function updateProgress() {
    const tot = total();
    bar.firstChild.style.width = `${tot ? Math.round((stats.answered / tot) * 100) : 100}%`;
    counter.textContent = `${stats.answered} / ${tot}`;
  }

  function next() {
    stopSpeaking();
    updateProgress();
    const entry = queue.shift();
    if (!entry) return finish();
    const item = getItem(entry.id);
    if (!item) return next();
    clear(stage);
    stage.scrollTop = 0;
    window.scrollTo(0, 0);
    if (entry.kind === 'intro') showIntro(item);
    else showTest(item);
  }

  function finish() {
    stopSpeaking();
    setKeyHandler(null);
    if (!stats.answered) return navigate(exitHref);
    clear(stage);
    header.remove();
    const minutes = Math.max(1, Math.round((Date.now() - stats.started) / 60000));
    const pct = Math.round((stats.correct / stats.answered) * 100);
    if (custom) {
      params.onComplete?.(stats);
      stage.append(
        h(
          'div',
          { class: 'summary' },
          h('div', { class: 'big-emoji' }, pct >= 80 ? '🎉' : '💪'),
          h('h1', {}, t('s.done')),
          h('div', { class: 'tiles' }, tile(`${stats.correct} / ${stats.answered}`, t('s.accuracy'))),
          h('p', { class: 'center' }, t('c.lessonAdded')),
          h('a', { class: 'btn primary block', href: exitHref }, t('s.continue')),
        ),
      );
      return;
    }
    stage.append(
      h(
        'div',
        { class: 'summary' },
        h('div', { class: 'big-emoji' }, pct >= 80 ? '🎉' : pct >= 60 ? '💪' : '🌱'),
        h('h1', {}, t('s.done')),
        h(
          'div',
          { class: 'tiles' },
          tile(stats.answered, t('s.answered')),
          tile(`${pct}%`, t('s.accuracy')),
          tile(stats.newLearned, t('s.newLearned')),
          tile(minutes, t('s.minutes')),
        ),
        h('p', { class: 'center' }, '🔥 ', t('home.streak', { n: streak() })),
        h('div', { class: 'stack' }, h('a', { class: 'btn primary block', href: '#/' }, t('s.backHome')), h('a', { class: 'btn block', href: '#/session/5' }, t('s.more'))),
      ),
    );
  }

  // ---------- New word introduction ----------
  function showIntro(item) {
    const ex = item.ex;
    stage.append(
      h(
        'div',
        { class: 'intro' },
        h('div', { class: 'badge' }, '✨ ', t('s.new')),
        h('div', { class: 'big-emoji' }, item.emoji),
        h('div', { class: 'word-line' }, frWord(item, 'huge'), speakBtn(item.fr), speakBtn(item.fr, { slow: true })),
        h('div', { class: 'chips' }, posTag(item)),
        meaningEl(item, 'large'),
        exampleBlock(item),
        item.note ? h('p', { class: 'note' }, '💡 ', item.note) : null,
        h('button', { class: 'btn primary block', type: 'button', onclick: () => next() }, t('s.gotIt')),
      ),
    );
    if (settings().autoplay) speak(item.fr);
    setKeyHandler((e) => {
      if (e.key === 'Enter') next();
      else if (e.key === ' ') {
        e.preventDefault();
        speak(item.fr);
      }
    });
    void ex;
  }

  // ---------- Exercises ----------
  function showTest(item) {
    const card = getCard(item.id);
    const started = Date.now();
    const done = (rating, info) => {
      const ms = Date.now() - started;
      const isNewCard = !card;
      const updated = grade(item.id, rating, { ms });
      stats.answered++;
      if (rating > 1) stats.correct++;
      if (isNewCard && item.kind === 'vocab') stats.newLearned++;
      // Still in short-term learning? Bring it back later in this session.
      if (!custom && updated.due - Date.now() < 30 * 60_000) {
        const fails = (failsInSession.get(item.id) ?? 0) + (rating === 1 ? 1 : 0);
        failsInSession.set(item.id, fails);
        if (fails < 5) {
          const gap = rating === 1 ? 3 : 6;
          queue.splice(Math.min(queue.length, gap), 0, { kind: 'test', id: item.id });
        }
      }
      void info;
      next();
    };
    if (item.kind === 'grammar') return grammarExercise(item, done);
    if (item.kind === 'conj') return conjExercise(item, done);
    const type = pickExerciseType(item, card);
    ({ recog, listen: listenEx, choose, produce, cloze, dictation })[type](item, done);
  }

  function pickExerciseType(item, card) {
    const audio = audioOK();
    const hasCloze = !!item.ex?.target;
    if (!card || card.state === State.New) return 'recog';
    if (card.state === State.Learning) return card.step === 0 ? (audio && Math.random() < 0.5 ? 'listen' : 'choose') : 'produce';
    if (card.state === State.Relearning) return 'produce';
    const r = Math.random();
    if (card.s < 4) {
      if (r < 0.45) return 'produce';
      if (r < 0.65 && hasCloze) return 'cloze';
      if (r < 0.85 && audio) return 'listen';
      return r < 0.85 ? 'produce' : 'choose';
    }
    if (r < 0.45) return 'produce';
    if (r < 0.75 && hasCloze) return 'cloze';
    if (audio) return 'dictation';
    return 'produce';
  }

  function prompt(label, ...content) {
    return h('div', { class: 'prompt' }, h('div', { class: 'label' }, label), ...content);
  }

  function mcKeys(mc, extra) {
    setKeyHandler((e) => {
      const n = Number(e.key);
      if (n >= 1 && n <= 6) mc.choose(n - 1);
      else extra?.(e);
    });
  }

  // FR word → meaning
  function recog(item, done) {
    const opts = shuffle([item, ...distractors(item)]);
    const mc = multipleChoice({
      options: opts.map(meaningOption),
      correct: opts.indexOf(item),
      onAnswer: (ok) => feedback(item, { ok, rating: ok ? 3 : 1, mc: true }, done),
    });
    stage.append(prompt(t('s.whatMeans'), h('div', { class: 'word-line' }, frWord(item, 'huge'), speakBtn(item.fr))), mc.el);
    if (settings().autoplay) speak(item.fr);
    mcKeys(mc, replayOn(item.fr));
  }

  // audio → meaning
  function listenEx(item, done) {
    const opts = shuffle([item, ...distractors(item)]);
    const mc = multipleChoice({
      options: opts.map(meaningOption),
      correct: opts.indexOf(item),
      onAnswer: (ok) => feedback(item, { ok, rating: ok ? 3 : 1, mc: true }, done),
    });
    stage.append(prompt(t('s.listenChoose'), bigListen(item.fr)), mc.el);
    speak(item.fr);
    mcKeys(mc, replayOn(item.fr));
  }

  // meaning → choose FR
  function choose(item, done) {
    const opts = shuffle([item, ...distractors(item)]);
    const mc = multipleChoice({
      options: opts.map((o) => ({ main: o.fr, fr: true })),
      correct: opts.indexOf(item),
      onAnswer: (ok) => {
        speak(item.fr);
        feedback(item, { ok, rating: ok ? 3 : 1, mc: true }, done);
      },
    });
    stage.append(prompt(t('s.chooseFr'), h('div', { class: 'big-emoji' }, item.emoji), meaningEl(item, 'large')), mc.el);
    mcKeys(mc);
  }

  // meaning → type FR
  function produce(item, done) {
    let hinted = false;
    const ans = typedAnswer({
      hint: hintFor(item),
      onHint: () => (hinted = true),
      onSubmit: (value) => {
        const res = checkAnswer(value, item.fr);
        let rating = verdictRating(res.verdict);
        if (hinted) rating = Math.min(rating, 2);
        speak(item.fr);
        feedback(item, { verdict: res.verdict, rating, given: value, typed: true }, done);
      },
    });
    stage.append(
      prompt(
        t('s.typeFr'),
        h('div', { class: 'big-emoji' }, item.emoji),
        meaningEl(item, 'large'),
        isNoun(item) ? h('div', { class: 'sublabel' }, t('s.withArticle')) : posTag(item),
      ),
      ans.el,
      dontKnow(() => {
        speak(item.fr);
        feedback(item, { verdict: 'wrong', rating: 1, given: '', typed: true }, done);
      }),
    );
    setKeyHandler(null);
  }

  // sentence with a gap
  function cloze(item, done) {
    const ex = item.ex;
    let hinted = false;
    const hint = `${t('s.hintStarts')} “${ex.target.slice(0, 1)}…”` + (item.type === 'v' ? ` · (${item.fr})` : '');
    const ans = typedAnswer({
      hint,
      onHint: () => (hinted = true),
      onSubmit: (value) => {
        const res = checkAnswer(value, ex.target);
        let rating = verdictRating(res.verdict);
        if (hinted) rating = Math.min(rating, 2);
        speak(ex.plain);
        feedback(item, { verdict: res.verdict, rating, given: value, typed: true, expected: ex.target }, done);
      },
    });
    stage.append(
      prompt(t('s.cloze'), h('p', { class: 'sentence', lang: LANG }, gapped(ex.fr)), h('p', { class: 'translation' }, exampleTranslation(ex))),
      ans.el,
      dontKnow(() => {
        speak(ex.plain);
        feedback(item, { verdict: 'wrong', rating: 1, given: '', typed: true, expected: ex.target }, done);
      }),
    );
    setKeyHandler(null);
  }

  // audio → type FR
  function dictation(item, done) {
    const ans = typedAnswer({
      onSubmit: (value) => {
        const res = checkAnswer(value, item.fr);
        feedback(item, { verdict: res.verdict, rating: verdictRating(res.verdict), given: value, typed: true }, done);
      },
    });
    stage.append(prompt(t('s.dictation'), bigListen(item.fr)), ans.el, dontKnow(() => feedback(item, { verdict: 'wrong', rating: 1, given: '', typed: true }, done)));
    speak(item.fr);
    setKeyHandler(null);
  }

  // ---------- Grammar & conjugation ----------
  function grammarExercise(item, done) {
    const lesson = LESSONS.find((l) => l.id === item.lesson);
    const lessonTag = h('a', { class: 'tag link', href: `#/grammar/${lesson.id}` }, lesson.emoji, ' ', tr(lesson.title));
    if (item.exType === 'mc') {
      const opts = shuffle(item.options);
      const filled = item.q.includes('___') ? item.q.replace('___', item.answer) : null;
      const mc = multipleChoice({
        options: opts.map((o) => ({ main: o, fr: true })),
        correct: opts.indexOf(item.answer),
        onAnswer: (ok) => {
          if (filled) speak(filled.replace(/\(.*?\)/g, ''));
          grammarFeedback(item, { ok, rating: ok ? 3 : 1, mc: true, answer: filled ?? item.answer }, done);
        },
      });
      stage.append(prompt(t('s.choose'), lessonTag, h('p', { class: 'sentence', lang: LANG }, item.q)), mc.el);
      mcKeys(mc);
    } else if (item.exType === 'cloze') {
      const target = item.fr.match(/\{([^}]+)\}/)[1];
      const plain = item.fr.replace(/[{}]/g, '');
      const ans = typedAnswer({
        onSubmit: (value) => {
          const res = checkAnswer(value, target);
          speak(plain);
          grammarFeedback(item, { verdict: res.verdict, rating: verdictRating(res.verdict), given: value, answer: plain }, done);
        },
      });
      stage.append(
        prompt(
          t('s.cloze'),
          lessonTag,
          h('p', { class: 'sentence', lang: LANG }, gapped(item.fr)),
          item.hint ? h('p', { class: 'sublabel' }, '(', item.hint, ')') : null,
          h('p', { class: 'translation' }, exampleTranslation(item)),
        ),
        ans.el,
      );
      setKeyHandler(null);
    } else {
      const ans = typedAnswer({
        onSubmit: (value) => {
          const res = checkAnswer(value, item.answer);
          const first = item.answer.split(' / ')[0];
          speak(first);
          grammarFeedback(item, { verdict: res.verdict, rating: verdictRating(res.verdict), given: value, answer: capitalize(first) }, done);
        },
      });
      stage.append(prompt(t('s.translate'), lessonTag, h('p', { class: 'sentence' }, exampleTranslation(item))), ans.el);
      setKeyHandler(null);
    }
  }

  function conjExercise(item, done) {
    const tense = TENSES.find((x) => x.id === item.tense);
    const subj = (item.cue ?? PERSONS[item.p]).split(' / ')[0];
    const ans = typedAnswer({
      onSubmit: (value) => {
        const res = checkAnswer(value, item.accept[0], item.accept.slice(1));
        speak(item.say);
        grammarFeedback(item, { verdict: res.verdict, rating: verdictRating(res.verdict), given: value, answer: item.full, say: item.say }, done);
      },
    });
    stage.append(
      prompt(
        t('s.conj'),
        h('p', { class: 'sentence', lang: LANG }, h('b', {}, subj), ' ____'),
        h('p', { class: 'sublabel' }, h('b', { lang: LANG }, item.verb.inf), ` (${meaning(item.verb)}) · `, tr(tense)),
      ),
      ans.el,
    );
    setKeyHandler(null);
  }

  // ---------- Feedback ----------
  function headline(info) {
    // Multiple choice is right or wrong; typed answers have a graded verdict.
    if (info.mc || typeof info.ok === 'boolean') return info.ok ? { cls: 'ok', text: sample(PRAISE) } : { cls: 'bad', text: t('fb.wrong') };
    switch (info.verdict) {
      case 'correct':
        return { cls: 'ok', text: sample(PRAISE) };
      case 'accent':
      case 'typo':
      case 'article':
        return { cls: 'almost', text: t(`fb.${info.verdict}`) };
      case 'gender':
        return { cls: 'bad', text: t('fb.gender') };
      default:
        return { cls: 'bad', text: t('fb.wrong') };
    }
  }

  function feedbackShell(info, body, done) {
    let rating = info.rating;
    const hl = headline(info);
    const overrides = h('div', { class: 'row gap wrap' });
    if (info.typed && rating === 1 && info.given) {
      overrides.append(h('button', { class: 'btn ghost small', type: 'button', onclick: () => go(3) }, t('fb.iWasRight')));
    }
    // Right answers can be re-graded: Hard (it took effort: see it again sooner) or Easy (see it much later).
    if (rating === 3) {
      overrides.append(
        h('button', { class: 'btn ghost small', type: 'button', onclick: () => go(2) }, '😓 ', t('fb.hard')),
        h('button', { class: 'btn ghost small', type: 'button', onclick: () => go(4) }, '😎 ', t('fb.tooEasy')),
      );
    }
    let gone = false;
    const go = (r) => {
      if (gone) return;
      gone = true;
      done(r ?? rating);
    };
    stage.querySelectorAll('.dont-know, .typed input, .typed button').forEach((el) => (el.disabled = true));
    const panel = h(
      'div',
      { class: `feedback ${hl.cls}` },
      h('div', { class: 'headline' }, hl.cls === 'ok' ? '✅ ' : hl.cls === 'almost' ? '🟡 ' : '❌ ', hl.text),
      info.typed && info.given && info.verdict !== 'correct' ? h('div', { class: 'given' }, t('s.yourAnswer'), ': ', h('s', { lang: LANG }, info.given)) : null,
      hl.cls === 'bad' ? h('div', { class: 'sublabel' }, t('fb.wrongSub')) : null,
      body,
      h('div', { class: 'row gap wrap feedback-actions' }, overrides, h('span', { class: 'spacer' }), h('button', { class: 'btn primary', type: 'button', onclick: () => go() }, t('s.continue'))),
    );
    stage.append(panel);
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(() => setKeyHandler((e) => e.key === 'Enter' && go()), 50);
  }

  function feedback(item, info, done) {
    const body = h(
      'div',
      { class: 'answer-card' },
      h('div', { class: 'word-line' }, h('span', { class: 'emoji' }, item.emoji), frWord(item, 'big'), speakBtn(item.fr), speakBtn(item.fr, { slow: true }), posTag(item)),
      meaningEl(item),
      exampleBlock(item),
      item.note ? h('p', { class: 'note' }, '💡 ', item.note) : null,
      sayIt(item.fr),
    );
    feedbackShell(info, body, done);
  }

  function grammarFeedback(item, info, done) {
    const body = h(
      'div',
      { class: 'answer-card' },
      h('div', { class: 'word-line' }, h('span', { class: 'fr big', lang: LANG }, info.answer), speakBtn(info.say ?? String(info.answer).replace(/\(.*?\)/g, ''))),
      item.kind === 'grammar' ? h('a', { class: 'small-link', href: `#/grammar/${item.lesson}` }, '📘 ', tr(LESSONS.find((l) => l.id === item.lesson).title)) : null,
    );
    feedbackShell({ ...info, typed: info.given !== undefined }, body, done);
  }

  next();
}

// ---------- helpers ----------
function tile(value, label) {
  return h('div', { class: 'tile' }, h('b', {}, String(value)), h('span', {}, label));
}

const meaningOption = (o) => meaningParts(o);

const category = (type) => (['m', 'f', 'mpl', 'fpl'].includes(type) ? 'n' : type === 'v' ? 'v' : type === 'adj' ? 'a' : 'o');

function distractors(item, n = 3) {
  const cat = category(item.type);
  const same = (a, b) => a != null && a === b;
  const pool = VOCAB.filter((v) => v.id !== item.id && v.fr !== item.fr && !same(v.en, item.en) && v.pl !== item.pl && category(v.type) === cat);
  const near = [...pool].sort((a, b) => Math.abs(a.order - item.order) - Math.abs(b.order - item.order)).slice(0, 30);
  return shuffle(near).slice(0, n);
}

function hintFor(item) {
  const words = item.fr.split(' / ')[0].split(' ');
  if (isNoun(item) && words.length > 1) return `${t('s.hintStarts')} “${words[0]} ${words[1][0]}…”`;
  return `${t('s.hintStarts')} “${item.fr[0]}…”`;
}

function gapped(fr) {
  const parts = fr.split(/\{[^}]+\}/);
  return [parts[0], h('span', { class: 'gap' }, '_____'), parts[1] ?? ''];
}

export function exampleBlock(item) {
  const ex = item.ex;
  if (!ex) return null;
  const parts = ex.fr.split(/\{([^}]+)\}/);
  return h(
    'div',
    { class: 'example' },
    h('div', { class: 'row gap' }, h('p', { class: 'sentence', lang: LANG }, parts[0], h('b', {}, parts[1] ?? ''), parts[2] ?? ''), speakBtn(ex.plain)),
    h('p', { class: 'translation' }, exampleTranslation(ex)),
  );
}

function bigListen(text) {
  return h(
    'div',
    { class: 'big-listen' },
    h('button', { class: 'listen-btn', type: 'button', 'aria-label': t('s.replay'), onclick: () => speak(text) }, '🔊'),
    h('button', { class: 'btn ghost small', type: 'button', onclick: () => speak(text, { slow: true }) }, '🐢 ', t('s.slow')),
  );
}

function replayOn(text) {
  return (e) => {
    if (e.key === ' ') {
      e.preventDefault();
      speak(text);
    }
  };
}

function dontKnow(onClick) {
  return h('button', { class: 'btn ghost small dont-know', type: 'button', onclick: onClick }, t('s.dontKnow'));
}

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
