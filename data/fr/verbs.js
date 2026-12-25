// The 50 most useful French verbs, with the forms needed to build ten tenses (A1–C1).
// pres: je, tu, il, nous, vous, ils · pp: past participle · aux: auxiliary · fut: future stem.
// Derived: imparfait from the "nous" form (nous parlons → je parlais); conditionnel from
// the future stem with imparfait endings (je parlerais); subjonctif from the "ils" form
// (ils parlent → que je parle) and the imparfait for nous/vous; plus-que-parfait from the
// imparfait of the auxiliary; conditionnel passé and subjonctif passé from the same two
// moods of the auxiliary. Seven verbs have an irregular subjonctif, given as `subj`.
// The passé simple is regular for -er, -ir and most -re verbs; PASSE_SIMPLE lists the rest.

export const PERSONS = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];

export const TENSES = [
  { id: 'pres', level: 'A1', en: 'Present', pl: 'Teraźniejszy', fr: 'présent' },
  { id: 'pc', level: 'A1', en: 'Past (passé composé)', pl: 'Przeszły (passé composé)', fr: 'passé composé' },
  { id: 'imp', level: 'A2', en: 'Past habits (imparfait)', pl: 'Przeszły ciągły (imparfait)', fr: 'imparfait' },
  { id: 'fut', level: 'A2', en: 'Future (futur simple)', pl: 'Przyszły (futur simple)', fr: 'futur simple' },
  { id: 'cond', level: 'B1', en: 'Conditional (conditionnel)', pl: 'Tryb przypuszczający (conditionnel)', fr: 'conditionnel présent' },
  { id: 'subj', level: 'B1', en: 'Subjunctive (subjonctif)', pl: 'Tryb łączący (subjonctif)', fr: 'subjonctif présent' },
  { id: 'pqp', level: 'B1', en: 'Past perfect (plus-que-parfait)', pl: 'Zaprzeszły (plus-que-parfait)', fr: 'plus-que-parfait' },
  { id: 'condp', level: 'B2', en: 'Past conditional (conditionnel passé)', pl: 'Przypuszczający przeszły (conditionnel passé)', fr: 'conditionnel passé' },
  { id: 'subjp', level: 'B2', en: 'Past subjunctive (subjonctif passé)', pl: 'Łączący przeszły (subjonctif passé)', fr: 'subjonctif passé' },
  { id: 'ps', level: 'C1', en: 'Literary past (passé simple)', pl: 'Przeszły literacki (passé simple)', fr: 'passé simple' },
];

