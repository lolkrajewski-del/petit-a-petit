// The 50 most useful Italian verbs, with the forms needed to build twelve tenses (A1–C1).
// pres: io, tu, lui/lei, noi, voi, loro · pp: participle · aux: auxiliary · fut: future stem.
// The imperfetto is regular for almost every verb: drop -re and add -vo, -vi, -va…
// (parlare → parlavo). Exceptions give impStem (fare → face-vo) or the full imp list.
// Derived for B1: condizionale from the future stem (parler-ei); trapassato prossimo from the
// imperfetto of the auxiliary; congiuntivo imperfetto from the imperfetto stem (parla-ssi) or
// cimpStem (essere → fo-ssi); congiuntivo presente from the present: the "tu" form for -are verbs
// (parli), the "io" form with -a for the others (prendo → prenda), or cong when irregular (sia).
// Derived for B2 and C1: the compound tenses from the same moods of the auxiliary; the passato
// remoto is irregular only for io, lui and loro (REMOTO: presi, prese, presero), while tu, noi
// and voi come from the imperfetto stem (prende-sti, prende-mmo, prende-ste).

export const PERSONS = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];
const SUBJ = ['io', 'tu', 'lui', 'noi', 'voi', 'loro'];

export const TENSES = [
  { id: 'pres', level: 'A1', pl: 'Teraźniejszy (presente)', en: 'Present (presente)' },
  { id: 'pc', level: 'A2', pl: 'Przeszły (passato prossimo)', en: 'Past (passato prossimo)' },
  { id: 'imp', level: 'A2', pl: 'Przeszły ciągły (imperfetto)', en: 'Past habits (imperfetto)' },
  { id: 'fut', level: 'A2', pl: 'Przyszły (futuro)', en: 'Future (futuro semplice)' },
  { id: 'cond', level: 'B1', pl: 'Przypuszczający (condizionale)', en: 'Conditional (condizionale)' },
  { id: 'cong', level: 'B1', pl: 'Łączący (congiuntivo)', en: 'Subjunctive (congiuntivo presente)' },
  { id: 'trap', level: 'B1', pl: 'Zaprzeszły (trapassato prossimo)', en: 'Past perfect (trapassato prossimo)' },
  { id: 'cimp', level: 'B1', pl: 'Łączący przeszły (congiuntivo imperfetto)', en: 'Past subjunctive (congiuntivo imperfetto)' },
  { id: 'condp', level: 'B2', pl: 'Przypuszczający przeszły (condizionale passato)', en: 'Past conditional (condizionale passato)' },
  { id: 'congp', level: 'B2', pl: 'Łączący dokonany (congiuntivo passato)', en: 'Perfect subjunctive (congiuntivo passato)' },
  { id: 'ctrap', level: 'C1', pl: 'Łączący zaprzeszły (congiuntivo trapassato)', en: 'Past perfect subjunctive (congiuntivo trapassato)' },
  { id: 'rem', level: 'C1', pl: 'Przeszły opowieści (passato remoto)', en: 'Narrative past (passato remoto)' },
];

