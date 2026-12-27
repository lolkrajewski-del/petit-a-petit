// The longer explanations of the French course: what a wrong answer really was, why the right one
// is right, and how to get there next time. The grammar texts stand next to their exercises
// (`why`) and lessons (`how`, `traps`); here is what can be worked out: verb forms, genders, accents, numbers.
// Each function returns blocks for js/views/explain.js.
import { VERBS, TENSES, PERSONS, conjugate, pronounFor } from './verbs.js';
import { numberToFrench } from './numbers.js';
import { VOCAB, LESSONS, STORIES, COURSE, isNoun } from '../../js/content.js';
import { normalize, stripAccents, stripArticle, expandAnswers } from '../../js/check.js';

const P = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const full = (verb, tense, p) => {
  const form = conjugate(verb, tense, p);
  return (['subj', 'subjp'].includes(tense) ? (p === 2 || p === 5 ? "qu'" : 'que ') : '') + pronounFor(p, form) + form;
};

// ---------- Tenses: what they are called inside a sentence, and what they are for ----------
const TENSE = {
  pres: {
    en: 'the present', pl: 'w czasie teraźniejszym',
    use: { en: 'What happens now, what happens regularly, and what is always true. One form covers “I speak” and “I am speaking”, like Polish _mówię_.', pl: 'Co dzieje się teraz, co dzieje się regularnie i co jest zawsze prawdą. Jedna forma, tak jak w polskim _mówię_.' },
  },
  pc: {
    en: 'the passé composé', pl: 'w passé composé',
    use: { en: 'A finished event in the past. In Polish it is mostly a perfective verb: _zrobiłam, kupiłam, wyszłam_.', pl: 'Zakończone zdarzenie w przeszłości. Po polsku to zwykle czasownik dokonany: _zrobiłam, kupiłam, wyszłam_.' },
  },
  imp: {
    en: 'the imparfait', pl: 'w imparfait',
    use: { en: 'The background in the past: habits, states, things that were going on. In Polish it is mostly an imperfective verb: _robiłam, mieszkałam_.', pl: 'Tło w przeszłości: zwyczaje, stany, czynności w toku. Po polsku to zwykle czasownik niedokonany: _robiłam, mieszkałam_.' },
  },
  fut: {
    en: 'the futur simple', pl: 'w futur simple',
    use: { en: 'Plans, promises and predictions. Also after *quand* when you talk about the future: *quand je serai grande*.', pl: 'Plany, obietnice i przewidywania. Także po *quand*, gdy mowa o przyszłości: *quand je serai grande*.' },
  },
  cond: {
    en: 'the conditional', pl: 'w conditionnel',
    use: { en: 'Wishes, advice, polite requests and imagined situations: Polish _-by_, as in _zrobiłabym_.', pl: 'Życzenia, rady, uprzejme prośby i sytuacje wyobrażone: polskie _-by_, jak w _zrobiłabym_.' },
  },
  subj: {
    en: 'the subjunctive', pl: 'w subjonctif',
    use: { en: 'After *que*, when something is wanted, needed, felt or doubted: *il faut que, je veux que, bien que*. Often where Polish says _żeby_.', pl: 'Po *que*, gdy coś jest chciane, potrzebne, odczuwane lub wątpliwe: *il faut que, je veux que, bien que*. Często tam, gdzie po polsku jest _żeby_.' },
  },
  pqp: {
    en: 'the plus-que-parfait', pl: 'w plus-que-parfait',
    use: { en: 'What had already happened before another moment in the past. Polish shows it with _już_ or _wcześniej_.', pl: 'Co zdarzyło się przed innym momentem w przeszłości. Po polsku pokazuje to _już_ lub _wcześniej_.' },
  },
  condp: {
    en: 'the past conditional', pl: 'w conditionnel passé',
    use: { en: 'What would have happened, but did not. Also regret and reproach: *j’aurais dû, tu aurais pu*.', pl: 'Co by się stało, ale się nie stało. Także żal i wyrzut: *j’aurais dû, tu aurais pu*.' },
  },
  subjp: {
    en: 'the past subjunctive', pl: 'w subjonctif passé',
    use: { en: 'Where you need the subjunctive and the thing has already happened: *je suis contente que tu sois venue*.', pl: 'Tam, gdzie potrzebny jest subjonctif, a rzecz już się wydarzyła: *je suis contente que tu sois venue*.' },
  },
  ps: {
    en: 'the passé simple', pl: 'w passé simple',
    use: { en: 'Events in novels, fairy tales and history books. In speech the passé composé does this job.', pl: 'Zdarzenia w powieściach, baśniach i książkach historycznych. W mowie robi to passé composé.' },
  },
};

// ---------- How a verb form is built, one step at a time ----------
const ENDINGS = {
  er: ['-e', '-es', '-e', '-ons', '-ez', '-ent'],
  imp: ['-ais', '-ais', '-ait', '-ions', '-iez', '-aient'],
  fut: ['-ai', '-as', '-a', '-ons', '-ez', '-ont'],
  subj: ['-e', '-es', '-e', '-ions', '-iez', '-ent'],
};
const LIKE = { comprendre: 'prendre', apprendre: 'prendre', devenir: 'venir', tenir: 'venir', recevoir: 'devoir' };
const COMPOUND = { pc: 'pres', pqp: 'imp', condp: 'cond', subjp: 'subj' };
const auxOf = (verb) => VERBS.find((v) => v.inf === verb.aux);
const both = (en, pl) => ({ en, pl });
const addEnding = (p, end) => both(`Add the ending for *${P[p]}*: *${end}*.`, `Dodaj końcówkę dla *${P[p]}*: *${end}*.`);

