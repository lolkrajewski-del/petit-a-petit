// Italian course, for a learner who speaks only Polish: every explanation, translation,
// note and interface text is in Polish.
import { UNITS, FIELDS } from './vocab.js';
import { LESSONS } from './grammar.js';
import { SOUNDS } from './sounds.js';
import { STORIES } from './stories.js';
import * as B2 from './b2.js';
import * as C1 from './c1.js';
import { EXTRA } from './extra.js';
import { BEYOND } from './beyond.js';
import { EXAM } from './exam.js';
import * as MORE from './words.js';
import { VERBS, TENSES, PERSONS, conj } from './verbs.js';
import { NUMBER_LEVELS, numberToItalian } from './numbers.js';
import { explain, explainRule, explainLesson, explainTense, explainNumber, explainSound, otherForm, withReasons } from './explain.js';

/** Units added later stand at the end of their level. */
const byLevel = (units) => ['A1', 'A2', 'B1', 'B2', 'C1'].flatMap((level) => units.filter((u) => u.level === level));

const PRAISE = ['Perfetto!', 'Brava!', 'Ottimo!', 'Esatto!', 'Benissimo!', 'Giusto!', 'Fantastico!', 'Bravissima!'];

const TIPS = [
  { pl: 'Wypowiadaj każdą odpowiedź na głos. Wypowiedziane słowo zapamiętuje się lepiej niż przeczytane (efekt produkcji).' },
  { pl: 'Trudność z przypomnieniem to nie porażka: wysiłek przy przypominaniu właśnie wzmacnia pamięć.' },
  { pl: 'Dziesięć minut codziennie jest lepsze niż godzina raz w tygodniu. Rozłożenie nauki w czasie to najsilniejszy znany efekt pamięciowy.' },
  { pl: 'Sen utrwala to, czego się nauczyłaś. Krótka sesja wieczorem to świetny nawyk.' },
  { pl: 'Ucz się rzeczowników z rodzajnikiem: „la casa”, nie samo „casa”. Rodzaj to część słowa.' },
  { pl: 'Wiele włoskich słów masz za darmo: -zione = -cja (stazione), -ica = -yka (musica), -tà = -ość (qualità), -ico = -yczny (fantastico).' },
  { pl: 'Włoski czyta się tak, jak się pisze. Gdy opanujesz zasady c, g, ch, gh, gn i gli, przeczytasz na głos każde słowo.' },
  { pl: 'Słuchaj włoskiego, który w większości rozumiesz: piosenek z tekstem, wolnych podcastów, filmów z polskimi napisami. Zrozumiały materiał napędza naukę.' },
  { pl: 'Twoje wyczucie aspektu (czytałam / przeczytałam) to prawie dokładnie różnica między imperfetto a passato prossimo. To prawdziwa przewaga!' },
  { pl: 'Po polsku mówisz „poszłam”, a nie „poszedłem” — włoski robi to samo: „sono andata”. Rodzaj w czasie przeszłym przyjdzie ci naturalnie.' },
  { pl: 'Nawyk staje się automatyczny po około dwóch miesiącach (Lally i in., 2010). Połącz sesję z czymś codziennym, np. poranną kawą.' },
  { pl: 'Ustaw w Ustawieniach „Różne głosy”: słuchanie wielu osób szybciej trenuje ucho.' },
];

