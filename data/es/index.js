// Spanish course (Spain, with notes on Latin America), for a learner who speaks Polish
// and English.
import { UNITS, FIELDS } from './vocab.js';
import { LESSONS } from './grammar.js';
import { SOUNDS } from './sounds.js';
import { STORIES } from './stories.js';
import * as B2 from './b2.js';
import * as C1 from './c1.js';
import { VERBS, TENSES, PERSONS, conj } from './verbs.js';
import { NUMBER_LEVELS } from './numbers.js';

// Feminine nouns that start with a stressed a- (they take "el" in the singular).
const FEM_EL = /^(agua|aula|alma|área|hambre|águila|arma|hacha|hada|acta)\b/;

// Endings of regular verb forms → the infinitive (for tapping words in stories).
const VERB_ENDINGS = [
  [/(amos|ais|aste|asteis|aron|aba|abas|abamos|abais|aban|ado|ada|ando|an|as|a|o|e|es|en|emos|eis)$/, 'ar'],
  [/(emos|eis|en|es|e|o|i|io|iste|isteis|ieron|ia|ias|iamos|iais|ian|ido|ida|iendo)$/, 'er'],
  [/(imos|is|en|es|e|o|i|io|iste|isteis|ieron|ia|ias|iamos|iais|ian|ido|ida|iendo)$/, 'ir'],
];

const PRAISE = ['¡Muy bien!', '¡Perfecto!', '¡Genial!', '¡Eso es!', '¡Estupendo!', '¡Bravo!', '¡Fenomenal!', '¡Exacto!'];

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
    en: 'Learn nouns with their article: "la leche", not just "leche". Gender often differs from Polish (mleko is neuter!).',
    pl: 'Ucz się rzeczowników z rodzajnikiem: „la leche”, nie samo „leche”. Rodzaj często różni się od polskiego (mleko jest nijakie!).',
  },
  {
    en: 'Thousands of Spanish words are free for you: -ción = -cja, -dad = -ść, -ista = -ysta, -ía = -ia.',
    pl: 'Tysiące hiszpańskich słów masz za darmo: -ción = -cja, -dad = -ść, -ista = -ysta, -ía = -ia.',
  },
  {
    en: 'Spanish drops the pronoun, just like Polish: "hablo" = mówię. Trust your Polish instinct here.',
    pl: 'Hiszpański pomija zaimek, tak jak polski: „hablo” = mówię. Tu możesz zaufać polskiemu wyczuciu.',
  },
  {
    en: 'Your Polish aspect sense (robiłam / zrobiłam) maps onto imperfecto / indefinido — a real advantage over English speakers.',
    pl: 'Twoje wyczucie aspektu (robiłam / zrobiłam) przekłada się na imperfecto / indefinido — to prawdziwa przewaga nad anglojęzycznymi.',
  },
  {
    en: 'When Polish says "żeby" after a wish or a doubt, Spanish usually wants the subjunctive: Chcę, żebyś przyszła = Quiero que vengas.',
    pl: 'Gdy po polsku mówisz „żeby” po życzeniu lub wątpliwości, po hiszpańsku zwykle potrzebny jest subjuntivo: Chcę, żebyś przyszła = Quiero que vengas.',
  },
  {
    en: 'Listen to Spanish you mostly understand: short stories, slow podcasts, a series you know. Easy input is the fuel of acquisition.',
    pl: 'Słuchaj hiszpańskiego, który w większości rozumiesz: krótkich historii, wolnych podcastów, znanych seriali. Zrozumiały materiał napędza naukę.',
  },
  {
    en: 'Habits take about two months to become automatic (Lally et al., 2010). Tie your session to something you do daily, like morning coffee.',
    pl: 'Nawyk staje się automatyczny po około dwóch miesiącach (Lally i in., 2010). Połącz sesję z czymś codziennym, np. poranną kawą.',
  },
  {
    en: 'Change the Spanish voice in Settings to "Vary voices": hearing many speakers trains your ear faster.',
    pl: 'Ustaw w Ustawieniach „Różne głosy”: słuchanie wielu osób szybciej trenuje ucho.',
  },
];

