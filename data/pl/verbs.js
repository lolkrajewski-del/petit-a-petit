// The most useful Polish verbs, as aspect pairs (robić / zrobić), with the forms needed to
// build seven tenses (A1–B2).
//
// Polish present tenses are regular once you know three forms: ja, ty and oni
// (robię, robisz, robią). The rest follows: on = ty without -sz (robi), my = on + -my,
// wy = on + -cie. The past tense is built from three forms too: on, ona and oni
// (robił, robiła, robili), because it shows the speaker's gender.
//
// Fields: id (Latin letters, used in links) · inf (imperfective infinitive) · en · pl (the
// Greek meaning: the learner's-language slot) · pres: 'ja ty oni' · past: [on, ona, oni] ·
// pfx: the prefix that makes the perfective (z + robić = zrobić), or pf: { inf, pres, past }
// for a perfective with its own stem · refl: the verb takes "się" · tenses: only these
// (verbs with no perfective partner skip the perfective tenses).

export const PERSONS = ['ja', 'ty', 'on / ona / ono', 'my', 'wy', 'oni / one'];

export const TENSES = [
  { id: 'pres', level: 'A1', en: 'Present (robię)', pl: 'Ενεστώτας (robię)', el: 'Ενεστώτας (robię)' },
  { id: 'past', level: 'A2', en: 'Past, ongoing (robiłem / robiłam)', pl: 'Παρατατικός (robiłem / robiłam)', el: 'Παρατατικός (robiłem / robiłam)' },
  { id: 'pfut', level: 'A2', en: 'Future, one-off (zrobię)', pl: 'Στιγμιαίος μέλλοντας (zrobię = θα κάνω)', el: 'Στιγμιαίος μέλλοντας (zrobię = θα κάνω)' },
  { id: 'ppast', level: 'A2', en: 'Past, completed (zrobiłem / zrobiłam)', pl: 'Αόριστος (zrobiłem = έκανα)', el: 'Αόριστος (zrobiłem = έκανα)' },
  { id: 'fut', level: 'A2', en: 'Future, ongoing (będę robić)', pl: 'Εξακολουθητικός μέλλοντας (będę robić = θα κάνω)', el: 'Εξακολουθητικός μέλλοντας (będę robić = θα κάνω)' },
  { id: 'cond', level: 'B1', en: 'Conditional (robiłbym / robiłabym)', pl: 'Υποθετική (robiłbym = θα έκανα)', el: 'Υποθετική (robiłbym = θα έκανα)' },
  { id: 'pcond', level: 'B2', en: 'Conditional, one-off (zrobiłbym / zrobiłabym)', pl: 'Στιγμιαία υποθετική (zrobiłbym = θα έκανα, μία φορά)', el: 'Στιγμιαία υποθετική (zrobiłbym = θα έκανα, μία φορά)' },
];

const IMPF_ONLY = ['pres', 'past', 'fut', 'cond'];

function v(id, inf, en, pl, pres, past, extra = {}) {
  return { id, inf, en, pl, presSpec: pres, pastSpec: past, ...extra };
}