function present(verb, p) {
  const { inf, pres } = verb;
  const stem = inf.slice(0, -2);
  if (inf.endsWith('er') && inf !== 'aller') {
    const steps = [both(`Drop *-er* from *${inf}*: the stem is *${stem}-*.`, `Odetnij *-er* od *${inf}*: zostaje temat *${stem}-*.`), addEnding(p, ENDINGS.er[p])];
    const mine = pres[p].slice(0, 1 - ENDINGS.er[p].length);
    if (mine !== stem) {
      steps.push(
        p === 3
          ? both(`Before *-ons* the sound has to stay soft, so the stem is written *${mine}-*.`, `Przed *-ons* głoska musi zostać miękka, dlatego temat pisze się *${mine}-*.`)
          : both(`The ending is silent here, so the stem changes to *${mine}-*. With *nous* and *vous* it stays *${stem}-*.`, `Końcówka jest tu niema, więc temat zmienia się w *${mine}-*. Przy *nous* i *vous* zostaje *${stem}-*.`),
      );
    }
    return steps;
  }
  if (inf === 'ouvrir') return [both('*Ouvrir* ends in -ir, but in the present it behaves like an -er verb: the stem is *ouvr-*.', '*Ouvrir* kończy się na -ir, ale w czasie teraźniejszym zachowuje się jak czasownik na -er: temat to *ouvr-*.'), addEnding(p, ENDINGS.er[p])];
  if (pres[5] === `${stem}issent`) {
    const end = ['-is', '-is', '-it', '-issons', '-issez', '-issent'][p];
    return [
      both(`Drop *-ir* from *${inf}*: the stem is *${stem}-*.`, `Odetnij *-ir* od *${inf}*: zostaje temat *${stem}-*.`),
      p < 3 ? addEnding(p, end) : both(`In the plural, *-iss-* comes before the ending. For *${P[p]}* that makes *${end}*.`, `W liczbie mnogiej przed końcówką stoi *-iss-*. Dla *${P[p]}* daje to *${end}*.`),
    ];
  }
  if (inf.endsWith('dre') && pres[5] === `${stem}ent`) {
    return [
      both(`Drop *-re* from *${inf}*: the stem is *${stem}-*.`, `Odetnij *-re* od *${inf}*: zostaje temat *${stem}-*.`),
      p === 2 ? both('With *il* and *elle* nothing is added after the d.', 'Przy *il* i *elle* po d nic się nie dodaje.') : addEnding(p, ['-s', '-s', '', '-ons', '-ez', '-ent'][p]),
    ];
  }
  if (['partir', 'sortir', 'dormir'].includes(inf)) {
    const short = pres[0].slice(0, -1);
    return p < 3
      ? [both(`In the singular the last consonant of the stem drops out: *${short}-*.`, `W liczbie pojedynczej wypada ostatnia spółgłoska tematu: *${short}-*.`), addEnding(p, ['-s', '-s', '-t'][p])]
      : [both(`In the plural the whole stem is back: *${stem}-*.`, `W liczbie mnogiej wraca cały temat: *${stem}-*.`), addEnding(p, ENDINGS.er[p])];
  }
  const f = (i) => full(verb, 'pres', i);
  const steps = [
    both(
      `*${cap(inf)}* is irregular. Learn it in three pieces: *${f(0)}, ${f(1)}, ${f(2)}*, then *${f(3)}, ${f(4)}*, then *${f(5)}*.`,
      `*${cap(inf)}* jest nieregularny. Ucz się go w trzech kawałkach: *${f(0)}, ${f(1)}, ${f(2)}*, potem *${f(3)}, ${f(4)}*, na końcu *${f(5)}*.`,
    ),
  ];
  if (LIKE[inf]) steps.push(both(`It follows the pattern of *${LIKE[inf]}*: *${full(VERBS.find((v) => v.inf === LIKE[inf]), 'pres', p)}*.`, `Odmienia się według wzoru *${LIKE[inf]}*: *${full(VERBS.find((v) => v.inf === LIKE[inf]), 'pres', p)}*.`));
  return steps;
}

function imparfait(verb, p) {
  if (verb.inf === 'être') return [both('*Être* is the only verb with its own stem here: *ét-*.', '*Être* jako jedyny ma tu własny temat: *ét-*.'), addEnding(p, ENDINGS.imp[p])];
  const stem = verb.pres[3].replace(/ons$/, '');
  const steps = [both(`Take the *nous* form of the present, *${full(verb, 'pres', 3)}*, and drop *-ons*: *${stem}-*.`, `Weź formę *nous* czasu teraźniejszego, *${full(verb, 'pres', 3)}*, i odetnij *-ons*: *${stem}-*.`), addEnding(p, ENDINGS.imp[p])];
  if (/(ge|ç)$/.test(stem)) {
    steps.push(
      p === 3 || p === 4
        ? both('Before i the letter is soft anyway, so the stem goes back to its plain spelling.', 'Przed i głoska i tak jest miękka, więc temat wraca do zwykłej pisowni.')
        : both(`The spelling *${stem}-* keeps the sound soft before a.`, `Pisownia *${stem}-* zachowuje miękką głoskę przed a.`),
    );
  }
  return steps;
}

function futureStem(verb) {
  const { inf, fut } = verb;
  if (fut === inf) return both(`The stem is the whole infinitive: *${fut}-*.`, `Tematem jest cały bezokolicznik: *${fut}-*.`);
  if (fut === inf.slice(0, -1)) return both(`The stem is the infinitive without its last e: *${fut}-*.`, `Tematem jest bezokolicznik bez końcowego e: *${fut}-*.`);
  if (['acheter', 'appeler', 'payer'].includes(inf)) return both(`The stem is the infinitive, but spelled as in *${full(verb, 'pres', 0)}*: *${fut}-*.`, `Tematem jest bezokolicznik, ale w pisowni takiej jak *${full(verb, 'pres', 0)}*: *${fut}-*.`);
  return both(`*${cap(inf)}* has an irregular future stem: *${fut}-*. Like every future stem, it ends in r.`, `*${cap(inf)}* ma nieregularny temat przyszły: *${fut}-*. Jak każdy temat przyszły kończy się na r.`);
}

