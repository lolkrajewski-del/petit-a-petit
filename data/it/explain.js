// "Wyjaśnij dokładniej": what the Italian course says when the learner wants more than the right answer.
//
// The hand-written part is in explain-a.js, explain-b.js and explain-c.js (the grammar lessons, by level)
// and explain-sets.js (additional exercises and guides). This file adds what follows from rules, so that it
// is right for every word: articles and gender, verb forms, reading, numbers. Everything is in Polish.
//
// Each explain…() returns a list of blocks; js/views/explain.js says which kinds there are and draws them.
import { VOCAB, LESSONS, UNIT_LIST } from '../../js/content.js';
import { normalize, levenshtein, expandAnswers } from '../../js/check.js';
import { VERBS, TENSES, PERSONS, conj, conjugate } from './verbs.js';
import { numberToItalian } from './numbers.js';
import { NOTES_A } from './explain-a.js';
import { NOTES_B } from './explain-b.js';
import { NOTES_C } from './explain-c.js';
import { NOTES_MORE } from './explain-more.js';
import { SET_NOTES } from './explain-sets.js';

export const LESSON_NOTES = { ...NOTES_A, ...NOTES_B, ...NOTES_C, ...NOTES_MORE };
export { SET_NOTES };

const PEOPLE = ['ja', 'ty', 'on, ona; pan, pani', 'my', 'wy', 'oni, one'];
const plain = (s) => String(s).replace(/’/g, "'").trim();

/** Endings (-ato, -isc-) never break after their hyphen at the end of a line: a word joiner holds them. */
const tied = (x) =>
  typeof x === 'string' ? x.replace(/(^|[\s„(*])-(?=\p{L})/gu, '$1-\u2060') : Array.isArray(x) ? x.map(tied) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, tied(v)])) : x;

// ---------- Hand-written notes ----------

const notesOf = (item) => (item.set ? SET_NOTES[item.set] : LESSON_NOTES[item.lesson]);
const indexOf = (item) => Number(item.id.split(':').pop());

/** Why the right answer is right, as written for this exercise. */
export function reasonFor(kind, id, i) {
  const why = (kind === 'set' ? SET_NOTES : LESSON_NOTES)[id]?.why[i];
  return kind === 'set' ? why?.[1] ?? null : why ?? null;
}

/** The lesson whose rule an exercise is about (additional exercises practise several at once). */
export const explainRule = (item) => (item.set ? SET_NOTES[item.set]?.why[indexOf(item)]?.[0] ?? null : item.lesson ?? null);

/** Exercises with their reason, shown with every mistake. Those that already have a short one keep it. */
export const withReasons = (kind, list) =>
  list.map((x) => ({
    ...x,
    exercises: x.exercises.map((ex, i) => {
      const long = reasonFor(kind, x.id, i);
      return long && !ex.why ? { ...ex, why: { pl: tied(long) } } : ex;
    }),
  }));

/** The rule of a lesson once more, slower: below the lesson, and after a mistake. */
export function explainLesson(lesson) {
  const more = LESSON_NOTES[lesson.id]?.more;
  if (!more) return [];
  return tied([
    { type: 'steps', items: more.steps },
    { type: 'errors', items: more.errors.map(([no, yes, why]) => ({ no, yes, why })) },
    { type: 'examples', items: more.examples.map(([text, meaning]) => ({ text, meaning })) },
    { type: 'text', title: 'Warto wiedzieć', text: more.note },
  ]);
}

// ---------- Verb forms ----------

/** Present tense by the rules; null when the verb has to be looked up. */
const ISC = new Set('capire finire pulire preferire guarire dimagrire restituire diminuire ubbidire tradire fallire fornire sostituire attribuire stabilire ribadire smentire intenerire spedire custodire'.split(' '));
const PLAIN_IRE = new Set('dormire partire aprire sentire vestire divertire scoprire investire pentire'.split(' '));
const PLAIN_ERE = new Set(
  'chiudere piangere chiedere rispondere vivere scrivere vendere spendere scendere correre ridere sorridere nascere crescere ricevere discutere proteggere distruggere assumere raggiungere smettere cadere risolvere decidere permettere pretendere diffondere condividere aggiungere rompere dipingere accendere perdere ammettere convincere iscrivere svolgere intraprendere sopravvivere commuovere prendere vedere leggere conoscere mettere credere alludere tendere godere ribattere'.split(' '),
);
const ENDINGS = { are: ['o', 'i', 'a', 'iamo', 'ate', 'ano'], ere: ['o', 'i', 'e', 'iamo', 'ete', 'ono'], ire: ['o', 'i', 'e', 'iamo', 'ite', 'ono'] };

function regularPresent(inf) {
  const [stem, group] = [inf.slice(0, -3), inf.slice(-3)];
  const isc = ISC.has(inf);
  return ENDINGS[group].map((end, p) => {
    if (group === 'are' && end.startsWith('i')) {
      if (/[cg]$/.test(stem)) return `${stem}h${end}`; // cerchi, paghi
      if (stem.endsWith('i')) return stem.slice(0, -1) + end; // mangi, studi
    }
    return stem + (isc && p !== 3 && p !== 4 ? 'isc' : '') + end;
  });
}

const IRREGULAR_ARE = new Set(['andare', 'dare', 'fare', 'stare']);
const REFLEXIVE = ['mi', 'ti', 'si', 'ci', 'vi', 'si'];
const elide = (pronoun, form) => (/^[aeiouh]/i.test(form) && pronoun === 'si' ? "s'" : `${pronoun} `);

/** The six present forms of a course verb ("lavarsi" → mi lavo…), or null when it isn't sure. */
export function presentOf(word) {
  const inf = word.replace(/ \([^)]*\)$/, '').split(' ')[0];
  if (/^(farcela|cavarsela|tirarsela|metterci|trattarsi)$/.test(inf)) return null;
  const reflexive = /[aei]rsi$/.test(inf);
  const base = reflexive ? inf.replace(/si$/, 'e') : inf;
  const known = VERBS.find((v) => v.inf === base);
  const sure = known || (base.endsWith('are') && !IRREGULAR_ARE.has(base)) || ISC.has(base) || PLAIN_IRE.has(base) || PLAIN_ERE.has(base);
  if (!sure) return null;
  const forms = known ? known.pres : regularPresent(base);
  return reflexive ? forms.map((f, p) => elide(REFLEXIVE[p], f).replace("s'", 'si ') + f) : forms;
}

