// Greek course (Modern Greek, standard Athenian pronunciation), for a learner who speaks
// Polish and English.
import { UNITS, FIELDS } from './vocab.js';
import { LESSONS } from './grammar.js';
import { SOUNDS } from './sounds.js';
import { STORIES } from './stories.js';
import * as B2 from './b2.js';
import * as C1 from './c1.js';
import { VERBS, TENSES, PERSONS, conj } from './verbs.js';
import { NUMBER_LEVELS } from './numbers.js';

const bare = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC');

// ---- Answers typed in Latin letters ("kalimera" for καλημέρα) ----
// Both sides are reduced to a rough phonetic key, so the usual ways of writing Greek in
// Latin letters ("greeklish") match: efharisto, efcharisto, eyxaristw → ευχαριστώ.
const GREEK_PAIRS = [
  ['ου', 'u'], ['αι', 'e'], ['ει', 'i'], ['οι', 'i'], ['υι', 'i'], ['αυ', 'av'], ['ευ', 'ev'],
  ['μπ', 'b'], ['ντ', 'd'], ['γκ', 'g'], ['γγ', 'g'], ['τσ', 'ts'], ['τζ', 'dz'],
];
const GREEK_LETTERS = {
  α: 'a', β: 'v', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'i', θ: 'th', ι: 'i', κ: 'k', λ: 'l', μ: 'm',
  ν: 'n', ξ: 'ks', ο: 'o', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'i', φ: 'f', χ: 'h', ψ: 'ps', ω: 'o',
};
const LATIN_PAIRS = [
  ['8', 'th'], ['ou', 'u'], ['ph', 'f'], ['kh', 'h'], ['ch', 'h'], ['gh', 'g'], ['dh', 'd'],
  ['ai', 'e'], ['ei', 'i'], ['oi', 'i'], ['au', 'av'], ['eu', 'ev'], ['af', 'av'], ['ef', 'ev'],
  ['mp', 'b'], ['nt', 'd'], ['ng', 'g'], ['gk', 'g'], ['gg', 'g'], ['y', 'i'], ['w', 'o'], ['c', 'k'],
];
const dedupe = (s) => s.replace(/(.)\1+/g, '$1');

function nativeKey(greek) {
  let s = bare(greek.toLowerCase());
  for (const [a, b] of GREEK_PAIRS) s = s.split(a).join(b);
  s = [...s].map((ch) => GREEK_LETTERS[ch] ?? ch).join('');
  return dedupe(s.replace(/af/g, 'av').replace(/ef/g, 'ev'));
}

function typedKeys(latin) {
  let s = latin.toLowerCase();
  for (const [a, b] of LATIN_PAIRS) s = s.split(a).join(b);
  const out = new Set([s.replace(/x/g, 'h'), s.replace(/x/g, 'ks'), s.replace(/x/g, 'h').replace(/b/g, 'v')]);
  return [...out].map(dedupe);
}

// ---- Word lookup while reading: inflected forms → dictionary forms ----
// Tried in order; every rule that matches adds a candidate.
const LEMMA_RULES = [
  // nouns and adjectives
  [/ου$/, 'ος'], [/ο$/, 'ος'], [/οι$/, 'ος'], [/ους$/, 'ος'], [/ων$/, 'ος'],
  [/ες$/, 'α'], [/ες$/, 'ας'], [/ια$/, 'ος'], [/ες$/, 'η'], [/ες$/, 'ης'], [/ες$/, 'ος'], [/ας$/, 'α'], [/ης$/, 'η'],
  [/η$/, 'ος'], [/α$/, 'ος'], [/α$/, 'ο'], [/ια$/, 'ι'], [/ιου$/, 'ι'], [/ιων$/, 'ι'],
  [/^πολλ(οι|ους|ες|α|ων|ης|η)$/, 'πολυς'], [/ματα$/, 'μα'], [/ματος$/, 'μα'], [/εις$/, 'η'], [/ας$/, 'ας'], [/α$/, 'ας'], [/η$/, 'ης'],
  // verbs: present
  [/(εις|ει|ουμε|ετε|ουν|ουνε)$/, 'ω'],
  [/(ας|αει|αμε|ατε|ανε|ουν)$/, 'αω'],
  [/(εις|ει|ουμε|ειτε|ουν)$/, 'ω'],
  [/(εσαι|εται|ομαστε|εστε|ονται)$/, 'ομαι'],
  [/(ασαι|αται|ομαστε|αστε|ουνται)$/, 'αμαι'],
];