// Small words shown when tapped in a story. Words with two everyday readings get both here,
// so that "legge" (czyta) isn't explained only as "la legge" (prawo). Accents are ignored in lookups.
const GLOSSARY = {
  il: 'rodzajnik męski („ten”)',
  lo: 'rodzajnik męski; go, to',
  la: 'rodzajnik żeński („ta”); ją',
  i: 'rodzajnik, liczba mnoga („ci, te”)',
  gli: 'rodzajnik, liczba mnoga („ci, te”); jemu, im',
  le: 'rodzajnik, liczba mnoga („te”); jej, pani; je',
  un: 'jakiś; jeden',
  una: 'jakaś; jedna',
  uno: 'jakiś; jeden',
  "c'è": 'jest (gdzieś)',
  "dov'è": 'gdzie jest',
  al: 'do, w (a + il)',
  alla: 'do, w (a + la)',
  alle: 'do; o godzinie (a + le)',
  ai: 'do, w (a + i)',
  del: 'dopełniacz: czyj, czego (di + il)',
  della: 'dopełniacz: czyj, czego (di + la)',
  dei: 'dopełniacz; kilka (di + i)',
  delle: 'dopełniacz; kilka (di + le)',
  dal: 'od, z, u (da + il)',
  dalla: 'od, z, u (da + la)',
  nel: 'w (in + il)',
  nella: 'w (in + la)',
  sul: 'na (su + il)',
  sulla: 'na (su + la)',
  sui: 'na (su + i)',
  mi: 'mnie, mi; się (ja)',
  ti: 'ciebie, ci; się (ty)',
  si: 'się; tak (sì, z akcentem)',
  ci: 'nas, nam; tam; o tym',
  vi: 'was, wam',
  ne: 'tego, z tego; o tym',
  allo: 'do, w (a + lo)',
  agli: 'do, w (a + gli)',
  dello: 'dopełniacz: czyj, czego (di + lo)',
  degli: 'dopełniacz; kilka (di + gli)',
  dallo: 'od, z, u (da + lo)',
  dagli: 'od, z, u (da + gli)',
  dai: 'od, z, u (da + i); dajesz (dare); no weź!',
  dalle: 'od, z, u (da + le)',
  nello: 'w (in + lo)',
  nei: 'w (in + i)',
  negli: 'w (in + gli)',
  nelle: 'w (in + le)',
  sullo: 'na (su + lo)',
  sugli: 'na (su + gli)',
  sulle: 'na (su + le)',
  suoi: 'jego, jej; pana, pani (l. mnoga)',
  sue: 'jego, jej; pana, pani (l. mnoga)',
  tuoi: 'twoi, twoje',
  tue: 'twoje',
  mie: 'moje',
  nostra: 'nasza',
  nostri: 'nasi, nasze',
  vostro: 'wasz',
  vostra: 'wasza',
  vostri: 'wasi, wasze',
  questi: 'ci, te',
  queste: 'te',
  quel: 'tamten (quello przed spółgłoską)',
  quei: 'tamci, tamte',
  quegli: 'tamci, tamte',
  quelli: 'tamci, tamte; ci, którzy',
  quelle: 'tamte; te, które',
  ed: 'i (e przed samogłoską)',
  ben: 'dobrze; aż (skrócone bene)',
  buon: 'dobry (skrócone buono)',
  gran: 'wielki (skrócone grande)',
  nessun: 'żaden (skrócone nessuno)',
  alcun: 'żaden, jakiś (skrócone alcuno)',
  aver: 'mieć (skrócone avere)',
  poter: 'móc (skrócone potere)',
  far: 'robić (skrócone fare)',
  glielo: 'mu to, jej to, im to',
  gliela: 'mu ją, jej ją, im ją',
  gliene: 'mu o tym, jej tego trochę',
  me: 'mnie',
  te: 'ciebie, tobie',
  che: 'że; który; co',
  chi: 'kto; kogo',
  e: 'i (e); jest (è, z akcentem)',
  se: 'jeśli, gdyby; czy',
  ad: 'do, w (a przed samogłoską)',
  mio: 'mój',
  mia: 'moja',
  miei: 'moi, moje',
  tuo: 'twój',
  tua: 'twoja',
  suo: 'jego, jej; pana, pani',
  sua: 'jego, jej; pana, pani',
  nostro: 'nasz',
  questo: 'ten; to',
  questa: 'ta',
  quello: 'tamten; to',
  quella: 'tamta',
  più: 'bardziej; więcej',
  poi: 'potem',
  solo: 'tylko; sam',
  tutto: 'wszystko; cały',
  tutta: 'cała',
  tutti: 'wszyscy; wszystkie',
  tutte: 'wszystkie',
  fa: 'robi (fare); temu',
  sei: 'jesteś (essere); sześć',
  legge: 'czytać: czyta (leggere); la legge = prawo',
  chiamo: 'nazywać się (chiamarsi: mi chiamo); dzwonić, wołać (chiamare)',
  Marco: 'imię: Marek',
  // Te słowa słownik kursu wziąłby za coś innego (torta za „avere torto”).
  torta: 'tort, ciasto',
  porte: 'drzwi (liczba mnoga)',
  tavola: 'stół (nakryty)',
  dita: 'palce',
  seconda: 'druga',
  alta: 'wysoka',
  altro: 'inny',
  altra: 'inna, druga',
  cose: 'rzeczy',
  solita: 'zwykła, ta sama',
  vestiti: 'ubrania',
};