// Verbs that only the exercises use, to say what their forms are.
const regularAre = (inf, pl) => {
  const stem = inf.slice(0, -3);
  const soft = /[cg]$/.test(stem) ? `${stem}h` : stem.replace(/([cg])i$/, '$1');
  return { id: inf, inf, pl, pres: regularPresent(inf), pp: `${stem}ato`, aux: 'avere', fut: `${soft}er` };
};
const MORE_VERBS = [
  ...Object.entries({
    chiamare: 'wołać; dzwonić', svegliare: 'budzić', alzare: 'podnosić', riposare: 'odpoczywać', viaggiare: 'podróżować', accettare: 'przyjmować', usare: 'używać', sbagliare: 'mylić się',
    cantare: 'śpiewać', cucinare: 'gotować', camminare: 'chodzić', guardare: 'patrzeć', girare: 'skręcać', scusare: 'wybaczać', gridare: 'krzyczeć', studiare: 'uczyć się', lavare: 'myć',
  }).map(([inf, pl]) => regularAre(inf, pl)),
  { id: 'piacere', inf: 'piacere', pl: 'podobać się', pres: ['piaccio', 'piaci', 'piace', 'piacciamo', 'piacete', 'piacciono'], pp: 'piaciuto', aux: 'essere', fut: 'piacer', cong: 'piaccia' },
  { id: 'cadere', inf: 'cadere', pl: 'upadać', pres: regularPresent('cadere'), pp: 'caduto', aux: 'essere', fut: 'cadr' },
  { id: 'vincere', inf: 'vincere', pl: 'wygrywać', pres: regularPresent('vincere'), pp: 'vinto', aux: 'avere', fut: 'vincer' },
];
const TENSE = {
  pres: 'czas teraźniejszy', pc: 'czas przeszły (passato prossimo)', imp: 'imperfetto', fut: 'czas przyszły', cond: 'condizionale („-łabym”)', cong: 'congiuntivo', trap: 'trapassato prossimo', cimp: 'congiuntivo imperfetto („gdybym”)',
  condp: 'condizionale passato', congp: 'congiuntivo passato', ctrap: 'congiuntivo trapassato', rem: 'passato remoto',
};
const SIMPLE = ['pres', 'imp', 'fut', 'cond', 'cong', 'cimp', 'rem'];
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

let formIndex = null; // form → [{ verb, tense, persons }]
function forms() {
  if (formIndex) return formIndex;
  formIndex = new Map();
  const add = (form, entry) => {
    const key = plain(form).toLowerCase();
    if (!formIndex.has(key)) formIndex.set(key, []);
    const list = formIndex.get(key);
    const same = list.find((e) => e.verb === entry.verb && e.tense === entry.tense);
    if (same && entry.p != null) same.persons.push(entry.p);
    else if (!same) list.push({ ...entry, persons: entry.p == null ? [] : [entry.p] });
  };
  for (const verb of [...VERBS, ...MORE_VERBS]) {
    for (const tense of SIMPLE) for (let p = 0; p < 6; p++) add(conjugate(verb, tense, p), { verb, tense, p });
    add(verb.inf, { verb, tense: 'inf' });
    add(verb.pp, { verb, tense: 'pp' });
    if (verb.aux === 'essere') for (const e of ['a', 'i', 'e']) add(verb.pp.slice(0, -1) + e, { verb, tense: 'pp' });
    const stem = verb.impStem ?? verb.inf.slice(0, -2);
    add(`${verb.inf.endsWith('are') && !verb.impStem ? stem : stem.slice(0, -1) + 'e'}ndo`, { verb, tense: 'ger' });
  }
  return formIndex;
}

/** What a form is: „ty” od *parlare* (mówić), czas teraźniejszy. Only tenses met by `level`; null when unknown. */
export function describeForm(form, level = 'C1') {
  const all = forms().get(plain(form).toLowerCase());
  if (!all) return null;
  const rank = LEVELS.indexOf(level);
  const metBy = (e) => {
    const tense = TENSES.find((t) => t.id === e.tense);
    return !tense || LEVELS.indexOf(tense.level) <= rank;
  };
  // At most two readings, those met first; the narrative past only when nothing else fits.
  const known = all.filter(metBy).filter((e, _, list) => e.tense !== 'rem' || list.length === 1);
  const shown = (known.length ? known : all).slice(0, 2);
  return shown
    .map(({ verb, tense, persons }) => {
      const of = `od *${verb.inf}* (${verb.pl.split(';')[0]})`;
      if (tense === 'inf') return `bezokolicznik: „${verb.pl}”`;
      if (tense === 'pp') return `imiesłów ${of}, do czasu przeszłego`;
      if (tense === 'ger') return `gerundio ${of}: czynność w trakcie`;
      return `forma „${persons.map((p) => PEOPLE[p]).join('” i „')}” ${of}, ${TENSE[tense]}`;
    })
    .join('; albo ');
}

/** Both are forms of verbs, and not the same one: "parla" typed for "parlo" is no typo. */
export const otherForm = (given, right) => {
  const known = (x) => forms().has(normalize(x));
  const answers = [right].flat().flatMap(expandAnswers);
  return known(given) && !answers.includes(normalize(given)) && answers.some(known);
};

