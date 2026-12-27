// The daily study session: new words are introduced in small groups, then everything
// is practised with varied exercises that get harder as the memory gets stronger
// (match and choose → listen → put the sentence together → type → fill the gap → dictation).
// In quick mode nothing is typed: answers are said aloud or chosen, and the session moves on by itself.
// Once a unit is finished, its grammar lesson joins the session and its exercises are mixed in.
import { h, clear, shuffle, sample, toast, speakBtn, frWord, genderTag, meaning, meaningEl, meaningParts, exampleTranslation, bigSentence, multipleChoice, typedAnswer, sayIt, progressBar, wireSayables, revealTop, fit, isCovered } from '../ui.js';
import { icon } from '../icons.js';
import { t, tr, PRAISE } from '../i18n.js';
import { speak, canSpeak, targetVoices, stopSpeaking, canListen, listen, stopListening } from '../speech.js';
import { VOCAB, LESSONS, getItem, isNoun, genderOf, LANG, COURSE, lessonExerciseIds, findSet, STORIES } from '../content.js';
import { dueCards, upcomingNew, newQuotaLeft, grade, getCard, markKnown, lessonForSession, suggestedStory } from '../srs.js';
import { checkAnswer, verdictRating, normalize, speechMatches, wordMatch } from '../check.js';
import { nearby, distractors, gapOptions } from '../quiz.js';
import { settings, streak, getState, save, dayKey, bumpDay } from '../store.js';
import { pickExercise, buildQueue, breakIndex, answersIn, sentenceTiles, genderQuiz, stageOf } from '../exercises.js';
import { TENSES, PERSONS } from '../content.js';
import { setKeyHandler, navigate } from '../router.js';
import { storyReader } from './read.js';
import { explainMore, reason, explainBlocks, lessonBlocks, lessonLink } from './explain.js';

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

