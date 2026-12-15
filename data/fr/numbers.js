// French numbers in words (traditional spelling), plus the levels of the listening drill.
// French numbers are a classic stumbling block: 70 = 60+10, 80 = 4×20, 90 = 4×20+10.

const UNITS = [
  'zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf',
  'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf',
];
const TENS = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };

function below100(n, plural = true) {
  if (n < 20) return UNITS[n];
  if (n < 70) {
    const t = Math.floor(n / 10);
    const u = n % 10;
    if (u === 0) return TENS[t];
    if (u === 1) return `${TENS[t]} et un`;
    return `${TENS[t]}-${UNITS[u]}`;
  }
  if (n < 80) return n === 71 ? 'soixante et onze' : `soixante-${UNITS[n - 60]}`;
  const r = n - 80;
  if (r === 0) return plural ? 'quatre-vingts' : 'quatre-vingt';
  return `quatre-vingt-${UNITS[r]}`;
}

function below1000(n, plural = true) {
  const h = Math.floor(n / 100);
  const r = n % 100;
  if (h === 0) return below100(r, plural);
  let hs = h === 1 ? 'cent' : `${UNITS[h]} cent`;
  if (r === 0) return h > 1 && plural ? `${hs}s` : hs;
  return `${hs} ${below100(r, plural)}`;
}

export function numberToFrench(n) {
  n = Math.floor(Number(n));
  if (!Number.isFinite(n) || n < 0 || n >= 1e9) throw new RangeError(`Unsupported number ${n}`);
  if (n === 0) return 'zéro';
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor((n % 1e6) / 1000);
  const rest = n % 1000;
  const parts = [];
  if (millions) parts.push(millions === 1 ? 'un million' : `${below1000(millions)} millions`);
  if (thousands) parts.push(thousands === 1 ? 'mille' : `${below1000(thousands, false)} mille`);
  if (rest) parts.push(below1000(rest));
  return parts.join(' ');
}

const rnd = (lo, hi, random = Math.random) => lo + Math.floor(random() * (hi - lo + 1));

/** Drill levels. Each generator returns { say, answer, show } */
export const NUMBER_LEVELS = [
  { id: 'n20', en: '0 – 20', pl: '0 – 20', gen: (r) => num(rnd(0, 20, r)) },
  { id: 'n69', en: '21 – 69', pl: '21 – 69', gen: (r) => num(rnd(21, 69, r)) },
  { id: 'n99', en: '70 – 99 (the tricky ones)', pl: '70 – 99 (te podchwytliwe)', gen: (r) => num(rnd(70, 99, r)) },
  { id: 'n1000', en: '100 – 9 999', pl: '100 – 9 999', gen: (r) => num(r() < 0.5 ? rnd(100, 999, r) : rnd(1000, 9999, r)) },
  { id: 'years', en: 'Years', pl: 'Lata', gen: (r) => num(rnd(1900, 2035, r)) },
  { id: 'prices', en: 'Prices (€)', pl: 'Ceny (€)', gen: (r) => price(rnd(1, 99, r), rnd(0, 19, r) * 5) },
  { id: 'phone', en: 'Phone numbers', pl: 'Numery telefonów', gen: (r) => phone(r) },
  { id: 'mix', en: 'Mixed', pl: 'Mieszane', gen: null },
];

function num(n) {
  return { say: numberToFrench(n), answer: String(n), show: String(n) };
}

function price(euros, cents) {
  const say = cents ? `${numberToFrench(euros)} euros ${numberToFrench(cents)}` : `${numberToFrench(euros)} euros`;
  const show = cents ? `${euros},${String(cents).padStart(2, '0')} €` : `${euros} €`;
  const answer = cents ? `${euros},${String(cents).padStart(2, '0')}` : String(euros);
  return { say: say.replace(/^un euros/, 'un euro'), answer, show };
}

function phone(r) {
  const pairs = ['0' + rnd(1, 7, r)];
  for (let i = 0; i < 4; i++) pairs.push(String(rnd(10, 99, r)));
  const say = pairs.map((p) => (p[0] === '0' ? `zéro ${numberToFrench(Number(p[1]))}` : numberToFrench(Number(p)))).join(', ');
  return { say, answer: pairs.join(''), show: pairs.join(' ') };
}
