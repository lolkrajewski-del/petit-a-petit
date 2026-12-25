// The most useful Greek verbs, with the forms needed to build ten tenses (A1–B2).
//
// Greek verbs have two stems, like Polish aspect: the imperfective (γράφω = piszę) and
// the perfective (γράψω = napiszę). The perfective stem is used after θα and να, and in
// the aorist. Everything else is derived:
//   class A  (-ω, γράφω)          present from the dictionary form
//   class B1 (-άω, μιλάω)         μιλάω, μιλάς, μιλάει, μιλάμε, μιλάτε, μιλούν
//   class B2 (-ώ, μπορώ)          μπορώ, μπορείς, μπορεί, μπορούμε, μπορείτε, μπορούν
//   class P  (-ομαι, έρχομαι)     verbs with passive endings
//   class PA (-άμαι, θυμάμαι)     θυμάμαι, θυμάσαι, θυμάται, θυμόμαστε, θυμάστε, θυμούνται
// Past tenses of class A put the stress on the third syllable from the end; when a form
// is too short for that, it gets the prefix έ- (έγραψα but γράψαμε). That is the rule
// `past()` applies.
//
// Fields: id (Latin letters, used in links) · inf (dictionary form) · cls · pf: the
// perfective stem, accented (γράψ → θα γράψω); pfP: a perfective with stressed endings
// (θυμηθ → θα θυμηθώ; π → θα πω) · aor: the aorist stem without stress (γραψ → έγραψα), or
// with its stress when it never moves (είπ → είπα, είπαμε) · imp: the imperfect stem when
// it differs from the present one · aug: the past prefix when it is not έ- (ήθελα) ·
// lists of six forms where nothing regular works · tenses: only these (είμαι, έχω and
// ξέρω have no perfective forms).

export const PERSONS = ['εγώ', 'εσύ', 'αυτός / αυτή / αυτό', 'εμείς', 'εσείς', 'αυτοί / αυτές / αυτά'];

export const TENSES = [
  { id: 'pres', level: 'A1', en: 'Present (ενεστώτας)', pl: 'Teraźniejszy (ενεστώτας)' },
  { id: 'fut', level: 'A1', en: 'Future, one-off (θα γράψω)', pl: 'Przyszły dokonany (θα γράψω = napiszę)' },
  { id: 'aor', level: 'A2', en: 'Simple past (αόριστος)', pl: 'Przeszły dokonany (αόριστος = napisałam)' },
  { id: 'imp', level: 'A2', en: 'Past, ongoing (παρατατικός)', pl: 'Przeszły niedokonany (παρατατικός = pisałam)' },
  { id: 'cfut', level: 'A2', en: 'Future, ongoing (θα γράφω)', pl: 'Przyszły niedokonany (θα γράφω = będę pisać)' },
  { id: 'perf', level: 'B1', en: 'Present perfect (έχω γράψει)', pl: 'Czas „mam napisane” (έχω γράψει)' },
  { id: 'pqp', level: 'B1', en: 'Past perfect (είχα γράψει)', pl: 'Zaprzeszły (είχα γράψει)' },
  { id: 'cond', level: 'B1', en: 'Conditional (θα έγραφα)', pl: 'Tryb przypuszczający (θα έγραφα = pisałabym)' },
  { id: 'pqcond', level: 'B2', en: 'Past conditional (θα είχα γράψει)', pl: 'Przypuszczający przeszły (θα είχα γράψει = byłabym napisała)' },
  { id: 'fperf', level: 'B2', en: 'Future perfect (θα έχω γράψει)', pl: 'Przyszły uprzedni (θα έχω γράψει = będę miała napisane)' },
];

// ---- Stress ----
const ACC = { α: 'ά', ε: 'έ', η: 'ή', ι: 'ί', ο: 'ό', υ: 'ύ', ω: 'ώ' };
const DIGRAPHS = new Set(['αι', 'ει', 'οι', 'ου', 'υι', 'αυ', 'ευ']);
const bare = (w) => w.normalize('NFD').replace(/́/g, '').normalize('NFC');

/** Positions of the vowel letters that carry the stress, one per syllable. */
function nuclei(w) {
  const out = [];
  for (let i = 0; i < w.length; i++) {
    if (!ACC[w[i]]) continue;
    if (DIGRAPHS.has(w[i] + (w[i + 1] ?? ''))) {
      out.push(i + 1);
      i++;
    } else out.push(i);
  }
  return out;
}

