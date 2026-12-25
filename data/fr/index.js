// French course, for a learner who speaks Polish and English.
import { UNITS, FIELDS } from './vocab.js';
import { LESSONS } from './grammar.js';
import { SOUNDS } from './sounds.js';
import { STORIES } from './stories.js';
import * as B2 from './b2.js';
import * as C1 from './c1.js';
import { VERBS, TENSES, PERSONS, conjugate, pronounFor } from './verbs.js';
import { NUMBER_LEVELS } from './numbers.js';

const SUBJ_CUES = ['que je', 'que tu', "qu'il / qu'elle", 'que nous', 'que vous', "qu'ils / qu'elles"];

const PRAISE = ['Parfait !', 'Très bien !', 'Bravo !', 'Excellent !', 'Super !', 'Génial !', 'C’est ça !', 'Impeccable !'];

const TIPS = [
  {
    en: 'Say every answer out loud. Speaking a word, not just reading it, makes it more memorable (the production effect).',
    pl: 'Wypowiadaj każdą odpowiedź na głos. Wypowiedziane słowo zapamiętuje się lepiej niż przeczytane (efekt produkcji).',
  },
  {
    en: 'Struggling to remember is not failure: effortful recall is exactly what strengthens memory.',
    pl: 'Trudność z przypomnieniem to nie porażka: wysiłek przy przypominaniu właśnie wzmacnia pamięć.',
  },
  {
    en: 'Ten minutes every day beats an hour once a week. Spacing is the single strongest memory effect known.',
    pl: 'Dziesięć minut codziennie jest lepsze niż godzina raz w tygodniu. Rozłożenie nauki w czasie to najsilniejszy znany efekt pamięciowy.',
  },
  {
    en: 'Sleep consolidates what you learned. A short session in the evening is a great habit.',
    pl: 'Sen utrwala to, czego się nauczyłaś. Krótka sesja wieczorem to świetny nawyk.',
  },
  {
    en: 'Learn nouns with their article: "la maison", not just "maison". Gender is part of the word.',
    pl: 'Ucz się rzeczowników z rodzajnikiem: „la maison”, nie samo „maison”. Rodzaj to część słowa.',
  },
  {
    en: 'Thousands of French words are free for you: -tion = -cja, -té = -ty, -ique = -yka, -eux = -ous.',
    pl: 'Tysiące francuskich słów masz za darmo: -tion = -cja, -té = -ty, -ique = -yka, -eux = -ous.',
  },
  {
    en: 'Listen to French you mostly understand: short stories, slow podcasts, a cartoon you know. Easy input is the fuel of acquisition.',
    pl: 'Słuchaj francuskiego, który w większości rozumiesz: krótkich historii, wolnych podcastów, znanych bajek. Zrozumiały materiał napędza naukę.',
  },
  {
    en: 'Your Polish aspect sense (robiłam / zrobiłam) maps onto imparfait / passé composé — a real advantage over English speakers.',
    pl: 'Twoje wyczucie aspektu (robiłam / zrobiłam) przekłada się na imparfait / passé composé — to prawdziwa przewaga nad anglojęzycznymi.',
  },
  {
    en: 'Habits take about two months to become automatic (Lally et al., 2010). Tie your session to something you do daily, like morning coffee.',
    pl: 'Nawyk staje się automatyczny po około dwóch miesiącach (Lally i in., 2010). Połącz sesję z czymś codziennym, np. poranną kawą.',
  },
  {
    en: 'Change the French voice in Settings to "Vary voices": hearing many speakers trains your ear faster.',
    pl: 'Ustaw w Ustawieniach „Różne głosy”: słuchanie wielu osób szybciej trenuje ucho.',
  },
];

export default {
  id: 'fr',
  lang: 'fr',
  bcp47: 'fr-FR',
  voiceRe: /^fr([-_]|$)/i,
  flag: '🇫🇷',
  native: 'Français',
  app: 'Petit à petit',
  manifest: 'manifest.webmanifest',
  mascot: '🥐',
  greet: { day: 'Bonjour !', evening: 'Bonsoir !' },
  welcome: 'Bienvenue !',
  voiceTest: 'Bonjour ! Je m’appelle Camille. Enchantée !',
  rateTest: 'Voilà, c’est la bonne vitesse ?',
  touchIcon: 'icons/fr-180.png',
  numbersTeaser: 'soixante-dix-neuf…',
  accents: ['é', 'è', 'ê', 'à', 'â', 'ç', 'ô', 'î', 'ï', 'ù', 'û', 'ë', 'œ', '’'],
  storageKey: 'petit-a-petit.v1',
  uiLangs: ['en', 'pl'],
  transLangs: ['pl', 'en', 'both'],
  defaults: {},

  // Answer checking: articles, and which ones show gender.
  articles: {
    re: /^(le |la |les |l'|un |une |des |du |de la |de l'|au |aux )/,
    gender: { le: 'm', un: 'm', du: 'm', au: 'm', la: 'f', une: 'f', 'de la': 'f' },
    // The same noun with the other gender's article, for "le or la?" questions.
    swap: (article) => ({ le: 'la', la: 'le', un: 'une', une: 'un' })[article] ?? null,
  },
  // Word lookup while reading: elided articles/pronouns, and plural/feminine endings to strip.
  elision: /^(l|d|j|qu|n|s|m|t|c|jusqu|lorsqu|puisqu)'/,
  baseForms: (w) => [w.endsWith('s') && w.slice(0, -1), w.endsWith('es') && w.slice(0, -2), w.endsWith('e') && w.slice(0, -1)].filter(Boolean),

  vocab: { UNITS: [...UNITS, ...B2.UNITS, ...C1.UNITS], FIELDS },
  LESSONS: [...LESSONS, ...B2.LESSONS, ...C1.LESSONS],
  SOUNDS,
  STORIES: [...STORIES, ...B2.STORIES, ...C1.STORIES],
  VERBS,
  TENSES,
  PERSONS,
  /**
   * One conjugation exercise: display form, accepted answers, what to say aloud, and the
   * cue shown before the gap ("que je" in both subjonctifs).
   */
  conj(verb, tense, p) {
    const form = conjugate(verb, tense, p);
    const withPronoun = pronounFor(p, form) + form;
    const subj = tense === 'subj' || tense === 'subjp';
    const full = subj ? (p === 2 || p === 5 ? "qu'" : 'que ') + withPronoun : withPronoun;
    const cue = subj ? SUBJ_CUES[p] : undefined;
    return { form, full, accept: [...new Set([form, withPronoun, full])], say: full.replace(/\(e\)|\(s\)/g, ''), cue };
  },
  NUMBER_LEVELS,
  PRAISE,
  TIPS,
  ui: {},
};
