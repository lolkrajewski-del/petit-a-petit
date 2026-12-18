// Spanish numbers in words, plus the levels of the listening drill.
// Rules: 16–29 are one word (dieciséis, veintitrés); from 31 on, tens and units are joined
// with "y" (treinta y uno); 100 is "cien" but 101 is "ciento uno"; 500, 700 and 900 are
// irregular (quinientos, setecientos, novecientos); "uno" shortens to "un" before a noun
// and before "mil" / "millones" (veintiún euros, treinta y un mil).

const UNITS = [
  'cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
  'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
  'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve',
];
const TENS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
const HUNDREDS = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

function below100(n) {
  if (n < 30) return UNITS[n];
  const t = Math.floor(n / 10);
  const u = n % 10;
  return u ? `${TENS[t]} y ${UNITS[u]}` : TENS[t];
}

function below1000(n) {
  if (n === 100) return 'cien';
  const h = Math.floor(n / 100);
  const r = n % 100;
  if (!h) return below100(r);
  return r ? `${HUNDREDS[h]} ${below100(r)}` : HUNDREDS[h];
}

/** "uno" → "un" before a noun or "mil": veintiuno → veintiún, treinta y uno → treinta y un. */
const shorten = (s) => s.replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un');

export function numberToSpanish(n, { beforeNoun = false } = {}) {
  n = Math.floor(Number(n));
  if (!Number.isFinite(n) || n < 0 || n >= 1e9) throw new RangeError(`Unsupported number ${n}`);
  if (n === 0) return 'cero';
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor((n % 1e6) / 1000);
  const rest = n % 1000;
  const parts = [];
  if (millions) parts.push(millions === 1 ? 'un millón' : `${shorten(below1000(millions))} millones`);
  if (thousands) parts.push(thousands === 1 ? 'mil' : `${shorten(below1000(thousands))} mil`);
  if (rest) parts.push(beforeNoun ? shorten(below1000(rest)) : below1000(rest));
  return parts.join(' ');
}

const rnd = (lo, hi, random = Math.random) => lo + Math.floor(random() * (hi - lo + 1));

function num(n) {
  return { say: numberToSpanish(n), answer: String(n), show: String(n) };
}

function price(euros, cents) {
  const e = `${numberToSpanish(euros, { beforeNoun: true })} ${euros === 1 ? 'euro' : 'euros'}`;
  const say = cents ? `${e} con ${numberToSpanish(cents)}` : e;
  const show = cents ? `${euros},${String(cents).padStart(2, '0')} €` : `${euros} €`;
  const answer = cents ? `${euros},${String(cents).padStart(2, '0')}` : String(euros);
  return { say, answer, show };
}

/** Spanish mobile numbers (6xx xx xx xx): the first three digits one by one, then in pairs. */
function phone(r) {
  const first = `6${rnd(0, 9, r)}${rnd(0, 9, r)}`;
  const pairs = [0, 1, 2].map(() => String(rnd(0, 99, r)).padStart(2, '0'));
  const pair = (p) => (p[0] === '0' ? `cero ${UNITS[Number(p[1])]}` : below100(Number(p)));
  const say = [[...first].map((d) => UNITS[Number(d)]).join(' '), ...pairs.map(pair)].join(', ');
  return { say, answer: first + pairs.join(''), show: [first, ...pairs].join(' ') };
}

/** Drill levels. Each generator returns { say, answer, show }. */
export const NUMBER_LEVELS = [
  { id: 'n20', pl: '0 – 30', en: '0 – 30', gen: (r) => num(rnd(0, 30, r)) },
  { id: 'n99', pl: '31 – 99', en: '31 – 99', gen: (r) => num(rnd(31, 99, r)) },
  { id: 'n999', pl: '100 – 999', en: '100 – 999', gen: (r) => num(rnd(100, 999, r)) },
  { id: 'n1000', pl: '1 000 – 99 999', en: '1,000 – 99,999', gen: (r) => num(r() < 0.6 ? rnd(1000, 9999, r) : rnd(10000, 99999, r)) },
  { id: 'years', pl: 'Lata', en: 'Years', gen: (r) => num(rnd(1940, 2035, r)) },
  { id: 'prices', pl: 'Ceny (€)', en: 'Prices (€)', gen: (r) => price(rnd(1, 99, r), rnd(0, 19, r) * 5) },
  { id: 'phone', pl: 'Numery telefonów', en: 'Phone numbers', gen: (r) => phone(r) },
  { id: 'mix', pl: 'Mieszane', en: 'Mixed', gen: null },
];