const stressAt = (w, i) => w.slice(0, i) + ACC[w[i]] + w.slice(i + 1);

/** Stress on the third syllable from the end, adding the past prefix if the word is too short. */
function past(w, aug = 'ε') {
  const n = nuclei(w);
  return n.length >= 3 ? stressAt(w, n[n.length - 3]) : ACC[aug] + w;
}

/** Words of one syllable are written without an accent (θα πω, θα πει). */
const mono = (w) => (nuclei(bare(w)).length === 1 ? bare(w) : w);

// ---- Endings ----
const END = {
  A: ['ω', 'εις', 'ει', 'ουμε', 'ετε', 'ουν'],
  B1: ['άω', 'άς', 'άει', 'άμε', 'άτε', 'ούν'],
  B2: ['ώ', 'είς', 'εί', 'ούμε', 'είτε', 'ούν'],
  PA: ['άμαι', 'άσαι', 'άται', 'όμαστε', 'άστε', 'ούνται'],
};
const P_PRES = ['ομαι', 'εσαι', 'εται', 'όμαστε', 'εστε', 'ονται'];
const PAST = ['α', 'ες', 'ε', 'αμε', 'ατε', 'αν'];
const B_IMP = ['ούσα', 'ούσες', 'ούσε', 'ούσαμε', 'ούσατε', 'ούσαν'];
const P_IMP = ['όμουν', 'όσουν', 'όταν', 'όμασταν', 'όσασταν', 'ονταν'];
const ECHO = ['έχω', 'έχεις', 'έχει', 'έχουμε', 'έχετε', 'έχουν'];
const EICHA = ['είχα', 'είχες', 'είχε', 'είχαμε', 'είχατε', 'είχαν'];

const STEM_END = { A: 'ω', B1: 'άω', B2: 'ώ', P: 'ομαι', PA: 'άμαι' };

function v(id, inf, cls, en, pl, extra = {}) {
  const stem = inf.slice(0, -STEM_END[cls].length);
  const pres =
    cls === 'P' ? P_PRES.map((e, p) => (p === 3 ? bare(stem) + e : past(bare(stem) + e))) : END[cls].map((e) => (cls === 'A' ? stem : bare(stem)) + e);
  return { id, inf, cls, en, pl, pres, aux: extra.tenses ? undefined : 'έχω', ...extra, stem: bare(stem) };
}

