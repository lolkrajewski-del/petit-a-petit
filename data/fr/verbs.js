// The 30 most useful French verbs, with the forms needed to build four tenses.
// pres: je, tu, il, nous, vous, ils · pp: past participle · aux: auxiliary · fut: future stem.
// The imparfait is derived from the "nous" form (nous parlons → je parlais).

export const PERSONS = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];

export const TENSES = [
  { id: 'pres', en: 'Present', pl: 'Teraźniejszy', fr: 'présent' },
  { id: 'pc', en: 'Past (passé composé)', pl: 'Przeszły (passé composé)', fr: 'passé composé' },
  { id: 'imp', en: 'Past habits (imparfait)', pl: 'Przeszły ciągły (imparfait)', fr: 'imparfait' },
  { id: 'fut', en: 'Future (futur simple)', pl: 'Przyszły (futur simple)', fr: 'futur simple' },
];

export const VERBS = [
  { id: 'etre', inf: 'être', en: 'to be', pl: 'być', pres: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], pp: 'été', aux: 'avoir', fut: 'ser', impStem: 'ét' },
  { id: 'avoir', inf: 'avoir', en: 'to have', pl: 'mieć', pres: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], pp: 'eu', aux: 'avoir', fut: 'aur' },
  { id: 'aller', inf: 'aller', en: 'to go', pl: 'iść; jechać', pres: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], pp: 'allé', aux: 'être', fut: 'ir' },
  { id: 'faire', inf: 'faire', en: 'to do; to make', pl: 'robić', pres: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], pp: 'fait', aux: 'avoir', fut: 'fer' },
  { id: 'dire', inf: 'dire', en: 'to say', pl: 'mówić; powiedzieć', pres: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], pp: 'dit', aux: 'avoir', fut: 'dir' },
  { id: 'pouvoir', inf: 'pouvoir', en: 'can', pl: 'móc', pres: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], pp: 'pu', aux: 'avoir', fut: 'pourr' },
  { id: 'vouloir', inf: 'vouloir', en: 'to want', pl: 'chcieć', pres: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], pp: 'voulu', aux: 'avoir', fut: 'voudr' },
  { id: 'savoir', inf: 'savoir', en: 'to know', pl: 'wiedzieć; umieć', pres: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], pp: 'su', aux: 'avoir', fut: 'saur' },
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
];

const IMP_END = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
const FUT_END = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
const AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
const AGREE = ['(e)', '(e)', '', '(e)s', '(e)(s)', 's'];

/** Conjugated form (without the subject pronoun). */
export function conjugate(verb, tense, p) {
  switch (tense) {
    case 'pres':
      return verb.pres[p];
    case 'imp': {
      let stem = verb.impStem ?? verb.pres[3].replace(/ons$/, '');
      const end = IMP_END[p];
      if (end.startsWith('i')) stem = stem.replace(/ge$/, 'g').replace(/ç$/, 'c');
      return stem + end;
    }
    case 'fut':
      return verb.fut + FUT_END[p];
    case 'pc': {
      if (verb.aux === 'être') return `${ETRE[p]} ${verb.pp}${AGREE[p]}`;
      return `${AVOIR[p]} ${verb.pp}`;
    }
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