const AUX_PART = { pc: ['pres', 'w czasie teraźniejszym'], trap: ['imp', 'w imperfetto'], condp: ['cond', 'w condizionale'], congp: ['cong', 'w congiuntivo'], ctrap: ['cimp', 'w congiuntivo imperfetto'] };
const TENSE_USE = {
  pres: ['O tym, co dzieje się teraz, zwykle albo niedługo: jedna forma na „robię”, „robię zazwyczaj” i „zaraz zrobię”.', [['Domani lavoro.', 'Jutro pracuję.'], ['Che cosa fai?', 'Co robisz?']]],
  pc: ['O zakończonym zdarzeniu: najczęściej polski czasownik dokonany (zrobiłam, poszłam) albo okres, który się zamknął.', [['Ieri ho visto Anna.', 'Wczoraj widziałam Annę.'], ['Sono arrivata alle nove.', 'Przyjechałam o dziewiątej.']]],
  imp: ['O tle, zwyczaju i opisie w przeszłości: polski czasownik niedokonany (robiłam, chodziłam, było).', [['Da bambina giocavo qui.', 'Jako dziecko bawiłam się tutaj.'], ['Pioveva e faceva freddo.', 'Padało i było zimno.']]],
  fut: ['O przyszłości i o domysłach: *Sarà a casa* to też „pewnie jest w domu”.', [['Ti chiamerò domani.', 'Zadzwonię do ciebie jutro.'], ['Saranno le otto.', 'Będzie z ósma.']]],
  cond: ['Do uprzejmych próśb, rad i marzeń: polskie „-łabym, -łabyś”.', [['Vorrei un caffè.', 'Chciałabym kawę.'], ['Dovresti riposare.', 'Powinnaś odpocząć.']]],
  cong: ['Po *che*, gdy ktoś chce, myśli, boi się albo wątpi: *voglio che, penso che, spero che*.', [['Spero che tu stia bene.', 'Mam nadzieję, że czujesz się dobrze.'], ['Voglio che venga anche lui.', 'Chcę, żeby on też przyszedł.']]],
  trap: ['O tym, co stało się jeszcze wcześniej niż inne przeszłe zdarzenie.', [['Il treno era già partito.', 'Pociąg już (wcześniej) odjechał.'], ['Avevo dimenticato le chiavi.', 'Zapomniałam (wtedy) kluczy.']]],
  cimp: ['Po „gdyby”, „jakby”, „oby” i po *volevo che, vorrei che*.', [['Se avessi tempo, verrei.', 'Gdybym miała czas, przyszłabym.'], ['Vorrei che fosse estate.', 'Chciałabym, żeby było lato.']]],
  condp: ['O tym, co mogło się stać, ale się nie stało: „byłabym zrobiła, trzeba było”.', [['Avrei dovuto chiamare.', 'Powinnam była zadzwonić.'], ['Sarei venuta volentieri.', 'Chętnie bym przyszła (wtedy).']]],
  congp: ['Po *penso che, spero che, mi dispiace che*, gdy tamto już się wydarzyło.', [['Penso che sia uscita.', 'Myślę, że wyszła.'], ['Spero che abbiano capito.', 'Mam nadzieję, że zrozumieli.']]],
  ctrap: ['Po „gdyby” o przeszłości, której już się nie zmieni.', [['Se avessi saputo, sarei venuta.', 'Gdybym wiedziała, przyszłabym.'], ['Magari l’avessi visto!', 'Szkoda, że tego nie widziałam!']]],
  rem: ['Czas powieści, baśni i historii. W rozmowie na północy zastępuje go passato prossimo.', [['Dante nacque a Firenze.', 'Dante urodził się we Florencji.'], ['E vissero felici e contenti.', 'I żyli długo i szczęśliwie.']]],
};

const REGULAR_PP = { are: 'ato', ere: 'uto', ire: 'ito' };
const listOf = (forms_) => [...new Set(forms_)].map((f) => `*${f}*`).join(', ');

/** How a form is built, step by step; without `p`, how the whole tense is. */
export function buildSteps(verb, tense, p = null) {
  const [stem, group] = [verb.inf.slice(0, -3), verb.inf.slice(-3)];
  const form = p == null ? null : conjugate(verb, tense, p);
  const who = p == null ? null : `„${PEOPLE[p]}”`;
  const last = (text) => (form ? [text] : []);
  const participle = () => {
    const regular = stem + REGULAR_PP[group];
    if (verb.pp === regular) return `Dodaj imiesłów: -${group} zmienia się w -${REGULAR_PP[group]}, czyli *${verb.pp}*.`;
    if (verb.inf === 'conoscere') return 'Dodaj imiesłów: *conosciuto*. Wstawione „i” zachowuje dźwięk [sz].';
    return `Dodaj imiesłów. Ten jest nieregularny i trzeba go zapamiętać: *${verb.pp}*.`;
  };
  if (AUX_PART[tense]) {
    const [auxTense, how] = AUX_PART[tense];
    const aux = VERBS.find((v) => v.inf === verb.aux);
    const auxForms = PERSONS.map((_, i) => conjugate(aux, auxTense, i));
    return [
      verb.aux === 'essere'
        ? `*${verb.inf}* łączy się z *essere*, jak ruch z miejsca na miejsce, zmiana i „bycie”.`
        : `*${verb.inf}* łączy się z *avere*, jak większość czasowników.`,
      `Weź *${verb.aux}* ${how}: ${form ? `${who} to *${auxForms[p]}*` : listOf(auxForms)}.`,
      participle(),
      verb.aux === 'essere'
        ? `Dopasuj końcówkę do osoby, jak w polskim „poszedł, poszła”: ${p == null ? '-o, -a, -i, -e' : p < 3 ? '-o o mężczyźnie, -a o kobiecie' : '-i o mężczyznach albo grupie mieszanej, -e o samych kobietach'}.`
        : 'Z *avere* końcówka imiesłowu się nie zmienia, nawet gdy mówi kobieta.',
    ];
  }
  if (tense === 'pres') {
    const regular = regularPresent(verb.inf);
    if (regular.every((f, i) => f === verb.pres[i])) {
      const ends = ENDINGS[group];
      return [
        `Zdejmij końcówkę -${group}: zostaje „${stem}-”.`,
        ISC.has(verb.inf) ? 'Wstaw -isc- wszędzie poza „my” i „wy”.' : null,
        form ? `${who} w grupie -${group} ma końcówkę -${ends[p]}.` : `Dodaj końcówki: ${ends.map((e) => `-${e}`).join(', ')}.`,
        group === 'are' && /[cg]$/.test(stem) ? `Przed „i” dopisz „h”, żeby został dźwięk [${stem.endsWith('c') ? 'k' : 'g'}]: ${listOf([verb.pres[1], verb.pres[3]])}.` : null,
        stem.endsWith('i') ? `Temat kończy się już na „i”, więc drugiego nie dopisujesz: *${verb.pres[1]}*.` : null,
        ...last(`Razem: *${form}*.`),
      ].filter(Boolean);
    }
    const odd = verb.pres.filter((f, i) => f !== regular[i]);
    const even = verb.pres.filter((f, i) => f === regular[i]);
    return [
      `*${verb.inf}* jest nieregularny w czasie teraźniejszym. Tych form trzeba się nauczyć: ${listOf(odd)}.`,
      even.length ? `Pozostałe powstają zwyczajnie: ${listOf(even)}.` : 'Nauka idzie najszybciej na głos, całą szóstką po kolei.',
      ...last(form === regular[p] ? `${who} to jedna z regularnych form: *${form}*.` : `${who} to właśnie jedna z form do zapamiętania: *${form}*.`),
    ];
  }
  if (tense === 'imp') {
    if (verb.imp) return ['*Essere* to jedyny czasownik z całkiem własną odmianą w imperfetto.', `Zapamiętaj: ${listOf(verb.imp)}.`, ...last(`${who} to *${form}*.`)];
    const base = verb.impStem ?? verb.inf.slice(0, -2);
    return [
      verb.impStem ? `*${verb.inf}* bierze starszy, dłuższy temat: „${base}-”.` : `Zdejmij samo -re: zostaje „${base}-”.`,
      form ? `${who} ma końcówkę ${['-vo', '-vi', '-va', '-vamo', '-vate', '-vano'][p]}.` : 'Dodaj końcówki: -vo, -vi, -va, -vamo, -vate, -vano. Są takie same dla wszystkich czasowników.',
      ...last(`Razem: *${form}*.`),
    ];
  }
  if (tense === 'fut' || tense === 'cond') {
    const soft = /[cg]$/.test(stem) ? `${stem}h` : stem.replace(/([cg])i$/, '$1');
    const regular = group === 'are' ? `${soft}er` : verb.inf.slice(0, -1);
    const ends = tense === 'fut' ? ['-ò', '-ai', '-à', '-emo', '-ete', '-anno'] : ['-ei', '-esti', '-ebbe', '-emmo', '-este', '-ebbero'];
    return [
      verb.fut === regular
        ? group === 'are'
          ? `Weź bezokolicznik bez ostatniego -e i zamień „a” na „e”: „${verb.fut}-”.`
          : `Weź bezokolicznik bez ostatniego -e: „${verb.fut}-”.`
        : `Temat jest tu nieregularny: „${verb.fut}-”. Ten sam służy w czasie przyszłym i w condizionale.`,
      form ? `${who} ma końcówkę ${ends[p]}.` : `Dodaj końcówki: ${ends.join(', ')}.`,
      tense === 'fut' && (p === 0 || p === 2) ? 'Akcent pada na ostatnią literę i dlatego jest zapisany.' : null,
      tense === 'cond' && p === 3 ? 'Uważaj na dwa „m”: z jednym byłby to czas przyszły.' : null,
      ...last(`Razem: *${form}*.`),
    ].filter(Boolean);
  }
  if (tense === 'cong') {
    const one = conjugate(verb, 'cong', 0);
    return [
      verb.cong
        ? `Forma jest nieregularna: *${one}*. Jest wspólna dla „ja”, „ty” i „on, ona”.`
        : group === 'are'
          ? `Weź „ty” z czasu teraźniejszego: *${one}*. W congiuntivo służy też dla „ja” i „on, ona”.`
          : `Weź „ja” z czasu teraźniejszego (*${verb.pres[0]}*) i zamień -o na -a: *${one}*. Służy dla „ja”, „ty” i „on, ona”.`,
      p === 3 ? '„My” wygląda tak samo jak w czasie teraźniejszym.' : p === 4 ? '„Wy” ma zawsze końcówkę -iate.' : p === 5 ? '„Oni” powstaje przez dodanie -no.' : p == null ? '„My” jest jak w czasie teraźniejszym, „wy” ma -iate, a „oni” dodaje -no.' : 'Osoby wyglądają tak samo, dlatego często dodaje się zaimek: *che tu…*',
      ...last(`Razem: *che ${['io', 'tu', 'lui', 'noi', 'voi', 'loro'][p]} ${form}*.`),
    ];
  }
  if (tense === 'cimp') {
    const base = verb.cimpStem ?? verb.impStem ?? verb.inf.slice(0, -2);
    return [
      verb.cimpStem ? `Temat jest nieregularny: „${base}-”.` : `Weź temat z imperfetto: „${base}-”.`,
      form ? `${who} ma końcówkę ${['-ssi', '-ssi', '-sse', '-ssimo', '-ste', '-ssero'][p]}.` : 'Dodaj końcówki: -ssi, -ssi, -sse, -ssimo, -ste, -ssero.',
      ...last(`Razem: *${form}*.`),
    ];
  }
  // passato remoto
  if (verb.inf === 'essere') return ['*Essere* ma własne formy: *fui, fosti, fu, fummo, foste, furono*.', ...last(`${who} to *${form}*.`)];
  const [io, lui, loro] = [0, 2, 5].map((i) => conjugate(verb, 'rem', i));
  const strong = io.endsWith('i') && lui.endsWith('e');
  return [
    strong ? `Nieregularne są tylko trzy osoby: „ja” *${io}*, „on, ona” *${lui}*, „oni” *${loro}*.` : `Ten czasownik jest regularny: „ja” *${io}*, „on, ona” *${lui}*, „oni” *${loro}*.`,
    `„Ty”, „my” i „wy” są zawsze regularne: ${listOf([1, 3, 4].map((i) => conjugate(verb, 'rem', i)))}.`,
    ...last(`${who} to *${form}*.`),
  ];
}