export const VERBS = [
  // The three verbs without a perfective
  v('eimai', 'είμαι', 'P', 'to be', 'być', {
    pres: ['είμαι', 'είσαι', 'είναι', 'είμαστε', 'είστε', 'είναι'],
    impList: ['ήμουν', 'ήσουν', 'ήταν', 'ήμασταν', 'ήσασταν', 'ήταν'],
    tenses: ['pres', 'imp', 'cfut', 'cond'],
  }),
  v('echo', 'έχω', 'A', 'to have', 'mieć', { impList: EICHA, tenses: ['pres', 'imp', 'cfut', 'cond'] }),
  v('xero', 'ξέρω', 'A', 'to know (facts, how to)', 'wiedzieć; umieć', { aug: 'η', tenses: ['pres', 'imp', 'cfut', 'cond'] }),
  // Very irregular, very frequent
  v('kano', 'κάνω', 'A', 'to do; to make', 'robić', { pf: 'κάν', aor: 'καν' }),
  v('thelo', 'θέλω', 'A', 'to want', 'chcieć', { pf: 'θελήσ', aor: 'θελησ', aug: 'η' }),
  v('boro', 'μπορώ', 'B2', 'can; to be able', 'móc', { pf: 'μπορέσ', aor: 'μπορεσ' }),
  v('pao', 'πάω', 'A', 'to go', 'iść; jechać', {
    pres: ['πάω', 'πας', 'πάει', 'πάμε', 'πάτε', 'πάνε'],
    pfList: ['πάω', 'πας', 'πάει', 'πάμε', 'πάτε', 'πάνε'],
    aor: 'πήγ',
    imp: 'πηγαιν',
  }),
  v('erchomai', 'έρχομαι', 'P', 'to come', 'przychodzić; przyjeżdżać', { pf: 'έρθ', aor: 'ήρθ' }),
  v('leo', 'λέω', 'A', 'to say; to tell', 'mówić; powiedzieć', { pres: ['λέω', 'λες', 'λέει', 'λέμε', 'λέτε', 'λένε'], pfP: 'π', aor: 'είπ', imp: 'λεγ' }),
  v('vlepo', 'βλέπω', 'A', 'to see', 'widzieć', { pfP: 'δ', aor: 'είδ' }),
  v('troo', 'τρώω', 'A', 'to eat', 'jeść', {
    pres: ['τρώω', 'τρως', 'τρώει', 'τρώμε', 'τρώτε', 'τρώνε'],
    pfList: ['φάω', 'φας', 'φάει', 'φάμε', 'φάτε', 'φάνε'],
    aor: 'φαγ',
    imp: 'τρωγ',
  }),
  v('pino', 'πίνω', 'A', 'to drink', 'pić', { pfList: ['πιω', 'πιεις', 'πιει', 'πιούμε', 'πιείτε', 'πιουν'], aor: 'ήπι' }),
  v('akouo', 'ακούω', 'A', 'to hear; to listen', 'słyszeć; słuchać', {
    pres: ['ακούω', 'ακούς', 'ακούει', 'ακούμε', 'ακούτε', 'ακούνε'],
    pf: 'ακούσ',
    aor: 'ακουσ',
    imp: 'ακουγ',
  }),
  v('dino', 'δίνω', 'A', 'to give', 'dawać', { pf: 'δώσ', aor: 'δωσ' }),
  v('pairno', 'παίρνω', 'A', 'to take; to get', 'brać; dostawać', { pf: 'πάρ', aor: 'πήρ' }),
  v('vrisko', 'βρίσκω', 'A', 'to find', 'znajdować', { pfP: 'βρ', aor: 'βρήκ' }),
  v('baino', 'μπαίνω', 'A', 'to go in', 'wchodzić', { pfP: 'μπ', aor: 'μπήκ' }),
  v('vgaino', 'βγαίνω', 'A', 'to go out', 'wychodzić', { pfP: 'βγ', aor: 'βγήκ' }),
  // Class B
  v('milao', 'μιλάω', 'B1', 'to speak; to talk', 'mówić; rozmawiać', { pf: 'μιλήσ', aor: 'μιλησ' }),
  v('agapao', 'αγαπάω', 'B1', 'to love', 'kochać', { pf: 'αγαπήσ', aor: 'αγαπησ' }),
  v('rotao', 'ρωτάω', 'B1', 'to ask', 'pytać', { pf: 'ρωτήσ', aor: 'ρωτησ' }),
  v('apantao', 'απαντάω', 'B1', 'to answer', 'odpowiadać', { pf: 'απαντήσ', aor: 'απαντησ' }),
  v('xechnao', 'ξεχνάω', 'B1', 'to forget', 'zapominać', { pf: 'ξεχάσ', aor: 'ξεχασ' }),
  v('perpatao', 'περπατάω', 'B1', 'to walk', 'chodzić (pieszo)', { pf: 'περπατήσ', aor: 'περπατησ' }),
  v('voithao', 'βοηθάω', 'B1', 'to help', 'pomagać', { pf: 'βοηθήσ', aor: 'βοηθησ' }),
  v('poulao', 'πουλάω', 'B1', 'to sell', 'sprzedawać', { pf: 'πουλήσ', aor: 'πουλησ' }),
  v('xypnao', 'ξυπνάω', 'B1', 'to wake up', 'budzić się', { pf: 'ξυπνήσ', aor: 'ξυπνησ' }),
  v('zo', 'ζω', 'B2', 'to live', 'żyć; mieszkać', { pres: ['ζω', 'ζεις', 'ζει', 'ζούμε', 'ζείτε', 'ζουν'], pf: 'ζήσ', aor: 'ζησ' }),
  v('tilefono', 'τηλεφωνώ', 'B2', 'to phone', 'dzwonić', { pf: 'τηλεφωνήσ', aor: 'τηλεφωνησ' }),
  v('odigo', 'οδηγώ', 'B2', 'to drive', 'prowadzić (samochód)', { pf: 'οδηγήσ', aor: 'οδηγησ' }),
  // Class A, regular
  v('grafo', 'γράφω', 'A', 'to write', 'pisać', { pf: 'γράψ', aor: 'γραψ' }),
  v('diavazo', 'διαβάζω', 'A', 'to read; to study', 'czytać; uczyć się', { pf: 'διαβάσ', aor: 'διαβασ' }),
  v('doulevo', 'δουλεύω', 'A', 'to work', 'pracować', { pf: 'δουλέψ', aor: 'δουλεψ' }),
  v('meno', 'μένω', 'A', 'to stay; to live (somewhere)', 'zostawać; mieszkać', { pf: 'μείν', aor: 'μειν' }),
  v('katalavaino', 'καταλαβαίνω', 'A', 'to understand', 'rozumieć', { pf: 'καταλάβ', aor: 'καταλαβ' }),
  v('mathaino', 'μαθαίνω', 'A', 'to learn', 'uczyć się; dowiadywać się', { pf: 'μάθ', aor: 'μαθ' }),
  v('agorazo', 'αγοράζω', 'A', 'to buy', 'kupować', { pf: 'αγοράσ', aor: 'αγορασ' }),
  v('plirono', 'πληρώνω', 'A', 'to pay', 'płacić', { pf: 'πληρώσ', aor: 'πληρωσ' }),
  v('ferno', 'φέρνω', 'A', 'to bring', 'przynosić', { pf: 'φέρ', aor: 'φερ' }),
  v('vazo', 'βάζω', 'A', 'to put', 'kłaść; wkładać', { pf: 'βάλ', aor: 'βαλ' }),
  v('fevgo', 'φεύγω', 'A', 'to leave', 'wyjeżdżać; wychodzić', { pf: 'φύγ', aor: 'φυγ' }),
  v('anoigo', 'ανοίγω', 'A', 'to open', 'otwierać', { pf: 'ανοίξ', aor: 'ανοιξ' }),
  v('kleino', 'κλείνω', 'A', 'to close', 'zamykać', { pf: 'κλείσ', aor: 'κλεισ' }),
  v('perimeno', 'περιμένω', 'A', 'to wait', 'czekać', { pf: 'περιμέν', aor: 'περιμεν' }),
  v('psachno', 'ψάχνω', 'A', 'to look for', 'szukać', { pf: 'ψάξ', aor: 'ψαξ' }),
  v('taxidevo', 'ταξιδεύω', 'A', 'to travel', 'podróżować', { pf: 'ταξιδέψ', aor: 'ταξιδεψ' }),
  v('archizo', 'αρχίζω', 'A', 'to begin', 'zaczynać', { pf: 'αρχίσ', aor: 'αρχισ' }),
  v('teleiono', 'τελειώνω', 'A', 'to finish', 'kończyć', { pf: 'τελειώσ', aor: 'τελειωσ' }),
  v('ftano', 'φτάνω', 'A', 'to arrive; to be enough', 'przyjeżdżać; wystarczać', { pf: 'φτάσ', aor: 'φτασ' }),
  v('nomizo', 'νομίζω', 'A', 'to think (believe)', 'sądzić; myśleć', { pf: 'νομίσ', aor: 'νομισ' }),
  v('chano', 'χάνω', 'A', 'to lose; to miss', 'gubić; tracić', { pf: 'χάσ', aor: 'χασ' }),
  v('paizo', 'παίζω', 'A', 'to play', 'grać; bawić się', { pf: 'παίξ', aor: 'παιξ' }),
  v('afino', 'αφήνω', 'A', 'to leave (behind); to let', 'zostawiać; pozwalać', { pf: 'αφήσ', aor: 'αφησ' }),
  v('mageirevo', 'μαγειρεύω', 'A', 'to cook', 'gotować', { pf: 'μαγειρέψ', aor: 'μαγειρεψ' }),
  // Passive endings
  v('thymamai', 'θυμάμαι', 'PA', 'to remember', 'pamiętać', { pfP: 'θυμηθ', aor: 'θυμηθηκ' }),
  v('koimamai', 'κοιμάμαι', 'PA', 'to sleep', 'spać', { pfP: 'κοιμηθ', aor: 'κοιμηθηκ' }),
  v('skeftomai', 'σκέφτομαι', 'P', 'to think', 'myśleć', { pfP: 'σκεφτ', aor: 'σκεφτηκ' }),
  v('ginomai', 'γίνομαι', 'P', 'to become; to happen', 'stawać się; dziać się', { pf: 'γίν', aor: 'γιν' }),
  v('kathomai', 'κάθομαι', 'P', 'to sit', 'siedzieć; siadać', { pf: 'καθίσ', aor: 'καθισ' }),
  v('chreiazomai', 'χρειάζομαι', 'P', 'to need', 'potrzebować', { pfP: 'χρειαστ', aor: 'χρειαστηκ' }),
];

