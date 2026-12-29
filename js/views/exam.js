// Practice exams: the list of levels, one level's exam with its parts, and sitting a part of it.
// Listening, reading and language papers are marked by the app; writing and speaking are marked by the
// learner, with a model answer and the grid of the level side by side.
import { h, clear, shuffle, pageHeader, wireSayables, fit, accentBar, confirmDialog, toast, progressBar, speakBtn } from '../ui.js';
import { icon } from '../icons.js';
import { t, tr } from '../i18n.js';
import { LANG, lookupWord, prepareLookup } from '../content.js';
import { getState, save, settings, bumpDay } from '../store.js';
import { navigate } from '../router.js';
import { speak, stopSpeaking, canSpeak, targetVoices, cast } from '../speech.js';
import { courseLevels, levelStatus } from '../levels.js';
import { PASS_AT, examInfo, examProgress, loadPapers, nextPaper, countsFrom, recordPart, markChoices, markAnswer, lengthMark, countWords, scriptLines, gapText } from '../exam.js';
import { CRITERIA, CRITERION_NAMES, GRID } from '../exam-grid.js';
import { noVoiceWarning } from './sounds.js';
import { renderPractice } from './practice.js';

const pct = (x) => `${Math.round(x * 100)}%`;
const PICTURES = { listening: '👂', reading: '📖', language: '🧩', writing: '✍️', speaking: '🗣️' };
/** How fast the recordings are read: slowly for beginners, at a natural speed from B2 on. */
const RATES = { A1: 0.8, A2: 0.86, B1: 0.94, B2: 1, C1: 1.03 };

// ---------- The list of levels ----------
export function renderExams(root) {
  clear(root);
  if (!courseLevels().some(examInfo)) return renderPractice(root);
  const { levels, examDue, current } = levelStatus();
  const now = examDue ?? current;
  root.append(
    pageHeader(t('exam.title'), { back: '#/practice' }),
    h('p', {}, t('exam.intro')),
    h(
      'div',
      { class: 'exam-levels' },
      levels.map((l) =>
        h(
          'a',
          { class: `exam-level ${l === now ? 'now' : ''} ${l.exam.done ? 'done' : ''}`, href: `#/exam/${l.id}`, 'aria-current': l === now ? 'step' : null },
          h('b', { class: 'exam-letter' }, l.id),
          h(
            'span',
            { class: 'grow' },
            h('b', {}, l.exam.name),
            h('small', {}, l.exam.done ? t('exam.passed') : l.covered && !l.exam.passed ? t('exam.ready') : t('exam.parts', { a: l.exam.passed, b: l.exam.total })),
            h('span', { class: 'exam-steps', 'aria-hidden': 'true' }, l.exam.parts.map((p) => h('span', { class: p.passed ? 'on' : '' }))),
          ),
          h('span', { class: 'chev' }, l.exam.done ? '✓' : '›'),
        ),
      ),
    ),
    h('p', { class: 'muted small' }, t('exam.limits')),
  );
}

// ---------- One level ----------
export function renderExam(root, { level }) {
  clear(root);
  const info = examInfo(level);
  if (!info) return renderExams(root);
  const progress = examProgress(level);
  const { covered } = levelStatus().levels.find((l) => l.id === level);
  const guide = h('article', { class: 'lesson-body', html: tr(info.guide) });
  wireSayables(guide);
  root.append(
    pageHeader(info.name, { back: '#/exam' }),
    h('p', {}, progress.done ? t(covered ? 'exam.doneReached' : 'exam.doneNotCovered', { lvl: level }) : t('exam.rule', { p: pct(PASS_AT), lvl: level })),
    h(
      'div',
      { class: 'skills exam-parts' },
      progress.parts.map((p) => {
        const title = t(`exam.${p.skill}`);
        return h(
          'a',
          { class: `skill ${p.passed ? 'passed' : ''}`, href: `#/exam/${level}/${p.skill}` },
          h('span', { class: 'emoji' }, PICTURES[p.skill]),
          h('b', { style: fit(title) }, title),
          h('small', {}, p.passed ? `✓ ${t('exam.partPassed')}` : p.best === null ? t('exam.partNew') : t('exam.partAgain')),
          h('span', { class: 'count' }, p.best === null ? '–' : pct(p.best)),
        );
      }),
    ),
    h('h2', { class: 'section-title' }, t('exam.real')),
    h('p', {}, tr(info.real)),
    h(
      'table',
      { class: 'exam-times' },
      h('tbody', {}, info.parts.map((p) => h('tr', {}, h('th', {}, t(`exam.${p.skill}`)), h('td', {}, t('exam.min', { n: p.minutes }), p.prep ? ` + ${t('exam.prep', { n: p.prep })}` : '')))),
    ),
    h('h2', { class: 'section-title' }, t('exam.guide')),
    guide,
    h('p', {}, h('a', { href: info.samples, target: '_blank', rel: 'noopener' }, t('exam.samples', { exam: info.name }))),
    h('p', { class: 'muted small' }, t('exam.limits')),
  );
}