/** On a verb's page: how the tense is formed and what it is for. */
export const explainTense = (verb, tense) => tied([
  { type: 'steps', title: 'Jak powstaje ten czas', items: buildSteps(verb, tense) },
  { type: 'text', title: 'Kiedy go używać', text: TENSE_USE[tense][0] },
  { type: 'examples', items: TENSE_USE[tense][1].map(([text, meaning]) => ({ text, meaning })) },
]);

function explainVerbForm(item, info) {
  const { verb, tense, p } = item;
  const all = PERSONS.map((_, i) => conj(verb, tense, i));
  const mine = info.chosen ?? info.given ?? null;
  const same = (a, b) => normalize(a) === normalize(b);
  const wrong = !info.ok && mine && !all[p].accept.some((a) => same(a, mine)) ? mine : null;
  const persons = wrong ? PERSONS.map((_, i) => i).filter((i) => all[i].form === wrong || all[i].accept.some((a) => same(a, wrong))) : [];
  const blocks = [];
  if (persons.length) {
    blocks.push({
      type: 'options',
      title: 'Kto to robi?',
      items: [
        { text: wrong, note: `forma „${persons.map((i) => PEOPLE[i]).join('” i „')}”`, mark: 'yours' },
        { text: item.form, note: `forma „${PEOPLE[p]}”, a o nią pyta zdanie`, mark: 'right' },
      ],
    });
  }
  blocks.push(
    { type: 'steps', title: 'Skąd się bierze ta forma', items: buildSteps(verb, tense, p) },
    { type: 'forms', rows: all.map((x, i) => ({ person: x.cue ?? PERSONS[i], form: x.form, say: x.say, mark: i === p ? 'right' : persons.includes(i) ? 'yours' : null })) },
    { type: 'text', title: 'Kiedy używać tego czasu', text: TENSE_USE[tense][0] },
    { type: 'examples', items: TENSE_USE[tense][1].map(([text, meaning]) => ({ text, meaning })) },
  );
  return blocks;
}

// ---------- Reading ----------

