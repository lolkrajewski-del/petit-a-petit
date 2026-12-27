// What differs between a typed answer and the right one, letter by letter or word by word,
// for the explanation that opens after a mistake.
import { normalize, levenshtein, displayAlternatives } from './check.js';

/** Longest common subsequence of two lists, as pairs of positions. */
function common(a, b, same) {
  const len = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) len[i][j] = same(a[i], b[j]) ? len[i + 1][j + 1] + 1 : Math.max(len[i + 1][j], len[i][j + 1]);
  const out = [];
  for (let i = 0, j = 0; i < a.length && j < b.length; ) {
    if (same(a[i], b[j])) out.push([i++, j++]);
    else if (len[i + 1][j] >= len[i][j + 1]) i++;
    else j++;
  }
  return out;
}

const push = (out, text, off) => {
  if (!text) return;
  const last = out.at(-1);
  if (last && last.off === off) last.text += text;
  else out.push({ text, off });
};

const alike = (a, b) => {
  const [x, y] = [normalize(a), normalize(b)];
  return 1 - levenshtein(x, y) / Math.max(x.length, y.length, 1) >= 0.5;
};

/** Two versions of one word: which letters are off. */
function letters(a, b) {
  const pairs = common([...a], [...b], (x, y) => x.toLowerCase() === y.toLowerCase());
  const side = (word, k) => {
    const kept = new Set(pairs.map((p) => p[k]));
    const out = [];
    [...word].forEach((c, i) => push(out, c, !kept.has(i)));
    return out;
  };
  return [side(a, 0), side(b, 1)];
}

/** The accepted answer closest to what was typed. `right`: a displayed answer ("a / b"), or a list of them. */
export function closest(given, right) {
  const all = [right].flat().flatMap(displayAlternatives);
  const g = normalize(given);
  return all.map((a) => [levenshtein(g, normalize(a)), a]).sort((x, y) => x[0] - y[0])[0]?.[1] ?? '';
}

/**
 * Compare a typed answer with the right one.
 * @returns {{ given: {text, off}[], right: {text, off}[] }} pieces of both, `off` where they differ
 */
export function compare(given, right) {
  const target = closest(given, right);
  const a = given.trim().split(/\s+/).filter(Boolean);
  const b = target.split(/\s+/).filter(Boolean);
  // Punctuation and capitals are never a mistake, so a lone "!" or "?" doesn't count either.
  const same = (x, y) => normalize(x) === normalize(y);
  const pairs = [...common(a, b, same), [a.length, b.length]];
  const out = { given: [], right: [] };
  const add = (key, pieces) => {
    if (out[key].length) push(out[key], ' ', out[key].at(-1).off && pieces[0]?.off);
    for (const p of pieces) push(out[key], p.text, p.off);
  };
  let [i, j] = [0, 0];
  for (const [pi, pj] of pairs) {
    const [x, y] = [a.slice(i, pi), b.slice(j, pj)];
    // In between, a misspelt word is compared letter by letter with the one it resembles.
    const near = new Map(common(x, y, alike));
    const from = new Map([...near].map(([k, l]) => [l, k]));
    x.forEach((word, k) => add('given', near.has(k) ? letters(word, y[near.get(k)])[0] : [{ text: word, off: true }]));
    y.forEach((word, l) => add('right', from.has(l) ? letters(x[from.get(l)], word)[1] : [{ text: word, off: normalize(word) !== '' }]));
    if (pi < a.length) {
      add('given', [{ text: a[pi], off: false }]);
      add('right', [{ text: b[pj], off: false }]);
    }
    [i, j] = [pi + 1, pj + 1];
  }
  return out;
}