/** One-off forms after θα / να: γράψω, θυμηθώ, πω. */
function perfective(verb, p) {
  if (verb.pfList) return verb.pfList[p];
  if (verb.pfP) return mono(verb.pfP + END.B2[p]);
  return verb.pf + END.A[p];
}

function aorist(verb, p) {
  if (verb.aorList) return verb.aorList[p];
  const fixed = verb.aor !== bare(verb.aor);
  return fixed ? verb.aor + PAST[p] : past(verb.aor + PAST[p], verb.aug);
}

function imperfect(verb, p) {
  if (verb.impList) return verb.impList[p];
  switch (verb.cls) {
    case 'B1':
    case 'B2':
      return verb.stem + B_IMP[p];
    case 'P':
      return p === 5 ? past(verb.stem + P_IMP[p]) : verb.stem + P_IMP[p];
    case 'PA':
      return verb.stem + (p === 5 ? 'όνταν' : P_IMP[p]);
    default:
      return past((verb.imp ?? verb.stem) + PAST[p], verb.aug);
  }
}

/** The form after έχω / είχα: the "he/she" form of the perfective (γράψει, πει, έρθει). */
const participle = (verb) => perfective(verb, 2);

export function conjugate(verb, tense, p) {
  switch (tense) {
    case 'pres':
      return verb.pres[p];
    case 'fut':
      return `θα ${perfective(verb, p)}`;
    case 'cfut':
      return `θα ${verb.pres[p]}`;
    case 'aor':
      return aorist(verb, p);
    case 'imp':
      return imperfect(verb, p);
    case 'perf':
      return `${ECHO[p]} ${participle(verb)}`;
    case 'pqp':
      return `${EICHA[p]} ${participle(verb)}`;
    case 'fperf':
      return `θα ${ECHO[p]} ${participle(verb)}`;
    case 'pqcond':
      return `θα ${EICHA[p]} ${participle(verb)}`;
    case 'cond':
      return `θα ${imperfect(verb, p)}`;
    default:
      throw new Error(`Unknown tense ${tense}`);
  }
}

