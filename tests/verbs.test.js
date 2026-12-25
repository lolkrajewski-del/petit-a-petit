import { test } from 'node:test';
import assert from 'node:assert/strict';
import { conjugate as itConj } from '../data/it/verbs.js';
import { loadCourse, COURSE_IDS } from './_env.js';

const it = await loadCourse('it');
const fr = await loadCourse('fr');
const es = await loadCourse('es');
const el = await loadCourse('el');
const pl = await loadCourse('pl');
const V = (course, id) => course.VERBS.find((v) => v.id === id);
const table = (verb, tense) => [0, 1, 2, 3, 4, 5].map((p) => itConj(verb, tense, p)).join(', ');

test('Italian tenses', () => {
  assert.equal(table(V(it, 'parlare'), 'pres'), 'parlo, parli, parla, parliamo, parlate, parlano');
  assert.equal(table(V(it, 'capire'), 'pres'), 'capisco, capisci, capisce, capiamo, capite, capiscono');
  assert.equal(table(V(it, 'parlare'), 'imp'), 'parlavo, parlavi, parlava, parlavamo, parlavate, parlavano');
  assert.equal(table(V(it, 'fare'), 'imp'), 'facevo, facevi, faceva, facevamo, facevate, facevano');
  assert.equal(table(V(it, 'essere'), 'imp'), 'ero, eri, era, eravamo, eravate, erano');
  assert.equal(table(V(it, 'essere'), 'fut'), 'sarò, sarai, sarà, saremo, sarete, saranno');
  assert.equal(table(V(it, 'parlare'), 'fut'), 'parlerò, parlerai, parlerà, parleremo, parlerete, parleranno');
  assert.equal(table(V(it, 'avere'), 'pc'), 'ho avuto, hai avuto, ha avuto, abbiamo avuto, avete avuto, hanno avuto');
  assert.equal(table(V(it, 'andare'), 'pc'), 'sono andato/a, sei andato/a, è andato/a, siamo andati/e, siete andati/e, sono andati/e');
});

test('Italian B1 tenses', () => {
  assert.equal(table(V(it, 'parlare'), 'cond'), 'parlerei, parleresti, parlerebbe, parleremmo, parlereste, parlerebbero');
  assert.equal(table(V(it, 'volere'), 'cond'), 'vorrei, vorresti, vorrebbe, vorremmo, vorreste, vorrebbero');
  assert.equal(table(V(it, 'parlare'), 'cong'), 'parli, parli, parli, parliamo, parliate, parlino');
  assert.equal(table(V(it, 'prendere'), 'cong'), 'prenda, prenda, prenda, prendiamo, prendiate, prendano');
  assert.equal(table(V(it, 'capire'), 'cong'), 'capisca, capisca, capisca, capiamo, capiate, capiscano');
  assert.equal(table(V(it, 'cercare'), 'cong'), 'cerchi, cerchi, cerchi, cerchiamo, cerchiate, cerchino');
  assert.equal(table(V(it, 'essere'), 'cong'), 'sia, sia, sia, siamo, siate, siano');
  assert.equal(table(V(it, 'andare'), 'cong'), 'vada, vada, vada, andiamo, andiate, vadano');
  assert.equal(table(V(it, 'dovere'), 'cong'), 'debba, debba, debba, dobbiamo, dobbiate, debbano');
  assert.equal(table(V(it, 'avere'), 'cimp'), 'avessi, avessi, avesse, avessimo, aveste, avessero');
  assert.equal(table(V(it, 'essere'), 'cimp'), 'fossi, fossi, fosse, fossimo, foste, fossero');
  assert.equal(table(V(it, 'fare'), 'cimp'), 'facessi, facessi, facesse, facessimo, faceste, facessero');
  assert.equal(table(V(it, 'mangiare'), 'trap'), 'avevo mangiato, avevi mangiato, aveva mangiato, avevamo mangiato, avevate mangiato, avevano mangiato');
  assert.equal(table(V(it, 'andare'), 'trap'), 'ero andato/a, eri andato/a, era andato/a, eravamo andati/e, eravate andati/e, erano andati/e');
  // The congiuntivo is drilled after "che", which may be typed or left out.
  const x = it.conj(V(it, 'essere'), 'cong', 1);
  assert.equal(x.cue, 'che tu');
  assert.deepEqual(x.accept, ['sia', 'tu sia', 'che sia', 'che tu sia']);
  assert.equal(it.conj(V(it, 'avere'), 'cimp', 0).full, 'se io avessi');
  assert.equal(it.conj(V(it, 'avere'), 'pres', 0).cue, undefined);
});

