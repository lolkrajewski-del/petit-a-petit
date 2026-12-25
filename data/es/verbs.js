// The 55 most useful Spanish verbs, with the forms needed to build eleven tenses (A1–C1).
// pres: yo, tú, él, nosotros, vosotros, ellos (regular verbs get it built from the ending).
// pp: participle (only when irregular) · fut: irregular future/conditional stem.
// Derived: the imperfecto, futuro and condicional from the infinitive; the indefinido
// from the infinitive (with c → qu, g → gu, z → c before é); the subjuntivo from the
// "yo" form (tengo → tenga), with nosotros/vosotros from the "nosotros" stem for
// stem-changing verbs (`boot`: quiera but queramos); the imperfecto de subjuntivo from the
// "ellos" form of the indefinido (tuvieron → tuviera). Irregular tenses are given in full.

export const PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros / nosotras', 'vosotros / vosotras', 'ellos / ellas / ustedes'];

export const TENSES = [
  { id: 'pres', level: 'A1', en: 'Present (presente)', pl: 'Teraźniejszy (presente)' },
  { id: 'perf', level: 'A1', en: 'Present perfect (pretérito perfecto)', pl: 'Przeszły z "he" (pretérito perfecto)' },
  { id: 'indef', level: 'A2', en: 'Simple past (indefinido)', pl: 'Przeszły prosty (indefinido)' },
  { id: 'imp', level: 'A2', en: 'Past habits (imperfecto)', pl: 'Przeszły ciągły (imperfecto)' },
  { id: 'fut', level: 'A2', en: 'Future (futuro)', pl: 'Przyszły (futuro)' },
  { id: 'cond', level: 'B1', en: 'Conditional (condicional)', pl: 'Tryb przypuszczający (condicional)' },
  { id: 'subj', level: 'B1', en: 'Subjunctive (presente de subjuntivo)', pl: 'Tryb łączący (subjuntivo)' },
  { id: 'pqp', level: 'B1', en: 'Past perfect (pluscuamperfecto)', pl: 'Zaprzeszły (pluscuamperfecto)' },
  { id: 'isubj', level: 'B2', en: 'Past subjunctive (imperfecto de subjuntivo)', pl: 'Łączący przeszły (imperfecto de subjuntivo)' },
  { id: 'condp', level: 'B2', en: 'Past conditional (condicional compuesto)', pl: 'Przypuszczający przeszły (condicional compuesto)' },
  { id: 'pqsubj', level: 'C1', en: 'Past perfect subjunctive (hubiera hablado)', pl: 'Łączący zaprzeszły (hubiera hablado)' },
];

const END = {
  ar: {
    pres: ['o', 'as', 'a', 'amos', 'áis', 'an'],
    indef: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'],
    imp: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'],
    subj: ['e', 'es', 'e', 'emos', 'éis', 'en'],
  },
  er: {
    pres: ['o', 'es', 'e', 'emos', 'éis', 'en'],
    indef: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
    imp: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'],
    subj: ['a', 'as', 'a', 'amos', 'áis', 'an'],
  },
};
END.ir = { ...END.er, pres: ['o', 'es', 'e', 'imos', 'ís', 'en'] };

const FUT = ['é', 'ás', 'á', 'emos', 'éis', 'án'];
const COND = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'];
const HE = ['he', 'has', 'ha', 'hemos', 'habéis', 'han'];
const HABIA = ['había', 'habías', 'había', 'habíamos', 'habíais', 'habían'];
const HABRIA = ['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían'];
const HUBIERA = ['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran'];
const RA = ['ra', 'ras', 'ra', 'ramos', 'rais', 'ran'];
const ACUTE = { a: 'á', e: 'é' };

const group = (inf) => inf.slice(-2).replace('í', 'i');
const stemOf = (inf) => inf.slice(0, -2);
/** Keep the sound before e: busc-é → busqué, lleg-é → llegué, empez-é → empecé. */
const soften = (s) => s.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c');

