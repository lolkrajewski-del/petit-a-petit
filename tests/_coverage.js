// Which words of a text a learner of a level has been taught: the course's words up to that level in any of
// their forms, its small words, names, numbers, and words that look the same in Polish or English.
import * as C from '../js/content.js';
import { normalize, stripAccents, expandAnswers, stripArticle } from '../js/check.js';
import { isCognate } from '../js/placement.js';

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const key = (s) => stripAccents(normalize(s));

const NUMBER = {
  fr: /^(et|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingts?|trente|quarante|cinquante|soixante|cents?|mille|millions?|un|une|-)+$/,
  it: /^(un|uno|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici|tredici|quattordici|quindici|sedici|diciassette|diciotto|diciannove|venti?|trenta?|quaranta?|cinquanta?|sessanta?|settanta?|ottanta?|novanta?|cento?|mille|mila|milion[ei])+$/,
};
const ELISION = { fr: /^(l|d|j|n|s|c|m|t|qu|jusqu|lorsqu|puisqu|quelqu|presqu)['’]/, it: /^([a-z]*l|un|d|c|m|t|s|v|n|quest|quell|bell|sant|anch|com|dov|cos|buon|mezz|nessun|alcun|qualcun|ciascun|venti?|trent|quarant|cinquant|sessant|settant|ottant|novant|cent)['’]/ };

const IT_ENDINGS = 'o i a e iamo ate ete ite ano ono isco isci isce iscono isca iscano avo avi ava avamo avate avano evo evi eva evamo evate evano ivo ivi iva ivamo ivate ivano erò erai erà eremo erete eranno irò irai irà iremo irete iranno rò rai rà remo rete ranno erei eresti erebbe eremmo ereste erebbero irei iresti irebbe iremmo ireste irebbero ato ata ati uto uta uti ute ito ita iti ando endo ante enti ente anti ai asti ò ammo aste arono ei esti é emmo este erono ii isti ì immo iste irono assi asse assimo assero essi esse essimo essero issi isse issimo issero iate ino'.split(' ').map(key);
const FR_ENDINGS = 'e es ons ez ent é ée és ées ais ait ions iez aient ai as a âmes âtes èrent ant erai eras era erons erez eront erais erait erions eriez eraient is it issons issez issent issais issait issaient issant i ie ies irai iras ira irons irez iront irais irait iraient s t u ue us ues rai ras ra rons rez ront rais rait raient isse issent'.split(' ').map(key);
const CLITICS = /(glielo|gliela|glieli|gliele|gliene|(?:me|te|se|ce|ve)(?:lo|la|li|le|ne)|mi|ti|ci|vi|si|lo|la|li|le|ne|gli)$/;

const cut = (w, end) => (w.length - end.length >= 2 && w.endsWith(end) ? w.slice(0, -end.length) : null);

function bases(w, lang) {
  const out = [];
  const swap = (end, ...to) => {
    const stem = cut(w, end);
    if (stem) for (const t of to) out.push(stem + t);
  };
  if (lang === 'it') {
    if (/[aeiou]$/.test(w)) for (const v of 'oaei') out.push(w.slice(0, -1) + v);
    swap('chi', 'co', 'ca', 'care', 'care');
    swap('che', 'ca', 'co');
    swap('ghi', 'go', 'ga', 'gare');
    swap('ghe', 'ga', 'go');
    swap('i', 'io', 'ia');
    swap('e', 'ia');
    swap('mente', 'e', 'o', 'a', '');
    swap('lmente', 'le');
    swap('rmente', 're');
    for (const x of ['issimo', 'issima', 'issimi', 'issime']) swap(x, 'o', 'e');
    for (const end of IT_ENDINGS) swap(end, 'are', 'ere', 'ire', 'arsi', 'ersi', 'irsi', 'iare', 'rre');
    for (const h of ['hi', 'hiamo', 'hino', 'herà', 'herò', 'herebbe', 'heranno', 'herai']) swap(key(h), 'are');
    const inf = w.replace(CLITICS, '');
    if (inf !== w) {
      if (/[aei]r$/.test(inf)) out.push(`${inf}e`);
      if (/(ando|endo)$/.test(inf)) for (const t of ['are', 'ere', 'ire']) out.push(inf.slice(0, -4) + t);
      for (const [end, t] of [['a', 'are'], ['i', 'ere'], ['i', 'ire'], ['ate', 'are'], ['ete', 'ere'], ['ite', 'ire']]) if (cut(inf, end)) out.push(cut(inf, end) + t);
    }
    swap('rsi', 're');
  } else {
    for (const [a, ...b] of [['s', ''], ['x', ''], ['es', ''], ['e', ''], ['aux', 'al', 'ail'], ['ales', 'al'], ['nes', 'n'], ['ne', 'n'], ['les', 'l'], ['le', 'l'], ['ses', 'x', 's'], ['se', 'x', 's'], ['tes', 't'], ['te', 't'], ['ves', 'f'], ['ve', 'f'], ['eres', 'er'], ['ere', 'er'], ['euse', 'eur'], ['euses', 'eur'], ['trice', 'teur'], ['trices', 'teur'], ['ment', '', 'e'], ['amment', 'ant'], ['emment', 'ent'], ['issime', 'e']]) swap(a, ...b);
    for (const end of FR_ENDINGS) swap(end, 'er', 'ir', 're');
    for (const end of ['geons', 'geait', 'geais', 'geant', 'geaient', 'gea']) swap(end, 'ger');
    for (const [a, b] of [['lle', 'ler'], ['llent', 'ler'], ['tte', 'ter'], ['ttent', 'ter'], ['ie', 'yer'], ['ient', 'yer'], ['iera', 'yer']]) swap(a, b);
  }
  return out;
}

