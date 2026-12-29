// Practice exams: the papers themselves, how they are marked, and how they decide about a level.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { COURSE_IDS, loadCourse } from './_env.js';
import { initContent, UNIT_LIST, LESSONS, lessonExerciseIds } from '../js/content.js';
import { load, getState } from '../js/store.js';
import { markKnown } from '../js/srs.js';
import { levelStatus, levelProgress, lessonLevel, takeNewlyReached } from '../js/levels.js';
import { PASS_AT, FRESH_DAYS, examProgress, loadPapers, nextPaper, countsFrom, recordPart, markChoices, markAnswer, lengthMark, countWords, scriptLines, gapText } from '../js/exam.js';
import { GRID, CRITERIA, CRITERION_NAMES } from '../js/exam-grid.js';
import { DICT } from '../js/i18n.js';

const DAY = 86_400_000;
const courses = Object.fromEntries(await Promise.all(COURSE_IDS.map(async (id) => [id, await loadCourse(id)])));
const withExams = COURSE_IDS.filter((id) => courses[id].exam);

test('French and Italian have practice exams for every level', () => {
  assert.deepEqual(withExams, ['fr', 'it']);
  for (const id of withExams) assert.deepEqual(Object.keys(courses[id].exam), ['A1', 'A2', 'B1', 'B2', 'C1']);
});

// How much there is to read and hear, at least: a much shorter paper would be easier than the real one.
const LISTEN_WORDS = { A1: 180, A2: 300, B1: 550, B2: 600, C1: 690 };
const READ_WORDS = { A1: 170, A2: 380, B1: 540, B2: 700, C1: 680 };

for (const id of withExams) {
  const c = courses[id];
  const polishOnly = !c.transLangs.includes('en');
  const { PAPERS } = await c.loadPapers();
  const hasAll = (x) => x && c.uiLangs.every((l) => x[l]) && (polishOnly || x.en);

  test(`${id}: what the real exams ask for`, () => {
    for (const [level, info] of Object.entries(c.exam)) {
      assert.ok(info.name && hasAll(info.real) && hasAll(info.guide) && info.samples.startsWith('https://'), level);
      for (const p of info.parts) assert.ok(DICT.en[`exam.${p.skill}`] && p.minutes > 0, `${level} ${p.skill}`);
    }
  });

  test(`${id}: two papers for every level, with every part of the exam`, () => {
    assert.equal(new Set(PAPERS.map((p) => p.id)).size, PAPERS.length);
    for (const [level, info] of Object.entries(c.exam)) {
      const papers = PAPERS.filter((p) => p.level === level);
      assert.equal(papers.length, 2, level);
      for (const p of papers) assert.deepEqual(Object.keys(p.parts), info.parts.map((x) => x.skill), p.id);
    }
  });

  for (const paper of PAPERS) test(`${paper.id}: every task is complete and every answer is in the text`, () => {
    const has = (text, quote, where) => assert.ok(text.includes(quote), `${where}: not in the text: ${quote}`);
    const words = { listening: 0, reading: 0 };
    let questions = 0;
    for (const [skill, part] of Object.entries(paper.parts)) {
      assert.ok(part.minutes > 0 && part.tasks.length, `${paper.id} ${skill}`);
      part.tasks.forEach((tk, i) => {
        const where = `${paper.id} ${skill} ${i + 1}`;
        if (['listening', 'reading', 'language'].includes(skill)) {
          assert.ok(hasAll(tk.intro), `${where}: instructions`);
          const text = tk.script ?? tk.text ?? '';
          words[skill] += countWords(text);
          if (tk.gaps) {
            const { questions: gaps } = gapText(tk.gaps);
            assert.ok(gaps.length >= 6, `${where}: ${gaps.length} gaps`);
            for (const g of gaps) {
              assert.ok(g.options.length >= 3 && g.options.every((o) => o.trim() === o && o), `${where}: ${g.options}`);
              assert.equal(new Set(g.options).size, g.options.length, `${where}: ${g.options}`);
            }
            questions += gaps.length;
          } else {
            assert.ok(tk.questions.length >= 3, `${where}: questions`);
          }
          if (tk.script) for (const l of scriptLines(tk.script)) assert.ok(l.text.length > 1, where);
          for (const x of tk.questions ?? []) {
            questions++;
            assert.ok(x.ask && x.options.length >= 2 && x.at, `${where}: ${x.ask}`);
            assert.equal(new Set(x.options).size, x.options.length, `${where}: ${x.ask}`);
            assert.ok(!x.at.includes('\n'), `${where}: ${x.at}`);
            has(text, x.at, `${where}, ${x.ask}`);
          }
        } else {
          assert.ok(tk.points.length >= 3 && tk.points.every(hasAll), `${where}: points`);
          assert.ok(tk.model.length > 40, `${where}: model answer`);
          if (skill === 'writing') {
            assert.ok(tk.task && hasAll(tk.help), where);
            assert.ok(countWords(tk.model) >= tk.min, `${where}: the model has ${countWords(tk.model)} words, ${tk.min} asked for`);
          } else {
            assert.ok(DICT.en[`exam.kind.${tk.kind}`], where);
            if (tk.turns) assert.ok(tk.turns.length >= 3, where);
            else assert.ok(tk.seconds > 0 && tk.task && hasAll(tk.help), where);
          }
        }
      });
    }
    assert.ok(words.listening >= LISTEN_WORDS[paper.level], `${paper.id}: ${words.listening} words to hear`);
    assert.ok(words.reading >= READ_WORDS[paper.level], `${paper.id}: ${words.reading} words to read`);
    assert.ok(questions >= 24, `${paper.id}: ${questions} questions`);
  });
}