const SUBJECTS = [['εγώ'], ['εσύ'], ['αυτός', 'αυτή', 'αυτό'], ['εμείς'], ['εσείς'], ['αυτοί', 'αυτές', 'αυτά']];

/** Spoken variants that are just as right: γράφουνε, μιλώ, μιλά, μιλάνε. */
function variants(verb, tense, form, p) {
  const out = [form];
  if (p === 5 && tense !== 'imp' && tense !== 'cond' && /ουν$|ούν$/.test(form)) out.push(`${form}ε`);
  if ((tense === 'pres' || tense === 'cfut') && verb.cls === 'B1') {
    const pre = tense === 'cfut' ? 'θα ' : '';
    if (p === 0) out.push(`${pre}${verb.stem}ώ`);
    if (p === 2) out.push(`${pre}${verb.stem}ά`);
    if (p === 5) out.push(`${pre}${verb.stem}άνε`);
  }
  if (tense === 'imp' || tense === 'cond') {
    if (/ουν$/.test(form)) out.push(`${form}α`); // ήμουνα, ερχόμουνα
  }
  return out;
}

/**
 * One conjugation exercise: what to show, which answers count (with or without a
 * pronoun, since Greek usually drops it, like Polish) and what to say aloud.
 */
export function conj(verb, tense, p) {
  const form = conjugate(verb, tense, p);
  const pro = SUBJECTS[p];
  const forms = variants(verb, tense, form, p);
  const accept = [...forms, ...forms.flatMap((f) => pro.map((x) => `${x} ${f}`))];
  const full = `${pro[0]} ${form}`;
  return { form, full, accept: [...new Set(accept)], say: full };
}
