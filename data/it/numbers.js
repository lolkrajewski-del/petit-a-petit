// Italian numbers in words, plus the levels of the listening drill.
// Rules: tens drop their last vowel before uno / otto (ventuno, ventotto, centottanta), a final
// "tre" takes an accent (ventitré), and numbers are written as one word (duemilaventicinque).

const UNITS = [
  'zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove',
  'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette', 'diciotto', 'diciannove',
];
const TENS = ['', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta'];

function below100(n) {
  if (n < 20) return UNITS[n];
  const t = Math.floor(n / 10);
  const u = n % 10;
  if (u === 0) return TENS[t];
  const tens = u === 1 || u === 8 ? TENS[t].slice(0, -1) : TENS[t];
  return tens + (u === 3 ? 'tré' : UNITS[u]);
}

function below1000(n) {
  const h = Math.floor(n / 100);
  const r = n % 100;
  const hundreds = h === 0 ? '' : h === 1 ? 'cento' : `${UNITS[h]}cento`;
  if (r === 0) return hundreds;
  if (!hundreds) return below100(r);
  const rest = r === 3 ? 'tré' : below100(r);
  // cento + ottanta → centottanta, cento + otto → centotto
  return (rest.startsWith('ott') ? hundreds.slice(0, -1) : hundreds) + rest;
}

export function numberToItalian(n) {
  n = Math.floor(Number(n));
  if (!Number.isFinite(n) || n < 0 || n >= 1e9) throw new RangeError(`Unsupported number ${n}`);
  if (n === 0) return 'zero';
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor((n % 1e6) / 1000);
  const rest = n % 1000;
  const parts = [];
  if (millions) parts.push(millions === 1 ? 'un milione' : `${below1000(millions)} milioni`);
  let tail = '';
  if (thousands) tail += thousands === 1 ? 'mille' : `${below1000(thousands)}mila`;
  if (rest) tail += thousands && rest === 3 ? 'tré' : below1000(rest);
  if (tail) parts.push(tail);
  return parts.join(' ');
}

const rnd = (lo, hi, random = Math.random) => lo + Math.floor(random() * (hi - lo + 1));

function num(n) {
  return { say: numberToItalian(n), answer: String(n), show: String(n) };
}

function price(euros, cents) {
  const e = euros === 1 ? 'un euro' : `${numberToItalian(euros)} euro`;
  const say = cents ? `${e} e ${numberToItalian(cents)}` : e;
  const show = cents ? `${euros},${String(cents).padStart(2, '0')} €` : `${euros} €`;
  const answer = cents ? `${euros},${String(cents).padStart(2, '0')}` : String(euros);
  return { say, answer, show };
}

/** Italian mobile numbers (3xx …), read digit by digit in groups. */
function phone(r) {
  const groups = [`3${rnd(20, 99, r)}`, String(rnd(100, 999, r)), String(rnd(1000, 9999, r))];
  const say = groups.map((g) => [...g].map((d) => UNITS[Number(d)]).join(' ')).join(', ');
  return { say, answer: groups.join(''), show: groups.join(' ') };
}

/** Drill levels. Each generator returns { say, answer, show }. */
export const NUMBER_LEVELS = [
  { id: 'n20', pl: '0 – 20', en: '0 – 20', gen: (r) => num(rnd(0, 20, r)) },
  { id: 'n99', pl: '21 – 99', en: '21 – 99', gen: (r) => num(rnd(21, 99, r)) },
  { id: 'n1000', pl: '100 – 9 999', en: '100 – 9,999', gen: (r) => num(r() < 0.5 ? rnd(100, 999, r) : rnd(1000, 9999, r)) },
  { id: 'years', pl: 'Lata', en: 'Years', gen: (r) => num(rnd(1940, 2035, r)) },
  { id: 'prices', pl: 'Ceny (€)', en: 'Prices (€)', gen: (r) => price(rnd(1, 99, r), rnd(0, 19, r) * 5) },
  { id: 'phone', pl: 'Numery telefonów', en: 'Phone numbers', gen: (r) => phone(r) },
  { id: 'mix', pl: 'Mieszane', en: 'Mixed', gen: null },
];