// Small words for tap-to-look-up while reading: articles, pronouns, σε + article.
const GLOSSARY = {
  ο: 'the (masc.) / rodzajnik męski',
  η: 'the (fem.) / rodzajnik żeński',
  το: 'the (neut.); it / rodzajnik nijaki; to (je)',
  οι: 'the (masc./fem. plural) / rodzajnik (l. mn.)',
  τα: 'the (neut. plural); them / rodzajnik (l. mn.); je',
  τον: 'the (masc., object); him / rodzajnik (biernik); go',
  την: 'the (fem., object); her / rodzajnik (biernik); ją',
  τη: 'the (fem., object); her / rodzajnik (biernik); ją',
  του: "of the; his; (to) him / rodzajnik (dopełniacz); jego; mu",
  της: 'of the; her; (to) her / rodzajnik (dopełniacz); jej',
  τις: 'the (fem. plural, object); them / rodzajnik (l. mn.); je',
  τους: 'the (masc. plural, object); their; them / rodzajnik (l. mn.); ich; im',
  των: 'of the (plural) / rodzajnik (dopełniacz l. mn.)',
  έναν: 'a, an (masc., object) / jeden, jakiś (biernik)',
  ενός: 'of a (masc./neut.) / jednego',
  μιας: 'of a (fem.) / jednej',
  στο: 'to / in / at the (σε + το) / do; w; na',
  στον: 'to / in / at the (σε + τον) / do; w; na',
  στη: 'to / in / at the (σε + τη) / do; w; na',
  στην: 'to / in / at the (σε + την) / do; w; na',
  στα: 'to / in / at the (σε + τα) / do; w; na',
  στους: 'to / in / at the (σε + τους) / do; w; na',
  στις: 'to / in / at the (σε + τις) / do; w; na',
  μου: 'my; me, to me / mój; mi, mnie',
  σου: 'your; you, to you / twój; ci, tobie',
  μας: 'our; us, to us / nasz; nam, nas',
  σας: 'your (plural / polite); you / wasz, pana / pani; wam, was',
  θα: 'will (future) / będzie (czas przyszły)',
  μην: "don't / nie (w zakazach)",
  πιο: 'more (πιο καλός = better) / bardziej (πιο καλός = lepszy)',
  σαν: 'like, as / jak',
  ως: 'as; until / jako; do',
  κι: 'and (before a vowel) / i (przed samogłoską)',
  "γι'": 'for (before a vowel) / dla (przed samogłoską)',
};

const PRAISE = ['Μπράβο!', 'Τέλεια!', 'Πολύ καλά!', 'Σωστά!', 'Εξαιρετικά!', 'Υπέροχα!', 'Ακριβώς!', 'Φανταστικά!'];