function subjunctive(verb, p) {
  if (verb.subj) {
    const list = P.map((_, i) => conjugate(verb, 'subj', i)).join(', ');
    return [both(`*${cap(verb.inf)}* is one of the seven irregular verbs here. Learn the whole row: *${list}*.`, `*${cap(verb.inf)}* to jeden z siedmiu nieregularnych czasowników. Zapamiętaj cały szereg: *${list}*.`)];
  }
  if (p === 3 || p === 4) return [both(`With *nous* and *vous* the form is the same as in the imparfait: *${full(verb, 'imp', p)}*.`, `Przy *nous* i *vous* forma jest taka sama jak w imparfait: *${full(verb, 'imp', p)}*.`)];
  const stem = verb.pres[5].replace(/ent$/, '');
  return [both(`Take the *ils* form of the present, *${full(verb, 'pres', 5)}*, and drop *-ent*: *${stem}-*.`, `Weź formę *ils* czasu teraźniejszego, *${full(verb, 'pres', 5)}*, i odetnij *-ent*: *${stem}-*.`), addEnding(p, ENDINGS.subj[p])];
}

function compound(verb, tense, p) {
  const { inf, pp, aux } = verb;
  const regular = { er: 'é', ir: 'i', re: 'u' }[inf.slice(-2)];
  const steps = [
    aux === 'être'
      ? both(`*${cap(inf)}* belongs to the small group that takes *être*: coming, going, staying, being born, dying.`, `*${cap(inf)}* należy do małej grupy z *être*: przychodzenie, odchodzenie, zostawanie, narodziny i śmierć.`)
      : both(`*${cap(inf)}* takes *avoir*, like most verbs.`, `*${cap(inf)}* łączy się z *avoir*, jak większość czasowników.`),
    both(`Put *${aux}* into ${TENSE[COMPOUND[tense]].en}, for *${P[p]}*: *${conjugate(auxOf(verb), COMPOUND[tense], p)}*.`, `Postaw *${aux}* ${TENSE[COMPOUND[tense]].pl}, dla *${P[p]}*: *${conjugate(auxOf(verb), COMPOUND[tense], p)}*.`),
    pp === inf.slice(0, -2) + regular
      ? both(`Add the participle: *-${inf.slice(-2)}* becomes *-${regular}*, so *${pp}*.`, `Dodaj imiesłów: *-${inf.slice(-2)}* zmienia się w *-${regular}*, czyli *${pp}*.`)
      : both(`Add the participle, which is irregular: *${pp}*.`, `Dodaj imiesłów, tu nieregularny: *${pp}*.`),
  ];
  if (aux === 'être') steps.push(both('With *être* the participle agrees with the subject: *-e* for a woman, *-s* for several people, *-es* for several women. That is what the brackets mean.', 'Przy *être* imiesłów zgadza się z podmiotem: *-e* dla kobiety, *-s* dla kilku osób, *-es* dla kilku kobiet. To właśnie znaczą nawiasy.'));
  return steps;
}

function passeSimple(verb, p) {
  if (verb.inf.endsWith('er')) {
    const steps = [both(`Drop *-er* from *${verb.inf}*: *${verb.inf.slice(0, -2)}-*.`, `Odetnij *-er* od *${verb.inf}*: *${verb.inf.slice(0, -2)}-*.`), addEnding(p, ['-ai', '-as', '-a', '-âmes', '-âtes', '-èrent'][p])];
    if (/[gc]er$/.test(verb.inf) && p < 5) steps.push(both('Before a the letter needs help to stay soft: g is written *ge*, c is written *ç*.', 'Przed a głoska potrzebuje pomocy, żeby zostać miękka: g pisze się *ge*, a c *ç*.'));
    return steps;
  }
  const base = conjugate(verb, 'ps', 2).slice(0, -1);
  return [
    both(`The stem of *${verb.inf}* is *${base}-*. Verbs outside the -er group have i, u or in at this point.`, `Temat od *${verb.inf}* to *${base}-*. Czasowniki spoza grupy -er mają w tym miejscu i, u lub in.`),
    p === 3 || p === 4 ? both(`Add *${['-mes', '-tes'][p - 3]}* and put a circumflex on the vowel.`, `Dodaj *${['-mes', '-tes'][p - 3]}* i postaw daszek nad samogłoską.`) : addEnding(p, ['-s', '-s', '-t', '', '', '-rent'][p]),
  ];
}

/** The way to one form: [{ en, pl }], the finished form last. */
export function formation(verb, tense, p) {
  const steps =
    tense === 'pres' ? present(verb, p)
    : tense === 'imp' ? imparfait(verb, p)
    : tense === 'fut' ? [futureStem(verb), addEnding(p, ENDINGS.fut[p])]
    : tense === 'cond' ? [both(`Start from the future. ${futureStem(verb).en}`, `Zacznij od czasu przyszłego. ${futureStem(verb).pl}`), both(`Add the ending of the imparfait for *${P[p]}*: *${ENDINGS.imp[p]}*.`, `Dodaj końcówkę imparfait dla *${P[p]}*: *${ENDINGS.imp[p]}*.`)]
    : tense === 'subj' ? subjunctive(verb, p)
    : tense === 'ps' ? passeSimple(verb, p)
    : compound(verb, tense, p);
  const done = full(verb, tense, p);
  return [...steps, both(`Together: *${done}*.`, `Razem: *${done}*.`)];
}

const formsTable = (verb, tense, right, yours = -1) => ({
  type: 'forms',
  title: { en: `${cap(verb.inf)}: ${TENSE[tense].en}`, pl: `${cap(verb.inf)} ${TENSE[tense].pl}` },
  rows: PERSONS.map((person, p) => ({ person, form: conjugate(verb, tense, p), say: full(verb, tense, p).replace(/\(e\)|\(s\)/g, ''), mark: p === right ? 'right' : p === yours ? 'yours' : null })),
});
const useOf = (tense) => ({ type: 'text', title: both('When it is used', 'Kiedy się go używa'), text: TENSE[tense].use });