test('Italian exercises accept both genders, with or without the pronoun', () => {
  const x = it.conj(V(it, 'andare'), 'pc', 0);
  assert.deepEqual(x.accept, ['sono andato', 'sono andata', 'io sono andato', 'io sono andata']);
  assert.equal(x.say, 'io sono andato');
  const y = it.conj(V(it, 'parlare'), 'pres', 2);
  assert.deepEqual(y.accept, ['parla', 'lui parla']);
});

test('French B1 tenses', () => {
  const ft = (id, tense) => [0, 1, 2, 3, 4, 5].map((p) => fr.conj(V(fr, id), tense, p).full).join(', ');
  assert.equal(ft('parler', 'cond'), 'je parlerais, tu parlerais, il parlerait, nous parlerions, vous parleriez, ils parleraient');
  assert.equal(ft('aller', 'cond'), "j'irais, tu irais, il irait, nous irions, vous iriez, ils iraient");
  assert.equal(ft('prendre', 'subj'), "que je prenne, que tu prennes, qu'il prenne, que nous prenions, que vous preniez, qu'ils prennent");
  assert.equal(ft('finir', 'subj'), "que je finisse, que tu finisses, qu'il finisse, que nous finissions, que vous finissiez, qu'ils finissent");
  assert.equal(ft('etre', 'subj'), "que je sois, que tu sois, qu'il soit, que nous soyons, que vous soyez, qu'ils soient");
  assert.equal(ft('avoir', 'subj'), "que j'aie, que tu aies, qu'il ait, que nous ayons, que vous ayez, qu'ils aient");
  assert.equal(ft('boire', 'subj'), "que je boive, que tu boives, qu'il boive, que nous buvions, que vous buviez, qu'ils boivent");
  assert.equal(ft('faire', 'pqp'), "j'avais fait, tu avais fait, il avait fait, nous avions fait, vous aviez fait, ils avaient fait");
  assert.equal(ft('aller', 'pqp'), "j'étais allé(e), tu étais allé(e), il était allé, nous étions allé(e)s, vous étiez allé(e)(s), ils étaient allés");
  // The subjunctive drill shows "que je" as the cue and accepts the answer with or without it.
  const x = fr.conj(V(fr, 'avoir'), 'subj', 0);
  assert.equal(x.cue, 'que je');
  assert.deepEqual(x.accept, ['aie', "j'aie", "que j'aie"]);
  assert.equal(fr.conj(V(fr, 'parler'), 'pres', 0).cue, undefined);
});

test('French exercises', () => {
  const x = fr.conj(V(fr, 'aller'), 'pc', 0);
  assert.equal(x.full, 'je suis allé(e)');
  assert.equal(x.say, 'je suis allé');
  assert.equal(fr.conj(V(fr, 'avoir'), 'pres', 0).full, "j'ai");
});