export const VERBS = [
  // Without a perfective partner
  v('byc', 'być', 'to be', 'είμαι', ['jestem', 'jesteś', 'jest', 'jesteśmy', 'jesteście', 'są'], ['był', 'była', 'byli'], { tenses: IMPF_ONLY }),
  v('miec', 'mieć', 'to have', 'έχω', 'mam masz mają', ['miał', 'miała', 'mieli'], { tenses: IMPF_ONLY }),
  v('chciec', 'chcieć', 'to want', 'θέλω', 'chcę chcesz chcą', ['chciał', 'chciała', 'chcieli'], { tenses: IMPF_ONLY }),
  v('moc', 'móc', 'can; to be able', 'μπορώ', 'mogę możesz mogą', ['mógł', 'mogła', 'mogli'], { tenses: IMPF_ONLY }),
  v('musiec', 'musieć', 'must; to have to', 'πρέπει', 'muszę musisz muszą', ['musiał', 'musiała', 'musieli'], { tenses: IMPF_ONLY }),
  v('wiedziec', 'wiedzieć', 'to know (a fact)', 'ξέρω', 'wiem wiesz wiedzą', ['wiedział', 'wiedziała', 'wiedzieli'], { tenses: IMPF_ONLY }),
  v('umiec', 'umieć', 'to know how to', 'ξέρω (να κάνω κάτι)', 'umiem umiesz umieją', ['umiał', 'umiała', 'umieli'], { tenses: IMPF_ONLY }),
  v('mieszkac', 'mieszkać', 'to live (somewhere)', 'μένω', 'mieszkam mieszkasz mieszkają', ['mieszkał', 'mieszkała', 'mieszkali'], { tenses: IMPF_ONLY }),
  v('pracowac', 'pracować', 'to work', 'δουλεύω', 'pracuję pracujesz pracują', ['pracował', 'pracowała', 'pracowali'], { tenses: IMPF_ONLY }),
  v('spac', 'spać', 'to sleep', 'κοιμάμαι', 'śpię śpisz śpią', ['spał', 'spała', 'spali'], { tenses: IMPF_ONLY }),
  v('siedziec', 'siedzieć', 'to sit (be sitting)', 'κάθομαι', 'siedzę siedzisz siedzą', ['siedział', 'siedziała', 'siedzieli'], { tenses: IMPF_ONLY }),
  v('szukac', 'szukać', 'to look for', 'ψάχνω', 'szukam szukasz szukają', ['szukał', 'szukała', 'szukali'], { tenses: IMPF_ONLY }),
  v('wolec', 'woleć', 'to prefer', 'προτιμώ', 'wolę wolisz wolą', ['wolał', 'wolała', 'woleli'], { tenses: IMPF_ONLY }),
  // Pairs made with a prefix
  v('robic', 'robić', 'to do; to make', 'κάνω', 'robię robisz robią', ['robił', 'robiła', 'robili'], { pfx: 'z' }),
  v('czytac', 'czytać', 'to read', 'διαβάζω', 'czytam czytasz czytają', ['czytał', 'czytała', 'czytali'], { pfx: 'prze' }),
  v('pisac', 'pisać', 'to write', 'γράφω', 'piszę piszesz piszą', ['pisał', 'pisała', 'pisali'], { pfx: 'na' }),
  v('jesc', 'jeść', 'to eat', 'τρώω', 'jem jesz jedzą', ['jadł', 'jadła', 'jedli'], { pfx: 'z' }),
  v('pic', 'pić', 'to drink', 'πίνω', 'piję pijesz piją', ['pił', 'piła', 'pili'], { pfx: 'wy' }),
  v('jechac', 'jechać', 'to go (by vehicle)', 'πηγαίνω (με όχημα)', 'jadę jedziesz jadą', ['jechał', 'jechała', 'jechali'], { pfx: 'po' }),
  v('placic', 'płacić', 'to pay', 'πληρώνω', 'płacę płacisz płacą', ['płacił', 'płaciła', 'płacili'], { pfx: 'za' }),
  v('gotowac', 'gotować', 'to cook', 'μαγειρεύω', 'gotuję gotujesz gotują', ['gotował', 'gotowała', 'gotowali'], { pfx: 'u' }),
  v('slyszec', 'słyszeć', 'to hear', 'ακούω', 'słyszę słyszysz słyszą', ['słyszał', 'słyszała', 'słyszeli'], { pfx: 'u' }),
  v('rozumiec', 'rozumieć', 'to understand', 'καταλαβαίνω', 'rozumiem rozumiesz rozumieją', ['rozumiał', 'rozumiała', 'rozumieli'], { pfx: 'z' }),
  v('dzwonic', 'dzwonić', 'to phone; to ring', 'τηλεφωνώ', 'dzwonię dzwonisz dzwonią', ['dzwonił', 'dzwoniła', 'dzwonili'], { pfx: 'za' }),
  v('czekac', 'czekać', 'to wait', 'περιμένω', 'czekam czekasz czekają', ['czekał', 'czekała', 'czekali'], { pfx: 'po' }),
  v('konczyc', 'kończyć', 'to finish', 'τελειώνω', 'kończę kończysz kończą', ['kończył', 'kończyła', 'kończyli'], { pfx: 's' }),
  v('pytac', 'pytać', 'to ask', 'ρωτάω', 'pytam pytasz pytają', ['pytał', 'pytała', 'pytali'], { pfx: 'za' }),
  v('gubic', 'gubić', 'to lose', 'χάνω', 'gubię gubisz gubią', ['gubił', 'gubiła', 'gubili'], { pfx: 'z' }),
  v('myslec', 'myśleć', 'to think', 'σκέφτομαι', 'myślę myślisz myślą', ['myślał', 'myślała', 'myśleli'], { pfx: 'po' }),
  v('kochac', 'kochać', 'to love', 'αγαπώ', 'kocham kochasz kochają', ['kochał', 'kochała', 'kochali'], { pfx: 'po' }),
  v('myc', 'myć', 'to wash', 'πλένω', 'myję myjesz myją', ['mył', 'myła', 'myli'], { pfx: 'u' }),
  v('sluchac', 'słuchać', 'to listen', 'ακούω (προσεκτικά)', 'słucham słuchasz słuchają', ['słuchał', 'słuchała', 'słuchali'], { pfx: 'po' }),
  v('grac', 'grać', 'to play', 'παίζω', 'gram grasz grają', ['grał', 'grała', 'grali'], { pfx: 'za' }),
  v('uczyc-sie', 'uczyć się', 'to learn; to study', 'μαθαίνω; διαβάζω', 'uczę uczysz uczą', ['uczył', 'uczyła', 'uczyli'], { pfx: 'na', refl: true }),
  v('czuc-sie', 'czuć się', 'to feel', 'νιώθω', 'czuję czujesz czują', ['czuł', 'czuła', 'czuli'], { pfx: 'po', refl: true }),
  // Pairs with two different stems
  v('mowic', 'mówić', 'to speak; to say', 'μιλάω; λέω', 'mówię mówisz mówią', ['mówił', 'mówiła', 'mówili'], {
    pf: { inf: 'powiedzieć', pres: 'powiem powiesz powiedzą', past: ['powiedział', 'powiedziała', 'powiedzieli'] },
  }),
  v('isc', 'iść', 'to go (on foot)', 'πηγαίνω (με τα πόδια)', 'idę idziesz idą', ['szedł', 'szła', 'szli'], {
    pf: { inf: 'pójść', pres: 'pójdę pójdziesz pójdą', past: ['poszedł', 'poszła', 'poszli'] },
  }),
  v('przychodzic', 'przychodzić', 'to come; to arrive (on foot)', 'έρχομαι', 'przychodzę przychodzisz przychodzą', ['przychodził', 'przychodziła', 'przychodzili'], {
    pf: { inf: 'przyjść', pres: 'przyjdę przyjdziesz przyjdą', past: ['przyszedł', 'przyszła', 'przyszli'] },
  }),
  v('dawac', 'dawać', 'to give', 'δίνω', 'daję dajesz dają', ['dawał', 'dawała', 'dawali'], {
    pf: { inf: 'dać', pres: 'dam dasz dadzą', past: ['dał', 'dała', 'dali'] },
  }),
  v('brac', 'brać', 'to take', 'παίρνω', 'biorę bierzesz biorą', ['brał', 'brała', 'brali'], {
    pf: { inf: 'wziąć', pres: 'wezmę weźmiesz wezmą', past: ['wziął', 'wzięła', 'wzięli'] },
  }),
  v('kupowac', 'kupować', 'to buy', 'αγοράζω', 'kupuję kupujesz kupują', ['kupował', 'kupowała', 'kupowali'], {
    pf: { inf: 'kupić', pres: 'kupię kupisz kupią', past: ['kupił', 'kupiła', 'kupili'] },
  }),
  v('widziec', 'widzieć', 'to see', 'βλέπω', 'widzę widzisz widzą', ['widział', 'widziała', 'widzieli'], {
    pf: { inf: 'zobaczyć', pres: 'zobaczę zobaczysz zobaczą', past: ['zobaczył', 'zobaczyła', 'zobaczyli'] },
  }),
  v('pomagac', 'pomagać', 'to help', 'βοηθάω', 'pomagam pomagasz pomagają', ['pomagał', 'pomagała', 'pomagali'], {
    pf: { inf: 'pomóc', pres: 'pomogę pomożesz pomogą', past: ['pomógł', 'pomogła', 'pomogli'] },
  }),
  v('otwierac', 'otwierać', 'to open', 'ανοίγω', 'otwieram otwierasz otwierają', ['otwierał', 'otwierała', 'otwierali'], {
    pf: { inf: 'otworzyć', pres: 'otworzę otworzysz otworzą', past: ['otworzył', 'otworzyła', 'otworzyli'] },
  }),
  v('zamykac', 'zamykać', 'to close', 'κλείνω', 'zamykam zamykasz zamykają', ['zamykał', 'zamykała', 'zamykali'], {
    pf: { inf: 'zamknąć', pres: 'zamknę zamkniesz zamkną', past: ['zamknął', 'zamknęła', 'zamknęli'] },
  }),
  v('zaczynac', 'zaczynać', 'to begin', 'αρχίζω', 'zaczynam zaczynasz zaczynają', ['zaczynał', 'zaczynała', 'zaczynali'], {
    pf: { inf: 'zacząć', pres: 'zacznę zaczniesz zaczną', past: ['zaczął', 'zaczęła', 'zaczęli'] },
  }),
  v('wracac', 'wracać', 'to come back', 'γυρίζω; επιστρέφω', 'wracam wracasz wracają', ['wracał', 'wracała', 'wracali'], {
    pf: { inf: 'wrócić', pres: 'wrócę wrócisz wrócą', past: ['wrócił', 'wróciła', 'wrócili'] },
  }),
  v('odpowiadac', 'odpowiadać', 'to answer', 'απαντάω', 'odpowiadam odpowiadasz odpowiadają', ['odpowiadał', 'odpowiadała', 'odpowiadali'], {
    pf: { inf: 'odpowiedzieć', pres: 'odpowiem odpowiesz odpowiedzą', past: ['odpowiedział', 'odpowiedziała', 'odpowiedzieli'] },
  }),
  v('spotykac', 'spotykać', 'to meet', 'συναντώ', 'spotykam spotykasz spotykają', ['spotykał', 'spotykała', 'spotykali'], {
    pf: { inf: 'spotkać', pres: 'spotkam spotkasz spotkają', past: ['spotkał', 'spotkała', 'spotkali'] },
  }),
  v('znajdowac', 'znajdować', 'to find', 'βρίσκω', 'znajduję znajdujesz znajdują', ['znajdował', 'znajdowała', 'znajdowali'], {
    pf: { inf: 'znaleźć', pres: 'znajdę znajdziesz znajdą', past: ['znalazł', 'znalazła', 'znaleźli'] },
  }),
  v('dostawac', 'dostawać', 'to get; to receive', 'παίρνω; λαμβάνω', 'dostaję dostajesz dostają', ['dostawał', 'dostawała', 'dostawali'], {
    pf: { inf: 'dostać', pres: 'dostanę dostaniesz dostaną', past: ['dostał', 'dostała', 'dostali'] },
  }),
  v('zostawac', 'zostawać', 'to stay; to become', 'μένω; γίνομαι', 'zostaję zostajesz zostają', ['zostawał', 'zostawała', 'zostawali'], {
    pf: { inf: 'zostać', pres: 'zostanę zostaniesz zostaną', past: ['został', 'została', 'zostali'] },
  }),
].map(build);

