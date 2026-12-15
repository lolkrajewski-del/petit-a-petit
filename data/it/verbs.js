// The 30 most useful Italian verbs, with the forms needed to build four tenses.
// pres: io, tu, lui/lei, noi, voi, loro · pp: participle · aux: auxiliary · fut: future stem.
// The imperfetto is regular for almost every verb: drop -re and add -vo, -vi, -va…
// (parlare → parlavo). Exceptions give impStem (fare → face-vo) or the full imp list.

export const PERSONS = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];
const SUBJ = ['io', 'tu', 'lui', 'noi', 'voi', 'loro'];

export const TENSES = [
  { id: 'pres', level: 'A1', pl: 'Teraźniejszy (presente)', en: 'Present (presente)' },
  { id: 'pc', level: 'A2', pl: 'Przeszły (passato prossimo)', en: 'Past (passato prossimo)' },
  { id: 'imp', level: 'A2', pl: 'Przeszły ciągły (imperfetto)', en: 'Past habits (imperfetto)' },
  { id: 'fut', level: 'A2', pl: 'Przyszły (futuro)', en: 'Future (futuro semplice)' },
];

export const VERBS = [
  { id: 'essere', inf: 'essere', pl: 'być', pres: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], pp: 'stato', aux: 'essere', fut: 'sar', imp: ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano'] },
  { id: 'avere', inf: 'avere', pl: 'mieć', pres: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], pp: 'avuto', aux: 'avere', fut: 'avr' },
  { id: 'fare', inf: 'fare', pl: 'robić', pres: ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], pp: 'fatto', aux: 'avere', fut: 'far', impStem: 'face' },
  { id: 'andare', inf: 'andare', pl: 'iść; jechać', pres: ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], pp: 'andato', aux: 'essere', fut: 'andr' },
  { id: 'venire', inf: 'venire', pl: 'przychodzić', pres: ['vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], pp: 'venuto', aux: 'essere', fut: 'verr' },
  { id: 'volere', inf: 'volere', pl: 'chcieć', pres: ['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], pp: 'voluto', aux: 'avere', fut: 'vorr' },
  { id: 'potere', inf: 'potere', pl: 'móc', pres: ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], pp: 'potuto', aux: 'avere', fut: 'potr' },
  { id: 'dovere', inf: 'dovere', pl: 'musieć', pres: ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], pp: 'dovuto', aux: 'avere', fut: 'dovr' },
  { id: 'sapere', inf: 'sapere', pl: 'wiedzieć; umieć', pres: ['so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno'], pp: 'saputo', aux: 'avere', fut: 'sapr' },
  { id: 'dire', inf: 'dire', pl: 'mówić; powiedzieć', pres: ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], pp: 'detto', aux: 'avere', fut: 'dir', impStem: 'dice' },
  { id: 'stare', inf: 'stare', pl: 'mieć się; zostawać', pres: ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], pp: 'stato', aux: 'essere', fut: 'star' },
  { id: 'dare', inf: 'dare', pl: 'dawać', pres: ['do', 'dai', 'dà', 'diamo', 'date', 'danno'], pp: 'dato', aux: 'avere', fut: 'dar' },
  { id: 'prendere', inf: 'prendere', pl: 'brać', pres: ['prendo', 'prendi', 'prende', 'prendiamo', 'prendete', 'prendono'], pp: 'preso', aux: 'avere', fut: 'prender' },
  { id: 'vedere', inf: 'vedere', pl: 'widzieć', pres: ['vedo', 'vedi', 'vede', 'vediamo', 'vedete', 'vedono'], pp: 'visto', aux: 'avere', fut: 'vedr' },
  { id: 'parlare', inf: 'parlare', pl: 'mówić', pres: ['parlo', 'parli', 'parla', 'parliamo', 'parlate', 'parlano'], pp: 'parlato', aux: 'avere', fut: 'parler' },
  { id: 'mangiare', inf: 'mangiare', pl: 'jeść', pres: ['mangio', 'mangi', 'mangia', 'mangiamo', 'mangiate', 'mangiano'], pp: 'mangiato', aux: 'avere', fut: 'manger' },
  { id: 'abitare', inf: 'abitare', pl: 'mieszkać', pres: ['abito', 'abiti', 'abita', 'abitiamo', 'abitate', 'abitano'], pp: 'abitato', aux: 'avere', fut: 'abiter' },
  { id: 'lavorare', inf: 'lavorare', pl: 'pracować', pres: ['lavoro', 'lavori', 'lavora', 'lavoriamo', 'lavorate', 'lavorano'], pp: 'lavorato', aux: 'avere', fut: 'lavorer' },
  { id: 'comprare', inf: 'comprare', pl: 'kupować', pres: ['compro', 'compri', 'compra', 'compriamo', 'comprate', 'comprano'], pp: 'comprato', aux: 'avere', fut: 'comprer' },
  { id: 'arrivare', inf: 'arrivare', pl: 'przyjeżdżać', pres: ['arrivo', 'arrivi', 'arriva', 'arriviamo', 'arrivate', 'arrivano'], pp: 'arrivato', aux: 'essere', fut: 'arriver' },
  { id: 'tornare', inf: 'tornare', pl: 'wracać', pres: ['torno', 'torni', 'torna', 'torniamo', 'tornate', 'tornano'], pp: 'tornato', aux: 'essere', fut: 'torner' },
  { id: 'capire', inf: 'capire', pl: 'rozumieć', pres: ['capisco', 'capisci', 'capisce', 'capiamo', 'capite', 'capiscono'], pp: 'capito', aux: 'avere', fut: 'capir' },
  { id: 'finire', inf: 'finire', pl: 'kończyć', pres: ['finisco', 'finisci', 'finisce', 'finiamo', 'finite', 'finiscono'], pp: 'finito', aux: 'avere', fut: 'finir' },
  { id: 'dormire', inf: 'dormire', pl: 'spać', pres: ['dormo', 'dormi', 'dorme', 'dormiamo', 'dormite', 'dormono'], pp: 'dormito', aux: 'avere', fut: 'dormir' },
  { id: 'partire', inf: 'partire', pl: 'wyjeżdżać', pres: ['parto', 'parti', 'parte', 'partiamo', 'partite', 'partono'], pp: 'partito', aux: 'essere', fut: 'partir' },
  { id: 'uscire', inf: 'uscire', pl: 'wychodzić', pres: ['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'], pp: 'uscito', aux: 'essere', fut: 'uscir' },
  { id: 'bere', inf: 'bere', pl: 'pić', pres: ['bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'], pp: 'bevuto', aux: 'avere', fut: 'berr', impStem: 'beve' },
  { id: 'leggere', inf: 'leggere', pl: 'czytać', pres: ['leggo', 'leggi', 'legge', 'leggiamo', 'leggete', 'leggono'], pp: 'letto', aux: 'avere', fut: 'legger' },
  { id: 'scrivere', inf: 'scrivere', pl: 'pisać', pres: ['scrivo', 'scrivi', 'scrive', 'scriviamo', 'scrivete', 'scrivono'], pp: 'scritto', aux: 'avere', fut: 'scriver' },
  { id: 'conoscere', inf: 'conoscere', pl: 'znać', pres: ['conosco', 'conosci', 'conosce', 'conosciamo', 'conoscete', 'conoscono'], pp: 'conosciuto', aux: 'avere', fut: 'conoscer' },
];

