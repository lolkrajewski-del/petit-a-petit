// Polish course, for a learner who speaks Greek and English. The interface is in English;
// translations can be shown in Greek, English or both. Internally the learner's own
// language always sits in the "pl" slot, so here that slot holds Greek.
import { UNITS, FIELDS } from './vocab.js';
import { LESSONS as RAW_LESSONS } from './grammar.js';
import { SOUNDS as RAW_SOUNDS } from './sounds.js';
import { STORIES } from './stories.js';
import * as B2 from './b2.js';
import * as C1 from './c1.js';
import { VERBS, TENSES, PERSONS, conj } from './verbs.js';
import { NUMBER_LEVELS } from './numbers.js';

// The data files say "el" for Greek; the app reads the learner's language from "pl".
const LESSONS = [...RAW_LESSONS, ...B2.LESSONS, ...C1.LESSONS].map((l) => ({ ...l, exercises: l.exercises.map((e) => (e.el ? { ...e, pl: e.el } : e)) }));
const SOUNDS = RAW_SOUNDS.map((s) => ({ ...s, pl: s.el }));

// ---- Word lookup while reading: inflected forms → dictionary forms ----
// Polish has seven cases and rich verb endings; each rule that matches adds a candidate,
// and the first candidate found in the course wins.
const LEMMA_RULES = [
  // adjectives
  [/ego$/, 'y'], [/ego$/, 'i'], [/emu$/, 'y'], [/ymi$/, 'y'], [/ych$/, 'y'], [/ym$/, 'y'],
  [/ich$/, 'i'], [/imi$/, 'i'], [/im$/, 'i'], [/iej$/, 'i'], [/ej$/, 'y'], [/ą$/, 'y'], [/e$/, 'y'], [/a$/, 'y'],
  // nouns
  [/ę$/, 'a'], [/y$/, 'a'], [/i$/, 'a'], [/ie$/, 'a'], [/ą$/, 'a'], [/e$/, 'a'], [/u$/, ''], [/a$/, ''],
  [/em$/, ''], [/owi$/, ''], [/ie$/, ''], [/y$/, ''], [/i$/, ''], [/ów$/, ''], [/om$/, ''], [/ami$/, ''], [/ach$/, ''],
  [/ami$/, 'a'], [/ach$/, 'a'], [/om$/, 'a'], [/a$/, 'o'], [/em$/, 'o'], [/u$/, 'o'], [/ie$/, 'o'], [/ach$/, 'o'],
  [/ie$/, 'e'], [/a$/, 'e'], [/ce$/, 'k'], [/dze$/, 'g'], [/rze$/, 'r'], [/cie$/, 't'], [/dzie$/, 'd'],
  [/ach$/, 'y'], [/owie$/, 'ów'], [/owa$/, 'ów'], [/ole$/, 'ół'], [/oła$/, 'ół'], [/ędy$/, 'ąd'], [/ędu$/, 'ąd'],
  [/szej$/, 'szy'], [/sza$/, 'szy'], [/i$/, 'a'], [/nocy$/, 'noc'],
  // verbs: present and past → infinitive
  [/(am|asz|a|amy|acie|ają)$/, 'ać'],
  [/(uję|ujesz|uje|ujemy|ujecie|ują)$/, 'ować'],
  [/(ię|isz|i|imy|icie|ią)$/, 'ić'],
  [/(ę|ysz|y|ymy|ycie|ą)$/, 'yć'],
  [/(ę|esz|e|emy|ecie|ą)$/, 'ać'],
  [/(em|esz|e|emy|ecie|eją)$/, 'eć'],
  [/(łem|łam|łeś|łaś|ł|ła|ło|li|ły|liśmy|łyśmy|liście|łyście|łby|łaby|łbym|łabym)$/, 'ć'],
  [/(ąłem|ęłam|ął|ęła|ęli|ęły)$/, 'ąć'],
];