function v(inf, en, pl, extra = {}) {
  const g = group(inf);
  const stem = stemOf(inf);
  return {
    id: inf.normalize('NFD').replace(/[̀-ͯ]/g, ''),
    inf,
    en,
    pl,
    pres: END[g].pres.map((e) => stem + e),
    pp: stem + (g === 'ar' ? 'ado' : 'ido'),
    aux: 'haber',
    ...extra,
    group: g,
  };
}

export const VERBS = [
  v('ser', 'to be (who, what)', 'być (kim, czym)', {
    pres: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
    indef: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imp: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
    subj: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'],
  }),
  v('estar', 'to be (where, how)', 'być (gdzie, jak)', {
    pres: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
    indef: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
    subj: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'],
  }),
  v('tener', 'to have', 'mieć', {
    pres: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
    indef: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
    fut: 'tendr',
  }),
  v('hacer', 'to do; to make', 'robić', {
    pres: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
    pp: 'hecho',
    indef: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
    fut: 'har',
  }),
  v('ir', 'to go', 'iść; jechać', {
    pres: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
    indef: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imp: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
    subj: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
  }),
  v('poder', 'can; to be able', 'móc', {
    pres: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
    indef: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
    fut: 'podr',
    boot: true,
  }),
  v('decir', 'to say; to tell', 'mówić; powiedzieć', {
    pres: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
    pp: 'dicho',
    indef: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
    fut: 'dir',
  }),
  v('querer', 'to want; to love', 'chcieć; kochać', {
    pres: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
    indef: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
    fut: 'querr',
    boot: true,
  }),
  v('saber', 'to know (facts); can (skills)', 'wiedzieć; umieć', {
    pres: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
    indef: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'],
    fut: 'sabr',
    subj: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'],
  }),
  v('ver', 'to see; to watch', 'widzieć; oglądać', {
    pres: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
    pp: 'visto',
    indef: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
    imp: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
  }),
  v('dar', 'to give', 'dawać', {
    pres: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
    indef: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
    subj: ['dé', 'des', 'dé', 'demos', 'deis', 'den'],
  }),
  v('venir', 'to come', 'przychodzić; przyjeżdżać', {
    pres: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
    indef: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
    fut: 'vendr',
  }),
  v('poner', 'to put', 'kłaść; stawiać', {
    pres: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
    pp: 'puesto',
    indef: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
    fut: 'pondr',
  }),
  v('salir', 'to go out; to leave', 'wychodzić; wyjeżdżać', {
    pres: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'],
    fut: 'saldr',
  }),
  v('traer', 'to bring', 'przynosić', {
    pres: ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'],
    pp: 'traído',
    indef: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajisteis', 'trajeron'],
  }),
  v('conocer', 'to know (people, places)', 'znać; poznawać', {
    pres: ['conozco', 'conoces', 'conoce', 'conocemos', 'conocéis', 'conocen'],
  }),
  v('conducir', 'to drive', 'prowadzić (samochód)', {
    pres: ['conduzco', 'conduces', 'conduce', 'conducimos', 'conducís', 'conducen'],
    indef: ['conduje', 'condujiste', 'condujo', 'condujimos', 'condujisteis', 'condujeron'],
  }),
  v('oír', 'to hear', 'słyszeć', {
    pres: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'],
    pp: 'oído',
    indef: ['oí', 'oíste', 'oyó', 'oímos', 'oísteis', 'oyeron'],
    fut: 'oir',
  }),
  v('hablar', 'to speak', 'mówić'),
  v('comer', 'to eat', 'jeść'),
  v('vivir', 'to live', 'mieszkać; żyć'),
  v('trabajar', 'to work', 'pracować'),
  v('estudiar', 'to study', 'uczyć się; studiować'),
  v('tomar', 'to take; to have (food, drink)', 'brać; pić; jeść'),
  v('llamar', 'to call', 'dzwonić; wołać'),
  v('llegar', 'to arrive', 'przyjeżdżać; przychodzić'),
  v('buscar', 'to look for', 'szukać'),
  v('pagar', 'to pay', 'płacić'),
  v('comprar', 'to buy', 'kupować'),
  v('llevar', 'to carry; to wear', 'nosić; zabierać'),
  v('necesitar', 'to need', 'potrzebować'),
  v('esperar', 'to wait; to hope', 'czekać; mieć nadzieję'),
  v('empezar', 'to begin', 'zaczynać', {
    pres: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'],
    boot: true,
  }),
  v('pensar', 'to think', 'myśleć', {
    pres: ['pienso', 'piensas', 'piensa', 'pensamos', 'pensáis', 'piensan'],
    boot: true,
  }),
  v('cerrar', 'to close', 'zamykać', {
    pres: ['cierro', 'cierras', 'cierra', 'cerramos', 'cerráis', 'cierran'],
    boot: true,
  }),
  v('entender', 'to understand', 'rozumieć', {
    pres: ['entiendo', 'entiendes', 'entiende', 'entendemos', 'entendéis', 'entienden'],
    boot: true,
  }),
  v('perder', 'to lose', 'gubić; tracić', {
    pres: ['pierdo', 'pierdes', 'pierde', 'perdemos', 'perdéis', 'pierden'],
    boot: true,
  }),
  v('volver', 'to come back', 'wracać', {
    pres: ['vuelvo', 'vuelves', 'vuelve', 'volvemos', 'volvéis', 'vuelven'],
    pp: 'vuelto',
    boot: true,
  }),
  v('encontrar', 'to find', 'znajdować', {
    pres: ['encuentro', 'encuentras', 'encuentra', 'encontramos', 'encontráis', 'encuentran'],
    boot: true,
  }),
  v('recordar', 'to remember', 'pamiętać', {
    pres: ['recuerdo', 'recuerdas', 'recuerda', 'recordamos', 'recordáis', 'recuerdan'],
    boot: true,
  }),
  v('contar', 'to tell; to count', 'opowiadać; liczyć', {
    pres: ['cuento', 'cuentas', 'cuenta', 'contamos', 'contáis', 'cuentan'],
    boot: true,
  }),
  v('jugar', 'to play', 'grać; bawić się', {
    pres: ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'],
    boot: true,
  }),
  v('dormir', 'to sleep', 'spać', {
    pres: ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'],
    indef: ['dormí', 'dormiste', 'durmió', 'dormimos', 'dormisteis', 'durmieron'],
    subj: ['duerma', 'duermas', 'duerma', 'durmamos', 'durmáis', 'duerman'],
  }),
  v('pedir', 'to ask for; to order', 'prosić; zamawiać', {
    pres: ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'],
    indef: ['pedí', 'pediste', 'pidió', 'pedimos', 'pedisteis', 'pidieron'],
  }),
  v('seguir', 'to follow; to continue', 'iść za; kontynuować', {
    pres: ['sigo', 'sigues', 'sigue', 'seguimos', 'seguís', 'siguen'],
    indef: ['seguí', 'seguiste', 'siguió', 'seguimos', 'seguisteis', 'siguieron'],
  }),
  v('sentir', 'to feel; to be sorry', 'czuć; żałować', {
    pres: ['siento', 'sientes', 'siente', 'sentimos', 'sentís', 'sienten'],
    indef: ['sentí', 'sentiste', 'sintió', 'sentimos', 'sentisteis', 'sintieron'],
    subj: ['sienta', 'sientas', 'sienta', 'sintamos', 'sintáis', 'sientan'],
  }),
  v('preferir', 'to prefer', 'woleć', {
    pres: ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'preferís', 'prefieren'],
    indef: ['preferí', 'preferiste', 'prefirió', 'preferimos', 'preferisteis', 'prefirieron'],
    subj: ['prefiera', 'prefieras', 'prefiera', 'prefiramos', 'prefiráis', 'prefieran'],
  }),
  v('leer', 'to read', 'czytać', {
    pp: 'leído',
    indef: ['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron'],
  }),
  v('creer', 'to believe; to think', 'wierzyć; sądzić', {
    pp: 'creído',
    indef: ['creí', 'creíste', 'creyó', 'creímos', 'creísteis', 'creyeron'],
  }),
  v('escribir', 'to write', 'pisać', { pp: 'escrito' }),
  v('abrir', 'to open', 'otwierać', { pp: 'abierto' }),
  v('beber', 'to drink', 'pić'),
  v('aprender', 'to learn', 'uczyć się (czegoś)'),
  v('deber', 'must; to owe', 'musieć; mieć obowiązek; być winnym'),
  v('vender', 'to sell', 'sprzedawać'),
];

