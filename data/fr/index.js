// French course, for a learner who speaks Polish and English.
import { UNITS, FIELDS } from './vocab.js';
import { LESSONS } from './grammar.js';
import { SOUNDS } from './sounds.js';
import { STORIES } from './stories.js';
import * as B2 from './b2.js';
import * as C1 from './c1.js';
import { READINGS } from './readings.js';
import { EXTRA } from './extra.js';
import { BEYOND } from './beyond.js';
import { EXAM } from './exam.js';
import * as MORE from './words.js';
import { VERBS, TENSES, PERSONS, conjugate, pronounFor } from './verbs.js';
import { NUMBER_LEVELS } from './numbers.js';
import { explain, explainLesson, explainTense, explainNumber, explainSound, otherForm } from './explain.js';

/** Units added later stand at the end of their level. */
const byLevel = (units) => ['A1', 'A2', 'B1', 'B2', 'C1'].flatMap((level) => units.filter((u) => u.level === level));

const SUBJ_CUES = ['que je', 'que tu', "qu'il / qu'elle", 'que nous', 'que vous', "qu'ils / qu'elles"];

// Small words shown when tapped in a text. Accents are ignored in lookups, so pairs that differ
// only by an accent (la / là, ou / où) are explained together.
const GLOSSARY = {
  le: 'the (m); him, it / rodzajnik męski; go, to',
  la: 'the (f); her, it (là = there) / rodzajnik żeński; ją (là = tam)',
  les: 'the (plural); them / rodzajnik, liczba mnoga; ich, je',
  l: 'the; him, her, it / rodzajnik; go, ją',
  un: 'a, one (m) / jakiś; jeden',
  une: 'a, one (f) / jakaś; jedna',
  des: 'some; of the (dès = as early as) / jakieś; dopełniacz (dès = już od)',
  du: 'some; of the (dû = had to) / trochę; dopełniacz (dû = musiał)',
  de: 'of, from / z, od; dopełniacz',
  d: 'of, from / z, od; dopełniacz',
  à: 'to, at, in (a = has) / do, w, na (a = ma)',
  au: 'to the, at the (à + le) / do, w, na (à + le)',
  aux: 'to the, at the (à + les) / do, w, na (à + les)',
  en: 'in; some of it / w; tego, stamtąd',
  y: 'there (il y a = there is) / tam (il y a = jest)',
  par: 'by, through / przez',
  vers: 'towards; around / w stronę; około',
  pas: 'not / nie',
  ne: 'not (first half) / nie (pierwsza część)',
  que: 'that; which; what; than / że; który; co; niż',
  qui: 'who; which / kto; który',
  dont: 'whose, of which / którego, o którym',
  me: 'me, myself / mnie, mi, się',
  te: 'you, yourself / ciebie, ci, się',
  se: 'himself, herself, themselves / się',
  lui: 'him; to him, to her / on; jemu, jej',
  leur: 'their; to them / ich; im',
  leurs: 'their / ich',
  eux: 'them (m) / oni, nich',
  mon: 'my / mój',
  ma: 'my / moja',
  mes: 'my / moi, moje',
  ton: 'your / twój',
  ta: 'your / twoja',
  tes: 'your / twoi, twoje',
  son: 'his, her, its / jego, jej, swój',
  sa: 'his, her, its / jego, jej, swoja',
  ses: 'his, her, its / jego, jej, swoje',
  notre: 'our / nasz',
  nos: 'our / nasi, nasze',
  votre: 'your / wasz; pana, pani',
  vos: 'your / wasi, wasze; pana, pani',
  ce: 'this, that; it / ten; to',
  cet: 'this, that (m, before a vowel) / ten (przed samogłoską)',
  cette: 'this, that (f) / ta',
  ces: 'these, those / ci, te',
  cela: 'that, it / to',
  tous: 'all, every (m) / wszyscy, wszystkie',
  toute: 'all, the whole (f) / cała',
  toutes: 'all, every (f) / wszystkie',
  quel: 'which, what (m) / jaki, który',
  quelle: 'which, what (f) / jaka, która',
  quels: 'which, what / jacy, które',
  quelles: 'which, what / jakie, które',
  'est-ce': 'turns a sentence into a question / czy (pytanie)',
  "qu'est-ce": 'what / co (pytanie)',
  mal: 'badly; pain / źle; ból',
  bien: 'well; really / dobrze; naprawdę',
  si: 'if; so; yes / jeśli, czy; tak bardzo; ależ tak',
  puis: 'then / potem',
  car: 'because; coach / bo; autokar',
  celui: 'the one, that of (m) / ten',
  celle: 'the one, that of (f) / ta',
  ceux: 'those (m) / ci',
  celles: 'those (f) / te',
  vieil: 'old (m, before a vowel) / stary (przed samogłoską)',
  nouvel: 'new (m, before a vowel) / nowy (przed samogłoską)',
  bel: 'beautiful (m, before a vowel) / piękny (przed samogłoską)',
  meilleur: 'better, best (m) / lepszy, najlepszy',
  meilleure: 'better, best (f) / lepsza, najlepsza',
  troisième: 'third / trzeci',
  mars: 'March / marzec',
  moment: 'moment / chwila',
  seulement: 'only / tylko',
  journée: 'day / dzień',
  devant: 'in front of / przed',
  possible: 'possible / możliwy',
  piano: 'piano / pianino',
  fallait: 'was necessary (il faut) / trzeba było (il faut)',
  raconte: 'tells (raconter) / opowiada (raconter)',
  dès: 'as early as; some / już od; jakieś',
  oh: 'oh / och',
  ah: 'ah / ach',
  // Common words the course does not teach as vocabulary.
  boîte: 'box / pudełko, skrzynka',
  vente: 'sale / sprzedaż',
  montre: 'watch; shows (montrer) / zegarek; pokazuje (montrer)',
  poser: 'to put; to ask (a question) / położyć; zadać (pytanie)',
  posent: 'ask; put (poser) / zadają; kładą (poser)',
  autant: 'as much, as many / tyle samo',
  sûre: 'sure (f) / pewna',
  ferme: 'farm; closes / gospodarstwo; zamyka',
  fermes: 'farms / gospodarstwa',
  croissant: 'croissant / croissant',
  cinquante: 'fifty / pięćdziesiąt',
  quatrième: 'fourth / czwarty',
  agréable: 'pleasant / przyjemny',
  docteur: 'doctor / doktor',
  distance: 'distance / odległość',
  hors: 'out of, outside / poza',
  janvier: 'January / styczeń',
  novembre: 'November / listopad',
  décidé: 'decided / zdecydowałam',
  défi: 'challenge / wyzwanie',
  entier: 'whole (m) / cały',
  entière: 'whole (f) / cała',
  produire: 'to produce / wytwarzać',
  documentaire: 'documentary / film dokumentalny',
  presque: 'almost / prawie',
  apportant: 'bringing (apporter) / przynosząc (apporter)',
  vend: 'sells (vendre) / sprzedaje (vendre)',
  vendu: 'sold (vendre) / sprzedany (vendre)',
  vrac: 'loose, unpackaged (en vrac) / na wagę, luzem (en vrac)',
  fabriquer: 'to make / robić, wytwarzać',
  pot: 'jar, pot / słoik',
  confiture: 'jam / dżem',
  remarqué: 'noticed / zauważyłam',
  parfait: 'perfect (m) / doskonały',
  parfaite: 'perfect (f) / doskonała',
  gardé: 'kept (garder) / zachowałam (garder)',
  gardons: 'let us keep (garder) / zachowajmy (garder)',
  effort: 'effort / wysiłek',
  agence: 'agency / agencja, biuro',
  polonais: 'Polish / polski',
  anglais: 'English / angielski',
  italien: 'Italian / włoski',
  avance: 'advance (en avance = early) / wyprzedzenie (en avance = za wcześnie)',
  passagers: 'passengers / pasażerowie',
  proposé: 'offered, suggested / zaproponował',
  idéal: 'ideal / idealny',
  rempli: 'filled in; full / wypełniony',
  annulation: 'cancellation / odwołanie',
  chaque: 'each, every / każdy',
  chacun: 'each one, everyone / każdy',
  impossible: 'impossible / niemożliwy',
  prononce: 'pronounces / wymawia',
  naturelles: 'natural / naturalne',
  accent: 'accent / akcent',
  séries: 'series / seriale',
  habitants: 'inhabitants / mieszkańcy',
  développé: 'developed / rozwinął',
  installer: 'to install (s’installer = settle) / zainstalować (s’installer = osiedlić się)',
  graphiste: 'graphic designer / grafik',
  quitté: 'left (quitter) / opuściła (quitter)',
  immense: 'huge / ogromny',
  réjouit: 'delights (se réjouir = be glad) / cieszy (se réjouir = cieszyć się)',
  doublé: 'doubled / podwoiły się',
  loger: 'to live; to house / mieszkać; zakwaterować',
  tensions: 'tensions / napięcia',
  repas: 'meal / posiłek',
  siens: 'his, hers (les siens = one’s family) / swoje (les siens = swoi bliscy)',
  créé: 'created / stworzyli',
  site: 'website; site / strona internetowa; miejsce',
  produits: 'products / produkty',
  statistiques: 'statistics / statystyki',
  appareil: 'device / urządzenie',
  demie: 'half / pół',
  ni: 'neither, nor / ani',
  pires: 'worse, worst / gorsze, najgorsze',
  imaginé: 'imagined / wyobraził sobie',
  douche: 'shower / prysznic',
  papa: 'dad / tata',
  maman: 'mum / mama',
  minuit: 'midnight / północ',
  aucun: 'no, none (m) / żaden',
  aucune: 'no, none (f) / żadna',
  urgent: 'urgent / pilny',
  soirées: 'evenings / wieczory',
  couvert: 'covered / pokryty',
  représentait: 'showed, represented / przedstawiał',
  port: 'harbour / port',
  breton: 'Breton / bretoński',
  signature: 'signature / podpis',
  conseillé: 'advised / doradził',
  curiosité: 'curiosity / ciekawość',
  examiner: 'to examine / obejrzeć',
  examina: 'examined (examiner, passé simple) / obejrzał (examiner)',
  longtemps: 'for a long time / długo',
  longuement: 'at length / długo',
  agirait: 'would be (s’agir de = be about) / byłby (s’agir de = chodzić o)',
  derrière: 'behind / za',
  incapable: 'unable / niezdolny',
  vaudra: 'will be worth (valoir) / będzie wart (valoir)',
  excellente: 'excellent / doskonała',
  réfléchir: 'to think it over / zastanowić się',
  séparer: 'to separate / rozdzielić',
  juste: 'just; right, fair / po prostu; słuszny',
  âge: 'age / wiek',
  accordait: 'agreed (s’accorder) / zgadzał się (s’accorder)',
  fréquentée: 'visited, popular / odwiedzana',
  attirait: 'attracted / przyciągał',
  nostalgiques: 'nostalgic people / nostalgicy',
  arrêtée: 'stopped / zatrzymana',
  réparer: 'to repair / naprawić',
  interpréter: 'to interpret / zinterpretować',
  appartenu: 'belonged (appartenir) / należał (appartenir)',
  moindre: 'the least, the slightest / najmniejszy',
  explication: 'explanation / wyjaśnienie',
  mécanisme: 'mechanism / mechanizm',
  hésitante: 'hesitant / niepewna',
  cachait: 'hid (cacher) / ukrywał (cacher)',
  reconnut: 'recognised (reconnaître) / rozpoznała (reconnaître)',
  grandi: 'grown up / dorastała',
  numéro: 'number / numer',
  remercier: 'to thank / podziękować',
  horloger: 'watchmaker / zegarmistrz',
  boutique: 'shop / sklep',
  vide: 'empty / pusty',
  machine: 'machine / maszyna',
  traduit: 'translates (traduire) / tłumaczy (traduire)',
  traduise: 'translate (traduire, subjonctif) / niech tłumaczy (traduire)',
  secondes: 'seconds / sekundy',
  seconde: 'second / drugi, druga; sekunda',
  apprentissage: 'learning / nauka',
  fondement: 'foundation / podstawa',
  suffit: 'is enough (suffire) / wystarczy (suffire)',
  traduction: 'translation / tłumaczenie',
  traducteurs: 'translators / tłumacze',
  code: 'code / kod',
  réel: 'real, reality / rzeczywisty',
  silence: 'silence / cisza',
  silences: 'silences / milczenia',
  brillants: 'brilliant / błyskotliwi',
  accepter: 'to accept / zaakceptować',
  ridicule: 'ridiculous / śmieszny',
  enseigner: 'to teach / nauczyć kogoś',
  conjuguer: 'to conjugate / odmieniać',
  subjonctif: 'subjunctive / subjonctif',
  rarement: 'rarely / rzadko',
  plutôt: 'rather / raczej',
  déclarations: 'declarations / wyznania',
  servie: 'served / podana',
  bruit: 'noise / hałas',
  calmement: 'calmly / spokojnie',
  consulter: 'to consult / pytać o zdanie',
  attente: 'expectation; waiting / oczekiwanie',
  divisé: 'divided / podzielony',
  adore: 'love, loves / uwielbiam, uwielbia',
  océans: 'oceans / oceany',
  dénué: 'devoid (of) / pozbawiony',
  réduit: 'reduces / ogranicza, sprowadza',
  redire: 'to say again; to find fault / powtórzyć; mieć zastrzeżenia',
  éclata: 'burst (éclater, passé simple) / wybuchnęła (éclater)',
  paris: 'Paris / Paryż',
  lyon: 'Lyon / Lyon',
};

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
  baseForms: (w) => {
    // "mettez-la", "préférez-vous": the verb on its own.
    const [word, ...rest] = w.split(/[- ]/); // hyphens are spaces by now
    const verb = rest.length > 0 && word.length > 2 ? [word] : [];
    const out = [...verb];
    for (const x of [w, ...verb]) {
      if (x.endsWith('aux') && x.length > 4) out.push(x.slice(0, -3) + 'al');
      if (/[sx]$/.test(x)) out.push(x.slice(0, -1));
      if (x.endsWith('es')) out.push(x.slice(0, -2));
      if (x.endsWith('e')) out.push(x.slice(0, -1));
      // Forms of verbs outside the conjugation tables: chantait → chanter, réveillées → réveiller.
      const m = x.match(/^(.{2,}?)(?:issaient|issais|issait|issant|èrent|erent|aient|eront|erons|erait|erais|erai|eras|erez|era|ions|iez|ais|ait|ant|ent|ons|ées|és|ée|é|ez|es|e|a|ai)$/);
      if (m) out.push(`${m[1]}er`, `${m[1]}ir`, `${m[1]}re`);
      if (m?.[1].endsWith('ge')) out.push(`${m[1].slice(0, -1)}er`); // mangeait
      if (x.endsWith('ie')) out.push(`${x.slice(0, -2)}yer`); // ennuie
      if (m?.[1].endsWith('ç')) out.push(`${m[1].slice(0, -1)}cer`);
    }
    return out;
  },

  glossary: GLOSSARY,
  vocab: { UNITS: byLevel([...UNITS, ...B2.UNITS, ...C1.UNITS, ...MORE.UNITS]), FIELDS },
  LESSONS: [...LESSONS, ...B2.LESSONS, ...C1.LESSONS, ...MORE.LESSONS],
  exam: EXAM, // what the real exam of each level asks for; the papers are only fetched when one is opened
  loadPapers: () => import('./papers.js'),
  SOUNDS,
  STORIES: [...STORIES, ...B2.STORIES, ...C1.STORIES, ...READINGS],
  dailyReading: true, // a text to read in every daily session
  EXTRA,
  BEYOND,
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
  // The longer explanations: after an answer, under a lesson, on a verb's page and in the numbers drill.
  explain,
  explainLesson,
  explainTense,
  explainNumber,
  explainSound,
  otherForm, // tells a wrong verb form from a slip of the finger
  PRAISE,
  TIPS,
  ui: {
    en: { 'p.readSub': 'Stories, messages, recipes and news, with audio and tap-to-translate.' },
    pl: { 'p.readSub': 'Opowiadania, wiadomości, przepisy i artykuły, z nagraniem i tłumaczeniem po dotknięciu.' },
  },
};
