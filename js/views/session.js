// The daily study session: new words are introduced in small groups, then everything
// is practised with varied exercises that get harder as the memory gets stronger
// (match and choose → listen → put the sentence together → type → fill the gap → dictation).
// Once a unit is finished, its grammar lesson joins the session and its exercises are mixed in.
import { h, clear, shuffle, sample, speakBtn, frWord, genderTag, meaning, meaningEl, meaningParts, exampleTranslation, multipleChoice, typedAnswer, sayIt, progressBar, wireSayables } from '../ui.js';
import { t, tr, PRAISE } from '../i18n.js';
import { speak, canSpeak, targetVoices, stopSpeaking } from '../speech.js';
import { VOCAB, LESSONS, getItem, isNoun, LANG, COURSE, lessonExerciseIds } from '../content.js';
import { dueCards, upcomingNew, newQuotaLeft, grade, getCard, lessonForSession, suggestedStory } from '../srs.js';
import { checkAnswer, verdictRating, normalize } from '../check.js';
import { settings, streak, getState, save, dayKey } from '../store.js';
import { pickExercise, buildQueue, breakIndex, answersIn, sentenceTiles, genderQuiz } from '../exercises.js';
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

export function renderSession(root, params = {}) {
  // params.ids: practise a fixed list (grammar lesson, verb tense) instead of the daily queue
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
  let lessonRun = null; // the lesson being practised in this session: { id, answered, correct, seen }
  let lastType = null; // previous exercise type, so the next one differs
  const exitHref = params.backHref ?? '#/';
  const stats = { answered: 0, correct: 0, newLearned: 0, started: Date.now() };
  const failsInSession = new Map();
  const total = () => stats.answered + queue.reduce((n, e) => n + answersIn(e), 0);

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
    clear(stage);
    stage.scrollTop = 0;
    window.scrollTo(0, 0);
    if (entry.kind === 'lesson') return showLesson(entry.id);
    if (entry.kind === 'match') return showMatch(entry.ids);
    const item = getItem(entry.id);
    if (!item) return next();
    if (entry.kind === 'intro') showIntro(item);
    else showTest(item);
  }

  function finish() {
    stopSpeaking();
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
        storyLink(),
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
  /** Save an answer; an item still in short-term learning comes back later in this session. */
  function record(item, rating, ms) {
    const isNewCard = !getCard(item.id);
    const updated = grade(item.id, rating, { ms });
    stats.answered++;
    if (rating > 1) stats.correct++;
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
      return item.kind === 'grammar' ? grammarExercise(item, done) : conjExercise(item, done);
    }
    const type = pickExercise(item, card, { audio: audioOK(), last: lastType, swap: COURSE.articles?.swap, demo: COURSE.articles?.demo });
    lastType = type;
    ({ recog, listen: listenEx, choose, produce, cloze, dictation, build, gender, hear })[type](item, done);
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
        // Polish: say "ta kawa", so the gender word is heard with the noun.
        speak(COURSE.articles?.demo ? `${q.article} ${q.rest}` : item.fr);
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
    const tiles = shuffle([...words, ...shuffle([...spare]).slice(0, 2)]);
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
      const ok = !skip && normalize(given) === normalize(words.join(' '));
      line.classList.add(ok ? 'ok' : 'bad');
      [check, giveUp, ...bank.children, ...line.children].forEach((b) => (b.disabled = true));
      speak(ex.plain);
      feedback(item, { ok, rating: ok ? 3 : 1, typed: true, given, verdict: ok ? 'correct' : 'wrong' }, done);
    }
    stage.append(
      prompt(t('s.build'), h('p', { class: 'sentence big' }, exampleTranslation(ex))),
      line,
      bank,
      h('div', { class: 'row gap' }, giveUp, h('span', { class: 'spacer' }), check),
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
      onAnswer: (ok) => {
        // Polish: say "ta kawa", so the gender word is heard with the noun.
        speak(COURSE.articles?.demo ? `${q.article} ${q.rest}` : item.fr);
        feedback(item, { ok, rating: ok ? 3 : 1, mc: true }, done);
      },
    });
    stage.append(
      prompt(t('s.gender'), h('div', { class: 'big-emoji' }, item.emoji), h('div', { class: 'word-line' }, h('span', { class: 'fr huge', lang: LANG }, '___ ', q.rest)), meaningEl(item)),
      mc.el,
    );
    mcKeys(mc);
  }

  // example sentence, heard → what it means
  function hear(item, done) {
    const ex = item.ex;
    const others = nearby(item, (v) => v.ex?.plain && meaning(v.ex) !== meaning(ex), 30);
    const opts = shuffle([item, ...shuffle(others).slice(0, 3)]);
    const mc = multipleChoice({
      options: opts.map((o) => meaningParts(o.ex)),
      correct: opts.indexOf(item),
      onAnswer: (ok) => feedback(item, { ok, rating: ok ? 3 : 1, mc: true }, done),
    });
    stage.append(prompt(t('s.hear'), bigListen(ex.plain)), mc.el);
    speak(ex.plain);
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
    const missed = new Set();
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
        missed.add(other.it.id);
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
      const ms = Math.round((Date.now() - started) / items.length);
      const again = items.filter((i) => missed.has(i.id));
      let gone = false;
      const go = () => {
        if (gone) return;
        gone = true;
        items.forEach((i) => record(i, missed.has(i.id) ? 1 : 3, ms));
        next();
      };
      const panel = h(
        'div',
        { class: `feedback ${again.length ? 'almost' : 'ok'}` },
        h('div', { class: 'headline' }, again.length ? `🟡 ${t('s.matchAgain')}` : `✅ ${sample(PRAISE)}`),
        again.length
          ? h('div', { class: 'answer-card' }, again.map((i) => h('div', { class: 'word-line' }, h('span', { class: 'emoji' }, i.emoji), frWord(i, 'big'), speakBtn(i.fr), meaningEl(i))))
          : null,
        h('div', { class: 'row gap wrap feedback-actions' }, h('span', { class: 'spacer' }), h('button', { class: 'btn primary', type: 'button', onclick: go }, t('s.continue'))),
      );
      stage.append(panel);
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
        h('div', { class: 'badge' }, '📘 ', t('s.grammarBreak')),
        h('h2', {}, lesson.emoji, ' ', tr(lesson.title)),
        h('p', { class: 'muted' }, t('s.grammarBreakSub')),
        body,
        h(
          'div',
          { class: 'stack' },
          h('button', { class: 'btn primary block big', type: 'button', onclick: practise }, '✍️ ', t('c.practise'), ` (${ids.length})`),
          h('button', { class: 'btn ghost block', type: 'button', onclick: () => next() }, t('s.later')),
        ),
      ),
    );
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
      case 'latin':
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

/** Course words closest in course order to `item` that pass `keep`. */
function nearby(item, keep, n = 30) {
  return VOCAB.filter((v) => v.id !== item.id && keep(v))
    .sort((a, b) => Math.abs(a.order - item.order) - Math.abs(b.order - item.order))
    .slice(0, n);
}

const meaningOption = (o) => meaningParts(o);

const category = (type) => (isNoun({ type }) ? 'n' : type === 'v' ? 'v' : type === 'adj' ? 'a' : 'o');

function distractors(item, n = 3) {
  const cat = category(item.type);
  const same = (a, b) => a != null && a === b;
  const near = nearby(item, (v) => v.fr !== item.fr && !same(v.en, item.en) && v.pl !== item.pl && category(v.type) === cat);
  return shuffle(near).slice(0, n);
}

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