// ---------- Which form is this? ----------
let index = null; // "parles" → [{ verb, tense, p }], the most common tenses first
const bare = (s) => normalize(s).replace(/^(que |qu')/, '').replace(/^(je |j'|tu |il |elle |on |nous |vous |ils |elles )/, '');
function formsOf(word) {
  if (!index) {
    index = new Map();
    for (const { id: tense } of TENSES) for (const verb of VERBS) for (let p = 0; p < 6; p++) for (const f of expandAnswers(conjugate(verb, tense, p))) index.set(f, [...(index.get(f) ?? []), { verb, tense, p }]);
  }
  return index.get(bare(word)) ?? [];
}

/** Both are forms of verbs, and not the same one: "ont" for "sont", "parle" for "parles". */
export const otherForm = (given, right) => formsOf(given).length > 0 && [right].flat().some((x) => expandAnswers(x).some((a) => formsOf(a).length > 0));

/** "*es* is the *tu* form of *être* in the present." */
function describe(word, { verb, tense }) {
  const persons = [...new Set(formsOf(word).filter((f) => f.verb === verb && f.tense === tense).map((f) => P[f.p]))].join(', ');
  return both(`*${word}* is the *${persons}* form of *${verb.inf}* in ${TENSE[tense].en}.`, `*${word}* to forma *${persons}* czasownika *${verb.inf}* ${TENSE[tense].pl}.`);
}
const join = (...parts) => both(parts.map((x) => x.en).join(' '), parts.map((x) => x.pl).join(' '));

/** What was wrong with a conjugated form. */
function wrongForm(item, given) {
  const { verb, tense, p } = item;
  const forms = formsOf(given);
  const samePlace = forms.find((f) => f.verb === verb && f.tense === tense);
  const asked = both(`The question asks for *${P[p]}*.`, `Pytanie dotyczy *${P[p]}*.`);
  if (samePlace && samePlace.p !== p) return { text: join(describe(bare(given), samePlace), asked), yours: samePlace.p };
  const otherTense = forms.find((f) => f.verb === verb);
  if (otherTense && otherTense.tense !== tense) return { text: join(describe(bare(given), otherTense), both(`Here you need ${TENSE[tense].en}.`, `Tu potrzebna jest forma ${TENSE[tense].pl}.`)) };
  if (COMPOUND[tense]) {
    const first = bare(given).split(' ')[0];
    const other = VERBS.find((v) => v.inf === (verb.aux === 'être' ? 'avoir' : 'être'));
    if (formsOf(first).some((f) => f.verb === other)) return { text: both(`You used *${other.inf}*, but *${verb.inf}* builds this tense with *${verb.aux}*.`, `Jest tu *${other.inf}*, a *${verb.inf}* tworzy ten czas z *${verb.aux}*.`) };
  }
  if (forms.length) return { text: describe(bare(given), forms[0]) };
  return null;
}

// ---------- Gender ----------
// [ending, gender, examples, exceptions]: the first ending that fits counts.
const GENDER = [
  ['tion', 'f', 'la nation, la question', []],
  ['sion', 'f', 'la télévision, la décision', []],
  ['tié', 'f', "l'amitié, la moitié", []],
  ['té', 'f', 'la santé, la liberté', ["l'été", 'le côté', 'le traité', 'le député']],
  ['ette', 'f', "l'assiette, la fourchette", ['le squelette']],
  ['ence', 'f', 'la science, la différence', ['le silence']],
  ['ance', 'f', 'la chance, la confiance', []],
  ['ée', 'f', "l'idée, l'arrivée", ['le musée', 'le lycée']],
  ['ie', 'f', 'la vie, la pharmacie', ['le génie', "l'incendie", 'le parapluie']],
  ['ure', 'f', 'la voiture, la culture', ['le murmure']],
  ['ude', 'f', "l'habitude, l'étude", []],
  ['ade', 'f', 'la promenade, la salade', ['le stade']],
  ['esse', 'f', "l'adresse, la jeunesse", []],
  ['ise', 'f', 'la chemise, la valise', []],
  ['age', 'm', 'le fromage, le voyage', ['la plage', 'la page', "l'image", 'la cage']],
  ['ment', 'm', "le moment, l'appartement", []],
  ['eau', 'm', 'le bureau, le gâteau', ["l'eau", 'la peau']],
  ['isme', 'm', 'le tourisme, le réalisme', []],
  ['ème', 'm', 'le problème, le poème', ['la crème']],
  ['oir', 'm', 'le soir, le devoir', []],
  ['ail', 'm', 'le travail, le détail', []],
  ['al', 'm', "le journal, l'animal", []],
  ['et', 'm', 'le billet, le projet', ['la forêt']],
  ['er', 'm', 'le métier, le déjeuner', ['la mer']],
  ['in', 'm', 'le matin, le jardin', ['la main', 'la fin']],
];

const PEOPLE = /^(père|mère|grand-père|grand-mère|beau-père|belle-mère|frère|sœur|fils|fille|garçon|homme|femme|mari|oncle|tante|monsieur|madame|dame|roi|reine|copain|copine)$/;