const READING = [
  // An i that carries the stress (farmacia, energia), is a syllable of its own.
  [/(cia|gia)$/, (m) => `na końcu „${m}” słychać „i”: [${m[0] === 'c' ? 'czi' : 'dżi'}-a], i na nie pada akcent`, /(farmacia|bugia|energia|allergia|nostalgia|magia|strategia|logia)$/],
  [/ch[eèéiì]/, (m) => `„${m}” czyta się [k${m.slice(2)}]: „h” pilnuje dźwięku [k]`],
  [/gh[eèéiì]/, (m) => `„${m}” czyta się [g${m.slice(2)}]: „h” pilnuje dźwięku [g]`],
  [/sci[aeouò](?!re$)/, (m) => `„${m}” czyta się [sz${m.slice(3)}]: „i” tylko zmiękcza`],
  [/sc[eèéiì]/, (m) => `„${m}” czyta się [sz${m.slice(2)}]`],
  [/gli/, () => '„gli” czyta się jak bardzo miękkie „li”, prawie „lji”'],
  [/gn/, () => '„gn” czyta się jak polskie „ń”'],
  [/(?<!s)ci[aeouàèòù]/, (m) => `„${m}” czyta się [cz${m.slice(2)}]: „i” tylko zmiękcza`],
  [/(?<!s)c[eèéiì]/, (m) => `„${m}” czyta się [cz${m.slice(1)}]`],
  [/gi[aeouàèòù]/, (m) => `„${m}” czyta się [dż${m.slice(2)}]: „i” tylko zmiękcza`],
  [/g[eèéiì](?!i)/, (m) => `„${m}” czyta się [dż${m.slice(1)}]`],
  [/qu/, () => '„qu” czyta się [kł]'],
  [/zz?/, (m) => `„${m}” czyta się [c] albo [dz], zależnie od słowa: posłuchaj`],
  [/(?<![a-zà-ù])h/, () => '„h” na początku jest nieme'],
  [/([bdflmnprst])\1/, (m) => `podwójne „${m}” wymawia się dłużej: zatrzymaj się na nim na chwilę`],
  [/[àèéìòù](?![a-zà-ù])/, (m) => `akcent na końcu: „${m}” wymawia się najmocniej`],
];

/** How to read a word: the rules that apply to it. */
export function readingRules(word) {
  const w = word.toLowerCase().replace(/’/g, "'");
  const out = [];
  let left = w;
  for (const [re, say, only] of READING) {
    const m = left.match(re);
    if (!m || (only && !only.test(w))) continue;
    // Accents belong to the spelling, not to the sound in brackets.
    out.push(say(m[0]).replace(/\[[^\]]+\]/g, (x) => x.normalize('NFD').replace(/[\u0300\u0301]/g, '').normalize('NFC')));
    // "chi" is explained once, not again as "h" or "c": what was used is blanked out.
    if (!/^podwójne|^akcent/.test(out.at(-1))) left = left.replace(m[0], ' '.repeat(m[0].length));
  }
  return out;
}

const readingBlock = (word) => {
  const rules = readingRules(word);
  return rules.length ? [{ type: 'text', title: 'Jak to przeczytać', text: `*${word}*: ${rules.join('; ')}.` }] : [];
};

// ---------- Words ----------

const bare = (fr) => {
  const m = fr.split(' / ')[0].match(/^(l'|un'|\S+ )(.+)$/i);
  return m ? { article: m[1].trim(), rest: m[2] } : { article: '', rest: fr };
};
// The noun that decides, in names of two words where it isn't the first.
const HEAD = { 'fine settimana': 'fine settimana', 'prima pagina': 'pagina', 'pronto soccorso': 'soccorso', 'libero arbitrio': 'arbitrio', 'dolce vita': 'vita', 'dolce far niente': 'dolce far niente' };
const GREEK_MA = 'Słowa na -ma, które przyszły z greki, są męskie: *il problema, il tema, il clima, il programma*.';
const GENDER_NOTES = {
  mano: '*Mano* kończy się na -o, a mimo to jest żeńska. To najsłynniejszy wyjątek: *la mano, le mani*.',
  problema: GREEK_MA,
  pianeta: '*Pianeta* przyszło z greki i jest męskie mimo -a, jak *il poeta*.',
  crisi: 'Greckie słowa na -i są żeńskie i nie zmieniają się w liczbie mnogiej: *la crisi, le crisi*.',
  ipotesi: 'Greckie słowa na -i są żeńskie i nie zmieniają się w liczbie mnogiej: *l’ipotesi, le ipotesi*.',
  password: '*Password* jest żeńskie, bo Włoch myśli przy nim o *la parola* (słowo).',
  privacy: '*Privacy* jest żeńskie, tak jak polska „prywatność”.',
  'fine settimana': '*Il fine settimana* (weekend) jest męski, choć samo *la fine* (koniec) i *la settimana* są żeńskie. Zapamiętaj całość.',
  fine: 'Uwaga, to para: *il fine* to „cel”, a *la fine* to „koniec”.',
  capo: '*Capo* kończy się na -o, więc jest męski, także gdy szefem jest kobieta.',
  portavoce: 'Słowo złożone z *portare* i *voce*. Rodzaj zależy od osoby: *il portavoce, la portavoce*.',
  domenica: '*La domenica* to jedyny dzień tygodnia rodzaju żeńskiego.',
  'dolce far niente': 'Rzeczownikiem jest tu całe wyrażenie. Czasowniki użyte jak rzeczowniki są męskie: *il fare, il dire*.',
  parere: 'To bezokolicznik użyty jak rzeczownik, a takie są męskie: *il parere, il potere, il dovere*.',
  potere: 'To bezokolicznik użyty jak rzeczownik, a takie są męskie: *il parere, il potere, il dovere*.',
  dovere: 'To bezokolicznik użyty jak rzeczownik, a takie są męskie: *il parere, il potere, il dovere*.',
  euro: '*Euro* jest męskie i nie zmienia się w liczbie mnogiej: *un euro, due euro*.',
  gente: '*Gente* jest żeńskie i stoi w liczbie pojedynczej, choć znaczy „ludzie”: *la gente è simpatica*.',
  notte: 'Końcówka -e nic nie mówi. Pomaga powitanie: *buona notte*, więc żeński.',
  foto: '*La foto* to skrót od *la fotografia*, więc zostaje żeńska mimo -o. W liczbie mnogiej się nie zmienia: *le foto*.',
  moto: '*La moto* to skrót od *la motocicletta*, więc zostaje żeńska mimo -o. W liczbie mnogiej się nie zmienia: *le moto*.',
  radio: '*La radio* to skrót od *la radiotelefonia*, więc jest żeńska mimo -o. W liczbie mnogiej się nie zmienia: *le radio*.',
  cinema: '*Il cinema* to skrót od *il cinematografo*, więc jest męskie mimo -a. W liczbie mnogiej się nie zmienia: *i cinema*.',
  milano: 'Nazwy miast są żeńskie, nawet te na -o, bo Włoch myśli przy nich o *la città*: *Milano è bella*.',
  programma: GREEK_MA,
  panorama: GREEK_MA,
  diploma: GREEK_MA,
  clima: GREEK_MA,
};

const ONE_FORM = new Set(['insegnante', 'utente', 'emigrante', 'testimone', 'giudice', 'collega', 'giornalista', 'regista', 'menefreghista', 'autista', 'elettricista', 'opinionista']);