// Small words for tap-to-look-up while reading: pronoun forms, prepositions, particles.
const GLOSSARY = {
  się: 'oneself; (marks a reflexive verb) / -μαι, τον εαυτό μου',
  w: 'in / σε, μέσα',
  we: 'in (before w-, f-) / σε',
  z: 'with; from / με; από',
  ze: 'with; from (before some clusters) / με; από',
  na: 'on; at; to / σε, πάνω σε',
  o: 'about; at (time) / για; στις (ώρα)',
  u: "at (someone's place) / στου (στο σπίτι κάποιου)",
  i: 'and / και',
  a: 'and; but (contrast) / και; ενώ',
  że: 'that / ότι, πως',
  czy: 'whether; (question word) / αν; (ερώτηση)',
  nie: 'not; no / δεν; όχι',
  mnie: 'me / εμένα, με',
  mi: 'to me / μου',
  ci: 'to you / σου',
  cię: 'you (object) / σε',
  go: 'him; it / τον; το',
  mu: 'to him / του',
  ją: 'her (object) / την',
  jej: 'her; to her / της',
  ich: 'them; their / τους',
  im: 'to them / τους',
  nas: 'us / μας',
  was: 'you all (object) / σας',
  nam: 'to us / μας',
  wam: 'to you all / σας',
  tobie: 'to you (stressed) / σε σένα',
  sobie: 'to oneself / στον εαυτό μου',
  sobą: 'oneself (with) / με τον εαυτό μου; μαζί μου',
  niego: 'him (after a preposition) / αυτόν',
  nią: 'her (after a preposition) / αυτήν',
  nich: 'them (after a preposition) / αυτούς',
  jest: 'is / είναι',
  są: 'are / είναι',
  to: 'this; it; that / αυτό; είναι',
  by: 'would (conditional) / θα (υποθετικό)',
  co: 'what / τι',
  kto: 'who / ποιος',
  // po polsku = in Polish
  polsku: '(po polsku) in Polish / (στα) πολωνικά',
  grecku: '(po grecku) in Greek / (στα) ελληνικά',
  angielsku: '(po angielsku) in English / (στα) αγγλικά',
  // irregular forms
  lat: 'years (after 5+, gen. of rok) / χρόνια',
  lata: 'years (after 2–4) / χρόνια',
  ludzi: 'people (genitive) / ανθρώπων',
  ludziom: 'to people / στους ανθρώπους',
  przyjaciół: 'friends (genitive) / φίλων',
  dzieci: 'children / παιδιά',
  nim: 'him (after a preposition) / αυτόν',
  swoim: 'his / her / my own / δικό του',
  swoją: 'his / her / my own (f) / δική του',
  okazało: '(okazało się) it turned out / αποδείχτηκε',
  // clock times: o siódmej = at seven
  pierwszej: '(at) one o\'clock; first / (στη) μία',
  drugiej: '(at) two / (στις) δύο',
  trzeciej: '(at) three / (στις) τρεις',
  czwartej: '(at) four / (στις) τέσσερις',
  piątej: '(at) five / (στις) πέντε',
  szóstej: '(at) six / (στις) έξι',
  siódmej: '(at) seven / (στις) επτά',
  ósmej: '(at) eight / (στις) οκτώ',
  dziewiątej: '(at) nine / (στις) εννιά',
  dziesiątej: '(at) ten / (στις) δέκα',
  jedenastej: '(at) eleven / (στις) έντεκα',
  dwunastej: '(at) twelve / (στις) δώδεκα',
  // places in the stories
  kraków: 'Kraków / Κρακοβία',
  krakowie: 'in Kraków / στην Κρακοβία',
  krakowa: 'to / of Kraków / (στην) Κρακοβία',
  warszawa: 'Warsaw / Βαρσοβία',
  warszawie: 'in Warsaw / στη Βαρσοβία',
  gdańsk: 'Gdańsk / Γκντανσκ',
  gdańska: 'to / of Gdańsk / (στο) Γκντανσκ',
  gdańsku: 'in Gdańsk / στο Γκντανσκ',
  atenach: 'in Athens / στην Αθήνα',
  salonik: 'from Thessaloniki / από τη Θεσσαλονίκη',
  krety: 'from / of Crete / (της) Κρήτης',
  // names in the stories
  nikos: 'Nikos (name) / Νίκος',
  nikosa: 'Nikos (object) / τον Νίκο',
  nikosowi: 'to Nikos / στον Νίκο',
  ola: 'Ola (name, short for Aleksandra) / Όλα',
  oli: "Ola's / της Όλας",
  zosia: 'Zosia (name, short for Zofia) / Ζόσια',
  tomek: 'Tomek (name, short for Tomasz) / Τόμεκ',
  tomka: "Tomek's / του Τόμεκ",
  tomkiem: 'with Tomek / με τον Τόμεκ',
  eleni: 'Eleni (name) / Ελένη',
  maria: 'Maria (name) / Μαρία',
  basia: 'Basia (name, short for Barbara) / Μπάσια',
  kasia: 'Kasia (name, short for Katarzyna) / Κάσια',
};