// Interface text that names the language. Everything else comes from the shared Polish dictionary.
const UI_PL = {
  'home.coverage': 'codziennego włoskiego',
  'ob.intro': 'Kurs włoskiego oparty na badaniach naukowych, w krótkich sesjach. Wszystkie wyjaśnienia są po polsku.',
  'ob.how3': '🇵🇱 Kurs wykorzystuje to, co już wiesz: słowa podobne do polskich, podobieństwa do polskiej gramatyki (rodzaj w czasie przeszłym, aspekt, podwójne przeczenie) i „fałszywych przyjaciół”.',
  'ob.known': 'Znasz już trochę włoskiego? Zrób test albo w zakładce Kurs zaznacz pojedyncze słowa, które znasz.',
  'ob.start': 'Cominciamo! (Zaczynajmy)',
  's.chooseFr': 'Jak to powiedzieć po włosku?',
  's.typeFr': 'Napisz po włosku',
  's.translate': 'Przetłumacz na włoski',
  's.withArticle': 'z rodzajnikiem (il / la / lo / l’)',
  's.done': 'Brava!',
  'c.search': 'Szukaj po włosku lub po polsku…',
  'c.grammarIntro': 'Krótkie lekcje porównujące włoski z polskim. Ćwiczenia z lekcji trafiają do twoich powtórek.',
  'p.soundsSub': 'Usłysz i wymów włoskie dźwięki — wyjaśnione przez polskie.',
  'p.numbersSub': 'Wytrenuj ucho do włoskich liczb (novantanove!).',
  'snd.noVoice': 'Nie znaleziono włoskiego głosu. iPhone/iPad: Ustawienia → Dostępność → Treść mówiona → Głosy → włoski. Android: zainstaluj włoską syntezę mowy (Ustawienia → Zamiana tekstu na mowę). Chrome na komputerze zwykle ma go wbudowanego.',
  'st.coverage': 'codziennego włoskiego',
  'set.voice': 'Włoski głos',
  'set.voices': 'Włoskie głosy na tym urządzeniu: {n}',
  'set.voiceTip': 'Głos brzmi sztucznie? Pobierz naturalny włoski głos i otwórz aplikację ponownie. iPhone/iPad: Ustawienia → Dostępność → Treść mówiona → Głosy → włoski (np. Alice lub Federica, wersja rozszerzona). Android: Ustawienia → Zamiana tekstu na mowę → Google → zainstaluj włoski.',
};

// The "Why this works" page: the same research, with Italian examples in place of French ones.
const SCIENCE_PL = {
  '✍️': 'Wydobywanie odpowiedzi z pamięci wzmacnia ją dużo bardziej niż ponowne czytanie. W klasycznym badaniu studenci sprawdzani ze słówek obcego języka pamiętali po tygodniu około 80%, a ci, którzy tylko je powtarzali czytając — około 35%. Dlatego prawie wszystko tutaj wymaga samodzielnej odpowiedzi, a im lepiej znasz słowo, tym częściej mówisz je po włosku z pamięci, zamiast wybierać z listy.',
  '📊': 'Niewielka liczba słów wykonuje większość pracy: mniej więcej 1000 najczęstszych rodzin wyrazów to około 80% codziennej mowy. Kurs zaczyna od nich i od gotowych zwrotów („vorrei”, „c’è”, „mi piace”), dzięki którym szybko brzmisz płynnie.',
  '🇵🇱': 'Słowa podobne w różnych językach (wyrazy pokrewne) przyswaja się szybciej i wolniej zapomina — ale uczący się często ich nie zauważają, dopóki ktoś ich nie wskaże. Notatki podkreślają wyrazy pokrewne (-zione = -cja, -ica = -yka), słowa, które polski wziął z włoskiego (pomidor, kalafior, makaron, konto, kasa, opera), fałszywych przyjaciół (camera ≠ kamera, cena ≠ cena, parenti ≠ rodzice) oraz gramatykę działającą jak polska: rodzaj w czasie przeszłym (sono andata = poszłam), aspekt (imperfetto ≈ niedokonany), podwójne przeczenie, „mi piace” jak „podoba mi się”, czasowniki z „się” i pomijanie zaimków.',
  '👂': 'Dorośli mogą nauczyć się słyszeć nowe różnice dźwięków (jak włoskie nono i nonno) dzięki krótkim ćwiczeniom rozpoznawania z wieloma słowami i głosami. Poprawia to nie tylko słuch, ale też wymowę. Tak działają ćwiczenia wymowy, a wyjaśnienia opierają się na polskich dźwiękach (ce = cze, gi = dżi, gn = ń, sci = szi).',
  '🗣️': 'Słowa wypowiedziane na głos zapamiętuje się lepiej niż tylko przeczytane (efekt produkcji). Ćwiczenia mówienia i shadowing (powtarzanie zdań zaraz po lektorze) uczą też włoskiej melodii zdania.',
};