const TIPS = [
  {
    en: 'Say every answer out loud. Speaking a word, not just reading it, makes it more memorable (the production effect).',
    pl: 'Wypowiadaj każdą odpowiedź na głos. Wypowiedziane słowo zapamiętuje się lepiej niż przeczytane (efekt produkcji).',
  },
  {
    en: 'Add the Greek keyboard on your phone (Settings → Keyboards). Typing in Greek letters is how the alphabet becomes automatic.',
    pl: 'Dodaj grecką klawiaturę w telefonie (Ustawienia → Klawiatury). Pisanie greckimi literami to najszybsza droga do automatycznego czytania.',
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
    en: 'Learn nouns with their article: "το κορίτσι", not just "κορίτσι". Greek has three genders like Polish, but they don\'t always match (girl is neuter!).',
    pl: 'Ucz się rzeczowników z rodzajnikiem: „το κορίτσι”, nie samo „κορίτσι”. Grecki ma trzy rodzaje jak polski, ale nie zawsze te same (dziewczyna jest nijaka!).',
  },
  {
    en: 'Your Polish aspect sense is a superpower in Greek: θα γράφω = będę pisać, θα γράψω = napiszę. English speakers find this very hard.',
    pl: 'Polskie wyczucie aspektu to w greckim supermoc: θα γράφω = będę pisać, θα γράψω = napiszę. Anglojęzycznym przychodzi to z wielkim trudem.',
  },
  {
    en: 'Greek drops the pronoun and has cases, like Polish. Trust your instinct: "μένω" = mieszkam, "τον Νίκο" works like biernik.',
    pl: 'Grecki pomija zaimek i ma przypadki, tak jak polski. Zaufaj wyczuciu: „μένω” = mieszkam, „τον Νίκο” działa jak biernik.',
  },
  {
    en: '"μου αρέσει" works exactly like "podoba mi się": the thing you like is the subject. Μου αρέσουν τα νησιά = Podobają mi się wyspy.',
    pl: '„μου αρέσει” działa dokładnie jak „podoba mi się”: to, co ci się podoba, jest podmiotem. Μου αρέσουν τα νησιά = Podobają mi się wyspy.',
  },
  {
    en: 'You already know thousands of Greek words: τηλέφωνο, πρόβλημα, μουσική, ιστορία, δημοκρατία… Look for the roots.',
    pl: 'Znasz już tysiące greckich słów: τηλέφωνο, πρόβλημα, μουσική, ιστορία, δημοκρατία… Szukaj znajomych rdzeni.',
  },
  {
    en: 'Watch the stress mark: it can change the meaning. πότε = when, ποτέ = never.',
    pl: 'Patrz na akcent: potrafi zmienić znaczenie. πότε = kiedy, ποτέ = nigdy.',
  },
  {
    en: 'Habits take about two months to become automatic (Lally et al., 2010). Tie your session to something you do daily, like morning coffee.',
    pl: 'Nawyk staje się automatyczny po około dwóch miesiącach (Lally i in., 2010). Połącz sesję z czymś codziennym, np. poranną kawą.',
  },
  {
    en: 'Listen to Greek you mostly understand: short stories, slow podcasts, songs you like. Easy input is the fuel of acquisition.',
    pl: 'Słuchaj greckiego, który w większości rozumiesz: krótkich historii, wolnych podcastów, ulubionych piosenek. Zrozumiały materiał napędza naukę.',
  },
];

// Interface text that names the language.
const UI = {
  en: {
    'home.coverage': 'of everyday Greek',
    'ob.intro': 'A short-session, science-based Greek course built for someone who speaks Polish and English. It starts from the alphabet.',
    'ob.known': 'Already know some Greek? Take the test, or tick the words you know one by one in the Course tab.',
    'ob.start': "Πάμε! (Let's go)",
    's.chooseFr': 'How do you say it in Greek?',
    's.typeFr': 'Type it in Greek',
    's.withArticle': 'include the article (ο / η / το)',
    's.translate': 'Translate into Greek',
    's.done': 'Μπράβο!',
    'c.search': 'Search in Greek, English or Polish…',
    'c.grammarIntro': 'Short lessons that compare Greek with Polish and English. Practising a lesson adds its exercises to your reviews.',
    'p.soundsSub': 'The alphabet and the sounds of Greek — explained through Polish.',
    'p.numbersSub': 'Train your ear for Greek numbers (εβδομήντα επτά!).',
    'snd.noVoice': 'No Greek voice found on this device. iPhone/Mac: Settings → Accessibility → Spoken Content → Voices → Greek. Android: install Greek text-to-speech. Chrome on a computer usually has one built in.',
    'st.coverage': 'of everyday Greek',
    'set.voice': 'Greek voice',
    'set.voices': '{n} Greek voices on this device',
    'set.voiceTip': 'Sounds robotic? Download a natural Greek voice, then reopen the app. iPhone: Settings → Accessibility → Spoken Content → Voices → Greek (Melina, Enhanced). Mac: System Settings → Accessibility → Spoken Content → System voice → Manage Voices. Android: Settings → Text-to-speech → Google → install Greek.',
    'fb.latin': 'Right! Next time try typing it in Greek letters.',
  },
  pl: {
    'home.coverage': 'codziennego greckiego',
    'ob.intro': 'Kurs greckiego oparty na badaniach naukowych, w krótkich sesjach, stworzony dla osoby mówiącej po polsku i angielsku. Zaczyna się od alfabetu.',
    'ob.known': 'Znasz już trochę greckiego? Zrób test albo w zakładce Kurs zaznacz pojedyncze słowa, które znasz.',
    'ob.start': 'Πάμε! (Zaczynajmy)',
    's.chooseFr': 'Jak to powiedzieć po grecku?',
    's.typeFr': 'Napisz po grecku',
    's.withArticle': 'z rodzajnikiem (ο / η / το)',
    's.translate': 'Przetłumacz na grecki',
    's.done': 'Μπράβο!',
    'c.search': 'Szukaj po grecku, angielsku lub polsku…',
    'c.grammarIntro': 'Krótkie lekcje porównujące grecki z polskim i angielskim. Ćwiczenia z lekcji trafiają do twoich powtórek.',
    'p.soundsSub': 'Alfabet i greckie dźwięki — wyjaśnione przez polskie.',
    'p.numbersSub': 'Wytrenuj ucho do greckich liczb (εβδομήντα επτά!).',
    'snd.noVoice': 'Nie znaleziono greckiego głosu. iPhone/Mac: Ustawienia → Dostępność → Treść mówiona → Głosy → grecki. Android: zainstaluj grecką syntezę mowy. Chrome na komputerze zwykle ma go wbudowanego.',
    'st.coverage': 'codziennego greckiego',
    'set.voice': 'Grecki głos',
    'set.voices': 'Greckie głosy na tym urządzeniu: {n}',
    'set.voiceTip': 'Głos brzmi sztucznie? Pobierz naturalny grecki głos i otwórz aplikację ponownie. iPhone: Ustawienia → Dostępność → Treść mówiona → Głosy → grecki (Melina, wersja rozszerzona). Mac: Ustawienia systemowe → Dostępność → Treść mówiona → Głos systemowy → Zarządzaj głosami. Android: Ustawienia → Zamiana tekstu na mowę → Google → zainstaluj grecki.',
    'fb.latin': 'Dobrze! Następnym razem spróbuj napisać to greckimi literami.',
  },
};