/** Why a noun has its gender: the ending, or the exception to it. */
export function genderReason(item) {
  const { rest } = bare(item.fr);
  const phrase = rest.toLowerCase();
  const head = HEAD[phrase] ?? phrase.split(' ')[0];
  if (GENDER_NOTES[head]) return GENDER_NOTES[head];
  const f = item.type[0] === 'f';
  const kind = f ? 'żeński' : 'męski';
  const [one, other] = item.fr.split(' / ').map((x) => bare(x).rest);
  if (ONE_FORM.has(head) || one === other) return `*${head}* ma jedną formę dla obu rodzajów, a o osobie mówi rodzajnik: *${/^[aeiou]/.test(head) ? `un ${head}, un’${head}` : `il ${head}, la ${head}`}*.`;
  if (item.type.endsWith('pl')) {
    if (/i$/.test(head)) return f ? 'To liczba mnoga słowa na -e: *-i* ma wtedy także rodzaj żeński, dlatego patrz na rodzajnik.' : 'To męska liczba mnoga: końcówka -i.';
    return 'To żeńska liczba mnoga: końcówka -e.';
  }
  if (/(tà|tù)$/.test(head)) return 'Słowa na -tà są żeńskie, jak polskie na „-ość”. W liczbie mnogiej się nie zmieniają.';
  if (/ì$/.test(head)) return 'Dni tygodnia są męskie, poza niedzielą: *la domenica*.';
  if (/[èéòù]$/.test(head)) return `*${head}* ma akcent na końcu. Takie słowa się nie odmieniają, a rodzaj trzeba zapamiętać: tu ${kind}.`;
  if (/ione$/.test(head) && f) return 'Słowa na -ione są prawie zawsze żeńskie, jak polskie na „-cja”.';
  if (/(trice|udine|gine)$/.test(head)) return `Końcówka -${head.match(/(trice|udine|gine)$/)[1]} to znak rodzaju żeńskiego.`;
  if (/ore$/.test(head) && !f) return 'Słowa na -ore są męskie: *il dottore, il fiore, l’amore*.';
  if (/iere$/.test(head) && !f) return 'Słowa na -iere są męskie: *il cameriere, il bicchiere, il quartiere*.';
  if (/ale$/.test(head) && !f) return 'Słowa na -ale są najczęściej męskie: *il giornale, l’ospedale, l’animale*.';
  if (/o$/.test(head)) return 'Końcówka -o to zwykle rodzaj męski.';
  if (/a$/.test(head)) return 'Końcówka -a to zwykle rodzaj żeński.';
  if (/e$/.test(head)) return `Końcówka -e nie zdradza rodzaju. Tu jest ${kind} i trzeba to zapamiętać razem z rodzajnikiem.`;
  return `To słowo obcego pochodzenia. Większość takich jest męska${f ? ', ale to akurat jest żeńskie' : ' i nie zmienia się w liczbie mnogiej'}.`;
}

/** Why this article and not another, from the first letters of the word after it. */
export function articleReason(item) {
  const { article, rest } = bare(item.fr);
  const start = rest.match(/^(z|gn|ps|s[^aeiouàèìòù]|x|y)/i)?.[1]?.toLowerCase();
  switch (article.toLowerCase()) {
    case 'il':
      return '„Ten” przed zwykłą spółgłoską to *il*. W liczbie mnogiej: *i*.';
    case 'lo':
      return `Słowo zaczyna się na „${start}”, a przed z i s + spółgłoska męskie *il* zmienia się w *lo*. W liczbie mnogiej: *gli*.`;
    case 'la':
      return '„Ta” przed spółgłoską to zawsze *la*. W liczbie mnogiej: *le*.';
    case "l'":
      return item.type[0] === 'f'
        ? `Przed samogłoską *la* skraca się do *l’*. Rodzaj widać za to w *un’${rest}*, z apostrofem. W liczbie mnogiej: *le*.`
        : `Przed samogłoską *lo* skraca się do *l’*. Rodzaj widać za to w *un ${rest}*, bez apostrofu. W liczbie mnogiej: *gli*.`;
    case 'i':
      return 'Kilka rzeczy rodzaju męskiego przed zwykłą spółgłoską: *i*.';
    case 'gli':
      return 'Kilka rzeczy rodzaju męskiego przed samogłoską, z albo s + spółgłoska: *gli*.';
    case 'le':
      return 'Kilka rzeczy rodzaju żeńskiego: zawsze *le*.';
    default:
      return bareReason(rest);
  }
}

const MONTHS = /^(gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)$/;

/** Why some nouns stand without an article. */
function bareReason(word) {
  if (MONTHS.test(word)) return `Miesiące stoją bez rodzajnika i piszą się małą literą: *${word}*, a „w” to *a* albo *in*: *a ${word}*.`;
  if (/^mezz(ogiorno|anotte)$/.test(word)) return `O godzinie mówi się bez rodzajnika: *è ${word}, a ${word}*.`;
  return 'To nazwa własna. Imiona, nazwy miast i większość świąt stoją bez rodzajnika: *Roma, Natale, Pasqua*.';
}

// Masculine plurals in -co: only -ico softens to -ci (simpatico, economico), and antico doesn't.
const HARD_CO = /([^i]co|antico)$/;

/** The four forms of an adjective ("rosso / rossa"), or its two when it ends in -e; null for the rest. */
export function adjectiveForms(item) {
  const [m, f] = item.fr.split(' / ');
  if (/ /.test(m) || (f && / /.test(f))) return null;
  if (!f) return /e$/.test(m) ? [m, m, m.replace(/e$/, 'i'), m.replace(/e$/, 'i')] : null;
  if (!/o$/.test(m) || f !== m.replace(/o$/, 'a')) return null;
  const stem = m.slice(0, -1);
  const mpl = /co$/.test(m) ? (HARD_CO.test(m) ? `${stem}hi` : `${stem}i`) : /go$/.test(m) ? `${stem}hi` : /io$/.test(m) ? stem : `${stem}i`;
  const fpl = /[cg]$/.test(stem) ? `${stem}he` : /(cc|gg)i$/.test(stem) ? `${stem.slice(0, -1)}e` : `${stem}e`; // bianche, sagge, grigie
  return [m, f, mpl, fpl];
}

const wordAbout = (v) => `${v.pl}. Na przykład: *${v.ex.plain}* (${v.ex.pl})`;
const wordLevel = (item) => UNIT_LIST.find((u) => u.id === item.unit)?.level ?? 'C1';
const isNoun = (item) => /^[mf](pl)?$/.test(item.type);