/** Why a noun is masculine or feminine, or how to remember it when nothing shows. */
export function genderOf(item) {
  const fr = item.fr.split(' / ')[0];
  const noun = stripArticle(fr.toLowerCase()).replace(/\(.*?\)/g, '').trim();
  const g = item.type[0];
  const name = { m: both('masculine', 'męski'), f: both('feminine', 'żeński') };
  const word = /[ -]/.test(noun.replace(/^petit-/, '')) ? '' : item.type.endsWith('pl') ? noun.replace(/s$/, '') : noun;
  const title = both('Why this gender', 'Skąd ten rodzaj');
  const [, other] = item.fr.split(' / ');
  if (/^(la|l'|une) ?/.test(other ?? '')) {
    return { type: 'text', title, text: both(`The gender is that of the person: *${fr}* for a man, *${other}* for a woman.`, `Rodzaj zależy od osoby: *${fr}* o mężczyźnie, *${other}* o kobiecie.`) };
  }
  if (PEOPLE.test(noun)) return { type: 'text', title, text: both(`*${fr}* is ${name[g].en} because the person is. With family and people, French gender can be trusted.`, `*${fr}*: rodzaj ${name[g].pl}, bo taka jest ta osoba. Przy rodzinie i ludziach rodzajowi można zaufać.`) };
  const out = [];
  if (/eur$/.test(word)) {
    out.push(both(
      `*${fr}* is ${name[g].en}. Nouns in *-eur* split in two: people and machines are masculine (*le vendeur, l'ordinateur*), feelings, qualities and a few things are feminine (*la peur, la couleur, la fleur*).`,
      `*${fr}*: rodzaj ${name[g].pl}. Rzeczowniki na *-eur* dzielą się na dwie grupy: osoby i urządzenia są męskie (*le vendeur, l'ordinateur*), a uczucia, cechy i kilka rzeczy żeńskie (*la peur, la couleur, la fleur*).`,
    ));
  } else {
    const rule = word && !/heure$/.test(word) ? GENDER.find(([end]) => word.endsWith(end)) : null;
    if (rule && rule[1] === g) {
      out.push(both(`*${fr}* is ${name[g].en}, like most nouns in *-${rule[0]}*: *${rule[2]}*.`, `*${fr}*: rodzaj ${name[g].pl}, jak większość rzeczowników na *-${rule[0]}*: *${rule[2]}*.`));
    } else if (rule) {
      const others = rule[3].filter((x) => normalize(stripArticle(x)) !== normalize(noun));
      out.push(both(
        `Careful: nouns in *-${rule[0]}* are mostly ${name[rule[1]].en} (*${rule[2]}*), but *${fr}* is an exception${others.length ? `, like *${others.join(', ')}*` : ''}.`,
        `Uwaga: rzeczowniki na *-${rule[0]}* mają zwykle rodzaj ${name[rule[1]].pl} (*${rule[2]}*), ale *${fr}* to wyjątek${others.length ? `, podobnie jak *${others.join(', ')}*` : ''}.`,
      ));
    } else {
      out.push(both(`*${fr}* is ${name[g].en}, and nothing in the word shows it. Learn the article and the noun as one block, and do not trust the Polish gender.`, `*${fr}*: rodzaj ${name[g].pl}, ale nic w słowie tego nie zdradza. Ucz się rodzajnika i rzeczownika jako całości i nie sugeruj się polskim rodzajem.`));
    }
  }
  if (/^l'/.test(fr) && word && !item.type.endsWith('pl')) {
    const un = g === 'f' ? 'une' : 'un';
    out.push(both(`*L'* hides the gender. Say it with *${un}* as well, so you hear it: *${un} ${noun}*.`, `*L'* ukrywa rodzaj. Powtarzaj też z *${un}*, wtedy go słychać: *${un} ${noun}*.`));
  }
  return { type: 'text', title, text: out.length > 1 ? join(...out) : out[0] };
}

// ---------- Accents ----------
const ACCENTS = {
  é: both('*é* is a closed e, said with a smile. Without its accent an e at the end of a word is silent, so *parle* and *parlé* are two different words.', '*é* to e ścieśnione, mówione z uśmiechem. Bez akcentu e na końcu słowa jest nieme, więc *parle* i *parlé* to dwa różne słowa.'),
  è: both('*è* is an open e, like the Polish one. It often stands before a consonant and a silent e: *mère, achète*.', '*è* to e otwarte, jak polskie. Często stoi przed spółgłoską i niemym e: *mère, achète*.'),
  ê: both('*ê* sounds like *è*. The circumflex often marks an s that has disappeared and that English has kept: *forêt* and “forest”, *fête* and “feast”.', '*ê* brzmi jak *è*. Daszek często oznacza s, które zniknęło, a przetrwało w angielskim: *forêt* i „forest”, *fête* i „feast”.'),
  à: both('The accent on *à* changes the meaning, not the sound: *a* is “has”, *à* is “to, at”.', 'Akcent w *à* zmienia znaczenie, a nie wymowę: *a* to „ma”, *à* to „do, w”.'),
  ù: both('*ù* exists in one word only: *où*, where. Without the accent, *ou* means “or”.', '*ù* występuje tylko w jednym słowie: *où*, gdzie. Bez akcentu *ou* znaczy „albo”.'),
  ç: both('*ç* is said like s. It stands before a, o and u, where a plain c would sound like k: *ça, garçon, reçu*.', '*ç* czyta się jak s. Stoi przed a, o i u, gdzie zwykłe c brzmiałoby jak k: *ça, garçon, reçu*.'),
  ô: both('*ô* is a long closed o. Here too the circumflex often stands for a lost s: *hôpital* and “hospital”.', '*ô* to długie, zamknięte o. Tu też daszek często zastępuje utracone s: *hôpital* i „hospital”.'),
  â: both('The circumflex on *â* often stands for a lost s: *château* and “castle”.', 'Daszek w *â* często zastępuje utracone s: *château* i „castle”.'),
  î: both('The circumflex on *î* does not change the sound. It belongs to the spelling.', 'Daszek w *î* nie zmienia wymowy. Należy do pisowni.'),
  û: both('The circumflex on *û* does not change the sound, but it tells words apart: *dû* is “had to”, *du* is “some”.', 'Daszek w *û* nie zmienia wymowy, ale rozróżnia słowa: *dû* to „musiał”, *du* to „trochę”.'),
  ï: both('Two dots mean that the vowel is said on its own: *maïs* is ma-is.', 'Dwie kropki znaczą, że samogłoskę czyta się osobno: *maïs* to ma-is.'),
  ë: both('Two dots mean that the vowel is said on its own: *Noël* is no-el.', 'Dwie kropki znaczą, że samogłoskę czyta się osobno: *Noël* to no-el.'),
};
function accents(given, right) {
  const g = [...normalize(given)];
  const target = expandAnswers(right).find((a) => stripAccents(a) === stripAccents(normalize(given)));
  if (!target) return null;
  const off = [...new Set([...target].filter((c, i) => c !== g[i]))];
  const notes = off.map((c) => ACCENTS[c] ?? both(`There is no accent on the *${c}* here.`, `Tu *${c}* nie ma akcentu.`));
  return notes.length ? { type: 'text', title: both('About the accent', 'O tym akcencie'), text: join(...notes) } : null;
}

// ---------- Words ----------
const side = (v, mark) => ({ text: v.fr, mark, note: both(`${v.en}. *${v.ex.plain}*`, `${v.pl}. *${v.ex.plain}*`) });

/** A verb that is not in the tables but follows *parler* in the present, or null when its stem may change. */
function regular(fr) {
  const inf = fr.replace(/^(se |s')/, '');
  if (!/^\p{L}+er$/u.test(inf) || /([eé][bcdfghjklmnprstvxz][rl]?|y)er$/.test(inf)) return null;
  const stem = inf.slice(0, -2);
  return { inf, pres: ENDINGS.er.map((e) => (e === '-ons' ? stem.replace(/g$/, 'ge').replace(/c$/, 'ç') : stem) + e.slice(1)) };
}

/** The present of a regular verb: "je lave", or "je me lave" for a reflexive one. */
function regularTable(verb, fr, right = -1) {
  const me = /^(se |s')/.test(fr) ? ['me', 'te', 'se', 'nous', 'vous', 'se'] : null;
  const vowel = /^[aeiouéèêhœ]/i.test(verb.inf);
  const withMe = (form, p) => (me ? (vowel && me[p].length === 2 ? `${me[p][0]}'` : `${me[p]} `) : '') + form;
  return {
    type: 'forms',
    title: { en: `${cap(fr)}: the present, like parler`, pl: `${cap(fr)} w czasie teraźniejszym, jak parler` },
    rows: PERSONS.map((person, p) => ({ person, form: withMe(verb.pres[p], p), say: me ? `${P[p]} ${withMe(verb.pres[p], p)}` : pronounFor(p, verb.pres[p]) + verb.pres[p], mark: p === right ? 'right' : null })),
  };
}

/** What one word of a phrase means: the course's small words, then its vocabulary, then verb forms after a subject. */
function wordMeaning(w, before, item) {
  const afterSubject = /^(je|tu|il|elle|on|nous|vous|ils|elles|ça|ne)$/.test(before);
  // Accents count here, unlike when a word is tapped in a text: marche is not marché.
  for (const x of new Set([normalize(w), normalize(w).replace(/^(l|d|j|qu|n|s|m|t|c)'/, '')])) {
    const small = Object.keys(COURSE.glossary).find((k) => normalize(k) === x);
    if (small && !afterSubject) return [null, ...COURSE.glossary[small].replace(/ \([^)]*=[^)]*\)/g, '').split(' / ')];
    const form = afterSubject || VERBS.some((v) => v.inf === x) ? formsOf(x)[0]?.verb ?? VERBS.find((v) => v.inf === x) : null;
    if (form) return [form.inf, form.en, form.pl];
    const words = VOCAB.filter((v) => v !== item && !v.fr.replace(/^(le|la|les|un|une) /, '').split(' / ')[0].includes(' '));
    const hit = words.find((v) => expandAnswers(v.fr).some((f) => stripArticle(f) === x || f === x)) ?? words.find((v) => v.type === 'v' && afterSubject && normalize(v.ex.target ?? '') === x);
    if (hit) return [hit.fr.split(' / ')[0], hit.en, hit.pl];
    if (small) return [null, ...COURSE.glossary[small].replace(/ \([^)]*=[^)]*\)/g, '').split(' / ')];
  }
  return null;
}

/** A set phrase, word by word, if the course knows every one of them: half an idiom explains nothing. */
function wordByWord(item) {
  if (isNoun(item) || item.type === 'v') return null;
  if (item.fr === "c'est pas grave") return null; // the course teaches grave as slang ("totally"), which is not this one
  const words = item.fr.split(' / ')[0].replace(/\(.*?\)/g, '').match(/[\p{L}’'-]+/gu) ?? [];
  if (words.length < 2) return null;
  const items = [];
  const known = new Set();
  words.forEach((w, i) => {
    const [name, en, pl] = wordMeaning(w, normalize(words[i - 1]), item) ?? [];
    if (!en || !pl || items.some((x) => x.text === w)) return;
    known.add(w);
    const from = name && normalize(name) !== normalize(w) ? `*${name}*: ` : '';
    items.push({ text: w, note: both(from + en, from + pl) });
  });
  return items.length > 1 && words.every((w) => known.has(w)) ? { type: 'options', title: both('Word by word', 'Słowo po słowie'), items } : null;
}

/** "tu {fais}": the word before the gap says which of two identical forms it is. */
const personBefore = (item) => ({ "j'": 0, je: 0, tu: 1, il: 2, elle: 2, on: 2, nous: 3, vous: 4, ils: 5, elles: 5 })[item.ex.fr.split('{')[0].toLowerCase().match(/(je |j['’]|tu |il |elle |on |nous |vous |ils |elles )$/)?.[1].trim().replace('’', "'")];

/** How a word changed on its way into the example sentence. */
function inSentence(item) {
  const target = item.ex?.target;
  if (!target) return [];
  const word = normalize(target);
  if (item.type === 'v') {
    const verb = VERBS.find((v) => normalize(v.inf) === normalize(item.fr));
    if (!verb) {
      const like = regular(item.fr);
      if (!like) return [];
      const at = like.pres.map(normalize);
      const p = [personBefore(item), at.indexOf(word)].find((i) => i >= 0 && at[i] === word) ?? -1;
      return [p >= 0 && !/^s[e']/.test(item.fr) ? { type: 'steps', items: [...present(like, p), both(`Together: *${pronounFor(p, word)}${word}*.`, `Razem: *${pronounFor(p, word)}${word}*.`)] } : null, regularTable(like, item.fr, p)].filter(Boolean);
    }
    const forms = formsOf(target).filter((f) => f.verb === verb);
    if (!forms.length) return [formsTable(verb, 'pres')];
    const form = forms.find((f) => f.p === personBefore(item)) ?? forms[0];
    return [
      { type: 'text', title: both('The form in the sentence', 'Forma w tym zdaniu'), text: describe(word, form) },
      { type: 'steps', items: formation(form.verb, form.tense, form.p) },
      formsTable(form.verb, form.tense, form.p),
    ];
  }
  const base = expandAnswers(item.fr).map(stripArticle);
  if (item.type === 'adj') {
    const title = both('Its two forms', 'Dwie formy');
    const [m, f, more] = item.fr.split(' / ');
    if (f && !more) {
      const fem = word === normalize(f);
      return [{ type: 'text', title, text: both(`*${m}* goes with masculine words, *${f}* with feminine ones. ${fem ? 'Here it is feminine' : 'Here it is'}: *${item.ex.plain}*`, `*${m}* łączy się ze słowami męskimi, *${f}* z żeńskimi. ${fem ? 'Tu forma żeńska' : 'W zdaniu'}: *${item.ex.plain}*`) }];
    }
    if (!f && /e$/.test(base[0]) && word === base[0]) return [{ type: 'text', title: both('One form for both genders', 'Jedna forma dla obu rodzajów'), text: both(`*${m}* already ends in -e, so it is the same with masculine and feminine words. Only the plural adds *-s*.`, `*${cap(m)}* kończy się już na -e, więc wygląda tak samo przy słowach męskich i żeńskich. Tylko liczba mnoga dodaje *-s*.`) }];
  }
  if (base.includes(stripArticle(word))) return [];
  const added = ['es', 'e', 's'].find((end) => stripArticle(word) === base[0] + end);
  if (!added || !(isNoun(item) || item.type === 'adj')) return [];
  const why = isNoun(item)
    ? added === 's' && both('the noun is plural', 'rzeczownik jest w liczbie mnogiej')
    : { e: both('it goes with a feminine word', 'odnosi się do słowa rodzaju żeńskiego'), s: both('it goes with a plural word', 'odnosi się do słowa w liczbie mnogiej'), es: both('it goes with a feminine plural word', 'odnosi się do słowa żeńskiego w liczbie mnogiej') }[added];
  if (!why) return [];
  return [{ type: 'text', title: both('The form in the sentence', 'Forma w tym zdaniu'), text: both(`Here *${base[0]}* gets *-${added}*, because ${why.en}: *${item.ex.plain}*`, `Tu *${base[0]}* dostaje *-${added}*, bo ${why.pl}: *${item.ex.plain}*`) }];
}

const flat = (s) => ` ${normalize(s).replace(/'/g, "' ")} `; // whole words are found by the spaces around them
let sentences = null; // every example, then every short sentence of the texts
/** Other sentences of the course with the same word, the earliest first. */
function inUse(item, n = 3) {
  sentences ??= [...VOCAB.map((v) => [v.ex.plain, v.ex.en, v.ex.pl]), ...STORIES.flatMap((s) => s.sentences.filter(([text]) => text.length < 90))].map(([text, en, pl]) => ({ text, en, pl, flat: flat(text) }));
  const forms = [...new Set([...expandAnswers(item.fr).map(stripArticle), normalize(item.ex?.target ?? '')])].filter((w) => w.length > 1).map(flat);
  const seen = new Set([item.ex?.plain]);
  const out = [];
  for (const s of sentences) {
    if (out.length >= n) break;
    if (seen.has(s.text) || !forms.some((w) => s.flat.includes(w))) continue;
    seen.add(s.text);
    out.push({ text: s.text, meaning: both(s.en, s.pl) });
  }
  return out.length ? { type: 'examples', items: out } : null;
}

function explainWord(item, info) {
  const out = [];
  const ok = info.ok || info.verdict === 'correct';
  if (!ok && info.chosen?.fr) {
    out.push({ type: 'options', items: [side(info.chosen, 'yours'), side(item, 'right')] });
  } else if (!ok && info.given && info.verdict === 'wrong') {
    // What was typed is another word of the course, or a verb form.
    const other = VOCAB.find((v) => v !== item && expandAnswers(v.fr).some((a) => a === normalize(info.given) || stripArticle(a) === normalize(info.given)));
    const form = formsOf(info.given)[0];
    if (other) out.push({ type: 'options', items: [side(other, 'yours'), side(item, 'right')] });
    else if (form) out.push({ type: 'text', title: both('What you wrote', 'Co jest w odpowiedzi'), text: describe(bare(info.given), form) });
  }
  if (info.verdict === 'accent') out.push(accents(info.given, info.expected ?? item.fr));
  if (info.verdict === 'article') out.push({ type: 'text', title: both('Why the article matters', 'Po co ten rodzajnik'), text: both('The word itself is right. In French a noun hardly ever stands alone, and the article is what tells you its gender, so they are learned together.', 'Samo słowo jest dobre. Po francusku rzeczownik prawie nigdy nie stoi sam, a rodzaj zdradza właśnie rodzajnik, dlatego uczymy się ich razem.') });
  out.push(wordByWord(item));
  if (isNoun(item)) out.push(genderOf(item));
  // Typed or chosen into its sentence: the form counts as much as the word.
  if (typeof info.chosen === 'string' || info.expected === item.ex?.target || !ok) out.push(...inSentence(item));
  out.push(inUse(item));
  return out.filter(Boolean);
}

// ---------- Grammar ----------
function lessonRule(lesson) {
  return [
    { type: 'steps', items: lesson.how },
    { type: 'errors', items: lesson.traps.map((x) => ({ no: x.no, yes: x.yes, why: both(x.en, x.pl) })) },
  ];
}

function explainGrammar(item, info) {
  const out = [];
  const ok = info.ok || info.verdict === 'correct';
  const right = typeof info.expected === 'string' ? info.expected : null;
  if (!ok && info.verdict === 'accent') out.push(accents(info.given, [info.expected].flat().join(' / ')));
  // A verb form in place of another one: say which form it was.
  const mine = info.given || (typeof info.chosen === 'string' ? info.chosen : '');
  if (!ok && mine && right && info.verdict !== 'accent') {
    const target = formsOf(right);
    const form = formsOf(mine).find((f) => target.some((x) => x.verb === f.verb)) ?? formsOf(mine)[0];
    if (form && target.length) out.push({ type: 'text', title: both('What you answered', 'Co znaczy ta odpowiedź'), text: describe(bare(mine), form) });
  }
  const lesson = item.lesson && LESSONS.find((l) => l.id === item.lesson);
  if (lesson) out.push(...lessonRule(lesson));
  return out.filter(Boolean);
}

function explainForm(item, info) {
  const { verb, tense, p } = item;
  const ok = info.ok || info.verdict === 'correct';
  const mine = info.given || (typeof info.chosen === 'string' ? info.chosen : '');
  const wrong = !ok && mine && info.verdict !== 'accent' ? wrongForm(item, mine) : null;
  return [
    wrong ? { type: 'text', title: both('What you answered', 'Co znaczy ta odpowiedź'), text: wrong.text } : null,
    info.verdict === 'accent' ? accents(info.given, item.accept.join(' / ')) : null,
    { type: 'steps', items: formation(verb, tense, p) },
    formsTable(verb, tense, p, wrong?.yours),
    useOf(tense),
  ].filter(Boolean);
}

export const explain = (item, info) => (item.kind === 'conj' ? explainForm : item.kind === 'grammar' ? explainGrammar : explainWord)(item, info);
export const explainLesson = (lesson) => (lesson.how ? lessonRule(lesson) : []);
/** On a verb's page, where the table is already on screen: the steps for one person, and the use. */
export const explainTense = (verb, tense) => [{ type: 'steps', title: both(`Step by step: ${full(verb, tense, 1)}`, `Krok po kroku: ${full(verb, tense, 1)}`), items: formation(verb, tense, 1) }, useOf(tense)];

// ---------- Numbers ----------
/** How a number under 100 is put together: 97 → "4 × 20 + 17". */
function sum(n) {
  if (n < 20) return null;
  if (n >= 80) return n === 80 ? '4 × 20' : `4 × 20 + ${n - 80}`;
  if (n >= 70) return `60 + ${n - 60}`;
  return n % 10 ? `${n - (n % 10)} + ${n % 10}` : null;
}

export function explainNumber(q, { ok, chosen } = {}) {
  // Prices and phone numbers are said in groups; other numbers by thousands, hundreds and the rest.
  const groups = q.show.match(/\d+/g).map(Number);
  const parts = groups.flatMap((n) => (n < 100 ? [n] : [Math.floor(n / 1000) * 1000, Math.floor((n % 1000) / 100) * 100, n % 100].filter(Boolean)));
  const items = parts.map((n) => {
    const how = n >= 1000 ? (n > 1000 ? `${n / 1000} × 1000` : null) : n >= 100 ? (n > 100 ? `${n / 100} × 100` : null) : sum(n);
    return { text: numberToFrench(n), note: how ? `${how} = <b>${n}</b>` : `<b>${n}</b>` };
  });
  const tricky = parts.some((n) => n >= 60 && n < 100);
  // A wrong plain number, in words: what it would have sounded like.
  const other = !ok && /^\d{1,6}$/.test(chosen ?? '') && groups.length === 1 && !/[,€]/.test(q.show) ? numberToFrench(Number(chosen)) : null;
  return [
    other ? { type: 'options', title: both('What you would have heard', 'Co byłoby słychać'), items: [{ text: other, note: `<b>${Number(chosen)}</b>`, mark: 'yours' }, { text: q.say, note: `<b>${q.show}</b>`, mark: 'right' }] } : null,
    { type: 'options', title: both('How it is put together', 'Jak jest zbudowana'), items },
    {
      type: 'text',
      title: both('What to listen for', 'Na co uważać'),
      text: tricky
        ? both('After *soixante* and *quatre-vingt*, wait for the next word. From *dix* to *dix-neuf* it still belongs to the same number: *soixante-douze* is 60 + 12, *quatre-vingt-quinze* is 80 + 15.', 'Po *soixante* i *quatre-vingt* poczekaj na następne słowo. Od *dix* do *dix-neuf* należy ono do tej samej liczby: *soixante-douze* to 60 + 12, a *quatre-vingt-quinze* to 80 + 15.')
        : both('Tens come first and units second, as in Polish. Only 1 is joined with *et*: *vingt et un, trente et un*.', 'Najpierw dziesiątki, potem jedności, jak po polsku. Tylko 1 łączy się przez *et*: *vingt et un, trente et un*.'),
    },
  ].filter(Boolean);
}

// ---------- Sounds ----------
/** After a wrong pick in a listening drill: both words, and how the sound is made. */
export function explainSound(lesson, word, chosen) {
  const meaning = (w) => lesson.pairs.flat().map((x) => x.split('|')).find(([x]) => x === w)?.[1];
  return [
    { type: 'options', items: [{ text: chosen, note: meaning(chosen), mark: 'yours' }, { text: word, note: meaning(word), mark: 'right' }] },
    { type: 'text', title: both('In Polish sounds', 'Polskimi głoskami'), text: lesson.pl },
    { type: 'html', html: lesson.body },
  ];
}