// Interface text that names the language.
const UI = {
  en: {
    'home.coverage': 'of everyday Spanish',
    'ob.intro': 'A short-session, science-based Spanish course built for someone who speaks Polish and English.',
    'ob.known': 'Already know some Spanish? Take the test, or tick the words you know one by one in the Course tab.',
    'ob.start': "¡Empecemos! (Let's start)",
    's.chooseFr': 'How do you say it in Spanish?',
    's.typeFr': 'Type it in Spanish',
    's.withArticle': 'include the article (el / la / los / las)',
    's.translate': 'Translate into Spanish',
    's.done': '¡Muy bien!',
    'c.search': 'Search in Spanish, English or Polish…',
    'c.grammarIntro': 'Short lessons that compare Spanish with Polish and English. Practising a lesson adds its exercises to your reviews.',
    'p.soundsSub': 'Hear and say the sounds of Spanish — explained through Polish.',
    'p.numbersSub': 'Train your ear for Spanish numbers (setecientos setenta y siete!).',
    'snd.noVoice': 'No Spanish voice found on this device. iPhone/Mac: Settings → Accessibility → Spoken Content → Voices → Spanish (Spain). Android: install Spanish text-to-speech. Chrome on a computer usually has one built in.',
    'st.coverage': 'of everyday Spanish',
    'set.voice': 'Spanish voice',
    'set.voices': '{n} Spanish voices on this device',
    'set.voiceTip': 'Sounds robotic? Download a natural Spanish (Spain) voice, then reopen the app. iPhone: Settings → Accessibility → Spoken Content → Voices → Spanish (Spain) (e.g. Mónica or Jorge, Enhanced). Mac: System Settings → Accessibility → Spoken Content → System voice → Manage Voices. Android: Settings → Text-to-speech → Google → install Spanish (Spain).',
  },
  pl: {
    'home.coverage': 'codziennego hiszpańskiego',
    'ob.intro': 'Kurs hiszpańskiego oparty na badaniach naukowych, w krótkich sesjach, stworzony dla osoby mówiącej po polsku i angielsku.',
    'ob.known': 'Znasz już trochę hiszpańskiego? Zrób test albo w zakładce Kurs zaznacz pojedyncze słowa, które znasz.',
    'ob.start': '¡Empecemos! (Zaczynajmy)',
    's.chooseFr': 'Jak to powiedzieć po hiszpańsku?',
    's.typeFr': 'Napisz po hiszpańsku',
    's.withArticle': 'z rodzajnikiem (el / la / los / las)',
    's.translate': 'Przetłumacz na hiszpański',
    's.done': '¡Muy bien!',
    'c.search': 'Szukaj po hiszpańsku, angielsku lub polsku…',
    'c.grammarIntro': 'Krótkie lekcje porównujące hiszpański z polskim i angielskim. Ćwiczenia z lekcji trafiają do twoich powtórek.',
    'p.soundsSub': 'Usłysz i wymów hiszpańskie dźwięki — wyjaśnione przez polskie.',
    'p.numbersSub': 'Wytrenuj ucho do hiszpańskich liczb (setecientos setenta y siete!).',
    'snd.noVoice': 'Nie znaleziono hiszpańskiego głosu. iPhone/Mac: Ustawienia → Dostępność → Treść mówiona → Głosy → hiszpański (Hiszpania). Android: zainstaluj hiszpańską syntezę mowy. Chrome na komputerze zwykle ma go wbudowanego.',
    'st.coverage': 'codziennego hiszpańskiego',
    'set.voice': 'Hiszpański głos',
    'set.voices': 'Hiszpańskie głosy na tym urządzeniu: {n}',
    'set.voiceTip': 'Głos brzmi sztucznie? Pobierz naturalny hiszpański głos (Hiszpania) i otwórz aplikację ponownie. iPhone: Ustawienia → Dostępność → Treść mówiona → Głosy → hiszpański (Hiszpania) (np. Mónica lub Jorge, wersja rozszerzona). Mac: Ustawienia systemowe → Dostępność → Treść mówiona → Głos systemowy → Zarządzaj głosami. Android: Ustawienia → Zamiana tekstu na mowę → Google → zainstaluj hiszpański (Hiszpania).',
  },
};