// ---------- Sitting a part ----------
export async function renderExamPart(root, { level, skill }) {
  clear(root);
  const back = `#/exam/${level}`;
  const info = examInfo(level);
  if (!info?.parts.some((p) => p.skill === skill)) return navigate('#/exam');
  const here = location.hash;
  root.append(h('p', { class: 'muted' }, '…'));
  let list;
  try {
    list = await loadPapers(level);
  } catch (e) {
    console.error(e);
    clear(root).append(h('p', {}, t('exam.offline')), h('a', { class: 'btn', href: back }, t('c.back')));
    return;
  }
  if (location.hash !== here) return; // gone elsewhere in the meantime
  const paper = nextPaper(list, level, skill);
  const part = paper.parts[skill];
  const run = { root, level, skill, paper, part, back, startedAt: Date.now() };
  drawStart(run);
}

/** The frame of every screen of a part: the way out, the clock, and what is on the page. */
function frame(run, { clock = null, leave = true } = {}, ...content) {
  stopSpeaking();
  const quit = h('button', {
    class: 'icon-btn quit',
    type: 'button',
    'aria-label': t('s.quit'),
    onclick: async () => {
      if (leave && !(await confirmDialog(t(run.skill === 'writing' ? 'exam.quitDraft' : 'exam.quit'), { ok: t('exam.leave') }))) return;
      navigate(run.back);
    },
  }, icon('close'));
  const stage = h('div', { class: 'stage exam-stage' }, content);
  clear(run.root).append(h('div', { class: 'session' }, h('div', { class: 'session-header' }, quit, h('span', { class: 'grow exam-name' }, `${examInfo(run.level).name} · ${t(`exam.${run.skill}`)}`), clock), stage));
  window.scrollTo(0, 0);
  return stage;
}

/** A clock that counts down. It stops by itself when its screen is gone. */
function countdown(seconds, onEnd) {
  const el = h('span', { class: 'counter', role: 'timer' });
  const end = Date.now() + seconds * 1000;
  const left = () => Math.max(0, Math.round((end - Date.now()) / 1000));
  let shown = false;
  const tick = () => {
    if (el.isConnected) shown = true;
    else if (shown) return clearInterval(timer);
    const s = left();
    el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    el.classList.toggle('late', s <= 60);
    if (s === 0) {
      clearInterval(timer);
      onEnd();
    }
  };
  const timer = setInterval(tick, 500);
  tick();
  return { el, left, stop: () => clearInterval(timer) };
}

const action = (label, onclick, cls = 'primary main') => h('button', { class: `btn ${cls}`, type: 'button', onclick }, label);
const bar = (...buttons) => h('div', { class: 'action-bar' }, buttons);

function drawStart(run) {
  const { level, skill, part, paper } = run;
  const needsVoice = skill === 'listening' && !(canSpeak() && targetVoices().length);
  const counts = countsFrom(level, paper.id, skill);
  const again = counts > Date.now();
  const draft = draftFor(run);
  const plays = part.tasks[0].plays ?? 2;
  const facts = [
    t('exam.time', { n: part.minutes }),
    { listening: t(plays === 1 ? 'exam.howListen1' : 'exam.howListen'), reading: t('exam.howRead'), language: t('exam.howLanguage'), writing: t('exam.howWrite'), speaking: t('exam.howSpeak') }[skill],
    t('exam.need', { p: pct(PASS_AT) }),
    again ? t('exam.onlyPractice', { date: new Intl.DateTimeFormat(document.documentElement.lang === 'pl' ? 'pl-PL' : 'en-GB', { day: 'numeric', month: 'long' }).format(counts) }) : null,
  ];
  frame(
    run,
    { leave: false },
    h('div', { class: 'big-emoji' }, PICTURES[skill]),
    h('h1', { style: fit(t(`exam.${skill}`)) }, t(`exam.${skill}`)),
    h('ul', { class: 'exam-facts' }, facts.filter(Boolean).map((x) => h('li', {}, x))),
    needsVoice ? noVoiceWarning() : null,
    draft ? h('p', { class: 'callout' }, t('exam.draft')) : null,
    bar(needsVoice ? h('a', { class: 'btn main', href: run.back }, t('c.back')) : action(t(draft ? 'exam.goOn' : 'exam.start'), () => ({ writing: drawWriting, speaking: drawSpeaking }[skill] ?? drawChoices)(run))),
  );
}