/** ja, ty, oni → all six present forms. */
function sixFrom(spec) {
  if (Array.isArray(spec)) return spec;
  const [ja, ty, oni] = spec.split(' ');
  const on = ty.replace(/sz$/, '');
  return [ja, ty, on, `${on}my`, `${on}cie`, oni];
}

/** Masculine "ja" stem: mógł → mogł(em), but mówił stays. */
const mascStem = (m) => m.replace(/ó([^aeiouyąęó]+ł)$/, 'o$1');

/** The past forms by person, as [masculine, feminine(, neuter)] alternatives. */
function pastSet([m, f, vir]) {
  const fStem = f.slice(0, -1);
  const nonVir = `${fStem}y`;
  const ms = mascStem(m);
  return [
    [`${ms}em`, `${f}m`],
    [`${ms}eś`, `${f}ś`],
    [m, f, `${fStem}o`],
    [`${vir}śmy`, `${nonVir}śmy`],
    [`${vir}ście`, `${nonVir}ście`],
    [vir, nonVir],
  ];
}

/** Conditional: the past forms + -by- + a person ending (robiłbym, robiłabym). */
function condSet([m, f, vir]) {
  const fStem = f.slice(0, -1);
  const nonVir = `${fStem}y`;
  return [
    [`${m}bym`, `${f}bym`],
    [`${m}byś`, `${f}byś`],
    [`${m}by`, `${f}by`, `${fStem}oby`],
    [`${vir}byśmy`, `${nonVir}byśmy`],
    [`${vir}byście`, `${nonVir}byście`],
    [`${vir}by`, `${nonVir}by`],
  ];
}