// The "Why this works" page: the same research, with Spanish examples in place of French ones.
const SCIENCE = {
  '✍️': {
    en: 'Pulling an answer out of memory strengthens it far more than rereading it. In a classic study, students who were tested on foreign-language words remembered about 80% a week later; those who kept restudying remembered about 35%. That is why almost everything here asks you to produce the answer — and typing Spanish (production) is used more and more as a word gets stronger.',
    pl: 'Wydobywanie odpowiedzi z pamięci wzmacnia ją dużo bardziej niż ponowne czytanie. W klasycznym badaniu studenci sprawdzani ze słówek obcego języka pamiętali po tygodniu około 80%, a ci, którzy tylko je powtarzali czytając — około 35%. Dlatego prawie wszystko tutaj wymaga samodzielnej odpowiedzi, a pisanie po hiszpańsku pojawia się coraz częściej, im lepiej znasz słowo.',
  },
  '📊': {
    en: 'A small number of words does most of the work: roughly the 1000 most frequent word families cover about 80% of everyday speech. The course starts with those and with ready-made phrases ("me gustaría", "hay", "¿qué tal?"), which make you sound fluent early.',
    pl: 'Niewielka liczba słów wykonuje większość pracy: mniej więcej 1000 najczęstszych rodzin wyrazów to około 80% codziennej mowy. Kurs zaczyna od nich i od gotowych zwrotów („me gustaría”, „hay”, „¿qué tal?”), dzięki którym szybko brzmisz płynnie.',
  },
  '🇵🇱': {
    en: 'Words that look alike across languages (cognates) are learned faster and forgotten more slowly — but learners often don’t notice them unless they are pointed out. The notes highlight cognates (-ción = -cja, -dad = -ść), shared roots (mar = morze, nieve = śnieg), false friends (ropa ≠ ropa, firma ≠ firma, embarazada ≠ embarrassed), and grammar that works like Polish: dropped pronouns, gender agreement, double negation, "gustar" like "podobać się", reflexive verbs like "się", and verbal aspect (imperfecto ≈ niedokonany).',
    pl: 'Słowa podobne w różnych językach (wyrazy pokrewne) przyswaja się szybciej i wolniej zapomina — ale uczący się często ich nie zauważają, dopóki ktoś ich nie wskaże. Notatki podkreślają wyrazy pokrewne (-ción = -cja, -dad = -ść), wspólne korzenie (mar = morze, nieve = śnieg), fałszywych przyjaciół (ropa ≠ ropa, firma ≠ firma, cena ≠ cena) oraz gramatykę działającą jak polska: pomijanie zaimków, zgodę rodzaju, podwójne przeczenie, „gustar” jak „podobać się”, czasowniki zwrotne jak „się” i aspekt (imperfecto ≈ niedokonany).',
  },
  '👂': {
    en: 'Adults can learn to hear new sound contrasts (like Spanish pero vs perro) with short identification drills using many words and many voices. This improves not only listening but also pronunciation. The pronunciation drills do exactly that, and the explanations use Polish sounds you already have (j = ch, ñ = ń, ch = cz, ll = j).',
    pl: 'Dorośli mogą nauczyć się słyszeć nowe różnice dźwięków (jak hiszpańskie pero i perro) dzięki krótkim ćwiczeniom rozpoznawania z wieloma słowami i głosami. Poprawia to nie tylko słuch, ale też wymowę. Tak działają ćwiczenia wymowy, a wyjaśnienia opierają się na polskich dźwiękach (j = ch, ñ = ń, ch = cz, ll = j).',
  },
  '🗣️': {
    en: 'Words you say aloud are remembered better than words you only read (the production effect). Speaking exercises and shadowing (repeating sentences right after a native voice) also train the mouth for Spanish rhythm.',
    pl: 'Słowa wypowiedziane na głos zapamiętuje się lepiej niż tylko przeczytane (efekt produkcji). Ćwiczenia mówienia i shadowing (powtarzanie zdań zaraz po lektorze) uczą też hiszpańskiego rytmu.',
  },
};