const PRAISE = ['Brawo!', 'Świetnie!', 'Super!', 'Doskonale!', 'Bardzo dobrze!', 'Dokładnie!', 'Rewelacja!', 'Wspaniale!'];

const TIPS = [
  {
    en: 'Say every answer out loud. Speaking a word, not just reading it, makes it more memorable (the production effect).',
    el: 'Λέγε κάθε απάντηση φωναχτά. Μια λέξη που την προφέρεις τη θυμάσαι καλύτερα από μια που μόνο τη διαβάζεις (φαινόμενο παραγωγής).',
  },
  {
    en: 'Add the Polish keyboard on your phone (Settings → Keyboards) to type ą, ę, ł, ś, ż easily. Typing without them still counts, but you\'ll be reminded.',
    el: 'Πρόσθεσε το πολωνικό πληκτρολόγιο στο κινητό σου για να γράφεις εύκολα ą, ę, ł, ś, ż.',
  },
  {
    en: 'Struggling to remember is not failure: effortful recall is exactly what strengthens memory.',
    el: 'Η δυσκολία να θυμηθείς δεν είναι αποτυχία: η προσπάθεια είναι ακριβώς αυτό που δυναμώνει τη μνήμη.',
  },
  {
    en: 'Ten minutes every day beats an hour once a week. Spacing is the single strongest memory effect known.',
    el: 'Δέκα λεπτά κάθε μέρα είναι καλύτερα από μία ώρα μία φορά την εβδομάδα.',
  },
  {
    en: 'Sleep consolidates what you learned. A short session in the evening is a great habit.',
    el: 'Ο ύπνος σταθεροποιεί ό,τι έμαθες. Μια σύντομη συνεδρία το βράδυ είναι εξαιρετική συνήθεια.',
  },
  {
    en: 'Learn nouns with ten / ta / to: "ta kawa", not just "kawa". Polish has three genders like Greek, but they don\'t always match (coffee is feminine!).',
    el: 'Μάθαινε τα ουσιαστικά με ten / ta / to: «ta kawa», όχι σκέτο «kawa». Τα γένη δεν ταιριάζουν πάντα με τα ελληνικά (ο καφές είναι θηλυκός!).',
  },
  {
    en: 'Your Greek sense of aspect is a superpower in Polish: θα γράφω = będę pisać, θα γράψω = napiszę. English speakers find this very hard.',
    el: 'Η αίσθηση του ποιού ενέργειας από τα ελληνικά είναι υπερδύναμη στα πολωνικά: θα γράφω = będę pisać, θα γράψω = napiszę.',
  },
  {
    en: 'Polish drops the pronoun and has cases, like Greek. Trust your instinct: "mieszkam" = μένω, and the accusative works much like yours.',
    el: 'Τα πολωνικά παραλείπουν την αντωνυμία και έχουν πτώσεις, όπως τα ελληνικά. Εμπιστέψου το ένστικτό σου.',
  },
  {
    en: '"Podoba mi się" works exactly like "μου αρέσει": the thing you like is the subject. Podobają mi się wyspy = Μου αρέσουν τα νησιά.',
    el: 'Το «podoba mi się» λειτουργεί ακριβώς όπως το «μου αρέσει»: Podobają mi się wyspy = Μου αρέσουν τα νησιά.',
  },
  {
    en: 'You already know hundreds of Polish words, borrowed from Greek: telefon, problem, muzyka, historia, demokracja, gramatyka… Look for the roots.',
    el: 'Ξέρεις ήδη εκατοντάδες πολωνικές λέξεις ελληνικής προέλευσης: telefon, problem, muzyka, historia, demokracja…',
  },
  {
    en: 'Careful with "nie": it means no, and it sounds like Greek ναι (yes)! Polish "yes" is "tak".',
    el: 'Προσοχή στο «nie»: σημαίνει όχι, και ακούγεται σαν το ελληνικό ναι! Το πολωνικό «ναι» είναι «tak».',
  },
  {
    en: 'Habits take about two months to become automatic (Lally et al., 2010). Tie your session to something you do daily, like morning coffee.',
    el: 'Μια συνήθεια γίνεται αυτόματη σε περίπου δύο μήνες (Lally κ.ά., 2010). Δέσε τη μελέτη με κάτι καθημερινό, όπως τον πρωινό καφέ.',
  },
  {
    en: 'Listen to Polish you mostly understand: short stories, slow podcasts, songs you like. Easy input is the fuel of acquisition.',
    el: 'Άκου πολωνικά που καταλαβαίνεις σε μεγάλο βαθμό: σύντομες ιστορίες, αργά podcast, τραγούδια που σου αρέσουν.',
  },
];