function build(spec) {
  const verb = { ...spec, pres: sixFrom(spec.presSpec) };
  if (spec.pfx) {
    verb.pfInf = spec.pfx + spec.inf.replace(/ się$/, '') + (spec.refl ? ' się' : '');
    verb.pfPres = verb.pres.map((x) => spec.pfx + x);
    verb.pfPast = spec.pastSpec.map((x) => spec.pfx + x);
  } else if (spec.pf) {
    verb.pfInf = spec.pf.inf;
    verb.pfPres = sixFrom(spec.pf.pres);
    verb.pfPast = spec.pf.past;
  }
  delete verb.presSpec;
  return verb;
}

const BEDE = ['będę', 'będziesz', 'będzie', 'będziemy', 'będziecie', 'będą'];
const refl = (verb, w) => (verb.refl ? `${w} się` : w);
const bare = (verb) => verb.inf.replace(/ się$/, '');

/** Every correct form for one person and tense, the first being the one shown and said. */
function alternatives(verb, tense, p) {
  switch (tense) {
    case 'pres':
      return [verb.pres[p]];
    case 'pfut':
      return [verb.pfPres[p]];
    case 'past':
      return pastSet(verb.pastSpec)[p];
    case 'ppast':
      return pastSet(verb.pfPast)[p];
    case 'cond':
      return condSet(verb.pastSpec)[p];
    case 'pcond':
      return condSet(verb.pfPast)[p];
    case 'fut': {
      // będę robić, or będę robił / robiła: both are standard.
      const [m, f, vir] = verb.pastSpec;
      const nonVir = `${f.slice(0, -1)}y`;
      const part = [[m, f], [m, f], [m, f, `${f.slice(0, -1)}o`], [vir, nonVir], [vir, nonVir], [vir, nonVir]][p];
      return [bare(verb), ...part].map((x) => `${BEDE[p]} ${x}`);
    }
    default:
      throw new Error(`Unknown tense ${tense}`);
  }
}