export const VERBS = [
  { id: 'essere', inf: 'essere', pl: 'być', pres: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], pp: 'stato', aux: 'essere', fut: 'sar', imp: ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano'], cong: 'sia', cimpStem: 'fo' },
  { id: 'avere', inf: 'avere', pl: 'mieć', pres: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], pp: 'avuto', aux: 'avere', fut: 'avr', cong: 'abbia' },
  { id: 'fare', inf: 'fare', pl: 'robić', pres: ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], pp: 'fatto', aux: 'avere', fut: 'far', impStem: 'face', cong: 'faccia' },
  { id: 'andare', inf: 'andare', pl: 'iść; jechać', pres: ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], pp: 'andato', aux: 'essere', fut: 'andr', cong: 'vada' },
  { id: 'venire', inf: 'venire', pl: 'przychodzić', pres: ['vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], pp: 'venuto', aux: 'essere', fut: 'verr' },
  { id: 'volere', inf: 'volere', pl: 'chcieć', pres: ['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], pp: 'voluto', aux: 'avere', fut: 'vorr' },
  { id: 'potere', inf: 'potere', pl: 'móc', pres: ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], pp: 'potuto', aux: 'avere', fut: 'potr' },
  { id: 'dovere', inf: 'dovere', pl: 'musieć', pres: ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], pp: 'dovuto', aux: 'avere', fut: 'dovr', cong: 'debba' },
  { id: 'sapere', inf: 'sapere', pl: 'wiedzieć; umieć', pres: ['so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno'], pp: 'saputo', aux: 'avere', fut: 'sapr', cong: 'sappia' },
  { id: 'dire', inf: 'dire', pl: 'mówić; powiedzieć', pres: ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], pp: 'detto', aux: 'avere', fut: 'dir', impStem: 'dice' },
  { id: 'stare', inf: 'stare', pl: 'mieć się; zostawać', pres: ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], pp: 'stato', aux: 'essere', fut: 'star', cong: 'stia', cimpStem: 'ste' },
  { id: 'dare', inf: 'dare', pl: 'dawać', pres: ['do', 'dai', 'dà', 'diamo', 'date', 'danno'], pp: 'dato', aux: 'avere', fut: 'dar', cong: 'dia', cimpStem: 'de' },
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
  { id: 'rimanere', inf: 'rimanere', pl: 'zostawać', pres: ['rimango', 'rimani', 'rimane', 'rimaniamo', 'rimanete', 'rimangono'], pp: 'rimasto', aux: 'essere', fut: 'rimarr' },
  { id: 'tenere', inf: 'tenere', pl: 'trzymać', pres: ['tengo', 'tieni', 'tiene', 'teniamo', 'tenete', 'tengono'], pp: 'tenuto', aux: 'avere', fut: 'terr' },
  { id: 'salire', inf: 'salire', pl: 'wsiadać; wchodzić (na górę)', pres: ['salgo', 'sali', 'sale', 'saliamo', 'salite', 'salgono'], pp: 'salito', aux: 'essere', fut: 'salir' },
  { id: 'scegliere', inf: 'scegliere', pl: 'wybierać', pres: ['scelgo', 'scegli', 'sceglie', 'scegliamo', 'scegliete', 'scelgono'], pp: 'scelto', aux: 'avere', fut: 'sceglier' },
  { id: 'riuscire', inf: 'riuscire', pl: 'dawać radę; udawać się', pres: ['riesco', 'riesci', 'riesce', 'riusciamo', 'riuscite', 'riescono'], pp: 'riuscito', aux: 'essere', fut: 'riuscir' },
  { id: 'spegnere', inf: 'spegnere', pl: 'wyłączać; gasić', pres: ['spengo', 'spegni', 'spegne', 'spegniamo', 'spegnete', 'spengono'], pp: 'spento', aux: 'avere', fut: 'spegner' },
  { id: 'chiedere', inf: 'chiedere', pl: 'pytać; prosić', pres: ['chiedo', 'chiedi', 'chiede', 'chiediamo', 'chiedete', 'chiedono'], pp: 'chiesto', aux: 'avere', fut: 'chieder' },
  { id: 'mettere', inf: 'mettere', pl: 'kłaść; wkładać', pres: ['metto', 'metti', 'mette', 'mettiamo', 'mettete', 'mettono'], pp: 'messo', aux: 'avere', fut: 'metter' },
  { id: 'perdere', inf: 'perdere', pl: 'gubić; tracić', pres: ['perdo', 'perdi', 'perde', 'perdiamo', 'perdete', 'perdono'], pp: 'perso', aux: 'avere', fut: 'perder' },
  { id: 'chiudere', inf: 'chiudere', pl: 'zamykać', pres: ['chiudo', 'chiudi', 'chiude', 'chiudiamo', 'chiudete', 'chiudono'], pp: 'chiuso', aux: 'avere', fut: 'chiuder' },
  { id: 'aprire', inf: 'aprire', pl: 'otwierać', pres: ['apro', 'apri', 'apre', 'apriamo', 'aprite', 'aprono'], pp: 'aperto', aux: 'avere', fut: 'aprir' },
  { id: 'sentire', inf: 'sentire', pl: 'czuć; słyszeć', pres: ['sento', 'senti', 'sente', 'sentiamo', 'sentite', 'sentono'], pp: 'sentito', aux: 'avere', fut: 'sentir' },
  { id: 'credere', inf: 'credere', pl: 'wierzyć; sądzić', pres: ['credo', 'credi', 'crede', 'crediamo', 'credete', 'credono'], pp: 'creduto', aux: 'avere', fut: 'creder' },
  { id: 'vivere', inf: 'vivere', pl: 'żyć; mieszkać', pres: ['vivo', 'vivi', 'vive', 'viviamo', 'vivete', 'vivono'], pp: 'vissuto', aux: 'avere', fut: 'vivr' },
  { id: 'pensare', inf: 'pensare', pl: 'myśleć', pres: ['penso', 'pensi', 'pensa', 'pensiamo', 'pensate', 'pensano'], pp: 'pensato', aux: 'avere', fut: 'penser' },
  { id: 'trovare', inf: 'trovare', pl: 'znajdować', pres: ['trovo', 'trovi', 'trova', 'troviamo', 'trovate', 'trovano'], pp: 'trovato', aux: 'avere', fut: 'trover' },
  { id: 'portare', inf: 'portare', pl: 'nosić; przynosić', pres: ['porto', 'porti', 'porta', 'portiamo', 'portate', 'portano'], pp: 'portato', aux: 'avere', fut: 'porter' },
  { id: 'aspettare', inf: 'aspettare', pl: 'czekać', pres: ['aspetto', 'aspetti', 'aspetta', 'aspettiamo', 'aspettate', 'aspettano'], pp: 'aspettato', aux: 'avere', fut: 'aspetter' },
  { id: 'cercare', inf: 'cercare', pl: 'szukać', pres: ['cerco', 'cerchi', 'cerca', 'cerchiamo', 'cercate', 'cercano'], pp: 'cercato', aux: 'avere', fut: 'cercher' },
  { id: 'pagare', inf: 'pagare', pl: 'płacić', pres: ['pago', 'paghi', 'paga', 'paghiamo', 'pagate', 'pagano'], pp: 'pagato', aux: 'avere', fut: 'pagher' },
];