/** Conjugated form, without the subject pronoun. */
export function conjugate(verb, tense, p) {
  const g = verb.group;
  const stem = stemOf(verb.inf);
  switch (tense) {
    case 'pres':
      return verb.pres[p];
    case 'perf':
      return `${HE[p]} ${verb.pp}`;
    case 'pqp':
      return `${HABIA[p]} ${verb.pp}`;
    case 'condp':
      return `${HABRIA[p]} ${verb.pp}`;
    case 'pqsubj':
      return `${HUBIERA[p]} ${verb.pp}`;
    case 'isubj': {
      const base = conjugate(verb, 'indef', 5).replace(/ron$/, '');
      return (p === 3 ? base.replace(/[ae]$/, (x) => ACUTE[x]) : base) + RA[p];
    }
    case 'indef':
      if (verb.indef) return verb.indef[p];
      return (p === 0 && g === 'ar' ? soften(stem) : stem) + END[g].indef[p];
    case 'imp':
      return verb.imp?.[p] ?? stem + END[g].imp[p];
    case 'fut':
      return (verb.fut ?? verb.inf) + FUT[p];
    case 'cond':
      return (verb.fut ?? verb.inf) + COND[p];
    case 'subj': {
      if (verb.subj) return verb.subj[p];
      let s = verb.pres[0].replace(/o$/, '');
      if (verb.boot && (p === 3 || p === 4)) s = verb.pres[3].replace(/[aei]mos$/, '');
      return (g === 'ar' ? soften(s) : s) + END[g].subj[p];
    }
    default:
      throw new Error(`Unknown tense ${tense}`);
  }
}