// ---------- Listening, reading, language: choosing answers ----------

/** The options as shown: mixed, except pairs like true / false and lists of letters. */
function arrange(question) {
  const [right] = question.options;
  const letters = question.options.every((o) => /^[A-J]$/.test(o));
  const options = letters ? question.options.toSorted() : question.options.length === 2 ? question.options.toSorted((a, b) => b.localeCompare(a)) : shuffle(question.options);
  return { ...question, options, answer: options.indexOf(right) };
}

const paragraphs = (text) => text.trim().split(/\n\s*\n/).map((p) => h('p', {}, p.split('\n').flatMap((line, i) => (i ? [h('br'), line.trim()] : [line.trim()]))));

function drawChoices(run) {
  const { part, skill, level } = run;
  const questions = []; // of every task, in order: { …, options, answer, task }
  const answers = [];
  const handIn = async (asked = true) => {
    const open = questions.filter((q, i) => answers[i] == null).length;
    if (asked && open && !(await confirmDialog(t('exam.open', { n: open }), { ok: t('exam.handIn') }))) return;
    if (!clock.el.isConnected) return;
    clock.stop();
    finishChoices(run, questions, answers);
  };
  const clock = countdown(part.minutes * 60, () => {
    toast(t('exam.timeUp'), 5000);
    handIn(false);
  });

  const choice = (q) => {
    const i = questions.push(arrange(q)) - 1;
    answers[i] = null;
    const buttons = questions[i].options.map((o, j) =>
      h('button', {
        class: 'option',
        type: 'button',
        lang: LANG,
        'aria-pressed': 'false',
        onclick: () => {
          answers[i] = j;
          buttons.forEach((b, k) => {
            b.classList.toggle('selected', k === j);
            b.setAttribute('aria-pressed', String(k === j));
          });
        },
      }, o),
    );
    return { i, buttons };
  };

  const task = (tk, n) => {
    const head = h('div', { class: 'prompt' }, h('p', { class: 'label' }, t('exam.task', { n: n + 1, all: part.tasks.length })), tk.intro ? h('p', { class: 'sublabel' }, tr(tk.intro)) : null);
    const body = [];
    if (tk.script) body.push(player(tk, level));
    if (tk.text) body.push(h('div', { class: 'exam-text', lang: LANG }, tk.title ? h('h3', {}, tk.title) : null, paragraphs(tk.text)));
    if (tk.gaps) {
      const { pieces, questions: gaps } = gapText(tk.gaps);
      const first = questions.length;
      const rows = gaps.map((g, k) => {
        const { i, buttons } = choice({ ...g, ask: null });
        const slot = () => holes[k];
        buttons.forEach((b) => b.addEventListener('click', () => {
          slot().textContent = questions[i].options[answers[i]];
          slot().classList.add('filled');
        }));
        return h('div', { class: 'gap-row' }, h('b', {}, String(k + 1)), h('div', { class: 'gap-options' }, buttons));
      });
      const holes = gaps.map((_, k) => h('span', { class: 'hole' }, String(k + 1)));
      const paras = [h('p', {})];
      for (const piece of pieces) {
        if (typeof piece === 'number') paras.at(-1).append(holes[piece - 1]);
        else piece.split(/\n\s*\n/).forEach((x, k) => {
          if (k) paras.push(h('p', {}));
          paras.at(-1).append(x);
        });
      }
      questions.slice(first).forEach((q) => (q.context = tk.gaps));
      body.push(h('div', { class: 'exam-text gapped', lang: LANG }, tk.title ? h('h3', {}, tk.title) : null, paras), h('div', { class: 'gap-list' }, rows));
    }
    for (const q of tk.questions ?? []) {
      const { i, buttons } = choice(q);
      questions[i].task = tk;
      body.push(h('div', { class: 'exam-q' }, h('p', { class: 'q', lang: LANG }, q.ask), h('div', { class: 'options' }, buttons)));
    }
    return h('section', { class: 'exam-task' }, head, body);
  };
  frame(run, { clock: clock.el }, part.tasks.map(task), bar(action(t('exam.handIn'), () => handIn())));
}