const IMP_END = ['vo', 'vi', 'va', 'vamo', 'vate', 'vano'];
const FUT_END = ['ò', 'ai', 'à', 'emo', 'ete', 'anno'];
const AVERE = ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'];
const ESSERE = ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'];
const AVERE_IMP = ['avevo', 'avevi', 'aveva', 'avevamo', 'avevate', 'avevano'];
const ESSERE_IMP = ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano'];
const COND_END = ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero'];
const CIMP_END = ['ssi', 'ssi', 'sse', 'ssimo', 'ste', 'ssero'];
const AVERE_COND = ['avrei', 'avresti', 'avrebbe', 'avremmo', 'avreste', 'avrebbero'];
const ESSERE_COND = ['sarei', 'saresti', 'sarebbe', 'saremmo', 'sareste', 'sarebbero'];
const AVERE_CONG = ['abbia', 'abbia', 'abbia', 'abbiamo', 'abbiate', 'abbiano'];
const ESSERE_CONG = ['sia', 'sia', 'sia', 'siamo', 'siate', 'siano'];
const AVERE_CIMP = ['avessi', 'avessi', 'avesse', 'avessimo', 'aveste', 'avessero'];
const ESSERE_CIMP = ['fossi', 'fossi', 'fosse', 'fossimo', 'foste', 'fossero'];

// Passato remoto stems for io, lui and loro (presi, prese, presero).
const REMOTO = {
  avere: 'ebb', fare: 'fec', venire: 'venn', volere: 'voll', sapere: 'sepp', dire: 'diss', stare: 'stett', dare: 'died', prendere: 'pres',
  vedere: 'vid', bere: 'bevv', leggere: 'less', scrivere: 'scriss', conoscere: 'conobb', rimanere: 'rimas', tenere: 'tenn', scegliere: 'scels',
  spegnere: 'spens', chiedere: 'chies', mettere: 'mis', perdere: 'pers', chiudere: 'chius', vivere: 'viss',
  credere: 'credett', dovere: 'dovett',
};
const REM_ESSERE = ['fui', 'fosti', 'fu', 'fummo', 'foste', 'furono'];
const REM_STRONG = { 0: 'i', 2: 'e', 5: 'ero' };
const REM_WEAK = { 1: 'sti', 3: 'mmo', 4: 'ste' };
const REM_REGULAR = {
  are: { 0: 'ai', 2: 'ò', 5: 'arono' },
  ere: { 0: 'ei', 2: 'é', 5: 'erono' },
  ire: { 0: 'ii', 2: 'ì', 5: 'irono' },
};