const SUBJECTS = [['yo'], ['tú'], ['él', 'ella', 'usted'], ['nosotros', 'nosotras'], ['vosotros', 'vosotras'], ['ellos', 'ellas', 'ustedes']];

// What a subjunctive form is practised after: "que yo sea", "si yo fuera".
const LINK = { subj: 'que', isubj: 'si', pqsubj: 'si' };
/** The past subjunctive has twin forms, -ra and -se: hablara = hablase, hubiera = hubiese. */
const twin = (form) => form.replace(/^(\S+)r(a|as|amos|ais|an)(?=\s|$)/, (_, a, b) => `${a}s${b.replace('a', 'e').replace('ais', 'eis')}`);

/**
 * One conjugation exercise: what to show, which answers count (with or without a
 * pronoun, since Spanish usually drops it) and what to say aloud. The subjunctives are
 * drilled after a cue ("que yo", "si yo"), which may be typed or left out.
 */
export function conj(verb, tense, p) {
  const form = conjugate(verb, tense, p);
  const link = LINK[tense];
  const pro = SUBJECTS[p];
  const forms = link === 'si' ? [form, twin(form)] : [form];
  const accept = forms.flatMap((f) => [f, ...pro.map((x) => `${x} ${f}`)]);
  if (link) accept.push(...accept.map((a) => `${link} ${a}`));
  const cue = link ? `${link} ${pro[0]}` : undefined;
  const full = `${cue ?? pro[0]} ${form}`;
  return { form, full, accept: [...new Set(accept)], say: full, cue };
}