function science(base) {
  return base.map((s) => {
    const pl = SCIENCE_PL[s.icon];
    if (!pl) return s;
    const out = { ...s, body: { ...s.body, pl } };
    if (s.icon === '🇵🇱') out.title = { ...s.title, pl: 'Budowanie na polskim' };
    if (s.icon === '📊') out.refs = s.refs.map((r) => (r.includes('Frequency Dictionary of French') ? 'De Mauro (2016). Il Nuovo vocabolario di base della lingua italiana. Internazionale.' : r));
    return out;
  });
}

export default {
  id: 'it',
  lang: 'it',
  bcp47: 'it-IT',
  voiceRe: /^it([-_]|$)/i,
  flag: '🇮🇹',
  native: 'Italiano',
  app: 'Piano piano',
  manifest: 'manifest-it.webmanifest',
  mascot: '🍝',
  greet: { day: 'Buongiorno!', evening: 'Buonasera!' },
  welcome: 'Benvenuta!',
  voiceTest: 'Ciao! Mi chiamo Giulia. Piacere!',
  rateTest: 'Allora, va bene questa velocità?',
  touchIcon: 'icons/it-180.png',
  numbersTeaser: 'novantanove…',
  accents: ['à', 'è', 'é', 'ì', 'ò', 'ù', '’'],
  storageKey: 'petit-a-petit.it.v1',
  uiLangs: ['pl'],
  transLangs: ['pl'],
  // The learner wants fast, spoken practice: no typing unless she turns it on in Settings.
  defaults: { uiLang: 'pl', transLang: 'pl', quick: true },

  // Answer checking: articles, and which ones show gender (l', le… are left out of the
  // map where they don't, or don't uniquely, mark gender).
  articles: {
    re: /^(il |lo |la |i |gli |le |l'|un |uno |una |un'|del |dello |della |dei |degli |delle |dell')/,
    gender: { il: 'm', lo: 'm', i: 'm', gli: 'm', un: 'm', uno: 'm', del: 'm', dello: 'm', dei: 'm', degli: 'm', la: 'f', le: 'f', una: 'f', "un'": 'f', della: 'f', delle: 'f' },
    // The same noun with the other gender's article, for "il or la?" questions
    // (masculine takes lo / uno before z, s + consonant, gn, ps, x, y).
    swap: (article, rest) => {
      const lo = /^(z|s[^aeiouàèéìòù]|gn|ps|x|y)/i.test(rest);
      return ({ il: 'la', lo: 'la', la: lo ? 'lo' : 'il', un: 'una', uno: 'una', una: lo ? 'uno' : 'un' })[article] ?? null;
    },
  },
  // Word lookup while reading: elided articles and prepositions, and other endings to try.
  elision: /^(l|un|dell|all|dall|nell|sull|quest|quell|c|d|m|t|s|v|anch|com|dov|qualcos|sant)'/,
  baseForms: (w) => {
    if (w.length < 3) return []; // "ma" and "a" are words of their own, not forms of "me" or "e"
    const out = [];
    const stem = w.slice(0, -1);
    if (/[aeio]$/.test(w)) for (const v of ['o', 'a', 'e']) if (stem + v !== w) out.push(stem + v);
    if (/(ch|gh)[ie]$/.test(w)) out.push(w.slice(0, -2) + 'o', w.slice(0, -2) + 'a');
    if (/[aeiou]$/.test(w)) out.push(stem + 'are', stem + 'ere', stem + 'ire');
    return out;
  },

  glossary: GLOSSARY,
  vocab: { UNITS: byLevel([...UNITS, ...B2.UNITS, ...C1.UNITS, ...MORE.UNITS]), FIELDS },
  LESSONS: withReasons('lesson', [...LESSONS, ...B2.LESSONS, ...C1.LESSONS, ...MORE.LESSONS]),
  exam: EXAM, // what the real exam of each level asks for; the papers are only fetched when one is opened
  loadPapers: () => import('./papers.js'),
  SOUNDS,
  STORIES: [...STORIES, ...B2.STORIES, ...C1.STORIES],
  EXTRA: withReasons('set', EXTRA),
  BEYOND: { ...BEYOND, guides: withReasons('set', BEYOND.guides) },
  VERBS,
  TENSES,
  PERSONS,
  conj,
  // Longer explanations, on request (js/views/explain.js draws them).
  explain,
  explainRule,
  explainLesson,
  explainTense,
  explainNumber,
  explainSound,
  otherForm,
  NUMBER_LEVELS,
  numberWords: (n) => (n < 1e6 ? numberToItalian(n) : String(n)),
  PRAISE,
  TIPS,
  ui: { pl: UI_PL },
  science,
};
