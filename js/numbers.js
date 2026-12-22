// Number listening drills: shared helpers. Each course supplies its own levels
// (see data/<course>/numbers.js), where every generator returns { say, answer, show }.

/** Pick a question from a level; a level without a generator mixes all the others. */
export function generateNumber(levels, levelId, random = Math.random) {
  let level = levels.find((l) => l.id === levelId) ?? levels[0];
  if (!level.gen) {
    const pool = levels.filter((l) => l.gen);
    level = pool[Math.floor(random() * pool.length)];
  }
  return level.gen(random);
}

/** Compare typed digits with the answer, ignoring spaces, thousands dots, "€" and "euros". */
export function numberAnswerMatches(input, answer) {
  const clean = (s) => {
    let x = String(s).toLowerCase().replace(/\s|€|euros?|zł(otych|ote|oty)?/g, '');
    if (/^\d+\.\d{1,2}$/.test(x)) x = x.replace('.', ','); // 12.50 → 12,50
    x = x.replace(/\./g, ''); // 1.500 → 1500
    x = x.replace(/,(\d)$/, (_, d) => `,${d}0`); // 12,5 → 12,50
    return x.replace(/,00$/, '');
  };
  return clean(input) === clean(answer);
}

/**
 * Look-alike options for a number heard, the right one included: one digit changed, or two
 * neighbours swapped (sessantasette / settantasette / settantasei). Works on the displayed form.
 */
export function numberOptions(q, n = 4, random = Math.random) {
  const at = [...q.show].flatMap((c, i) => (/\d/.test(c) ? [i] : []));
  const out = new Set([q.show]);
  for (let tries = 0; out.size < n && tries < 200; tries++) {
    const digits = [...q.show];
    // Mostly the last three digits: that is where numbers get mixed up.
    const pool = at.slice(-3);
    const i = pool[Math.floor(random() * pool.length)];
    const next = at[at.indexOf(i) + 1];
    if (next != null && random() < 0.4) [digits[i], digits[next]] = [digits[next], digits[i]];
    else digits[i] = String((Number(digits[i]) + 1 + Math.floor(random() * 9)) % 10);
    if (at.length > 1 && digits[at[0]] === '0' && q.show[at[0]] !== '0') continue; // no 067
    out.add(digits.join(''));
  }
  const list = [...out];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