const IMP_END = ['vo', 'vi', 'va', 'vamo', 'vate', 'vano'];
const FUT_END = ['ò', 'ai', 'à', 'emo', 'ete', 'anno'];
const AVERE = ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'];
const ESSERE = ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'];

/** Conjugated form without the subject pronoun ("sono andato/a" shows both endings). */
export function conjugate(verb, tense, p) {
  switch (tense) {
    case 'pres':
      return verb.pres[p];
    case 'imp':
      return verb.imp?.[p] ?? (verb.impStem ?? verb.inf.slice(0, -2)) + IMP_END[p];
    case 'fut':
      return verb.fut + FUT_END[p];
    case 'pc': {
      if (verb.aux === 'avere') return `${AVERE[p]} ${verb.pp}`;
      const stem = verb.pp.slice(0, -1);
      return p < 3 ? `${ESSERE[p]} ${stem}o/a` : `${ESSERE[p]} ${stem}i/e`;
    }
    default:
      throw new Error(`Unknown tense ${tense}`);
  }
}

/**
 * One conjugation exercise: what to show, which answers count (with or without the
 * pronoun, both genders for essere verbs) and what to say aloud.
 */
export function conj(verb, tense, p) {
  const form = conjugate(verb, tense, p);
  const subj = SUBJ[p];
  const forms = form.includes('/') ? [form.replace(/(\w)\/(\w)$/, '$1'), form.replace(/\w\/(\w)$/, '$1')] : [form];
  const accept = [...forms, ...forms.map((f) => `${subj} ${f}`)];
  return { form, full: `${subj} ${form}`, accept, say: `${subj} ${forms[0]}` };
}