/** The recording of a task: it can be played as often as in the exam, from start to end. */
function player(task, level) {
  const lines = scriptLines(task.script);
  const voices = cast(new Set(lines.map((l) => l.speaker)).size);
  const plays = task.plays ?? 2;
  let left = plays;
  const line = h('div', { class: 'progress' }, h('div', { class: 'bar', style: { width: '0%' } }));
  const button = h('button', { class: 'btn primary block', type: 'button', onclick: () => play() });
  const label = () => (button.textContent = left ? `▶ ${t(plays === 1 ? 'exam.playOnce' : left === plays ? 'exam.play1' : 'exam.play2')}` : t('exam.played'));
  async function play() {
    if (!left) return;
    left--;
    // One recording at a time: the others wait.
    const all = [...document.querySelectorAll('.exam-player button')];
    all.forEach((b) => (b.disabled = true));
    button.textContent = `🔊 ${t('exam.playing')}`;
    // Sentence by sentence: some browsers stop in the middle of a long text.
    const parts = lines.flatMap((l) => (l.text.match(/[^.!?…]+(?:[.!?…]+["»”]?|$)\s*/g) ?? [l.text]).filter((s) => /[\p{L}\d]/u.test(s)).map((s) => ({ ...voices[l.speaker], text: s.trim() })));
    for (let i = 0; i < parts.length; i++) {
      if (!button.isConnected) return;
      line.firstChild.style.width = `${(i / parts.length) * 100}%`;
      await speak(parts[i].text, { voice: parts[i].voice, pitch: parts[i].pitch, rate: RATES[level] });
      await new Promise((r) => setTimeout(r, 250));
    }
    line.firstChild.style.width = '100%';
    all.forEach((b) => (b.disabled = b.dataset.spent === '1'));
    if (!left) button.dataset.spent = '1';
    button.disabled = !left;
    label();
  }
  label();
  return h('div', { class: 'exam-player' }, button, line);
}

function finishChoices(run, questions, answers) {
  const score = markChoices(questions, answers);
  const review = questions.map((q, i) => {
    const ok = answers[i] === q.answer;
    return h(
      'div',
      { class: `review ${ok ? 'ok' : 'bad'}` },
      h('p', { class: 'q', lang: LANG }, ok ? '✓ ' : '✕ ', q.ask ?? t('exam.gapNo', { n: gapNumber(questions, i) })),
      ok ? null : h('p', {}, t('exam.yours'), ' ', h('span', { lang: LANG }, answers[i] == null ? '—' : q.options[answers[i]])),
      h('p', {}, t('exam.right'), ' ', h('b', { lang: LANG }, q.options[q.answer])),
      q.at ? h('p', { class: 'quote', lang: LANG }, `« ${q.at} »`) : null,
      q.why ? h('p', { class: 'muted' }, q.why) : null,
    );
  });
  const texts = run.part.tasks
    .filter((tk) => tk.script)
    .map((tk, i) => {
      const lines = scriptLines(tk.script);
      const voices = cast(new Set(lines.map((l) => l.speaker)).size);
      return h(
        'details',
        { class: 'transcript' },
        h('summary', {}, t('exam.transcript', { n: i + 1 })),
        lines.map((l) => h('p', { lang: LANG }, l.name ? h('b', {}, `${l.name} : `) : null, l.text, ' ', h('button', { class: 'icon-btn', type: 'button', 'aria-label': t('s.replay'), onclick: () => speak(l.text, { ...voices[l.speaker], rate: RATES[run.level] }) }, icon('sound')))),
      );
    });
  drawResult(run, score, h('h2', { class: 'section-title' }, t('exam.review')), review, texts);
}
const gapNumber = (questions, i) => questions.slice(0, i + 1).filter((q) => q.context === questions[i].context).length;

// ---------- Writing ----------

/** What is written is kept while it is being written: a phone call must not cost two hours of work. */
const draftFor = (run) => {
  const d = getState().examDraft;
  return run.skill === 'writing' && d?.paper === run.paper.id && d.texts.some((x) => x.trim()) ? d : null;
};

const promptOf = (tk) => [
  tk.docs ? h('div', { class: 'exam-docs' }, tk.docs.map((d) => h('div', { class: 'exam-text', lang: LANG }, h('h3', {}, d.title), paragraphs(d.text)))) : null,
  h('p', { class: 'exam-prompt', lang: LANG }, tk.task),
  h('details', { class: 'exam-help' }, h('summary', {}, t('exam.help')), h('p', {}, tr(tk.help)), h('ul', {}, tk.points.map((p) => h('li', {}, tr(p))))),
];

function drawWriting(run) {
  const { part, paper } = run;
  const draft = draftFor(run);
  const texts = part.tasks.map((_, i) => draft?.texts[i] ?? '');
  let onPaper = draft ? false : settings().quick;
  const keep = () => {
    getState().examDraft = { paper: paper.id, texts, left: clock.left() };
    save();
  };
  const finish = () => {
    clock.stop();
    drawMarking(run, part.tasks.map((_, i) => ({ text: onPaper ? null : texts[i] })));
  };
  const clock = countdown(draft?.left > 60 ? draft.left : part.minutes * 60, () => {
    toast(t('exam.timeUp'), 5000);
    finish();
  });
  const fields = part.tasks.map((tk, i) => {
    const count = h('span', { class: 'word-count' });
    const show = () => {
      const n = countWords(texts[i]);
      count.textContent = t('exam.words', { n, min: tk.min });
      count.classList.toggle('ok', n >= tk.min);
    };
    const area = h('textarea', { class: 'exam-area', rows: Math.min(18, Math.max(6, Math.round(tk.min / 11))), lang: LANG, spellcheck: 'false', autocorrect: 'off', autocapitalize: 'sentences', 'aria-label': t('exam.task', { n: i + 1, all: part.tasks.length }) });
    area.value = texts[i];
    area.addEventListener('input', () => {
      texts[i] = area.value;
      show();
      keep();
    });
    show();
    return h('div', { class: 'typed' }, area, accentBar(area), count);
  });
  const paperNote = h('p', { class: 'callout' }, t('exam.paperNote'));
  const modes = h('div', { class: 'segmented', role: 'radiogroup' });
  const drawMode = () => {
    clear(modes).append(
      ...[[false, 'exam.typeIt'], [true, 'exam.onPaper']].map(([v, key]) =>
        h('button', { type: 'button', role: 'radio', 'aria-checked': String(v === onPaper), class: v === onPaper ? 'on' : '', onclick: () => ((onPaper = v), drawMode()) }, t(key)),
      ),
    );
    fields.forEach((f) => (f.hidden = onPaper));
    paperNote.hidden = !onPaper;
  };
  drawMode();
  frame(
    run,
    { clock: clock.el },
    modes,
    paperNote,
    part.tasks.map((tk, i) => h('section', { class: 'exam-task' }, h('div', { class: 'prompt' }, h('p', { class: 'label' }, t('exam.task', { n: i + 1, all: part.tasks.length })), h('p', { class: 'sublabel' }, t('exam.atLeast', { n: tk.min }))), promptOf(tk), fields[i])),
    bar(action(t('exam.toMarking'), finish)),
  );
}

// ---------- Speaking ----------

/** Records the learner on the device, to listen to afterwards. Nothing is sent or kept. */
async function recorder() {
  if (!settings().speaking || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') return null;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const rec = new MediaRecorder(stream);
    const chunks = [];
    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.start();
    return () =>
      new Promise((resolve) => {
        rec.onstop = () => {
          stream.getTracks().forEach((x) => x.stop());
          resolve(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })) : null);
        };
        if (rec.state === 'inactive') resolve(null);
        else rec.stop();
      });
  } catch {
    return null; // no microphone, or not allowed: the exam goes on without a recording
  }
}

function drawSpeaking(run) {
  const { part, level } = run;
  const results = [];
  let n = 0;
  const next = () => (n < part.tasks.length ? prepare() : drawMarking(run, results));
  const head = (tk) => h('div', { class: 'prompt' }, h('p', { class: 'label' }, t('exam.task', { n: n + 1, all: part.tasks.length })), h('p', { class: 'sublabel' }, t(`exam.kind.${tk.kind}`)));

  function prepare() {
    const tk = part.tasks[n];
    if (!tk.prep) return talk();
    const clock = countdown(tk.prep * 60, () => clock.el.isConnected && talk());
    frame(run, { clock: clock.el }, head(tk), h('p', {}, t('exam.prepare', { n: tk.prep })), promptOf(tk), bar(action(t('exam.speakNow'), () => (clock.stop(), talk()))));
  }

  async function talk() {
    const tk = part.tasks[n];
    const stop = await recorder();
    const began = Date.now();
    const [voice] = cast(1);
    const say = (text) => speak(text, { ...voice, rate: RATES[level] });
    const clock = h('span', { class: 'counter' });
    const timer = setInterval(() => {
      if (!clock.isConnected && Date.now() - began > 2000) {
        clearInterval(timer);
        stop?.();
        return;
      }
      const s = Math.round((Date.now() - began) / 1000);
      clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    }, 300);
    let turn = 0;
    const question = h('p', { class: 'exam-prompt', lang: LANG });
    const done = async () => {
      clearInterval(timer);
      const seconds = (Date.now() - began) / 1000;
      const audio = (await stop?.()) ?? null;
      results.push({ audio, seconds });
      n++;
      next();
    };
    const button = action('', () => (tk.turns && turn < tk.turns.length ? ask() : done()));
    const ask = () => {
      question.textContent = tk.turns[turn];
      say(tk.turns[turn]);
      turn++;
      button.textContent = turn < tk.turns.length ? t('exam.nextTurn') : t('exam.doneTalking');
    };
    frame(
      run,
      { clock },
      head(tk),
      h('p', { class: 'muted' }, stop ? `🎙️ ${t('exam.recording')}` : t('exam.noRecording')),
      tk.turns ? [tk.task ? promptOf(tk) : null, h('div', { class: 'examiner' }, h('p', { class: 'label' }, t('exam.examiner')), question, h('button', { class: 'btn small', type: 'button', onclick: () => say(question.textContent) }, `🔊 ${t('s.replay')}`))] : [promptOf(tk), h('p', { class: 'muted' }, t('exam.talkFor', { n: Math.round(tk.seconds / 60) || 1 }))],
      bar(button),
    );
    if (tk.turns) ask();
    else button.textContent = t('exam.doneTalking');
  }
  next();
}

// ---------- Marking oneself ----------

/** Words in the text that the course has never heard of: most are spelling mistakes. */
function unknownWords(text) {
  prepareLookup();
  const words = [...new Set(text.match(/[\p{L}’'-]+/gu) ?? [])];
  // Names keep their capital in the middle of a sentence; those are left alone.
  return words.filter((w) => /\p{L}{3}/u.test(w) && !/^\p{Lu}/u.test(w) && !lookupWord(w)).slice(0, 24);
}

function drawMarking(run, results) {
  const { part, skill, level } = run;
  const marks = part.tasks.map((tk) => ({ points: tk.points.map(() => null), criteria: CRITERIA[skill].map(() => null), words: null }));
  const complete = () => marks.every((m, i) => [...m.points, ...m.criteria].every((x) => x !== null) && (skill !== 'writing' || results[i].text !== null || m.words > 0));
  const button = action(t('exam.showMark'), () => {
    const score =
      part.tasks.reduce((sum, tk, i) => {
        const r = results[i];
        const length = skill === 'writing' ? lengthMark(r.text === null ? marks[i].words : countWords(r.text), tk.min) : tk.turns ? 1 : lengthMark(r.seconds, tk.seconds);
        return sum + markAnswer({ ...marks[i], length });
      }, 0) / part.tasks.length;
    if (skill === 'writing') delete getState().examDraft;
    drawResult(run, score, h('p', {}, t('exam.selfNote')));
  });
  const refresh = () => (button.disabled = !complete());

  const grade = (label, note, set) => {
    const buttons = [[1, 'exam.yes', 'ok'], [0.5, 'exam.partly', 'almost'], [0, 'exam.no', 'bad']].map(([value, key, cls]) =>
      h('button', {
        type: 'button',
        class: cls,
        'aria-pressed': 'false',
        onclick: (e) => {
          set(value);
          buttons.forEach((b) => {
            b.classList.toggle('on', b === e.currentTarget);
            b.setAttribute('aria-pressed', String(b === e.currentTarget));
          });
          refresh();
        },
      }, t(key)),
    );
    return h('div', { class: 'mark-row' }, h('p', {}, h('b', {}, label), note ? h('small', {}, note) : null), h('div', { class: 'mark-buttons', role: 'group', 'aria-label': label }, buttons));
  };

  const sections = part.tasks.map((tk, i) => {
    const r = results[i];
    const m = marks[i];
    const mine = [];
    if (skill === 'writing') {
      if (r.text === null) {
        mine.push(
          h('p', {}, t('exam.comparePaper')),
          h('label', { class: 'field' }, t('exam.howManyWords'), h('input', { class: 'answer-input number-input', type: 'number', inputmode: 'numeric', min: '0', oninput: (e) => ((m.words = Number(e.currentTarget.value)), refresh()) })),
        );
      } else {
        const n = countWords(r.text);
        const odd = unknownWords(r.text);
        mine.push(
          h('div', { class: 'exam-text mine', lang: LANG }, r.text.trim() ? paragraphs(r.text) : '—'),
          h('p', {}, h('b', {}, t('exam.words', { n, min: tk.min })), n < tk.min * 0.6 ? ` ${t('exam.tooShort')}` : ''),
          odd.length ? h('p', {}, t('exam.checkWords'), ' ', h('b', { lang: LANG }, odd.join(', '))) : null,
          h('button', {
            class: 'btn small',
            type: 'button',
            onclick: () => navigator.clipboard?.writeText(`${tk.task}\n\n${r.text}`).then(() => toast(t('exam.copied')), () => {}),
          }, t('exam.copy')),
        );
      }
    } else {
      mine.push(r.audio ? h('audio', { controls: true, src: r.audio }) : h('p', { class: 'muted' }, t('exam.fromMemory')));
      if (!tk.turns && r.seconds < tk.seconds * 0.54) mine.push(h('p', {}, t('exam.tooShort')));
    }
    return h(
      'section',
      { class: 'exam-task' },
      h('div', { class: 'prompt' }, h('p', { class: 'label' }, t('exam.task', { n: i + 1, all: part.tasks.length }))),
      tk.task ? h('p', { class: 'exam-prompt', lang: LANG }, tk.task) : h('ul', { lang: LANG }, tk.turns.map((x) => h('li', {}, x))),
      h('h3', {}, t('exam.mine')),
      mine,
      h('h3', {}, t('exam.model')),
      h('div', { class: 'exam-text', lang: LANG }, paragraphs(tk.model), speakBtn(tk.model.replace(/\s+/g, ' '))),
      h('h3', {}, t('exam.didYou')),
      tk.points.map((p, k) => grade(tr(p), null, (v) => (m.points[k] = v))),
      h('h3', {}, t('exam.howWell', { lvl: level })),
      CRITERIA[skill].map((c, k) => grade(tr(CRITERION_NAMES[c]), tr(GRID[level][c]), (v) => (m.criteria[k] = v))),
    );
  });
  frame(run, {}, h('p', { class: 'callout' }, t('exam.strict')), sections, bar(button));
  refresh();
}

// ---------- The result ----------
function drawResult(run, score, ...details) {
  const { level, skill, paper, startedAt } = run;
  const { passed, counts, first } = recordPart(level, skill, paper.id, score);
  bumpDay({ ms: Math.min(Date.now() - startedAt, 180 * 60_000) });
  save(true);
  const progress = examProgress(level);
  const rest = progress.parts.filter((p) => !p.passed && p.skill !== skill);
  const weak = { listening: '#/read', reading: '#/read', language: '#/grammar', writing: '#/course', speaking: '#/shadow' }[skill];
  frame(
    run,
    { leave: false },
    h(
      'section',
      { class: `exam-result ${passed ? 'ok' : 'bad'}` },
      h('b', { class: 'exam-score' }, pct(score)),
      h('h2', {}, t(passed ? (counts ? 'exam.partPassed' : 'exam.passedPractice') : 'exam.notYet')),
      h('p', {}, progress.done && first ? t('exam.allPassed', { exam: progress.name }) : passed ? t('exam.left', { n: rest.length }) : t('exam.notYetSub', { p: pct(PASS_AT) })),
      progressBar(progress.passed / progress.total, 'thin'),
    ),
    details,
    bar(
      passed ? null : h('a', { class: 'btn', href: weak }, t(`exam.train.${skill}`)),
      passed && rest.length && !progress.done ? h('a', { class: 'btn primary main', href: `#/exam/${level}/${rest[0].skill}` }, t(`exam.${rest[0].skill}`)) : h('a', { class: 'btn primary main', href: `#/exam/${level}` }, t('s.continue')),
    ),
  );
}