function remoto(verb, p) {
  if (verb.id === 'essere') return REM_ESSERE[p];
  if (REM_WEAK[p]) return (verb.cimpStem ?? impStem(verb)) + REM_WEAK[p];
  const strong = REMOTO[verb.inf];
  return strong ? strong + REM_STRONG[p] : verb.inf.slice(0, -3) + REM_REGULAR[verb.inf.slice(-3)][p];
}

/** credetti and credei are both right, and so are dovetti / dovei and potei / potetti. */
function remotoTwin(verb, p) {
  if (!['credere', 'dovere', 'potere'].includes(verb.inf) || REM_WEAK[p]) return [];
  const stem = verb.inf.slice(0, -3);
  return [stem + REM_REGULAR.ere[p], `${stem}ett${REM_STRONG[p]}`];
}

const impStem = (verb) => verb.impStem ?? verb.inf.slice(0, -2);

/** Auxiliary + participle, with both endings for essere verbs ("sono andato/a", "siamo andati/e"). */
function compound(verb, p, essere, avere) {
  if (verb.aux === 'avere') return `${avere[p]} ${verb.pp}`;
  const stem = verb.pp.slice(0, -1);
  return p < 3 ? `${essere[p]} ${stem}o/a` : `${essere[p]} ${stem}i/e`;
}

/** Congiuntivo presente: one form for io, tu and lui; noi as in the present. */
function congiuntivo(verb, p) {
  if (p === 3) return verb.pres[3];
  if (p === 4) return verb.pres[3].replace(/mo$/, 'te');
  const one = verb.cong ?? (verb.inf.endsWith('are') ? verb.pres[1] : verb.pres[0].replace(/o$/, 'a'));
  return p === 5 ? `${one}no` : one;
}

/** Conjugated form without the subject pronoun ("sono andato/a" shows both endings). */
export function conjugate(verb, tense, p) {
  switch (tense) {
    case 'pres':
      return verb.pres[p];
    case 'imp':
      return verb.imp?.[p] ?? impStem(verb) + IMP_END[p];
    case 'fut':
      return verb.fut + FUT_END[p];
    case 'cond':
      return verb.fut + COND_END[p];
    case 'pc':
      return compound(verb, p, ESSERE, AVERE);
    case 'trap':
      return compound(verb, p, ESSERE_IMP, AVERE_IMP);
    case 'condp':
      return compound(verb, p, ESSERE_COND, AVERE_COND);
    case 'congp':
      return compound(verb, p, ESSERE_CONG, AVERE_CONG);
    case 'ctrap':
      return compound(verb, p, ESSERE_CIMP, AVERE_CIMP);
    case 'rem':
      return remoto(verb, p);
    case 'cong':
      return congiuntivo(verb, p);
    case 'cimp':
      return (verb.cimpStem ?? impStem(verb)) + CIMP_END[p];
    default:
      throw new Error(`Unknown tense ${tense}`);
  }
}

// What a form is practised after.
const CUE = { cong: 'che', congp: 'che', cimp: 'se', ctrap: 'se' };

/**
 * One conjugation exercise: what to show, which answers count (with or without the
 * pronoun, both genders for essere verbs) and what to say aloud. The congiuntivo is drilled
 * after "che" (imperfetto and trapassato after "se"), which may be typed or left out.
 */
export function conj(verb, tense, p) {
  const form = conjugate(verb, tense, p);
  const subj = SUBJ[p];
  const forms = form.includes('/') ? [form.replace(/(\w)\/(\w)$/, '$1'), form.replace(/\w\/(\w)$/, '$1')] : [form];
  if (tense === 'rem') forms.push(...remotoTwin(verb, p).filter((f) => f !== form));
  const accept = [...forms, ...forms.map((f) => `${subj} ${f}`)];
  const link = CUE[tense];
  if (link) {
    const cue = `${link} ${subj}`;
    return { form, cue, full: `${cue} ${form}`, accept: [...accept, ...accept.map((a) => `${link} ${a}`)], say: `${cue} ${forms[0]}` };
  }
  return { form, full: `${subj} ${form}`, accept, say: `${subj} ${forms[0]}` };
}