/** What a word in a gap is: a verb form, or the course word it stands for. */
function optionNote(text, item) {
  const known = VOCAB.find((v) => v.id !== item?.id && v.ex.target && normalize(v.ex.target) === normalize(text));
  return describeForm(text, wordLevel(item)) ?? (known ? `*${known.fr}*: ${known.pl}` : null);
}

function explainWord(item, info) {
  const blocks = [];
  const { chosen } = info;
  const wrong = !info.ok && chosen != null;
  if (wrong && typeof chosen === 'object') {
    const heard = info.flash != null; // whole sentences were compared, not words
    blocks.push({
      type: 'options',
      title: heard ? 'Dwa różne zdania' : 'Dwa różne słowa',
      items: heard
        ? [
            { text: chosen.ex.plain, note: chosen.ex.pl, mark: 'yours' },
            { text: item.ex.plain, note: item.ex.pl, mark: 'right' },
          ]
        : [
            { text: chosen.fr, note: wordAbout(chosen), mark: 'yours' },
            { text: item.fr, note: wordAbout(item), mark: 'right' },
          ],
    });
    const [a, b] = [bare(chosen.fr).rest, bare(item.fr).rest].map(normalize);
    if (!heard && levenshtein(a, b) <= Math.min(2, Math.floor(Math.max(a.length, b.length) / 4))) // one letter in four at most
      blocks.push({ type: 'text', title: 'Łatwo je pomylić', text: 'Te słowa wyglądają i brzmią podobnie. Powiedz je na głos jedno po drugim i posłuchaj, w którym miejscu się różnią.' });
  } else if (wrong && isNoun(item) && !info.flash) {
    const { rest } = bare(item.fr);
    const f = item.type[0] === 'f';
    blocks.push({
      type: 'options',
      title: 'Rodzaj męski czy żeński?',
      items: [
        { text: `${chosen}${/'$/.test(chosen) ? '' : ' '}${rest}`, note: `*${chosen}* pasuje do słów rodzaju ${f ? 'męskiego' : 'żeńskiego'}`, mark: 'yours' },
        { text: item.fr.split(' / ')[0], note: `to słowo jest rodzaju ${f ? 'żeńskiego' : 'męskiego'}`, mark: 'right' },
      ],
    });
  } else if (wrong) {
    blocks.push({
      type: 'options',
      items: [
        { text: chosen, note: optionNote(chosen, item), mark: 'yours' },
        { text: info.expected, note: describeForm(info.expected, wordLevel(item)) ?? `*${item.fr}*: ${item.pl}`, mark: 'right' },
      ],
    });
  }

  if (isNoun(item)) blocks.push({ type: 'steps', title: 'Rodzaj i rodzajnik', items: [genderReason(item), articleReason(item)].filter(Boolean) });
  const present = item.type === 'v' ? presentOf(VERBS.find((v) => v.pres.includes(item.fr) && ['essere', 'avere'].includes(v.inf))?.inf ?? item.fr) : null;
  if (present) {
    const target = info.expected ?? null;
    const mark = (form) => (target && normalize(form) === normalize(target) ? 'right' : wrong && typeof chosen === 'string' && normalize(form) === normalize(chosen) ? 'yours' : null);
    blocks.push({ type: 'forms', title: 'Odmiana w czasie teraźniejszym', rows: present.map((form, p) => ({ person: PERSONS[p], form, say: form, mark: mark(form) })) });
  }
  const four = item.type === 'adj' ? adjectiveForms(item) : null;
  if (four) {
    blocks.push({
      type: 'forms',
      title: 'Dopasuj do rzeczownika',
      rows: ['on (il)', 'ona (la)', 'oni (i)', 'one (le)'].map((person, i) => ({ person, form: four[i], say: four[i], mark: null })),
    });
  }
  blocks.push(...readingBlock(item.fr.split(' / ')[0]));
  blocks.push({ type: 'examples', title: 'W zdaniu', items: [{ text: item.ex.plain, meaning: item.ex.pl }] });
  return blocks;
}

// ---------- Grammar and additional exercises ----------

/** What an answer option is: the exercise's own words, those of its lesson, or the verb form. */
export function noteFor(item, option, level) {
  const rule = LESSON_NOTES[explainRule(item)];
  const key = plain(option);
  const flip = /^\p{Lu}/u.test(key) ? key.charAt(0).toLowerCase() + key.slice(1) : key.charAt(0).toUpperCase() + key.slice(1);
  for (const source of [notesOf(item)?.opts, rule?.opts]) {
    if (!source) continue;
    for (const k of [key, flip]) {
      const hit = Object.keys(source).find((x) => plain(x) === k);
      if (hit) return source[hit];
    }
  }
  return describeForm(option, level);
}

/** The level of the exercise, so that a beginner isn't told about tenses that come later. */
const levelOf = (item) => {
  const lesson = LESSONS.find((l) => l.id === explainRule(item));
  return UNIT_LIST.find((u) => u.id === lesson?.after)?.level ?? 'C1';
};

const optionsOf = (item) => (item.exType === 'means' ? item.meanings.map((m) => m.pl) : item.options ?? null);
const answerOf = (item) => (item.exType === 'means' ? item.meanings[0].pl : item.exType === 'cloze' ? item.fr.match(/\{([^}]+)\}/)[1] : item.answer);

function explainGrammar(item, info) {
  const blocks = [];
  const long = reasonFor(item.set ? 'set' : 'lesson', item.set ?? item.lesson, indexOf(item));
  const options = ['mc', 'cloze', 'means'].includes(item.exType) ? optionsOf(item) : null;
  // The reason stands beside the right option. Without options, the card already shows it, unless it has a short one of its own.
  if (!options && long && item.why?.pl !== tied(long)) blocks.push({ type: 'text', title: 'Dlaczego tak', text: long });
  if (options) {
    const right = answerOf(item);
    const chosen = info.ok ? null : typeof info.chosen === 'object' && info.chosen ? info.chosen.pl : info.chosen;
    const order = [chosen, right, ...options].filter((x, i, all) => x != null && all.indexOf(x) === i);
    const items = order.map((text) => ({ text, note: (text === right && long) || noteFor(item, text, levelOf(item)), mark: text === right ? 'right' : text === chosen ? 'yours' : null }));
    // Bare options say nothing new: only those that are explained, and the learner's own.
    const useful = items.filter((x) => x.note || x.mark);
    if (useful.some((x) => x.note)) blocks.push({ type: 'options', title: 'Odpowiedzi jedna po drugiej', items: useful });
  }
  if (item.lesson) blocks.push(...explainLesson({ id: item.lesson }));
  return blocks;
}

/** After an answer. info: { ok, verdict, given, chosen, answer, expected }. */
export function explain(item, info) {
  return tied(item.kind === 'vocab' ? explainWord(item, info) : item.kind === 'conj' ? explainVerbForm(item, info) : explainGrammar(item, info));
}

