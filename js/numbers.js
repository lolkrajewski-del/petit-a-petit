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