test('the marking grid covers every level and criterion', () => {
  for (const level of ['A1', 'A2', 'B1', 'B2', 'C1']) {
    for (const k of new Set([...CRITERIA.writing, ...CRITERIA.speaking])) {
      assert.ok(CRITERION_NAMES[k].en && CRITERION_NAMES[k].pl && GRID[level][k].en && GRID[level][k].pl, `${level} ${k}`);
    }
  }
});

test('answers are marked', () => {
  const questions = [{ answer: 0 }, { answer: 2 }, { answer: 1 }, { answer: 1 }];
  assert.equal(markChoices(questions, [0, 2, null, 0]), 0.5);
  assert.equal(countWords("J'ai vingt-neuf ans, et l’an prochain trente !"), 7);
  assert.equal(lengthMark(200, 160), 1);
  assert.ok(lengthMark(80, 160) < 0.6);
  assert.equal(markAnswer({ points: [1, 1], criteria: [1, 1, 1], length: 1 }), 1);
  assert.equal(markAnswer({ points: [1, 0], criteria: [0.5, 0.5, 0.5], length: 1 }), 0.55);
  assert.ok(markAnswer({ points: [1, 1], criteria: [1, 1, 1], length: 0.4 }) < PASS_AT, 'half a page can’t pass, however good');
});

test('recordings and gap texts are taken apart', () => {
  assert.deepEqual(scriptLines('A: Salut !\nB: Bonjour.\nA: Ça va ?').map((l) => [l.speaker, l.text]), [[0, 'Salut !'], [1, 'Bonjour.'], [0, 'Ça va ?']]);
  assert.deepEqual(scriptLines('Bonjour à tous.')[0], { speaker: 0, name: null, text: 'Bonjour à tous.' });
  const { pieces, questions } = gapText('Apri {la|il|lo#porta: r. ż.} porta e {entra|entri|entro}.');
  assert.deepEqual(pieces, ['Apri ', 1, ' porta e ', 2, '.']);
  assert.deepEqual(questions, [{ options: ['la', 'il', 'lo'], right: 'la', why: 'porta: r. ż.' }, { options: ['entra', 'entri', 'entro'], right: 'entra', why: null }]);
});