// ---------- Numbers ----------

const TENS = ['', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta'];

/** A whole number taken apart: [{ text, note }]. */
export function numberParts(n) {
  if (n < 21) return [{ text: numberToItalian(n), note: String(n) }];
  const out = [];
  const thousands = Math.floor(n / 1000);
  if (thousands) out.push({ text: thousands === 1 ? 'mille' : `${numberToItalian(thousands)}mila`, note: String(thousands * 1000) });
  const hundreds = Math.floor((n % 1000) / 100);
  if (hundreds) out.push({ text: hundreds === 1 ? 'cento' : `${numberToItalian(hundreds)}cento`, note: String(hundreds * 100) });
  const rest = n % 100;
  if (rest && rest < 20) out.push({ text: numberToItalian(rest), note: String(rest) });
  else if (rest) {
    out.push({ text: TENS[Math.floor(rest / 10)], note: String(rest - (rest % 10)) });
    if (rest % 10) out.push({ text: numberToItalian(rest % 10), note: String(rest % 10) });
  }
  return out;
}

function numberHints(n) {
  const rest = n % 100;
  const out = [];
  if (rest > 20 && [1, 8].includes(rest % 10)) out.push(`Przed *uno* i *otto* dziesiątka gubi ostatnią literę: *${numberToItalian(rest)}*.`);
  if (rest > 20 && rest % 10 === 3) out.push('*Tre* na końcu złożonej liczby dostaje akcent: *ventitré, trentatré*.');
  if (rest >= 11 && rest <= 16) out.push('Od 11 do 16 „-naście” stoi na końcu, jako -dici: *undici, dodici, tredici*.');
  if (rest >= 17 && rest <= 19) out.push('Od 17 do 19 „-naście” stoi na początku: *diciassette, diciotto, diciannove*.');
  if (n >= 2000) out.push('Jeden tysiąc to *mille*, a kilka tysięcy to -mila: *duemila, tremila*.');
  if ([60, 70].includes(rest - (rest % 10))) out.push('Łatwo pomylić *sessanta* (60) i *settanta* (70): słuchaj, czy w środku jest „ss”, czy „tt”.');
  return out;
}

const wholeOf = (show) => {
  const s = String(show).replace(/€/g, '').trim();
  return /^\d{1,6}$/.test(s) ? Number(s) : null;
};

/** In the numbers drill: how the number is put together, and what the wrong pick would have been. */
export function explainNumber(q, { ok = true, chosen = null } = {}) {
  const blocks = [];
  const spoken = (show) => {
    const [euros, cents] = String(show).replace(/€/g, '').trim().split(',');
    if (!/^\d{1,6}$/.test(euros)) return null;
    const words = numberToItalian(Number(euros));
    if (!/€/.test(q.show)) return cents ? null : words;
    return `${Number(euros) === 1 ? 'un' : words} euro${cents ? ` e ${numberToItalian(Number(cents))}` : ''}`;
  };
  const phone = /^3\d\d \d{3} \d{4}$/.test(q.show);
  const other = !ok && chosen && !phone ? spoken(chosen) : null;
  if (other && other !== q.say) {
    blocks.push({ type: 'options', title: 'Porównaj, jak brzmią', items: [{ text: String(chosen), note: `*${other}*`, mark: 'yours' }, { text: q.show, note: `*${q.say}*`, mark: 'right' }] });
  }
  if (phone) {
    blocks.push({ type: 'text', title: 'Numery telefonów', text: `Włosi czytają je najczęściej cyfra po cyfrze: *${q.say}*. Zapisuj od razu, grupami, a gdy ktoś mówi za szybko, poproś: *Può ripetere, per favore?*` });
    return blocks;
  }
  const [euros, cents] = q.show.replace(/€/g, '').trim().split(',').map(Number);
  const parts = [...numberParts(euros), ...(/€/.test(q.show) ? [{ text: 'euro', note: 'nie zmienia się w liczbie mnogiej' }] : []), ...(cents ? [{ text: 'e', note: 'łączy euro i centy' }, ...numberParts(cents)] : [])];
  if (parts.length > 1) blocks.push({ type: 'options', title: 'Z czego się składa', items: parts });
  const hints = [...new Set([...numberHints(euros), ...(cents ? numberHints(cents) : [])])];
  if (hints.length) blocks.push({ type: 'text', title: 'Na co uważać', text: tied(hints.join(' ')) });
  if (wholeOf(q.show) === null && !cents && !/€/.test(q.show)) return [];
  if (!blocks.length) blocks.push({ type: 'text', title: 'Do zapamiętania', text: `*${q.say}* to ${q.show}. Liczb od 0 do 20 trzeba nauczyć się na pamięć, bo z nich składa się cała reszta.` });
  return blocks;
}

// ---------- Pronunciation ----------

const SOUND_TIPS = {
  's-spell': 'Patrz na litery po „c” i „g”: *e* oraz *i* zmieniają dźwięk, a „h” go pilnuje.',
  's-c': 'Przed *e* oraz *i* litera „c” brzmi [cz], a „g” brzmi [dż]. Wstawione „h” przywraca [k] i [g].',
  's-double': 'Przy podwójnej spółgłosce głos na chwilę się zatrzymuje, a samogłoska przed nią robi się krótsza. Przy pojedynczej samogłoska jest dłuższa.',
  's-stress': 'Nie słuchaj liter, tylko siły: która sylaba jest najgłośniejsza i najdłuższa? Zapisany akcent zawsze oznacza ostatnią.',
};

/** In the listening drill: the two words side by side, and what to listen for. */
export function explainSound(lesson, word, chosen = null) {
  const pair = lesson.pairs.map((g) => g.map((x) => x.split('|'))).find((g) => g.some(([w]) => w === word)) ?? [];
  const about = (w) => {
    const [, meaning = ''] = pair.find(([x]) => x === w) ?? [];
    const rules = readingRules(w);
    const how = rules.length ? rules.join('; ') : 'czyta się dokładnie tak, jak się pisze';
    return `„${meaning}”. ${how.charAt(0).toUpperCase()}${how.slice(1)}.`;
  };
  const items = pair.map(([w]) => ({ text: w, note: about(w), mark: w === word ? 'right' : w === chosen ? 'yours' : null }));
  return [
    { type: 'options', title: 'Posłuchaj różnicy', items: items.sort((a, b) => (b.mark ? 1 : 0) - (a.mark ? 1 : 0)) },
    ...(SOUND_TIPS[lesson.id] ? [{ type: 'text', title: 'Na co zwrócić uwagę', text: SOUND_TIPS[lesson.id] }] : []),
  ];
}