// Interface text that names the language. English only: the interface has no Greek.
const UI = {
  en: {
    'home.coverage': 'of everyday Polish',
    'ob.intro': 'A short-session, science-based Polish course built for someone who speaks Greek and English.',
    'ob.how3': '🇬🇷 It builds on what you know: words Polish shares with Greek and English, Greek grammar parallels (cases, aspect, three genders), and false friends.',
    'ob.how4': '👂 Listening and pronunciation from day one, explained with the sounds of Greek and English.',
    'ob.known': 'Already know some Polish? Take the test, or tick the words you know one by one in the Course tab.',
    'ob.start': "Zaczynamy! (Let's go)",
    's.chooseFr': 'How do you say it in Polish?',
    's.typeFr': 'Type it in Polish',
    's.withArticle': 'with ten / ta / to',
    's.gender': 'ten, ta or to?',
    's.translate': 'Translate into Polish',
    's.done': 'Brawo!',
    'c.search': 'Search in Polish, English or Greek…',
    'c.grammarIntro': 'Short lessons that compare Polish with Greek and English. Practising a lesson adds its exercises to your reviews.',
    'p.soundsSub': 'The sounds of Polish (sz, ś, ł, ą…) — explained through Greek and English.',
    'p.numbersSub': 'Train your ear for Polish numbers (dziewięćdziesiąt dziewięć!).',
    'snd.noVoice': 'No Polish voice found on this device. iPhone/Mac: Settings → Accessibility → Spoken Content → Voices → Polish. Android: install Polish text-to-speech. Chrome on a computer usually has one built in.',
    'st.coverage': 'of everyday Polish',
    'set.voice': 'Polish voice',
    'set.voices': '{n} Polish voices on this device',
    'set.voiceTip': 'Sounds robotic? Download a natural Polish voice, then reopen the app. iPhone: Settings → Accessibility → Spoken Content → Voices → Polish (Zosia, Enhanced). Mac: System Settings → Accessibility → Spoken Content → System voice → Manage Voices. Android: Settings → Text-to-speech → Google → install Polish.',
  },
};