export const VERBS = [
  { id: 'etre', inf: 'être', en: 'to be', pl: 'być', pres: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], pp: 'été', aux: 'avoir', fut: 'ser', impStem: 'ét', subj: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'] },
  { id: 'avoir', inf: 'avoir', en: 'to have', pl: 'mieć', pres: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], pp: 'eu', aux: 'avoir', fut: 'aur', subj: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'] },
  { id: 'aller', inf: 'aller', en: 'to go', pl: 'iść; jechać', pres: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], pp: 'allé', aux: 'être', fut: 'ir', subj: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'] },
  { id: 'faire', inf: 'faire', en: 'to do; to make', pl: 'robić', pres: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], pp: 'fait', aux: 'avoir', fut: 'fer', subj: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'] },
  { id: 'dire', inf: 'dire', en: 'to say', pl: 'mówić; powiedzieć', pres: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], pp: 'dit', aux: 'avoir', fut: 'dir' },
  { id: 'pouvoir', inf: 'pouvoir', en: 'can', pl: 'móc', pres: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], pp: 'pu', aux: 'avoir', fut: 'pourr', subj: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'] },
  { id: 'vouloir', inf: 'vouloir', en: 'to want', pl: 'chcieć', pres: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], pp: 'voulu', aux: 'avoir', fut: 'voudr', subj: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'] },
  { id: 'savoir', inf: 'savoir', en: 'to know', pl: 'wiedzieć; umieć', pres: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], pp: 'su', aux: 'avoir', fut: 'saur', subj: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'] },
  { id: 'devoir', inf: 'devoir', en: 'must', pl: 'musieć', pres: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], pp: 'dû', aux: 'avoir', fut: 'devr' },
  { id: 'venir', inf: 'venir', en: 'to come', pl: 'przychodzić', pres: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], pp: 'venu', aux: 'être', fut: 'viendr' },
  { id: 'prendre', inf: 'prendre', en: 'to take', pl: 'brać', pres: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], pp: 'pris', aux: 'avoir', fut: 'prendr' },
  { id: 'voir', inf: 'voir', en: 'to see', pl: 'widzieć', pres: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], pp: 'vu', aux: 'avoir', fut: 'verr' },
  { id: 'mettre', inf: 'mettre', en: 'to put', pl: 'kłaść; zakładać', pres: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], pp: 'mis', aux: 'avoir', fut: 'mettr' },
  { id: 'parler', inf: 'parler', en: 'to speak', pl: 'mówić', pres: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'], pp: 'parlé', aux: 'avoir', fut: 'parler' },
  { id: 'aimer', inf: 'aimer', en: 'to love; to like', pl: 'kochać; lubić', pres: ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'], pp: 'aimé', aux: 'avoir', fut: 'aimer' },
  { id: 'manger', inf: 'manger', en: 'to eat', pl: 'jeść', pres: ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'], pp: 'mangé', aux: 'avoir', fut: 'manger' },
  { id: 'habiter', inf: 'habiter', en: 'to live', pl: 'mieszkać', pres: ['habite', 'habites', 'habite', 'habitons', 'habitez', 'habitent'], pp: 'habité', aux: 'avoir', fut: 'habiter' },
  { id: 'acheter', inf: 'acheter', en: 'to buy', pl: 'kupować', pres: ['achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'], pp: 'acheté', aux: 'avoir', fut: 'achèter' },
  { id: 'appeler', inf: 'appeler', en: 'to call', pl: 'dzwonić; wołać', pres: ['appelle', 'appelles', 'appelle', 'appelons', 'appelez', 'appellent'], pp: 'appelé', aux: 'avoir', fut: 'appeller' },
  { id: 'finir', inf: 'finir', en: 'to finish', pl: 'kończyć', pres: ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'], pp: 'fini', aux: 'avoir', fut: 'finir' },
  { id: 'partir', inf: 'partir', en: 'to leave', pl: 'wyjeżdżać', pres: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], pp: 'parti', aux: 'être', fut: 'partir' },
  { id: 'sortir', inf: 'sortir', en: 'to go out', pl: 'wychodzić', pres: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], pp: 'sorti', aux: 'être', fut: 'sortir' },
  { id: 'dormir', inf: 'dormir', en: 'to sleep', pl: 'spać', pres: ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'], pp: 'dormi', aux: 'avoir', fut: 'dormir' },
  { id: 'boire', inf: 'boire', en: 'to drink', pl: 'pić', pres: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], pp: 'bu', aux: 'avoir', fut: 'boir' },
  { id: 'lire', inf: 'lire', en: 'to read', pl: 'czytać', pres: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'], pp: 'lu', aux: 'avoir', fut: 'lir' },
  { id: 'ecrire', inf: 'écrire', en: 'to write', pl: 'pisać', pres: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], pp: 'écrit', aux: 'avoir', fut: 'écrir' },
  { id: 'connaitre', inf: 'connaître', en: 'to know (people)', pl: 'znać', pres: ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'], pp: 'connu', aux: 'avoir', fut: 'connaîtr' },
  { id: 'comprendre', inf: 'comprendre', en: 'to understand', pl: 'rozumieć', pres: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'], pp: 'compris', aux: 'avoir', fut: 'comprendr' },
  { id: 'attendre', inf: 'attendre', en: 'to wait', pl: 'czekać', pres: ['attends', 'attends', 'attend', 'attendons', 'attendez', 'attendent'], pp: 'attendu', aux: 'avoir', fut: 'attendr' },
  { id: 'croire', inf: 'croire', en: 'to believe', pl: 'wierzyć', pres: ['crois', 'crois', 'croit', 'croyons', 'croyez', 'croient'], pp: 'cru', aux: 'avoir', fut: 'croir' },
  { id: 'devenir', inf: 'devenir', en: 'to become', pl: 'stawać się', pres: ['deviens', 'deviens', 'devient', 'devenons', 'devenez', 'deviennent'], pp: 'devenu', aux: 'être', fut: 'deviendr' },
  { id: 'tenir', inf: 'tenir', en: 'to hold', pl: 'trzymać', pres: ['tiens', 'tiens', 'tient', 'tenons', 'tenez', 'tiennent'], pp: 'tenu', aux: 'avoir', fut: 'tiendr' },
  { id: 'vivre', inf: 'vivre', en: 'to live', pl: 'żyć', pres: ['vis', 'vis', 'vit', 'vivons', 'vivez', 'vivent'], pp: 'vécu', aux: 'avoir', fut: 'vivr' },
  { id: 'recevoir', inf: 'recevoir', en: 'to receive', pl: 'otrzymywać', pres: ['reçois', 'reçois', 'reçoit', 'recevons', 'recevez', 'reçoivent'], pp: 'reçu', aux: 'avoir', fut: 'recevr' },
  { id: 'ouvrir', inf: 'ouvrir', en: 'to open', pl: 'otwierać', pres: ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent'], pp: 'ouvert', aux: 'avoir', fut: 'ouvrir' },
  { id: 'suivre', inf: 'suivre', en: 'to follow', pl: 'iść za; śledzić', pres: ['suis', 'suis', 'suit', 'suivons', 'suivez', 'suivent'], pp: 'suivi', aux: 'avoir', fut: 'suivr' },
  { id: 'choisir', inf: 'choisir', en: 'to choose', pl: 'wybierać', pres: ['choisis', 'choisis', 'choisit', 'choisissons', 'choisissez', 'choisissent'], pp: 'choisi', aux: 'avoir', fut: 'choisir' },
  { id: 'repondre', inf: 'répondre', en: 'to answer', pl: 'odpowiadać', pres: ['réponds', 'réponds', 'répond', 'répondons', 'répondez', 'répondent'], pp: 'répondu', aux: 'avoir', fut: 'répondr' },
  { id: 'entendre', inf: 'entendre', en: 'to hear', pl: 'słyszeć', pres: ['entends', 'entends', 'entend', 'entendons', 'entendez', 'entendent'], pp: 'entendu', aux: 'avoir', fut: 'entendr' },
  { id: 'perdre', inf: 'perdre', en: 'to lose', pl: 'tracić; gubić', pres: ['perds', 'perds', 'perd', 'perdons', 'perdez', 'perdent'], pp: 'perdu', aux: 'avoir', fut: 'perdr' },
  { id: 'apprendre', inf: 'apprendre', en: 'to learn', pl: 'uczyć się', pres: ['apprends', 'apprends', 'apprend', 'apprenons', 'apprenez', 'apprennent'], pp: 'appris', aux: 'avoir', fut: 'apprendr' },
  { id: 'commencer', inf: 'commencer', en: 'to begin', pl: 'zaczynać', pres: ['commence', 'commences', 'commence', 'commençons', 'commencez', 'commencent'], pp: 'commencé', aux: 'avoir', fut: 'commencer' },
  { id: 'payer', inf: 'payer', en: 'to pay', pl: 'płacić', pres: ['paie', 'paies', 'paie', 'payons', 'payez', 'paient'], pp: 'payé', aux: 'avoir', fut: 'paier' },
  { id: 'envoyer', inf: 'envoyer', en: 'to send', pl: 'wysyłać', pres: ['envoie', 'envoies', 'envoie', 'envoyons', 'envoyez', 'envoient'], pp: 'envoyé', aux: 'avoir', fut: 'enverr' },
  { id: 'conduire', inf: 'conduire', en: 'to drive', pl: 'prowadzić (samochód)', pres: ['conduis', 'conduis', 'conduit', 'conduisons', 'conduisez', 'conduisent'], pp: 'conduit', aux: 'avoir', fut: 'conduir' },
  { id: 'rester', inf: 'rester', en: 'to stay', pl: 'zostawać', pres: ['reste', 'restes', 'reste', 'restons', 'restez', 'restent'], pp: 'resté', aux: 'être', fut: 'rester' },
  { id: 'arriver', inf: 'arriver', en: 'to arrive', pl: 'przyjeżdżać; przychodzić', pres: ['arrive', 'arrives', 'arrive', 'arrivons', 'arrivez', 'arrivent'], pp: 'arrivé', aux: 'être', fut: 'arriver' },
  { id: 'tomber', inf: 'tomber', en: 'to fall', pl: 'upadać', pres: ['tombe', 'tombes', 'tombe', 'tombons', 'tombez', 'tombent'], pp: 'tombé', aux: 'être', fut: 'tomber' },
  { id: 'naitre', inf: 'naître', en: 'to be born', pl: 'rodzić się', pres: ['nais', 'nais', 'naît', 'naissons', 'naissez', 'naissent'], pp: 'né', aux: 'être', fut: 'naîtr' },
  { id: 'mourir', inf: 'mourir', en: 'to die', pl: 'umierać', pres: ['meurs', 'meurs', 'meurt', 'mourons', 'mourez', 'meurent'], pp: 'mort', aux: 'être', fut: 'mourr' },
];

const IMP_END = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
const FUT_END = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
const AGREE = ['(e)', '(e)', '', '(e)s', '(e)(s)', 's'];
const SUBJ_END = ['e', 'es', 'e', 'ions', 'iez', 'ent'];
const ETRE_IMP = ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'];
const AVOIR_IMP = ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'];
const ETRE_COND = ['serais', 'serais', 'serait', 'serions', 'seriez', 'seraient'];
const AVOIR_COND = ['aurais', 'aurais', 'aurait', 'aurions', 'auriez', 'auraient'];
const ETRE_SUBJ = ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'];
const AVOIR_SUBJ = ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'];

// Passé simple: the "il" form without -t for verbs that do not follow their infinitive
// (être → fu-t). Every one ends in -i, -u or -in and takes the same endings.
const PASSE_SIMPLE = {
  être: 'fu', avoir: 'eu', faire: 'fi', dire: 'di', pouvoir: 'pu', vouloir: 'voulu', savoir: 'su', devoir: 'du',
  venir: 'vin', devenir: 'devin', tenir: 'tin', prendre: 'pri', comprendre: 'compri', apprendre: 'appri', voir: 'vi', mettre: 'mi',
  boire: 'bu', lire: 'lu', écrire: 'écrivi', connaître: 'connu', croire: 'cru', vivre: 'vécu', recevoir: 'reçu', suivre: 'suivi',
  conduire: 'conduisi', naître: 'naqui', mourir: 'mouru',
};
const PS_ER = ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent'];
const PS_END = ['s', 's', 't', 'mes', 'tes', 'rent'];
const HAT = { i: 'î', u: 'û' };

function passeSimple(verb, p) {
  if (verb.inf.endsWith('er')) {
    // Keep the soft sound before a: je mangeai, je commençai (but ils mangèrent).
    let stem = verb.inf.slice(0, -2);
    if (p < 5) stem = stem.replace(/g$/, 'ge').replace(/c$/, 'ç');
    return stem + PS_ER[p];
  }
  const base = PASSE_SIMPLE[verb.inf] ?? (verb.inf.endsWith('ir') ? verb.inf.slice(0, -1) : `${verb.inf.slice(0, -2)}i`);
  // nous and vous take a circumflex: nous finîmes, vous fûtes, nous vînmes.
  const hat = p === 3 || p === 4 ? base.replace(/[iu](?=n?$)/, (x) => HAT[x]) : base;
  return hat + PS_END[p];
}

function imparfait(verb, p) {
  let stem = verb.impStem ?? verb.pres[3].replace(/ons$/, '');
  const end = IMP_END[p];
  if (end.startsWith('i')) stem = stem.replace(/ge$/, 'g').replace(/ç$/, 'c');
  return stem + end;
}

/** Compound past: auxiliary form + participle, with agreement shown for être verbs. */
function compound(verb, p, etre, avoir) {
  if (verb.aux === 'être') return `${etre[p]} ${verb.pp}${AGREE[p]}`;
  return `${avoir[p]} ${verb.pp}`;
}

/** Conjugated form (without the subject pronoun, or "que" in the subjonctif). */
export function conjugate(verb, tense, p) {
  switch (tense) {
    case 'pres':
      return verb.pres[p];
    case 'imp':
      return imparfait(verb, p);
    case 'fut':
      return verb.fut + FUT_END[p];
    case 'cond':
      return verb.fut + IMP_END[p];
    case 'subj':
      if (verb.subj) return verb.subj[p];
      // nous/vous look like the imparfait; the others come from "ils" (ils prennent → que je prenne).
      return p === 3 || p === 4 ? imparfait(verb, p) : verb.pres[5].replace(/ent$/, '') + SUBJ_END[p];
    case 'pc':
      return compound(verb, p, ETRE, AVOIR);
    case 'pqp':
      return compound(verb, p, ETRE_IMP, AVOIR_IMP);
    case 'condp':
      return compound(verb, p, ETRE_COND, AVOIR_COND);
    case 'subjp':
      return compound(verb, p, ETRE_SUBJ, AVOIR_SUBJ);
    case 'ps':
      return passeSimple(verb, p);
    default:
      throw new Error(`Unknown tense ${tense}`);
  }
}

/** Subject pronoun to show before a form, with elision (j'ai, j'habite). */
export function pronounFor(p, form) {
  const subj = ['je', 'tu', 'il', 'nous', 'vous', 'ils'][p];
  if (p === 0 && /^[aeiouéèêhâîôûœ]/i.test(form)) return "j'";
  return subj + ' ';
}

export function fullForm(verb, tense, p) {
  const form = conjugate(verb, tense, p);
  return pronounFor(p, form) + form;
}