// The "Why this works" page: the same research, with Greek examples in place of French ones.
const SCIENCE = {
  '✍️': {
    en: 'Pulling an answer out of memory strengthens it far more than rereading it. In a classic study, students who were tested on foreign-language words remembered about 80% a week later; those who kept restudying remembered about 35%. That is why almost everything here asks you to produce the answer — and typing Greek (production, in Greek letters) is used more and more as a word gets stronger.',
    pl: 'Wydobywanie odpowiedzi z pamięci wzmacnia ją dużo bardziej niż ponowne czytanie. W klasycznym badaniu studenci sprawdzani ze słówek obcego języka pamiętali po tygodniu około 80%, a ci, którzy tylko je powtarzali czytając — około 35%. Dlatego prawie wszystko tutaj wymaga samodzielnej odpowiedzi, a pisanie po grecku (greckimi literami) pojawia się coraz częściej, im lepiej znasz słowo.',
  },
  '📊': {
    en: 'A small number of words does most of the work: roughly the 1000 most frequent word families cover about 80% of everyday speech. The course starts with those and with ready-made phrases ("θα ήθελα", "υπάρχει", "μου αρέσει"), which make you sound fluent early.',
    pl: 'Niewielka liczba słów wykonuje większość pracy: mniej więcej 1000 najczęstszych rodzin wyrazów to około 80% codziennej mowy. Kurs zaczyna od nich i od gotowych zwrotów („θα ήθελα”, „υπάρχει”, „μου αρέσει”), dzięki którym szybko brzmisz płynnie.',
  },
  '🇵🇱': {
    en: 'Words that look alike across languages (cognates) are learned faster and forgotten more slowly — but learners often don’t notice them unless they are pointed out. Greek is full of them, because Polish and English borrowed thousands of Greek words: τηλέφωνο, πρόβλημα, μουσική, φιλοσοφία. The notes point them out, together with shared roots (νύχτα = noc, μήνας = miesiąc), false friends (ναι = yes, not "nie"!) and grammar that works like Polish: three genders, cases, dropped pronouns, double negation, "μου αρέσει" like "podoba mi się", -ομαι like "się", and verbal aspect (θα γράφω = będę pisać, θα γράψω = napiszę).',
    pl: 'Słowa podobne w różnych językach (wyrazy pokrewne) przyswaja się szybciej i wolniej zapomina — ale uczący się często ich nie zauważają, dopóki ktoś ich nie wskaże. Grecki jest ich pełen, bo polski i angielski zapożyczyły tysiące greckich słów: τηλέφωνο, πρόβλημα, μουσική, φιλοσοφία. Notatki je wskazują, razem ze wspólnymi rdzeniami (νύχτα = noc, μήνας = miesiąc), fałszywymi przyjaciółmi (ναι = tak, a nie „nie”!) i gramatyką działającą jak polska: trzy rodzaje, przypadki, pomijanie zaimków, podwójne przeczenie, „μου αρέσει” jak „podoba mi się”, -ομαι jak „się” i aspekt (θα γράφω = będę pisać, θα γράψω = napiszę).',
  },
  '👂': {
    en: 'Adults can learn to hear new sound contrasts (like Greek θέμα vs δέμα, or πότε vs ποτέ) with short identification drills using many words and many voices. This improves not only listening but also pronunciation. The pronunciation drills do exactly that, and the explanations use Polish sounds you already have (χ = ch, τσ = c, γ before e/i = j).',
    pl: 'Dorośli mogą nauczyć się słyszeć nowe różnice dźwięków (jak greckie θέμα i δέμα albo πότε i ποτέ) dzięki krótkim ćwiczeniom rozpoznawania z wieloma słowami i głosami. Poprawia to nie tylko słuch, ale też wymowę. Tak działają ćwiczenia wymowy, a wyjaśnienia opierają się na polskich dźwiękach (χ = ch, τσ = c, γ przed e/i = j).',
  },
  '🗣️': {
    en: 'Words you say aloud are remembered better than words you only read (the production effect). Speaking exercises and shadowing (repeating sentences right after a native voice) also train the mouth for Greek stress and rhythm.',
    pl: 'Słowa wypowiedziane na głos zapamiętuje się lepiej niż tylko przeczytane (efekt produkcji). Ćwiczenia mówienia i shadowing (powtarzanie zdań zaraz po lektorze) uczą też greckiego akcentu i rytmu.',
  },
};