// The "Why this works" page: the same research, with Polish and Greek examples.
const SCIENCE = {
  '✍️': {
    en: 'Pulling an answer out of memory strengthens it far more than rereading it. In a classic study, students who were tested on foreign-language words remembered about 80% a week later; those who kept restudying remembered about 35%. That is why almost everything here asks you to produce the answer — and typing Polish (production) is used more and more as a word gets stronger.',
  },
  '📊': {
    en: 'A small number of words does most of the work: roughly the 1000 most frequent word families cover about 80% of everyday speech. The course starts with those and with ready-made phrases ("poproszę", "nie ma", "podoba mi się"), which make you sound fluent early.',
  },
  '👂': {
    en: 'Adults can learn to hear new sound contrasts (like Polish kasa / kasza / Kasia, or my / mi) with short identification drills using many words and many voices. This improves not only listening but also pronunciation. The pronunciation drills do exactly that, and the explanations use sounds you already have (c = τσ, ch = χ, w = β, j = γι).',
  },
  '🗣️': {
    en: 'Words you say aloud are remembered better than words you only read (the production effect). Speaking exercises and shadowing (repeating sentences right after a native voice) also train the mouth for sz, cz, ś and the Polish rhythm.',
  },
};

function science(base) {
  return base.map((s) => {
    if (s.icon === '🇵🇱') {
      return {
        ...s,
        icon: '🇬🇷',
        title: { en: 'Building on Greek and English' },
        body: {
          en: 'Words that look alike across languages (cognates) are learned faster and forgotten more slowly — but learners often don’t notice them unless they are pointed out. Polish borrowed many words from Greek (telefon, muzyka, gramatyka, demokracja, apteka), and the notes point them out, together with false friends (Polish "nie" means no!) and grammar that works like Greek: three genders, cases, dropped pronouns, double negation, "podoba mi się" like "μου αρέσει", "się" like -ομαι, and verbal aspect (będę pisać = θα γράφω, napiszę = θα γράψω).',
        },
      };
    }
    const body = SCIENCE[s.icon];
    if (!body) return s;
    const out = { ...s, body };
    if (s.icon === '📊') out.refs = s.refs.filter((r) => !r.includes('Frequency Dictionary of French'));
    return out;
  });
}

export default {
  id: 'pl',
  lang: 'pl',
  bcp47: 'pl-PL',
  voiceRe: /^pl([-_]|$)/i,
  flag: '🇵🇱',
  native: 'Polski',
  app: 'Krok po kroku',
  manifest: 'manifest-pl.webmanifest',
  mascot: '🥟',
  greet: { day: 'Dzień dobry!', evening: 'Dobry wieczór!' },
  welcome: 'Witaj!',
  voiceTest: 'Cześć! Mam na imię Zosia. Miło mi!',
  rateTest: 'Czy to dobra prędkość?',
  touchIcon: 'icons/pl-180.png',
  numbersTeaser: 'dziewięćdziesiąt dziewięć…',
  accents: ['ą', 'ć', 'ę', 'ł', 'ń', 'ó', 'ś', 'ź', 'ż'],
  storageKey: 'petit-a-petit.pl.v1',
  uiLangs: ['en'],
  transLangs: ['pl', 'en', 'both'],
  // The learner's own language, shown in the "pl" translation slot.
  nativeName: 'Ελληνικά',
  nativeFlag: '🇬🇷',
  pluralTag: 'pl.',
  defaults: {},

  // Polish has no articles. Gender is practised with "ten / ta / to" (this) instead.
  articles: {
    re: /^(?!)/,
    gender: { ten: 'm', ta: 'f', to: 'n' },
    swap: () => null,
    demo: { m: 'ten', f: 'ta', n: 'to' },
  },
  elision: null,
  baseForms: (w) => {
    const out = [];
    for (const [re, end] of LEMMA_RULES) if (re.test(w) && w.length > 2) out.push(w.replace(re, end));
    return out;
  },

  glossary: GLOSSARY,
  vocab: { UNITS: [...UNITS, ...B2.UNITS, ...C1.UNITS], FIELDS },
  LESSONS,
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