const learn = (level) => markKnown([
  ...UNIT_LIST.filter((u) => u.level === level).flatMap((u) => u.items.map((v) => v.id)),
  ...LESSONS.filter((l) => lessonLevel(l) === level).flatMap((l) => lessonExerciseIds(l.id)),
]);
const pass = (level, now) => {
  for (const p of examProgress(level).parts) recordPart(level, p.skill, `fr-${level}-1`, 0.8, now);
};

beforeEach(() => {
  localStorage.clear();
  initContent(courses.fr);
  load(courses.fr);
});

test('a level is reached only with its words, its grammar and its whole exam', () => {
  learn('A1');
  let s = levelStatus();
  const a1 = () => levelProgress()[0];
  assert.ok(a1().covered && !a1().reached, 'covered is not reached');
  assert.equal(s.examDue.id, 'A1');
  assert.equal(s.current.id, 'A2', 'learning goes on meanwhile');
  assert.ok(a1().fraction < 1);
  assert.deepEqual(takeNewlyReached(), []);

  for (const skill of ['listening', 'reading', 'writing']) recordPart('A1', skill, 'fr-a1-1', 0.9);
  recordPart('A1', 'speaking', 'fr-a1-1', PASS_AT - 0.01);
  assert.ok(!a1().reached, 'one part missing');
  recordPart('A1', 'speaking', 'fr-a1-2', PASS_AT);
  assert.ok(a1().reached);
  assert.equal(a1().fraction, 1);
  assert.deepEqual(takeNewlyReached().map((l) => l.id), ['A1']);
  assert.equal(levelStatus().examDue, null);
});

test('a level builds on the ones below it: B1 is not reached while A2 is missing', () => {
  pass('B1');
  learn('A1');
  learn('B1');
  const reached = () => levelProgress().filter((l) => l.reached).map((l) => l.id);
  assert.deepEqual(reached(), ['A1']);
  assert.equal(levelStatus().current.id, 'A2');
  assert.equal(levelStatus().examDue, null, 'the exam is not what is missing');
  learn('A2');
  assert.deepEqual(reached(), ['A1', 'A2', 'B1']);
});

test('an exam without the words does not make a level, and a higher exam counts for the lower ones', () => {
  pass('B1');
  assert.ok(levelProgress().every((l) => !l.reached));
  learn('A1');
  learn('A2');
  assert.deepEqual(levelProgress().map((l) => l.reached), [true, true, false, false, false]);
});

test('many words do not make up for grammar never practised', () => {
  pass('A1');
  markKnown(UNIT_LIST.filter((u) => u.level === 'A1').flatMap((u) => u.items.map((v) => v.id)));
  assert.ok(!levelProgress()[0].covered);
});

test('a paper seen in the last two weeks is only practice', async () => {
  const now = Date.now();
  const list = await loadPapers('A2');
  assert.equal(list.length, 2);
  assert.equal(nextPaper(list, 'A2', 'reading').id, list[0].id);
  assert.equal(recordPart('A2', 'reading', list[0].id, 0.3, now).passed, false);
  assert.equal(nextPaper(list, 'A2', 'reading').id, list[1].id, 'the other paper comes next');
  assert.ok(countsFrom('A2', list[0].id, 'reading') > now);
  const again = recordPart('A2', 'reading', list[0].id, 1, now + DAY);
  assert.deepEqual([again.passed, again.counts, again.first], [true, false, false]);
  assert.equal(examProgress('A2').passed, 0, 'the same answers a day later prove nothing');
  assert.ok(recordPart('A2', 'reading', list[0].id, 0.7, now + (FRESH_DAYS + 2) * DAY).first);
  assert.equal(examProgress('A2').passed, 1);
  assert.equal(getState().exams.A2.reading.tries.length, 3);
});