function science(base) {
  return base.map((s) => {
    const body = SCIENCE[s.icon];
    if (!body) return s;
    const out = { ...s, body };
    if (s.icon === '📊') out.refs = s.refs.map((r) => (r.includes('Frequency Dictionary of French') ? 'Davies (2006). A Frequency Dictionary of Spanish. Routledge.' : r));
    return out;
  });
}

export default {
  id: 'es',
  lang: 'es',
  bcp47: 'es-ES',
  voiceRe: /^es([-_]|$)/i,
  flag: '🇪🇸',
  native: 'Español',
  app: 'Poco a poco',
  manifest: 'manifest-es.webmanifest',
  mascot: '🥘',
  greet: { day: '¡Buenos días!', afternoon: '¡Buenas tardes!', evening: '¡Buenas noches!' },
  welcome: '¡Bienvenida!',
  voiceTest: '¡Hola! Me llamo Lucía. ¡Encantada!',
  rateTest: '¿Qué tal? ¿Te va bien esta velocidad?',
  touchIcon: 'icons/es-180.png',
  numbersTeaser: 'setecientos setenta y siete…',
  accents: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
  storageKey: 'petit-a-petit.es.v1',
  uiLangs: ['en', 'pl'],
  transLangs: ['pl', 'en', 'both'],
  defaults: {},

  // Answer checking: articles, and which ones show gender.
  articles: {
    re: /^(el |la |los |las |un |una |unos |unas )/,
    gender: { el: 'm', los: 'm', un: 'm', unos: 'm', la: 'f', las: 'f', una: 'f', unas: 'f' },
    // The same noun with the other gender's article, for "el or la?" questions. Feminine
    // nouns starting with a stressed a- take "el" (el agua fría), so they get no question.
    swap: (article, rest) => (FEM_EL.test(rest ?? '') ? null : ({ el: 'la', la: 'el', un: 'una', una: 'un' })[article] ?? null),
    femEl: new RegExp(`^el ${FEM_EL.source.slice(1)}`),
  },
  // Word lookup while reading: no elision in Spanish; strip plural endings, and turn
  // conjugated forms of verbs outside the verb tables back into infinitives.
  elision: null,
  baseForms: (w) => {
    const plain = w.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const out = [w.endsWith('s') && w.slice(0, -1), w.endsWith('es') && w.slice(0, -2), w.endsWith('ces') && `${w.slice(0, -3)}z`, /[oa]s$|a$/.test(w) && w.replace(/[oa]s$|a$/, 'o')];
    if (plain.length > 4) for (const [re, inf] of VERB_ENDINGS) if (re.test(plain)) out.push(plain.replace(re, inf));
    return out.filter(Boolean);
  },

  vocab: { UNITS: [...UNITS, ...B2.UNITS, ...C1.UNITS], FIELDS },
  LESSONS: [...LESSONS, ...B2.LESSONS, ...C1.LESSONS],
  SOUNDS,
  STORIES: [...STORIES, ...B2.STORIES, ...C1.STORIES],
  VERBS,
  TENSES,
  PERSONS,
  conj,
  NUMBER_LEVELS,
  PRAISE,
  TIPS,
  ui: UI,
  science,
};