function science(base) {
  return base.map((s) => {
    const body = SCIENCE[s.icon];
    if (!body) return s;
    const out = { ...s, body };
    if (s.icon === '📊') out.refs = s.refs.filter((r) => !r.includes('Frequency Dictionary of French'));
    return out;
  });
}

export default {
  id: 'el',
  lang: 'el',
  bcp47: 'el-GR',
  voiceRe: /^el([-_]|$)/i,
  flag: '🇬🇷',
  native: 'Ελληνικά',
  app: 'Σιγά σιγά',
  manifest: 'manifest-el.webmanifest',
  mascot: '🫒',
  greet: { day: 'Καλημέρα!', evening: 'Καλησπέρα!' },
  welcome: 'Καλώς ήρθες!',
  voiceTest: 'Γεια σου! Με λένε Ελένη. Χάρηκα!',
  rateTest: 'Είναι καλή αυτή η ταχύτητα;',
  touchIcon: 'icons/el-180.png',
  numbersTeaser: 'εβδομήντα επτά…',
  accents: ['ά', 'έ', 'ή', 'ί', 'ό', 'ύ', 'ώ', 'ϊ', 'ς'],
  storageKey: 'petit-a-petit.el.v1',
  uiLangs: ['en', 'pl'],
  transLangs: ['pl', 'en', 'both'],
  defaults: {},

  // Answer checking: articles, which ones show gender, and Latin-letter answers.
  articles: {
    re: /^(ο |η |το |οι |τα |ένας |μια |μία |ένα )/,
    // "οι" is both masculine and feminine plural, so it says nothing about gender.
    gender: { ο: 'm', η: 'f', το: 'n', τα: 'n', ένας: 'm', μια: 'f', μία: 'f', ένα: 'n' },
    // Another gender's article, for "ο, η or το?" questions.
    swap: (article) => ({ ο: 'η', η: 'ο', το: 'ο', ένας: 'μια', μια: 'ένας', μία: 'ένας', ένα: 'ένας' })[article] ?? null,
    latin: { native: nativeKey, typed: typedKeys },
  },
  // Word lookup while reading: σ' αγαπάω, απ' το…; strip case and person endings.
  elision: /^(σ'|απ'|μ'|τ'|γι')/,
  // Lookup keys are normalized with ς written as σ, so turn it back for the rules and
  // forward again for the results.
  baseForms: (w) => {
    const plain = bare(w).replace(/σ$/, 'ς');
    const out = [];
    for (const [re, end] of LEMMA_RULES) if (re.test(plain) && plain.length > 2) out.push(plain.replace(re, end).replace(/ς/g, 'σ'));
    return out;
  },

  glossary: GLOSSARY,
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