test('Spanish tenses', () => {
  const st = (id, tense) => [0, 1, 2, 3, 4, 5].map((p) => es.conj(V(es, id), tense, p).form).join(', ');
  assert.equal(st('hablar', 'pres'), 'hablo, hablas, habla, hablamos, habláis, hablan');
  assert.equal(st('vivir', 'pres'), 'vivo, vives, vive, vivimos, vivís, viven');
  assert.equal(st('hablar', 'indef'), 'hablé, hablaste, habló, hablamos, hablasteis, hablaron');
  assert.equal(st('buscar', 'indef'), 'busqué, buscaste, buscó, buscamos, buscasteis, buscaron');
  assert.equal(st('comer', 'indef'), 'comí, comiste, comió, comimos, comisteis, comieron');
  assert.equal(st('ser', 'indef'), 'fui, fuiste, fue, fuimos, fuisteis, fueron');
  assert.equal(st('dormir', 'indef'), 'dormí, dormiste, durmió, dormimos, dormisteis, durmieron');
  assert.equal(st('hablar', 'imp'), 'hablaba, hablabas, hablaba, hablábamos, hablabais, hablaban');
  assert.equal(st('vivir', 'imp'), 'vivía, vivías, vivía, vivíamos, vivíais, vivían');
  assert.equal(st('ir', 'imp'), 'iba, ibas, iba, íbamos, ibais, iban');
  assert.equal(st('hablar', 'fut'), 'hablaré, hablarás, hablará, hablaremos, hablaréis, hablarán');
  assert.equal(st('tener', 'fut'), 'tendré, tendrás, tendrá, tendremos, tendréis, tendrán');
  assert.equal(st('oir', 'fut'), 'oiré, oirás, oirá, oiremos, oiréis, oirán');
  assert.equal(st('hacer', 'cond'), 'haría, harías, haría, haríamos, haríais, harían');
  assert.equal(st('hacer', 'perf'), 'he hecho, has hecho, ha hecho, hemos hecho, habéis hecho, han hecho');
  assert.equal(st('volver', 'pqp'), 'había vuelto, habías vuelto, había vuelto, habíamos vuelto, habíais vuelto, habían vuelto');
  assert.equal(st('hablar', 'subj'), 'hable, hables, hable, hablemos, habléis, hablen');
  assert.equal(st('tener', 'subj'), 'tenga, tengas, tenga, tengamos, tengáis, tengan');
  assert.equal(st('querer', 'subj'), 'quiera, quieras, quiera, queramos, queráis, quieran');
  assert.equal(st('jugar', 'subj'), 'juegue, juegues, juegue, juguemos, juguéis, jueguen');
  assert.equal(st('empezar', 'subj'), 'empiece, empieces, empiece, empecemos, empecéis, empiecen');
  assert.equal(st('pedir', 'subj'), 'pida, pidas, pida, pidamos, pidáis, pidan');
  assert.equal(st('dormir', 'subj'), 'duerma, duermas, duerma, durmamos, durmáis, duerman');
  assert.equal(st('ir', 'subj'), 'vaya, vayas, vaya, vayamos, vayáis, vayan');
});

test('Spanish exercises accept the form with or without a pronoun', () => {
  const x = es.conj(V(es, 'hablar'), 'pres', 2);
  assert.equal(x.full, 'él habla');
  assert.deepEqual(x.accept, ['habla', 'él habla', 'ella habla', 'usted habla']);
  assert.equal(x.cue, undefined);
  // The subjunctive is drilled after "que", which may be typed or left out.
  const y = es.conj(V(es, 'ser'), 'subj', 0);
  assert.equal(y.cue, 'que yo');
  assert.equal(y.full, 'que yo sea');
  assert.deepEqual(y.accept, ['sea', 'yo sea', 'que sea', 'que yo sea']);
});