export function conjugate(verb, tense, p) {
  return alternatives(verb, tense, p).map((x) => refl(verb, x));
}

// Pronouns that fit each form: on robił, ona robiła, ono robiło; oni robili, one robiły.
const SUBJECTS = [['ja'], ['ty'], ['on', 'ona', 'ono'], ['my'], ['wy'], ['oni', 'one']];

function subjectsFor(tense, p, i) {
  const gendered = ['past', 'ppast', 'cond', 'pcond'].includes(tense) || (tense === 'fut' && i > 0);
  if (!gendered || (p !== 2 && p !== 5)) return SUBJECTS[p];
  const k = tense === 'fut' ? i - 1 : i;
  return [SUBJECTS[p][k]];
}

/**
 * One conjugation exercise. Polish drops the pronoun, so answers count with or without
 * it, and past forms count in either gender (byłem or byłam), since the learner may be
 * a man or a woman.
 */
export function conj(verb, tense, p) {
  const forms = conjugate(verb, tense, p);
  const shown = tense === 'fut' ? forms.slice(0, 1) : forms;
  const form = shown.join(' / ');
  const accept = [...forms, ...forms.flatMap((f, i) => subjectsFor(tense, p, i).map((x) => `${x} ${f}`))];
  const full = `${SUBJECTS[p][0]} ${form}`;
  return { form, full, accept: [...new Set(accept)], say: `${SUBJECTS[p][0]} ${forms[0]}` };
}
