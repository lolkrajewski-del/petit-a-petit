// Answer checking for typed answers in the language being learned.
// Gives targeted feedback (accents, small typos, missing/wrong article) instead of a
// flat "wrong", because specific corrective feedback is what makes testing effective
// (Pashler, Cepeda, Wixted & Rohrer, 2005).

// Article rules come from the active course (French by default).
let ARTICLE_RE = /^(le |la |les |l'|un |une |des |du |de la |de l'|au |aux )/;
let ARTICLE_GENDER = { le: 'm', un: 'm', du: 'm', au: 'm', la: 'f', une: 'f', 'de la': 'f' };

// Courses in another alphabet (Greek) can accept answers typed in Latin letters:
// { native(text) → sound key, typed(latinText) → possible sound keys }.
let LATIN = null;

export function setArticleRules({ re, gender, latin }) {
  ARTICLE_RE = re;
  ARTICLE_GENDER = gender;
  LATIN = latin ?? null;
}

export function normalize(s) {
  return String(s ?? '')
    .toLowerCase()
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/œ/g, 'oe')
    .replace(/ς/g, 'σ')
    .replace(/æ/g, 'ae')
    .replace(/[…]|\.\.\./g, ' ')
    .replace(/[«»"“”]/g, ' ')
    .replace(/[-‐‑]/g, ' ')
    .replace(/\s*'\s*/g, "'")
    .replace(/[.!?¿¡;:,·;·]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripAccents(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l');
}

export function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[b.length];
}

/**
 * Expand a display answer into all accepted spellings.
 *   "petit / petite"      -> ["petit", "petite"]
 *   "fatigué(e)"           -> ["fatigué", "fatiguée"]
 *   "près (de)"            -> ["près", "près de"]
 *   "je m'appelle…"        -> ["je m'appelle"]
 */
export function expandAnswers(display) {
  const out = new Set();
  for (const alt of String(display).split(/\s+\/\s+|\s*;\s*/)) {
    for (const v of expandOptional(alt)) {
      const n = normalize(v);
      if (n) out.add(n);
    }
  }
  return [...out];
}

function expandOptional(s) {
  const m = s.match(/\(([^)]*)\)/);
  if (!m) return [s];
  const before = s.slice(0, m.index);
  const after = s.slice(m.index + m[0].length);
  return [...expandOptional(before + after), ...expandOptional(before + m[1] + after)];
}

/** The same alternatives as they are written, with capitals and punctuation: "petit(e) / grand" -> petit, petite, grand. */
export const displayAlternatives = (display) =>
  String(display)
    .split(/\s+\/\s+|\s*;\s*/)
    .flatMap(expandOptional)
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter(Boolean);

export function stripArticle(s) {
  return s.replace(ARTICLE_RE, '');
}

function articleOf(s) {
  const m = s.match(ARTICLE_RE);
  return m ? m[0].trim() : '';
}

function typoBudget(len) {
  if (len >= 9) return 2;
  if (len >= 4) return 1;
  return 0;
}

/**
 * Compare a typed answer with the expected answer(s).
 * @returns {{verdict: 'correct'|'accent'|'typo'|'article'|'gender'|'wrong', expected: string}}
 *   correct  – exactly right                         -> Good
 *   accent   – right except accents                  -> Hard
 *   typo     – one small slip                        -> Hard
 *   article  – right word, article missing           -> Hard
 *   gender   – right word, wrong article (le vs la)  -> Again (gender is part of the word)
 *   latin    – right, but typed in Latin letters     -> Hard (Greek "kalimera" for καλημέρα)
 *   wrong
 */
export function checkAnswer(input, expectedDisplay, extraAccepted = []) {
  const given = normalize(input);
  const accepted = [...expandAnswers(expectedDisplay), ...extraAccepted.flatMap(expandAnswers)];
  const expected = String(expectedDisplay);
  if (!given) return { verdict: 'wrong', expected };

  // Exact (also allow extra article when none is expected, e.g. "le monsieur")
  for (const a of accepted) {
    if (given === a) return { verdict: 'correct', expected };
    if (!articleOf(a) && stripArticle(given) === a) return { verdict: 'correct', expected };
  }
  // Right except accents
  const g0 = stripAccents(given);
  for (const a of accepted) {
    if (g0 === stripAccents(a)) return { verdict: 'accent', expected };
  }
  // Article problems
  for (const a of accepted) {
    const art = articleOf(a);
    if (!art) continue;
    const bare = stripAccents(stripArticle(a));
    const gArt = articleOf(given);
    const gBare = stripAccents(stripArticle(given));
    if (!gArt && g0 === bare) return { verdict: 'article', expected };
    if (gArt && gArt !== art && gBare === bare) {
      // A real gender mix-up (le ↔ la) costs the card; l' vs la or il vs lo is a slip.
      const g1 = ARTICLE_GENDER[gArt];
      const g2 = ARTICLE_GENDER[art];
      return { verdict: g1 && g2 && g1 !== g2 ? 'gender' : 'typo', expected };
    }
  }
  // Small typo
  for (const a of accepted) {
    const a0 = stripAccents(a);
    if (levenshtein(g0, a0) <= typoBudget(a0.length)) return { verdict: 'typo', expected };
  }
  // Typed in Latin letters, in a course with another alphabet
  if (LATIN && /[a-z]/.test(g0)) {
    const keys = LATIN.typed(g0);
    for (const a of accepted) {
      for (const target of new Set([LATIN.native(a), LATIN.native(stripArticle(a))])) {
        if (keys.some((k) => levenshtein(k, target) <= typoBudget(target.length))) return { verdict: 'latin', expected };
      }
    }
  }
  return { verdict: 'wrong', expected };
}

/** Map a verdict to an FSRS rating. */
export function verdictRating(verdict) {
  switch (verdict) {
    case 'correct':
      return 3;
    case 'accent':
    case 'typo':
    case 'article':
    case 'latin':
      return 2;
    default:
      return 1;
  }
}

const wordsOf = (s) => stripAccents(normalize(s)).split(' ').filter(Boolean);

/** Share of the expected words found in the best transcript, and which ones. */
export function wordMatch(expected, transcripts) {
  const exp = wordsOf(expected);
  let best = { ratio: 0, hits: exp.map(() => false) };
  for (const tr of transcripts) {
    const got = new Set(wordsOf(tr));
    const hits = exp.map((w) => got.has(w));
    const ratio = exp.length ? hits.filter(Boolean).length / exp.length : 0;
    if (ratio > best.ratio) best = { ratio, hits };
  }
  return best;
}

/**
 * Loose match used for speech recognition (ignores accents, articles, punctuation). The answer may
 * come inside a longer sentence, but only as whole words: "sì" isn't heard in "musica".
 */
export function speechMatches(transcripts, expectedDisplay) {
  const spaced = (s) => ` ${s.replace(/'/g, ' ')} `;
  const accepted = expandAnswers(expectedDisplay).map((a) => stripAccents(stripArticle(a)));
  for (const t of transcripts) {
    const n = stripAccents(stripArticle(normalize(t)));
    for (const a of accepted) {
      if (n === a || spaced(n).includes(spaced(a)) || levenshtein(n, a) <= typoBudget(a.length)) return true;
    }
  }
  return false;
}