export function renderSession(root, params = {}) {
  // params.ids: practise a fixed list (grammar lesson, verb tense) instead of the daily queue
  // params.free: additional exercises, which leave the spaced reviews alone; params.more: { href, label } to offer next
  const custom = Array.isArray(params.ids);
  const extra = Number(params.extra) || 0;
  const queue = custom
    ? params.ids.map((id) => ({ kind: 'test', id }))
    : buildQueue(
        dueCards().slice(0, 400).map((c) => c.id),
        upcomingNew(extra || newQuotaLeft()).map((v) => v.id),
      );
  // Once a day, a grammar lesson whose unit is finished comes in partway through.
  const lessonOffer = custom ? null : lessonForSession();
  if (lessonOffer && getState().lessonOffered !== dayKey()) queue.splice(breakIndex(queue), 0, { kind: 'lesson', id: lessonOffer.id });
  // And, in courses with a daily reading, a text partway through what is left.
  const reading = custom || extra || !COURSE.dailyReading || getState().readOffered === dayKey() ? null : suggestedStory();
  if (reading && queue.length) queue.splice(breakIndex(queue, Math.max(8, Math.round(queue.length * 0.6))), 0, { kind: 'read', id: reading.id });
  let lessonRun = null; // the lesson being practised in this session: { id, answered, correct, seen }
  const quick = settings().quick;
  let micOff = !settings().speaking || !canListen(); // also set when the microphone turns out not to work
  let micFails = 0; // errors in a row that may pass, such as a lost connection
  let spoken = Promise.resolve(); // what is being read aloud right now
  const say = (text) => (spoken = speak(text));
  let lastType = null; // previous exercise type, so the next one differs
  const exitHref = params.backHref ?? '#/';
  const stats = { answered: 0, correct: 0, newLearned: 0, started: Date.now(), seen: new Set(), firstTry: 0 };
  const failsInSession = new Map();
  const missedIds = new Set(); // answered wrong at least once: shown again at the end
  const total = () => stats.answered + queue.reduce((n, e) => n + answersIn(e), 0);

  clear(root);
  const bar = progressBar(0, 'stairs');
  const counter = h('span', { class: 'counter' });
  const header = h(
    'div',
    { class: 'session-header' },
    h('button', { class: 'icon-btn quit', type: 'button', 'aria-label': t('s.quit'), title: t('s.quit'), onclick: () => finish() }, icon('close')),
    bar,
    counter,
  );
  const stage = h('div', { class: 'stage' });
  const announce = h('div', { class: 'sr-only', role: 'status' }); // right or wrong, for screen readers
  root.append(h('div', { class: 'session' }, header, stage, announce));

  function updateProgress() {
    const tot = total();
    bar.firstChild.style.width = `${tot ? Math.round((stats.answered / tot) * 100) : 100}%`;
    counter.textContent = `${stats.answered} / ${tot}`;
  }

  function next() {
    stopSpeaking();
    stopListening();
    updateProgress();
    const entry = queue.shift();
    if (!entry) return finish();
    clear(stage);
    announce.textContent = '';
    window.scrollTo(0, 0);
    if (entry.kind === 'lesson') return showLesson(entry.id);
    if (entry.kind === 'read') return showReading(entry.id);
    if (entry.kind === 'match') return showMatch(entry.ids);
    const item = getItem(entry.id);
    if (!item) return next();
    if (entry.kind === 'intro') showIntro(item);
    else showTest(item);
  }

  function finish() {
    stopSpeaking();
    stopListening();
    setKeyHandler(null);
    if (lessonRun) {
      // The lesson counts as done once every exercise has been practised at least once.
      const st = getState();
      if (lessonExerciseIds(lessonRun.id).every((id) => st.cards[id])) {
        st.lessons[lessonRun.id] = { done: true, at: Date.now(), score: lessonRun.answered ? lessonRun.correct / lessonRun.answered : 0 };
        save(true);
      }
      lessonRun = null;
    }
    if (!stats.answered) return navigate(exitHref);
    clear(stage);
    header.remove();
    window.scrollTo(0, 0);
    const minutes = Math.max(1, Math.round((Date.now() - stats.started) / 60000));
    const pct = Math.round((params.free ? stats.firstTry / stats.seen.size : stats.correct / stats.answered) * 100);
    if (custom) {
      params.onComplete?.(stats);
      stage.append(
        h(
          'div',
          { class: 'summary' },
          h('header', { class: 'page-header flood cheer' }, h('span', { class: 'picture' }, pct >= 80 ? '🎉' : '💪'), h('h1', { style: fit(t('s.done')) }, t('s.done'))),
          h('div', { class: 'tiles' }, tile(params.free ? `${stats.firstTry} / ${stats.seen.size}` : `${stats.correct} / ${stats.answered}`, t('s.accuracy'))),
          params.free ? null : h('p', { class: 'center' }, t('c.lessonAdded')),
          trickyWords(missedIds),
          h(
            'div',
            { class: 'stack' },
            h('a', { class: 'btn primary block', href: exitHref }, t('s.continue')),
            params.more ? h('a', { class: 'btn block', href: params.more.href }, params.more.label) : null,
            params.free ? h('button', { class: 'btn ghost block', type: 'button', onclick: () => renderSession(root, { ...params, ids: shuffle(params.ids) }) }, t('x.again')) : null,
          ),
        ),
      );
      return;
    }
    stage.append(
      h(
        'div',
        { class: 'summary' },
        h('header', { class: 'page-header flood cheer' }, h('span', { class: 'picture' }, pct >= 80 ? '🎉' : pct >= 60 ? '💪' : '🌱'), h('h1', { style: fit(t('s.done')) }, t('s.done')), h('p', {}, t('home.streak', { n: streak() }))),
        h(
          'div',
          { class: 'tiles' },
          tile(stats.answered, t('s.answered')),
          tile(`${pct}%`, t('s.accuracy')),
          tile(stats.newLearned, t('s.newLearned')),
          tile(minutes, t('s.minutes')),
        ),
        trickyWords(missedIds),
        storyLink(),
        h('div', { class: 'stack' }, h('a', { class: 'btn primary block', href: '#/' }, t('s.backHome')), h('button', { class: 'btn block', type: 'button', onclick: () => navigate('#/session/5') }, t('s.more'))),
      ),
    );
  }

  // ---------- New word introduction ----------
  function showIntro(item) {
    stage.append(
      h(
        'div',
        { class: `intro g-${genderOf(item) ?? 'none'}` }, // the whole screen takes the colour of the gender
        h('div', { class: 'badge' }, t('s.new')),
        h('div', { class: 'big-emoji' }, item.emoji),
        h('div', { class: 'word-line' }, frWord(item, 'huge'), speakBtn(item.fr), speakBtn(item.fr, { slow: true })),
        h('div', { class: 'chips' }, posTag(item)),
        meaningEl(item, 'large'),
        exampleBlock(item),
        item.note ? h('p', { class: 'note' }, item.note) : null,
        h(
          'div',
          { class: 'action-bar' },
          h('button', { class: 'btn ghost small', type: 'button', onclick: () => skipKnown(item) }, t('s.known')),
          h('button', { class: 'btn primary main', type: 'button', onclick: () => next() }, t('s.gotIt')),
        ),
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
  }

  /** A new word already known: skip its questions; it comes back for a check in about two weeks. */
  function skipKnown(item) {
    markKnown([item.id]);
    for (let i = queue.length - 1; i >= 0; i--) {
      const e = queue[i];
      if (e.kind === 'match') e.ids = e.ids.filter((id) => id !== item.id);
      if (e.id === item.id || (e.kind === 'match' && !e.ids.length)) queue.splice(i, 1);
    }
    toast(t('s.knownDone'));
    next();
  }

  // ---------- Exercises ----------
  /** Save an answer; an item still in short-term learning comes back later in this session. */
  function record(item, rating, ms) {
    if (!stats.seen.has(item.id)) {
      stats.seen.add(item.id);
      if (rating > 1) stats.firstTry++;
    }
    if (params.free) {
      // Counts as today's study, but schedules nothing. A mistake comes back once more at the end.
      stats.answered++;
      if (rating > 1) stats.correct++;
      else if (!missedIds.has(item.id)) queue.push({ kind: 'test', id: item.id });
      if (rating === 1) missedIds.add(item.id);
      bumpDay({ rev: 1, ok: rating > 1 ? 1 : 0, ms: Math.min(ms, 60_000) });
      return save();
    }
    const isNewCard = !getCard(item.id);
    const updated = grade(item.id, rating, { ms });
    stats.answered++;
    if (rating > 1) stats.correct++;
    else missedIds.add(item.id);
    if (isNewCard && item.kind === 'vocab') stats.newLearned++;
    if (lessonRun && item.lesson === lessonRun.id && !lessonRun.seen.has(item.id)) {
      lessonRun.seen.add(item.id);
      lessonRun.answered++;
      if (rating > 1) lessonRun.correct++;
    }
    // A lesson's exercises get one pass, as when practising the lesson on its own page; they return as reviews.
    const lessonPass = lessonRun && item.lesson === lessonRun.id;
    if (!custom && !lessonPass && updated.due - Date.now() < 30 * 60_000) {
      const fails = (failsInSession.get(item.id) ?? 0) + (rating === 1 ? 1 : 0);
      failsInSession.set(item.id, fails);
      if (fails < 5) {
        const gap = rating === 1 ? 3 : 6;
        queue.splice(Math.min(queue.length, gap), 0, { kind: 'test', id: item.id });
      }
    }
  }

  function showTest(item) {
    const card = getCard(item.id);
    const started = Date.now();
    const done = (rating) => {
      record(item, rating, Date.now() - started);
      next();
    };
    if (item.kind === 'grammar' || item.kind === 'conj') {
      // Counted as the word exercise they look like, so a word doesn't get the same kind of question next.
      lastType = item.kind === 'conj' || item.exType === 'type' ? 'produce' : item.exType === 'cloze' ? 'cloze' : 'choose';
      const own = { order: orderExercise, spot: spotExercise, listen: whichSentence, means: whatMeans }[item.exType];
      if (own) return own(item, done);
      return item.kind === 'grammar' ? grammarExercise(item, done) : conjExercise(item, done);
    }
    hard = quick && stageOf(card) === 'mature';
    const type = pickExercise(item, card, { audio: audioOK(), last: lastType, swap: COURSE.articles?.swap, demo: COURSE.articles?.demo, quick });
    lastType = type;
    ({ recog, listen: listenEx, choose, produce, cloze, dictation, build, gender, hear, say: sayWord, gap: gapChoice, saySentence })[type](item, done);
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

  // In quick mode, wrong options for well-known words are look-alikes.
  let hard = false;

  // FR word → meaning
  function recog(item, done) {
    const opts = shuffle([item, ...distractors(item, 3, { hard })]);
    const mc = multipleChoice({
      options: opts.map(meaningOption),
      correct: opts.indexOf(item),
      onAnswer: (ok, i) => feedback(item, { ok, rating: ok ? 3 : 1, mc: true, chosen: opts[i] }, done),
    });
    stage.append(prompt(t('s.whatMeans'), h('div', { class: 'word-line' }, frWord(item, 'huge'), speakBtn(item.fr))), mc.el);
    if (settings().autoplay) say(item.fr);
    mcKeys(mc, replayOn(item.fr));
  }

  // audio → meaning
  function listenEx(item, done) {
    const opts = shuffle([item, ...distractors(item, 3, { hard })]);
    const mc = multipleChoice({
      options: opts.map(meaningOption),
      correct: opts.indexOf(item),
      onAnswer: (ok, i) => feedback(item, { ok, rating: ok ? 3 : 1, mc: true, chosen: opts[i] }, done),
    });
    stage.append(prompt(t('s.listenChoose'), bigListen(item.fr)), mc.el);
    say(item.fr);
    mcKeys(mc, replayOn(item.fr));
  }

  // meaning → choose FR
  function choose(item, done) {
    const opts = shuffle([item, ...distractors(item, 3, { hard })]);
    const mc = multipleChoice({
      options: opts.map((o) => ({ main: o.fr, fr: true })),
      correct: opts.indexOf(item),
      onAnswer: (ok, i) => {
        say(item.fr);
        feedback(item, { ok, rating: ok ? 3 : 1, mc: true, chosen: opts[i] }, done);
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
        isNoun(item) && !COURSE.articles?.demo ? h('div', { class: 'sublabel' }, t('s.withArticle')) : posTag(item),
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

  // example sentence: put its words in order (two extra words don't belong)
  function build(item, done) {
    const ex = item.ex;
    const words = sentenceTiles(ex.plain);
    const inSentence = new Set(words.map((w) => w.toLowerCase()));
    const spare = new Set(
      nearby(item, (v) => v.ex?.plain, 12)
        .flatMap((v) => sentenceTiles(v.ex.plain, { min: 1, max: 99 }) ?? [])
        .filter((w) => !inSentence.has(w.toLowerCase())),
    );
    buildSentence({
      ex,
      words,
      spare: shuffle([...spare]).slice(0, 2),
      onAnswer: (ok, given) => feedback(item, { ok, rating: ok ? 3 : 1, typed: true, given, expected: ex.plain, verdict: ok ? 'correct' : 'wrong' }, done),
    });
  }

  /** The tiles themselves. `also`: other word orders that are right too. */
  function buildSentence({ ex, words, spare, also = [], tag = null, onAnswer }) {
    const tiles = shuffle([...words, ...spare]);
    const line = h('div', { class: 'build-line', lang: LANG });
    const chosen = []; // { word, src }
    let answered = false;
    const check = h('button', { class: 'btn primary', type: 'button', disabled: true, onclick: () => submit() }, t('s.check'));
    const unpick = (i) => {
      if (answered) return;
      chosen[i].src.classList.remove('used');
      chosen.splice(i, 1);
      redraw();
    };
    const redraw = () => {
      clear(line);
      chosen.forEach((c, i) => line.append(h('button', { class: 'wtile', type: 'button', onclick: () => unpick(i) }, c.word)));
      check.disabled = !chosen.length;
    };
    const bank = h(
      'div',
      { class: 'build-bank', lang: LANG },
      tiles.map((w) => {
        const b = h('button', {
          class: 'wtile',
          type: 'button',
          onclick: () => {
            if (answered || b.classList.contains('used')) return;
            b.classList.add('used');
            chosen.push({ word: w, src: b });
            redraw();
          },
        }, w);
        return b;
      }),
    );
    const giveUp = dontKnow(() => submit(true));
    function submit(skip = false) {
      if (answered || (!skip && !chosen.length)) return;
      answered = true;
      const given = skip ? '' : chosen.map((c) => c.word).join(' ');
      const ok = !skip && [words.join(' '), ...also].some((x) => normalize((sentenceTiles(x, { min: 1, max: 99 }) ?? [x]).join(' ')) === normalize(given));
      line.classList.add(ok ? 'ok' : 'bad');
      [check, giveUp, ...bank.children, ...line.children].forEach((b) => (b.disabled = true));
      speak(ex.plain);
      onAnswer(ok, given);
    }
    stage.append(
      prompt(t('s.build'), tag, bigSentence(ex)),
      line,
      bank,
      h('div', { class: 'row gap answer-row' }, giveUp, check),
    );
    setKeyHandler((e) => {
      if (e.key === 'Enter') submit();
      else if (e.key === 'Backspace' && chosen.length) unpick(chosen.length - 1);
    });
  }

  // noun without its article: which one?
  function gender(item, done) {
    const q = genderQuiz(item, COURSE.articles?.swap, COURSE.articles?.demo);
    const opts = shuffle(q.options ?? [q.article, q.other]);
    const mc = multipleChoice({
      options: opts.map((o) => ({ main: o, fr: true })),
      correct: opts.indexOf(q.article),
      onAnswer: (ok, i) => {
        // Polish: say "ta kawa", so the gender word is heard with the noun.
        say(COURSE.articles?.demo ? `${q.article} ${q.rest}` : item.fr);
        feedback(item, { ok, rating: ok ? 3 : 1, mc: true, chosen: opts[i], expected: q.article }, done);
      },
    });
    stage.append(
      prompt(t('s.gender'), h('div', { class: 'big-emoji' }, item.emoji), h('div', { class: 'word-line' }, h('span', { class: 'fr huge', lang: LANG, style: fit(`___ ${q.rest}`) }, '___ ', q.rest)), meaningEl(item)),
      mc.el,
    );
    mcKeys(mc);
  }

  // sentence with a gap → choose the missing word
  function gapChoice(item, done) {
    const ex = item.ex;
    const opts = gapOptions(item);
    const mc = multipleChoice({
      options: opts.map((o) => ({ main: o, fr: true })),
      correct: opts.indexOf(ex.target),
      onAnswer: (ok, i) => {
        say(ex.plain);
        feedback(item, { ok, rating: ok ? 3 : 1, mc: true, chosen: opts[i], expected: ex.target, flash: [ex.plain, exampleTranslation(ex)] }, done);
      },
    });
    stage.append(prompt(t('s.cloze'), h('p', { class: 'sentence', lang: LANG }, gapped(ex.fr)), h('p', { class: 'translation' }, exampleTranslation(ex))), mc.el);
    mcKeys(mc);
  }

  // meaning → say the word aloud
  function sayWord(item, done) {
    sayAloud({
      item,
      label: t('s.say'),
      content: [h('div', { class: 'big-emoji' }, item.emoji), meaningEl(item, 'large')],
      answer: item.fr,
      matches: (heard) => speechMatches(heard, item.fr),
      show: () => h('div', { class: 'answer-card' }, h('div', { class: 'word-line' }, frWord(item, 'big'), speakBtn(item.fr), speakBtn(item.fr, { slow: true })), exampleBlock(item)),
      onRight: () => feedback(item, { ok: true, rating: 3, mc: true }, done),
      done,
    });
  }

  // example sentence, translated → say it aloud
  function saySentence(item, done) {
    const ex = item.ex;
    sayAloud({
      item,
      label: t('s.saySentence'),
      content: [bigSentence(ex), h('p', { class: 'sublabel' }, item.emoji)],
      answer: ex.plain,
      matches: (heard) => wordMatch(ex.plain, heard).ratio >= 0.8,
      show: () => h('div', { class: 'answer-card' }, exampleBlock(item)),
      onRight: () => feedback(item, { ok: true, rating: 3, mc: true, flash: [ex.plain, exampleTranslation(ex)] }, done),
      done,
    });
  }

  /**
   * Say an answer aloud. The microphone checks it where the browser can; otherwise (or when it
   * mishears) the learner reveals the answer and says how it went.
   */
  function sayAloud({ item, label, content, answer, matches, show, onRight, done }) {
    const out = h('p', { class: 'say-result center', role: 'status' });
    let over = false;
    const mic = micOff
      ? null
      : h('button', { class: 'listen-btn mic-btn', type: 'button', 'aria-label': t('s.tapSpeak'), onclick: () => startMic() }, icon('mic'));
    const micLabel = mic ? h('p', { class: 'sublabel' }, t('s.tapSpeak')) : null;
    const reveal = h('button', { class: `btn block ${mic ? '' : 'primary big'}`, type: 'button', onclick: () => showAnswer() }, t('s.showAnswer'));
    async function startMic() {
      if (over || mic.disabled) return;
      mic.disabled = true;
      mic.classList.add('on');
      out.className = 'say-result center';
      out.textContent = t('fb.listening');
      let heard = null;
      let blocked = false;
      try {
        // Recognisers write numbers as digits ("2 caffè"): spell them out before comparing.
        heard = (await listen()).map((x) => (COURSE.numberWords ? x.replace(/\d+/g, (n) => COURSE.numberWords(Number(n))) : x));
      } catch (e) {
        // Blocked or unsupported (e.g. in some installed apps): don't offer it again. Anything else may pass,
        // but not when it comes twice in a row (offline, or a browser without a recognition service).
        blocked = ['not-allowed', 'service-not-allowed', 'audio-capture', 'language-not-supported'].includes(e.message) || ++micFails >= 2;
        if (blocked) micOff = true;
      }
      if (over || !stage.isConnected || !mic.isConnected) return;
      mic.disabled = false;
      mic.classList.remove('on');
      if (heard) micFails = 0;
      if (heard && matches(heard)) {
        over = true;
        mic.disabled = reveal.disabled = true;
        out.textContent = '';
        say(answer);
        return onRight();
      }
      if (heard) {
        out.classList.add('meh');
        out.textContent = heard.length ? `${t('fb.heard')}: “${heard[0]}” — ${t('fb.sayAgain')}` : t('fb.sayAgain');
        return;
      }
      out.textContent = `${t('fb.micError')} ${t('s.sayAnyway')}`;
      if (!blocked) return;
      mic.remove();
      micLabel.remove();
      reveal.classList.add('primary', 'big');
    }
    function showAnswer() {
      if (over) return;
      over = true;
      stopListening();
      say(answer);
      mic?.remove();
      micLabel?.remove();
      out.remove();
      const rate = (rating, cls, text) => h('button', { class: `btn ${cls}`, type: 'button', onclick: () => done(rating) }, text);
      const panel = h(
        'div',
        { class: 'feedback' },
        show(),
        item.why ? reason(item.why) : null,
        explainMore(item, { ok: true, answer }),
        h('div', { class: 'label center' }, t('s.howWasIt')),
        h('div', { class: 'action-bar self-grade' }, rate(1, 'bad', t('s.didnt')), rate(2, 'almost', t('s.almost')), rate(3, 'ok', t('s.knew'))),
      );
      reveal.replaceWith(panel);
      revealTop(panel);
      setKeyHandler((e) => {
        if (['1', '2', '3'].includes(e.key)) done(Number(e.key));
        else if (e.key === 'Enter') done(3);
      });
    }
    stage.append(prompt(`${label}`, ...content), h('div', { class: 'big-listen' }, mic, micLabel, out), reveal);
    setKeyHandler((e) => {
      if (e.key === 'Enter') showAnswer();
      else if (e.key === ' ' && mic) {
        e.preventDefault();
        startMic();
      }
    });
  }

  // example sentence, heard → what it means
  function hear(item, done) {
    const ex = item.ex;
    const others = nearby(item, (v) => v.ex?.plain && meaning(v.ex) !== meaning(ex), 30);
    const opts = shuffle([item, ...shuffle(others).slice(0, 3)]);
    const mc = multipleChoice({
      options: opts.map((o) => meaningParts(o.ex)),
      correct: opts.indexOf(item),
      onAnswer: (ok, i) => feedback(item, { ok, rating: ok ? 3 : 1, mc: true, chosen: opts[i], flash: [ex.plain, exampleTranslation(ex)] }, done),
    });
    stage.append(prompt(t('s.hear'), bigListen(ex.plain)), mc.el);
    say(ex.plain);
    mcKeys(mc, replayOn(ex.plain));
  }

  // new words (plus a couple already met): match each word to its meaning
  function showMatch(ids) {
    const items = ids.map(getItem).filter(Boolean);
    const all = [...items, ...matchFillers(items, 5 - items.length)];
    if (all.length < 3) {
      queue.unshift(...items.map((i) => ({ kind: 'test', id: i.id })));
      return next();
    }
    lastType = 'match';
    const started = Date.now();
    const missed = new Map(); // item id → what it was wrongly paired with
    let selected = null;
    let left = all.length;
    const pick = (side, it, el) => {
      if (el.disabled) return;
      if (!selected || selected.side === side) {
        selected?.el.classList.remove('selected');
        selected = { side, it, el };
        el.classList.add('selected');
        if (side === 'fr') speak(it.fr);
        return;
      }
      const other = selected;
      selected = null;
      other.el.classList.remove('selected');
      const word = side === 'fr' ? it : other.it;
      const sense = side === 'fr' ? other.it : it;
      if (word === sense || meaning(word) === meaning(sense)) {
        for (const b of [other.el, el]) {
          b.classList.add('correct');
          b.disabled = true;
        }
        if (side === 'fr') speak(word.fr);
        if (--left === 0) setTimeout(matchDone, 450);
      } else {
        // Counts against the item she was looking for a partner for (the one tapped first).
        missed.set(other.it.id, it);
        for (const b of [other.el, el]) {
          b.classList.add('wrong');
          setTimeout(() => b.classList.remove('wrong'), 700);
        }
      }
    };
    const button = (side, it) => {
      const parts = meaningParts(it);
      const el = h(
        'button',
        { class: 'option', type: 'button' },
        side === 'fr'
          ? h('span', { class: 'opt-text', lang: LANG }, it.fr)
          : h('span', { class: 'opt-text' }, parts.main, parts.sub ? h('small', {}, parts.sub) : null),
      );
      el.addEventListener('click', () => pick(side, it, el));
      return el;
    };
    const grid = h(
      'div',
      { class: 'match-grid' },
      h('div', { class: 'match-col' }, shuffle(all).map((it) => button('fr', it))),
      h('div', { class: 'match-col' }, shuffle(all).map((it) => button('meaning', it))),
    );
    stage.append(prompt(t('s.match')), grid);
    setKeyHandler(null);

    function matchDone() {
      if (!grid.isConnected) return; // left in the meantime
      const ms = Math.round((Date.now() - started) / items.length);
      const again = items.filter((i) => missed.has(i.id));
      let gone = false;
      const go = () => {
        if (gone) return;
        gone = true;
        items.forEach((i) => record(i, missed.has(i.id) ? 1 : 3, ms));
        next();
      };
      if (quick && !again.length) return go();
      const panel = h(
        'div',
        { class: `feedback ${again.length ? 'almost' : 'ok'}` },
        h('div', { class: 'headline' }, icon(again.length ? 'close' : 'check'), again.length ? t('s.matchAgain') : sample(PRAISE)),
        again.length
          ? h('div', { class: 'answer-card' }, again.map((i) => [
              h('div', { class: 'word-line' }, h('span', { class: 'emoji' }, i.emoji), frWord(i, 'big'), speakBtn(i.fr), meaningEl(i)),
              explainMore(i, { ok: false, chosen: missed.get(i.id) }),
            ]))
          : null,
        h('div', { class: 'action-bar' }, h('button', { class: 'btn primary main', type: 'button', onclick: go }, t('s.continue'))),
      );
      stage.append(panel);
      revealTop(panel);
      setTimeout(() => setKeyHandler((e) => e.key === 'Enter' && go()), 50);
    }
  }

  /** Words met recently that can fill out a matching round (not graded: they aren't due). */
  function matchFillers(items, n) {
    if (n <= 0) return [];
    const cards = getState().cards;
    const meanings = new Set(items.map(meaning));
    const forms = new Set(items.map((i) => i.fr));
    const recent = VOCAB.filter((v) => cards[v.id] && !meanings.has(meaning(v)) && !forms.has(v.fr))
      .sort((a, b) => cards[b.id].last - cards[a.id].last)
      .slice(0, 12);
    const out = [];
    for (const v of shuffle(recent)) {
      if (out.length >= n) break;
      if (!out.some((o) => o.fr === v.fr || meaning(o) === meaning(v))) out.push(v);
    }
    return out;
  }

  // ---------- Grammar lesson inside the session ----------
  function showLesson(id) {
    const lesson = LESSONS.find((l) => l.id === id);
    const ids = lessonExerciseIds(id).filter((x) => !getCard(x));
    if (!lesson || !ids.length) return next();
    getState().lessonOffered = dayKey();
    save();
    const body = h('article', { class: 'lesson-body', html: lesson.body });
    wireSayables(body);
    const practise = () => {
      lessonRun = { id, answered: 0, correct: 0, seen: new Set() };
      const order = shuffle(ids);
      // A few exercises right away, the rest mixed in with the words that follow.
      order.slice(4).forEach((x, i) => queue.splice(Math.min(queue.length, 2 + i * 3), 0, { kind: 'test', id: x }));
      queue.unshift(...order.slice(0, 4).map((x) => ({ kind: 'test', id: x })));
      next();
    };
    stage.append(
      h(
        'div',
        { class: 'lesson-break' },
        h('div', { class: 'badge' }, t('s.grammarBreak')),
        h('h2', {}, lesson.emoji, ' ', tr(lesson.title)),
        h('p', { class: 'muted' }, t('s.grammarBreakSub')),
        body,
        explainBlocks(lessonBlocks(lesson), t('e.depth')),
        h(
          'div',
          { class: 'stack' },
          h('button', { class: 'btn primary block big', type: 'button', onclick: practise }, t('c.practise'), ` (${ids.length})`),
          h('button', { class: 'btn ghost block', type: 'button', onclick: () => next() }, t('s.later')),
        ),
      ),
    );
    setKeyHandler(null);
  }

  // ---------- Reading inside the session ----------
  function showReading(id) {
    const story = STORIES.find((s) => s.id === id);
    if (!story) return next();
    getState().readOffered = dayKey();
    save();
    stage.append(
      h(
        'div',
        { class: 'reading-break' },
        h('div', { class: 'badge' }, t('r.break')),
        h('h2', { lang: LANG }, story.emoji, ' ', story.title),
        h('p', { class: 'muted' }, t('r.breakSub')),
        storyReader(story, { onFinish: next }),
        h('button', { class: 'btn ghost block', type: 'button', onclick: () => next() }, t('s.later')),
      ),
    );
    setKeyHandler(null);
  }

  // ---------- Additional exercises ----------
  /** Where an exercise comes from: its grammar lesson (to read over the exercise), or its set. */
  function sourceTag(item) {
    const from = item.set ? findSet(item.set) : LESSONS.find((l) => l.id === item.lesson);
    const label = [from.emoji, ' ', tr(from.title)];
    return item.set ? h('span', { class: 'tag' }, label) : lessonLink(from, label, { cls: 'tag' });
  }

  function orderExercise(item, done) {
    buildSentence({
      ex: { plain: item.fr, en: item.en, pl: item.pl },
      words: sentenceTiles(item.fr, { min: 1, max: 99 }),
      spare: item.spare,
      also: item.also,
      tag: sourceTag(item),
      onAnswer: (ok, given) => grammarFeedback(item, { ok, rating: ok ? 3 : 1, given, answer: item.fr, expected: [item.fr, ...(item.also ?? [])], verdict: ok ? 'correct' : 'wrong' }, done),
    });
  }

  // a sentence with one wrong word: find it
  function spotExercise(item, done) {
    const right = item.fr.replace(/\{[^}]+\}/, item.fix).replace(/\s+/g, ' ').trim();
    let answered = false;
    const tiles = item.fr.split(/\s+/).map((raw) =>
      h('button', { class: 'wtile', type: 'button', onclick: (e) => answer(raw.includes('{'), e.currentTarget) }, raw.replace(/[{}]/g, '')),
    );
    const wrongTile = tiles[item.fr.split(/\s+/).findIndex((w) => w.includes('{'))];
    const giveUp = dontKnow(() => answer(false));
    function answer(ok, tile) {
      if (answered) return;
      answered = true;
      tiles.forEach((b) => (b.disabled = true));
      if (!ok) tile?.classList.add('miss');
      wrongTile.classList.add('found');
      say(right);
      grammarFeedback(item, { ok, rating: ok ? 3 : 1, mc: true, answer: right, note: h('p', {}, t('x.right'), ': ', h('b', { lang: LANG }, item.fix || '—')) }, done);
    }
    stage.append(prompt(t('x.spot'), sourceTag(item), h('p', { class: 'translation' }, exampleTranslation(item))), h('div', { class: 'spot-line', lang: LANG }, tiles), giveUp);
    setKeyHandler((e) => Number(e.key) >= 1 && tiles[Number(e.key) - 1]?.click());
  }

  // hear a sentence, choose it among others that sound like it
  function whichSentence(item, done) {
    const opts = shuffle(item.options);
    const mc = multipleChoice({
      options: opts.map((o) => ({ main: o, fr: true })),
      correct: opts.indexOf(item.answer),
      onAnswer: (ok, i) => grammarFeedback(item, { ok, rating: ok ? 3 : 1, mc: true, chosen: opts[i], answer: item.answer }, done),
    });
    stage.append(prompt(t('x.listen'), sourceTag(item), bigListen(item.answer)), mc.el);
    say(item.answer);
    mcKeys(mc, replayOn(item.answer));
  }

  // an expression → its meaning
  function whatMeans(item, done) {
    const opts = shuffle(item.meanings);
    const mc = multipleChoice({
      options: opts.map((o) => meaningParts(o)),
      correct: opts.indexOf(item.meanings[0]),
      onAnswer: (ok, i) => grammarFeedback(item, { ok, rating: ok ? 3 : 1, mc: true, chosen: opts[i], answer: item.fr, meaning: meaning(item.meanings[0]) }, done),
    });
    stage.append(prompt(t('s.whatMeans'), sourceTag(item), h('div', { class: 'word-line' }, h('p', { class: 'sentence', lang: LANG }, item.fr), speakBtn(item.fr))), mc.el);
    if (settings().autoplay) say(item.fr);
    mcKeys(mc, replayOn(item.fr));
  }

  // ---------- Grammar & conjugation ----------
  function grammarExercise(item, done) {
    const lessonTag = sourceTag(item);
    if (item.exType === 'mc') {
      const opts = shuffle(item.options);
      const local = typeof item.q !== 'string'; // a question in the learner's language
      const filled = !local && item.q.includes('___') ? item.q.replace('___', item.answer) : null;
      const mc = multipleChoice({
        options: opts.map((o) => ({ main: o, fr: true })),
        correct: opts.indexOf(item.answer),
        onAnswer: (ok, i) => {
          if (filled) say(filled.replace(/\(.*?\)/g, ''));
          grammarFeedback(item, { ok, rating: ok ? 3 : 1, mc: true, chosen: opts[i], answer: filled ?? item.answer, expected: item.answer }, done);
        },
      });
      stage.append(prompt(t('s.choose'), lessonTag, h('p', { class: 'sentence', lang: local ? null : LANG }, tr(item.q))), mc.el);
      mcKeys(mc);
    } else if (item.exType === 'cloze' && quick && item.options) {
      const target = item.fr.match(/\{([^}]+)\}/)[1];
      const plain = item.fr.replace(/[{}]/g, '');
      const opts = shuffle(item.options);
      const mc = multipleChoice({
        options: opts.map((o) => ({ main: o, fr: true })),
        correct: opts.indexOf(target),
        onAnswer: (ok, i) => {
          say(plain);
          grammarFeedback(item, { ok, rating: ok ? 3 : 1, mc: true, chosen: opts[i], answer: plain, expected: target }, done);
        },
      });
      stage.append(
        prompt(
          t('s.cloze'),
          lessonTag,
          h('p', { class: 'sentence', lang: LANG }, gapped(item.fr)),
          item.hint ? h('p', { class: 'sublabel' }, '(', tr(item.hint), ')') : null,
          h('p', { class: 'translation' }, exampleTranslation(item)),
        ),
        mc.el,
      );
      mcKeys(mc);
    } else if (quick) {
      // Translate aloud: the whole sentence, or the answer to a "type it" exercise.
      const cloze = item.exType === 'cloze';
      const plain = cloze ? item.fr.replace(/[{}]/g, '') : capitalize(item.answer.split(' / ')[0]);
      const accepted = cloze ? [plain] : item.answer.split(' / ');
      sayAloud({
        item,
        label: t('s.saySentence'),
        content: [lessonTag, bigSentence(item), cloze && item.hint ? h('p', { class: 'sublabel' }, '(', tr(item.hint), ')') : null],
        answer: plain,
        // Grammar is about the small words, so every word has to be there.
        matches: (heard) => accepted.some((a) => wordMatch(a, heard).ratio === 1),
        show: () => h('div', { class: 'answer-card' }, h('div', { class: 'word-line' }, h('span', { class: 'fr big', lang: LANG }, plain), speakBtn(plain))),
        onRight: () => grammarFeedback(item, { ok: true, rating: 3, mc: true, answer: plain }, done),
        done,
      });
    } else if (item.exType === 'cloze') {
      const target = item.fr.match(/\{([^}]+)\}/)[1];
      const plain = item.fr.replace(/[{}]/g, '');
      const ans = typedAnswer({
        onSubmit: (value) => {
          const res = checkAnswer(value, target);
          speak(plain);
          grammarFeedback(item, { verdict: res.verdict, rating: verdictRating(res.verdict), given: value, answer: plain, expected: target }, done);
        },
      });
      stage.append(
        prompt(
          t('s.cloze'),
          lessonTag,
          h('p', { class: 'sentence', lang: LANG }, gapped(item.fr)),
          item.hint ? h('p', { class: 'sublabel' }, '(', tr(item.hint), ')') : null,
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
          grammarFeedback(item, { verdict: res.verdict, rating: verdictRating(res.verdict), given: value, answer: capitalize(first), expected: item.answer }, done);
        },
      });
      stage.append(prompt(t('s.translate'), lessonTag, bigSentence(item)), ans.el);
      setKeyHandler(null);
    }
  }

  function conjExercise(item, done) {
    const tense = TENSES.find((x) => x.id === item.tense);
    const subj = (item.cue ?? PERSONS[item.p]).split(' / ')[0];
    const conjPrompt = () =>
      prompt(
        t('s.conj'),
        h('p', { class: 'sentence', lang: LANG }, h('b', {}, subj), ' ____'),
        h('p', { class: 'sublabel' }, h('b', { lang: LANG }, item.verb.inf), ` (${meaning(item.verb)}) · `, tr(tense)),
      );
    if (quick) {
      const others = PERSONS.map((_, p) => COURSE.conj(item.verb, item.tense, p).form).filter((f) => f !== item.form);
      const opts = shuffle([item.form, ...shuffle([...new Set(others)]).slice(0, 3)]);
      const mc = multipleChoice({
        options: opts.map((o) => ({ main: o, fr: true })),
        correct: opts.indexOf(item.form),
        onAnswer: (ok, i) => {
          say(item.say);
          grammarFeedback(item, { ok, rating: ok ? 3 : 1, mc: true, chosen: opts[i], answer: item.full, expected: item.form, say: item.say }, done);
        },
      });
      stage.append(conjPrompt(), mc.el);
      return mcKeys(mc);
    }
    const ans = typedAnswer({
      onSubmit: (value) => {
        const res = checkAnswer(value, item.accept[0], item.accept.slice(1));
        speak(item.say);
        grammarFeedback(item, { verdict: res.verdict, rating: verdictRating(res.verdict), given: value, answer: item.full, expected: item.accept, say: item.say }, done);
      },
    });
    stage.append(conjPrompt(), ans.el);
    setKeyHandler(null);
  }

  // ---------- Feedback ----------
  let comforted = false; // "mistakes help" is worth reading once a session, not after every mistake
  function headline(info) {
    // Multiple choice is right or wrong; typed answers have a graded verdict.
    if (info.mc || typeof info.ok === 'boolean') return info.ok ? { cls: 'ok', text: sample(PRAISE) } : { cls: 'bad', text: t('fb.wrong') };
    switch (info.verdict) {
      case 'correct':
        return { cls: 'ok', text: sample(PRAISE) };
      case 'typo':
        // One letter off can be a slip, or another form altogether (ont for sont): that is no typo.
        return { cls: 'almost', text: t(COURSE.otherForm?.(info.given, info.expected ?? '') ? 'fb.form' : 'fb.typo') };
      case 'accent':
      case 'article':
      case 'latin':
        return { cls: 'almost', text: t(`fb.${info.verdict}`) };
      case 'gender':
        return { cls: 'bad', text: t('fb.gender') };
      default:
        return { cls: 'bad', text: t('fb.wrong') };
    }
  }

  /**
   * Quick mode, right answer: show it for a moment, let the audio finish, then move on.
   * Tapping it stops the clock and opens the full card.
   */
  function flash(info, main, sub, body, done, item) {
    let settled = false;
    const go = () => {
      if (settled || !stage.isConnected || !strip.isConnected) return;
      if (isCovered()) return strip.click(); // reading the lesson: stay on this exercise, with its full card
      settled = true;
      done(info.rating);
    };
    const strip = h(
      'button',
      {
        class: 'feedback ok flash',
        type: 'button',
        onclick: () => {
          if (settled) return;
          settled = true;
          strip.remove();
          feedbackShell(info, body, done, item);
        },
      },
      h('span', { class: 'headline' }, icon('check'), sample(PRAISE)),
      h('span', {}, h('b', { lang: LANG }, main), sub ? ` — ${sub}` : ''),
      h('small', { class: 'muted' }, t('s.tapToStop')),
    );
    stage.append(strip);
    announce.textContent = strip.firstChild.textContent;
    revealTop(strip);
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    Promise.all([wait(1100), Promise.race([spoken, wait(3500)])]).then(go);
    setTimeout(() => !settled && strip.isConnected && setKeyHandler((e) => e.key === 'Enter' && go()), 50);
  }

  function feedbackShell(info, body, done, item) {
    let rating = info.rating;
    const hl = headline(info);
    const overrides = h('div', { class: 'row gap-s' });
    if (info.typed && rating === 1 && info.given) {
      overrides.append(h('button', { class: 'btn ghost small', type: 'button', onclick: () => go(3) }, t('fb.iWasRight')));
    }
    // Right answers can be re-graded: Hard (it took effort: see it again sooner) or Easy (see it much later).
    if (rating === 3 && !params.free) {
      overrides.append(
        h('button', { class: 'btn ghost small', type: 'button', onclick: () => go(2) }, t('fb.hard')),
        h('button', { class: 'btn ghost small', type: 'button', onclick: () => go(4) }, t('fb.tooEasy')),
      );
    }
    let gone = false;
    const go = (r) => {
      if (gone) return;
      gone = true;
      done(r ?? rating);
    };
    const more = explainMore(item, info, { next: () => go() });
    const slip = hl.cls !== 'ok';
    stage.querySelectorAll('.dont-know, .typed input, .typed button').forEach((el) => (el.disabled = true));
    const panel = h(
      'div',
      { class: `feedback ${hl.cls}` },
      h('div', { class: 'headline' }, icon(hl.cls === 'bad' ? 'close' : 'check'), hl.text),
      info.typed && info.given && info.verdict !== 'correct' ? h('div', { class: 'given' }, t('s.yourAnswer'), ': ', h('s', { lang: LANG }, info.given)) : null,
      hl.cls === 'bad' && !comforted ? h('div', { class: 'sublabel' }, t('fb.wrongSub')) : null,
      body,
      slip ? null : more,
      // Always on screen, and after a mistake so is the explanation.
      h('div', { class: 'action-bar' }, slip ? more : null, overrides.firstChild ? overrides : null, h('button', { class: 'btn primary main', type: 'button', onclick: () => go() }, t('s.continue'))),
    );
    if (hl.cls === 'bad') comforted = true;
    stage.append(panel);
    announce.textContent = hl.text;
    revealTop(panel);
    setTimeout(() => setKeyHandler((e) => e.key === 'Enter' && go()), 50);
  }

  function feedback(item, info, done) {
    const body = h(
      'div',
      { class: 'answer-card' },
      h('div', { class: 'word-line' }, h('span', { class: 'emoji' }, item.emoji), frWord(item, 'big'), speakBtn(item.fr), speakBtn(item.fr, { slow: true }), posTag(item)),
      meaningEl(item),
      exampleBlock(item),
      item.note ? h('p', { class: 'note' }, item.note) : null,
      sayIt(item.fr),
    );
    if (quick && info.ok) return flash(info, ...(info.flash ?? [item.fr, meaning(item)]), body, done, item);
    feedbackShell(info, body, done, item);
  }

  function grammarFeedback(item, info, done) {
    const lesson = LESSONS.find((l) => l.id === item.lesson);
    const body = h(
      'div',
      { class: 'answer-card' },
      h('div', { class: 'word-line' }, h('span', { class: 'fr big', lang: LANG }, info.answer), speakBtn(info.say ?? String(info.answer).replace(/\(.*?\)/g, ''))),
      info.meaning ? h('p', {}, info.meaning) : null,
      info.note ?? null,
      item.set && item.exType !== 'means' && item.pl ? h('p', { class: 'translation' }, meaning(item)) : null,
      item.why ? reason(item.why) : null,
      lesson ? lessonLink(lesson, tr(lesson.title)) : null,
    );
    if (quick && info.ok) return flash(info, String(info.answer), info.meaning ?? null, body, done, item);
    feedbackShell({ ...info, typed: info.given !== undefined }, body, done, item);
  }

  next();
}

// ---------- helpers ----------
function tile(value, label) {
  return h('div', { class: 'tile' }, h('b', {}, String(value)), ' ', h('span', {}, label));
}

/** At the end: the words answered wrong at least once, to look at and hear again. */
function trickyWords(ids) {
  const items = [...ids].map(getItem).filter((i) => i?.kind === 'vocab').slice(0, 6);
  if (!items.length) return null;
  return h(
    'section',
    { class: 'card tricky' },
    h('h2', { class: 'label' }, t('s.tricky')),
    items.map((i) => h('div', { class: 'tricky-row' }, h('span', { class: 'emoji' }, i.emoji), h('span', { class: 'grow' }, frWord(i), meaningEl(i, 'small')), speakBtn(i.fr.split(' / ')[0]))),
  );
}

/** After the daily session: a story to read, for a change from flashcards. */
function storyLink() {
  const story = suggestedStory();
  if (!story) return null;
  return h(
    'a',
    { class: 'link-card', href: `#/read/${story.id}` },
    h('span', { class: 'emoji' }, story.emoji),
    h('span', {}, h('small', {}, t('home.read')), h('b', {}, story.title)),
    h('span', { class: 'chev' }, '›'),
  );
}

const meaningOption = (o) => meaningParts(o);

function hintFor(item) {
  const words = item.fr.split(' / ')[0].split(' ');
  if (isNoun(item) && !COURSE.articles?.demo && words.length > 1) return `${t('s.hintStarts')} “${words[0]} ${words[1][0]}…”`;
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
    h('button', { class: 'listen-btn', type: 'button', 'aria-label': t('s.replay'), onclick: () => speak(text) }, icon('sound')),
    h('button', { class: 'slow-btn', type: 'button', onclick: () => speak(text, { slow: true }) }, h('span', { 'aria-hidden': 'true' }, '🐢'), t('s.slow')),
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