test('Greek tenses', () => {
  const gt = (id, tense) => [0, 1, 2, 3, 4, 5].map((p) => el.conj(V(el, id), tense, p).form).join(', ');
  assert.equal(gt('grafo', 'pres'), 'γράφω, γράφεις, γράφει, γράφουμε, γράφετε, γράφουν');
  assert.equal(gt('grafo', 'fut'), 'θα γράψω, θα γράψεις, θα γράψει, θα γράψουμε, θα γράψετε, θα γράψουν');
  assert.equal(gt('grafo', 'aor'), 'έγραψα, έγραψες, έγραψε, γράψαμε, γράψατε, έγραψαν');
  assert.equal(gt('grafo', 'imp'), 'έγραφα, έγραφες, έγραφε, γράφαμε, γράφατε, έγραφαν');
  assert.equal(gt('grafo', 'perf'), 'έχω γράψει, έχεις γράψει, έχει γράψει, έχουμε γράψει, έχετε γράψει, έχουν γράψει');
  assert.equal(gt('agapao', 'pres'), 'αγαπάω, αγαπάς, αγαπάει, αγαπάμε, αγαπάτε, αγαπούν');
  assert.equal(gt('agapao', 'aor'), 'αγάπησα, αγάπησες, αγάπησε, αγαπήσαμε, αγαπήσατε, αγάπησαν');
  assert.equal(gt('eimai', 'imp'), 'ήμουν, ήσουν, ήταν, ήμασταν, ήσασταν, ήταν');
  assert.equal(gt('erchomai', 'pres'), 'έρχομαι, έρχεσαι, έρχεται, ερχόμαστε, έρχεστε, έρχονται');
  assert.equal(gt('erchomai', 'aor'), 'ήρθα, ήρθες, ήρθε, ήρθαμε, ήρθατε, ήρθαν');
  assert.equal(gt('troo', 'pres'), 'τρώω, τρως, τρώει, τρώμε, τρώτε, τρώνε');
  // "είμαι" has no future of its own, so it only lists the tenses it has.
  assert.deepEqual(V(el, 'eimai').tenses, ['pres', 'imp', 'cfut', 'cond']);
  const x = el.conj(V(el, 'grafo'), 'pres', 2);
  assert.deepEqual(x.accept, ['γράφει', 'αυτός γράφει', 'αυτή γράφει', 'αυτό γράφει']);
});

test('Polish tenses: aspect pairs and gendered past forms', () => {
  const pt = (id, tense) => [0, 1, 2, 3, 4, 5].map((p) => pl.conj(V(pl, id), tense, p).form).join(', ');
  assert.equal(pt('pisac', 'pres'), 'piszę, piszesz, pisze, piszemy, piszecie, piszą');
  assert.equal(pt('czytac', 'pres'), 'czytam, czytasz, czyta, czytamy, czytacie, czytają');
  assert.equal(pt('brac', 'pres'), 'biorę, bierzesz, bierze, bierzemy, bierzecie, biorą');
  assert.equal(pt('pisac', 'pfut'), 'napiszę, napiszesz, napisze, napiszemy, napiszecie, napiszą');
  assert.equal(pt('isc', 'pfut'), 'pójdę, pójdziesz, pójdzie, pójdziemy, pójdziecie, pójdą');
  assert.equal(pt('byc', 'past'), 'byłem / byłam, byłeś / byłaś, był / była / było, byliśmy / byłyśmy, byliście / byłyście, byli / były');
  assert.equal(pt('moc', 'past'), 'mogłem / mogłam, mogłeś / mogłaś, mógł / mogła / mogło, mogliśmy / mogłyśmy, mogliście / mogłyście, mogli / mogły');
  assert.equal(pt('brac', 'ppast'), 'wziąłem / wzięłam, wziąłeś / wzięłaś, wziął / wzięła / wzięło, wzięliśmy / wzięłyśmy, wzięliście / wzięłyście, wzięli / wzięły');
  assert.equal(pt('chciec', 'cond'), 'chciałbym / chciałabym, chciałbyś / chciałabyś, chciałby / chciałaby / chciałoby, chcielibyśmy / chciałybyśmy, chcielibyście / chciałybyście, chcieliby / chciałyby');
  assert.equal(pt('robic', 'fut'), 'będę robić, będziesz robić, będzie robić, będziemy robić, będziecie robić, będą robić');
  assert.equal(pt('uczyc-sie', 'pres'), 'uczę się, uczysz się, uczy się, uczymy się, uczycie się, uczą się');
  assert.equal(V(pl, 'robic').pfInf, 'zrobić');
  assert.equal(V(pl, 'uczyc-sie').pfInf, 'nauczyć się');
  // "być" has no perfective, so it skips the perfective tenses.
  assert.deepEqual(V(pl, 'byc').tenses, ['pres', 'past', 'fut', 'cond']);
});