/** Ready to ask about the course that is open: levelOf(word) → 0 for A1 … 4 for C1, 9 when it is not taught. */
export function vocabularyLevels(lang) {
  const known = new Map();
  const add = (form, level) => {
    const k = key(form);
    if (k && !(known.get(k) <= level)) known.set(k, level);
  };
  const units = new Map(C.UNIT_LIST.map((u) => [u.id, LEVELS.indexOf(u.level)]));
  const verbs = new Map();
  for (const v of C.VOCAB) {
    const level = isCognate(v) ? 0 : units.get(v.unit);
    for (const answer of expandAnswers(v.fr)) {
      const word = stripArticle(answer);
      const bare = word.replace(/^(se |s['’])/, '').replace(/rsi$/, 're');
      add(word, level);
      add(bare, level);
      if (!(verbs.get(bare) <= level)) verbs.set(bare, level);
      for (const w of word.split(/[ /']|’/)) if (w.length >= 3) add(w, level);
    }
    if (v.ex.target) for (const w of v.ex.target.split(/ /)) add(w, level);
  }
  for (const verb of C.VERBS) {
    const inf = verb.inf.replace(/^(se |s['’])/, '').replace(/rsi$/, 're');
    const level = verbs.get(inf) ?? 0;
    add(inf, level);
    if (verb.pp) add(verb.pp, level);
    for (const tense of C.tensesOf(verb)) {
      for (let p = 0; p < C.PERSONS.length; p++) for (const a of C.COURSE.conj(verb, tense.id, p).accept) for (const w of expandAnswers(a)) add(w.split(' ').pop(), level);
    }
  }
  const small = new Set(Object.keys(C.COURSE.glossary).flatMap((g) => [key(g), key(g.replace(/['’]$/, ''))]));
  return (raw) => {
    const w = key(raw).replace(/^['’-]+|['’-]+$/g, '');
    const rest = w.replace(ELISION[lang], '');
    if (!rest || NUMBER[lang].test(w) || NUMBER[lang].test(rest)) return 0;
    let best = 9;
    for (const x of [w, rest, ...C.COURSE.baseForms(rest)].map(key)) {
      if (small.has(x)) return 0;
      best = Math.min(best, known.get(x) ?? 9);
    }
    if (best > 0) for (const x of bases(rest, lang)) best = Math.min(best, known.get(x) ?? 9);
    if (best === 9 && rest.includes('-')) best = Math.max(...rest.split('-').map((x) => (x.length < 3 ? 0 : (known.get(x) ?? Math.min(9, ...bases(x, lang).map((b) => known.get(b) ?? 9)))))); // rappelez-nous
    return best;
  };
}

/** Whether a word of a text is a form of this entry of the course (for finding where a word is taught). */
export function formOf(lang, v) {
  const words = new Set(expandAnswers(v.fr).flatMap((a) => [key(stripArticle(a)), key(stripArticle(a).replace(/^(se |s['’])/, '').replace(/rsi$/, 're'))]));
  return (raw) => {
    const rest = key(raw).replace(ELISION[lang], '');
    return [rest, ...C.COURSE.baseForms(rest).map(key), ...bases(rest, lang)].some((x) => words.has(x));
  };
}

/** Everything in the course's language that the learner reads or hears in a part of a paper. */
export function textOf(part) {
  return part.tasks
    .flatMap((t) => [t.script?.replace(/^[A-Z]: /gm, ''), t.title, t.text, t.gaps?.replace(/\{([^|}]*)[^}]*\}/g, '$1'), t.task, ...(t.turns ?? []), ...(t.docs ?? []).flatMap((d) => [d.title, d.text]), ...(t.questions ?? []).flatMap((q) => [q.ask, ...q.options])])
    .filter(Boolean)
    .join(' . ');
}

/** How much of a text is known at a level: { share, missing: Map(word → [times, level it is taught at]) }. */
export function coverage(text, level, levelOf) {
  const limit = LEVELS.indexOf(level);
  const names = new Set((text.match(/(?<=[\p{Ll}\d,;:«"’'-]\s?)(?<!\. )\p{Lu}[\p{L}-]+/gu) ?? []).map((x) => x.toLowerCase()));
  const words = (text.match(/\p{L}[\p{L}’'-]*/gu) ?? []).filter((w) => !/^([A-J]|h|km|kg|min|g|tél|n|cm|mail|e-mail)$/i.test(w));
  const lower = new Set(words.filter((w) => /^\p{Ll}/u.test(w)));
  const missing = new Map();
  let known = 0;
  for (const w of words) {
    const lw = w.toLowerCase();
    const bare = lw.replace(/^.{1,3}['’]/, '');
    const at = levelOf(w);
    const name = at === 9 && /\p{Lu}/u.test(w) && (names.has(lw) || names.has(bare) || !lower.has(lw));
    if (at <= limit || name) known++;
    else missing.set(lw, [(missing.get(lw)?.[0] ?? 0) + 1, LEVELS[at] ?? '–']);
  }
  return { share: known / words.length, total: words.length, missing };
}
