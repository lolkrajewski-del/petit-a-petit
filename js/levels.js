// CEFR levels (Council of Europe, 2001; Companion Volume, 2020): which level the learner is
// working on and how far along it they are.
//
// Every unit belongs to a level, and a grammar lesson belongs to the level of the unit it
// follows. A level counts as reached when DONE_AT of its words and grammar exercises have
// passed at least one spaced review, i.e. made it into long-term memory, not just been seen.
import { State } from './fsrs.js';
import { getState, save } from './store.js';
import { UNIT_LIST, LESSONS, lessonExerciseIds } from './content.js';

export const DONE_AT = 0.9;

/** Names and "can do" summaries, paraphrasing the CEFR global scale. */
export const LEVEL_INFO = {
  A1: {
    name: { en: 'Beginner', pl: 'Początkujący' },
    can: {
      en: 'Understand and use everyday expressions and very simple sentences. Introduce yourself, ask and answer simple questions about where you live, people you know and things you have — when the other person speaks slowly and helps.',
      pl: 'Rozumiesz i stosujesz codzienne wyrażenia i bardzo proste zdania. Przedstawiasz się, zadajesz proste pytania i odpowiadasz na nie: gdzie mieszkasz, kogo znasz, co masz — jeśli rozmówca mówi powoli i pomaga.',
    },
  },
  A2: {
    name: { en: 'Elementary', pl: 'Podstawowy' },
    can: {
      en: 'Understand sentences about everyday matters: family, shopping, work, your area. Manage simple, routine exchanges, and describe your background, your past and your needs in simple words.',
      pl: 'Rozumiesz zdania o codziennych sprawach: rodzina, zakupy, praca, okolica. Radzisz sobie w prostych, rutynowych rozmowach i prostymi słowami opisujesz swoje pochodzenie, przeszłość i potrzeby.',
    },
  },
  B1: {
    name: { en: 'Intermediate', pl: 'Średnio zaawansowany' },
    can: {
      en: 'Understand the main points of clear speech on familiar topics. Handle most situations while travelling, tell what happened, describe experiences, hopes and plans, and briefly explain your opinions.',
      pl: 'Rozumiesz główne myśli wyraźnej wypowiedzi na znane tematy. Radzisz sobie w większości sytuacji w podróży, opowiadasz, co się wydarzyło, opisujesz doświadczenia, marzenia i plany oraz krótko uzasadniasz swoje zdanie.',
    },
  },
  B2: {
    name: { en: 'Upper intermediate', pl: 'Wyższy średnio zaawansowany' },
    can: {
      en: 'Understand the main ideas of complex texts, talk with native speakers fluently and spontaneously, and argue a point of view on a wide range of topics.',
      pl: 'Rozumiesz główne myśli złożonych tekstów, rozmawiasz z rodzimymi użytkownikami płynnie i spontanicznie oraz bronisz swojego zdania na wiele tematów.',
    },
  },
  C1: {
    name: { en: 'Advanced', pl: 'Zaawansowany' },
    can: {
      en: 'Understand long, demanding texts and what is only implied. Express yourself fluently without searching for words, adapt your language to social, academic and professional situations, and write clear, well-structured texts on complex subjects.',
      pl: 'Rozumiesz długie, wymagające teksty i to, co jest w nich tylko zasugerowane. Wypowiadasz się płynnie, nie szukając słów, dopasowujesz język do sytuacji towarzyskiej, naukowej i zawodowej oraz piszesz jasne, dobrze zbudowane teksty na złożone tematy.',
    },
  },
};

const unitLevel = (unitId) => UNIT_LIST.find((u) => u.id === unitId)?.level ?? null;

/** The level of a grammar lesson: that of the unit it follows. */
export const lessonLevel = (lesson) => unitLevel(lesson.after);

/** The course's levels, in order. */
export function courseLevels() {
  return [...new Set(UNIT_LIST.map((u) => u.level).filter(Boolean))];
}

const learned = (card) => !!card && (card.state === State.Review || card.state === State.Relearning);

/** Progress through every level of the course. */
export function levelProgress() {
  const cards = getState().cards;
  return courseLevels().map((id) => {
    const wordIds = UNIT_LIST.filter((u) => u.level === id).flatMap((u) => u.items.map((v) => v.id));
    const grammarIds = LESSONS.filter((l) => lessonLevel(l) === id).flatMap((l) => lessonExerciseIds(l.id));
    const words = { done: wordIds.filter((k) => learned(cards[k])).length, total: wordIds.length };
    const grammar = { done: grammarIds.filter((k) => learned(cards[k])).length, total: grammarIds.length };
    const total = words.total + grammar.total;
    const done = words.done + grammar.done;
    const fraction = total ? done / total : 0;
    return { id, info: LEVEL_INFO[id] ?? { name: { en: id, pl: id }, can: { en: '', pl: '' } }, words, grammar, done, total, fraction, reached: fraction >= DONE_AT };
  });
}

/**
 * Where the learner stands: `current` is the first level not reached yet (the one being
 * worked on), `reached` the highest level reached so far, `finished` when all are reached.
 */
export function levelStatus() {
  const levels = levelProgress();
  const i = levels.findIndex((l) => !l.reached);
  const finished = i === -1;
  const current = finished ? levels[levels.length - 1] : levels[i];
  const reached = finished ? current : i > 0 ? levels[i - 1] : null;
  return { levels, current, reached, finished, next: finished ? null : levels[i + 1] ?? null };
}

/** Levels reached since they were last celebrated; records them so each is celebrated once. */
export function takeNewlyReached(levels = levelProgress()) {
  const st = getState();
  st.levels ??= {};
  const fresh = levels.filter((l) => l.reached && !st.levels[l.id]);
  if (fresh.length) {
    for (const l of fresh) st.levels[l.id] = Date.now();
    save(true);
  }
  return fresh;
}