test('Polish exercises accept either gender, with or without a matching pronoun', () => {
  const x = pl.conj(V(pl, 'byc'), 'past', 0);
  assert.deepEqual(x.accept, ['byłem', 'byłam', 'ja byłem', 'ja byłam']);
  assert.equal(x.say, 'ja byłem');
  const y = pl.conj(V(pl, 'byc'), 'past', 2);
  assert.ok(y.accept.includes('ona była') && !y.accept.includes('ona był'));
  const z = pl.conj(V(pl, 'robic'), 'fut', 0);
  assert.deepEqual(z.accept.slice(0, 3), ['będę robić', 'będę robił', 'będę robiła']);
});

test('B2 and C1 tenses', () => {
  const six = (c, id, tense, key = 'form') => [0, 1, 2, 3, 4, 5].map((p) => c.conj(V(c, id), tense, p)[key]).join(', ');

  // French: the compound moods, then the passé simple with its -a, -i, -u and -in families.
  assert.equal(six(fr, 'faire', 'condp', 'full'), "j'aurais fait, tu aurais fait, il aurait fait, nous aurions fait, vous auriez fait, ils auraient fait");
  assert.equal(six(fr, 'venir', 'subjp', 'full'), "que je sois venu(e), que tu sois venu(e), qu'il soit venu, que nous soyons venu(e)s, que vous soyez venu(e)(s), qu'ils soient venus");
  assert.equal(fr.conj(V(fr, 'avoir'), 'subjp', 0).cue, 'que je');
  assert.equal(six(fr, 'parler', 'ps'), 'parlai, parlas, parla, parlâmes, parlâtes, parlèrent');
  assert.equal(six(fr, 'manger', 'ps'), 'mangeai, mangeas, mangea, mangeâmes, mangeâtes, mangèrent');
  assert.equal(six(fr, 'commencer', 'ps'), 'commençai, commenças, commença, commençâmes, commençâtes, commencèrent');
  assert.equal(six(fr, 'finir', 'ps'), 'finis, finis, finit, finîmes, finîtes, finirent');
  assert.equal(six(fr, 'attendre', 'ps'), 'attendis, attendis, attendit, attendîmes, attendîtes, attendirent');
  assert.equal(six(fr, 'etre', 'ps'), 'fus, fus, fut, fûmes, fûtes, furent');
  assert.equal(six(fr, 'venir', 'ps'), 'vins, vins, vint, vînmes, vîntes, vinrent');

  // Spanish: the past subjunctive comes from "ellos" in the indefinido; -ra and -se both count.
  assert.equal(six(es, 'hablar', 'isubj'), 'hablara, hablaras, hablara, habláramos, hablarais, hablaran');
  assert.equal(six(es, 'tener', 'isubj'), 'tuviera, tuvieras, tuviera, tuviéramos, tuvierais, tuvieran');
  assert.equal(six(es, 'decir', 'isubj'), 'dijera, dijeras, dijera, dijéramos, dijerais, dijeran');
  assert.equal(six(es, 'volver', 'condp'), 'habría vuelto, habrías vuelto, habría vuelto, habríamos vuelto, habríais vuelto, habrían vuelto');
  assert.equal(six(es, 'ser', 'pqsubj'), 'hubiera sido, hubieras sido, hubiera sido, hubiéramos sido, hubierais sido, hubieran sido');
  const si = es.conj(V(es, 'tener'), 'isubj', 3);
  assert.equal(si.cue, 'si nosotros');
  for (const a of ['tuviéramos', 'tuviésemos', 'si tuviéramos', 'si nosotras tuviésemos']) assert.ok(si.accept.includes(a), a);
  assert.ok(es.conj(V(es, 'ser'), 'pqsubj', 4).accept.includes('hubieseis sido'));

  // Italian
  assert.equal(table(V(it, 'fare'), 'condp'), 'avrei fatto, avresti fatto, avrebbe fatto, avremmo fatto, avreste fatto, avrebbero fatto');
  assert.equal(table(V(it, 'andare'), 'congp'), 'sia andato/a, sia andato/a, sia andato/a, siamo andati/e, siate andati/e, siano andati/e');
  assert.equal(table(V(it, 'avere'), 'ctrap'), 'avessi avuto, avessi avuto, avesse avuto, avessimo avuto, aveste avuto, avessero avuto');
  assert.equal(table(V(it, 'essere'), 'rem'), 'fui, fosti, fu, fummo, foste, furono');
  assert.equal(table(V(it, 'parlare'), 'rem'), 'parlai, parlasti, parlò, parlammo, parlaste, parlarono');
  assert.equal(table(V(it, 'fare'), 'rem'), 'feci, facesti, fece, facemmo, faceste, fecero');
  assert.equal(table(V(it, 'stare'), 'rem'), 'stetti, stesti, stette, stemmo, steste, stettero');
  assert.equal(table(V(it, 'capire'), 'rem'), 'capii, capisti, capì, capimmo, capiste, capirono');
  assert.deepEqual(it.conj(V(it, 'credere'), 'rem', 0).accept, ['credetti', 'credei', 'io credetti', 'io credei']);
  const se = it.conj(V(it, 'andare'), 'ctrap', 0);
  assert.equal(se.say, 'se io fossi andato');
  assert.ok(se.accept.includes('fossi andata') && se.accept.includes('se io fossi andata') && !se.accept.some((a) => a.includes('/')));

  // Greek, and Polish with either gender
  assert.equal(six(el, 'grafo', 'fperf'), 'θα έχω γράψει, θα έχεις γράψει, θα έχει γράψει, θα έχουμε γράψει, θα έχετε γράψει, θα έχουν γράψει');
  assert.equal(six(el, 'erchomai', 'pqcond'), 'θα είχα έρθει, θα είχες έρθει, θα είχε έρθει, θα είχαμε έρθει, θα είχατε έρθει, θα είχαν έρθει');
  assert.equal(six(pl, 'robic', 'pcond'), 'zrobiłbym / zrobiłabym, zrobiłbyś / zrobiłabyś, zrobiłby / zrobiłaby / zrobiłoby, zrobilibyśmy / zrobiłybyśmy, zrobilibyście / zrobiłybyście, zrobiliby / zrobiłyby');
  const ona = pl.conj(V(pl, 'robic'), 'pcond', 2);
  assert.ok(ona.accept.includes('ona zrobiłaby') && !ona.accept.includes('ona zrobiłby'));
});

for (const id of COURSE_IDS) {
  test(`${id}: every verb has every form`, async () => {
    const c = await loadCourse(id);
    assert.equal(c.PERSONS.length, 6);
    for (const verb of c.VERBS) {
      assert.equal(verb.pres.length, 6, verb.id);
      assert.ok(verb.pl, `${verb.id} has a Polish meaning`);
      for (const tense of c.TENSES.filter((x) => !verb.tenses || verb.tenses.includes(x.id))) {
        for (let p = 0; p < 6; p++) {
          const x = c.conj(verb, tense.id, p);
          assert.ok(x.form && x.full && x.say, `${verb.id} ${tense.id} ${p}`);
          assert.ok(x.accept.length >= 1 && x.accept.every((a) => typeof a === 'string' && a.trim() === a && a));
          assert.ok(!/undefined|null/.test(x.full), `${verb.id} ${tense.id} ${p}: ${x.full}`);
        }
      }
    }
  });
}
