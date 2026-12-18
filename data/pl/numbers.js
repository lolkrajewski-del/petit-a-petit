// Polish numbers in words, plus the levels of the listening drill.
// Rules: 11–19 are one word (jedenaście, dziewiętnaście); tens and units are two words
// (dwadzieścia jeden). Thousands and millions change with the number before them, like
// nouns: 1 tysiąc, 2–4 tysiące (also 22–24, 32–34… but not 12–14), 5+ tysięcy. Money works
// the same way: 1 złoty, 2 złote, 5 złotych; 1 grosz, 2 grosze, 5 groszy.

const UNITS = [
  'zero', 'jeden', 'dwa', 'trzy', 'cztery', 'pięć', 'sześć', 'siedem', 'osiem', 'dziewięć',
  'dziesięć', 'jedenaście', 'dwanaście', 'trzynaście', 'czternaście', 'piętnaście', 'szesnaście', 'siedemnaście', 'osiemnaście', 'dziewiętnaście',
];
const TENS = ['', '', 'dwadzieścia', 'trzydzieści', 'czterdzieści', 'pięćdziesiąt', 'sześćdziesiąt', 'siedemdziesiąt', 'osiemdziesiąt', 'dziewięćdziesiąt'];
const HUNDREDS = ['', 'sto', 'dwieście', 'trzysta', 'czterysta', 'pięćset', 'sześćset', 'siedemset', 'osiemset', 'dziewięćset'];

/** The noun form after a number: [one, few (2–4), many (5+)]. */
export function plural(n, [one, few, many]) {
  if (n === 1) return one;
  const t = n % 10;
  const h = n % 100;
  return t >= 2 && t <= 4 && (h < 12 || h > 14) ? few : many;
}

function below100(n) {
  if (n < 20) return UNITS[n];
  const t = Math.floor(n / 10);
  const u = n % 10;
  return u ? `${TENS[t]} ${UNITS[u]}` : TENS[t];
}

function below1000(n) {
  const h = Math.floor(n / 100);
  const r = n % 100;
  if (!h) return below100(r);
  return r ? `${HUNDREDS[h]} ${below100(r)}` : HUNDREDS[h];
}

/** "tysiąc", "dwa tysiące", "pięć tysięcy": the number is left out for exactly one. */
function group(n, forms) {
  return n === 1 ? forms[0] : `${below1000(n)} ${plural(n, forms)}`;
}

export function numberToPolish(n) {
  n = Math.floor(Number(n));
  if (!Number.isFinite(n) || n < 0 || n >= 1e9) throw new RangeError(`Unsupported number ${n}`);
  if (n === 0) return 'zero';
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor((n % 1e6) / 1000);
  const rest = n % 1000;
  const parts = [];
  if (millions) parts.push(group(millions, ['milion', 'miliony', 'milionów']));
  if (thousands) parts.push(group(thousands, ['tysiąc', 'tysiące', 'tysięcy']));
  if (rest) parts.push(below1000(rest));
  return parts.join(' ');
}

const rnd = (lo, hi, random = Math.random) => lo + Math.floor(random() * (hi - lo + 1));

function num(n) {
  return { say: numberToPolish(n), answer: String(n), show: String(n) };
}

/** Prices in złoty: "dwanaście złotych pięćdziesiąt groszy". */
function price(zl, gr) {
  const z = `${numberToPolish(zl)} ${plural(zl, ['złoty', 'złote', 'złotych'])}`;
  const say = gr ? `${z} ${numberToPolish(gr)} ${plural(gr, ['grosz', 'grosze', 'groszy'])}` : z;
  const show = gr ? `${zl},${String(gr).padStart(2, '0')} zł` : `${zl} zł`;
  const answer = gr ? `${zl},${String(gr).padStart(2, '0')}` : String(zl);
  return { say, answer, show };
}

/** Polish mobile numbers: nine digits in three groups (601 234 567), each said as a number. */
function phone(r) {
  const groups = [`${rnd(5, 8, r)}${String(rnd(0, 99, r)).padStart(2, '0')}`, ...[0, 1].map(() => String(rnd(0, 999, r)).padStart(3, '0'))];
  const digits = (s) => [...s].map((d) => UNITS[Number(d)]).join(' ');
  const say = groups.map((g) => (g[0] === '0' ? digits(g) : below1000(Number(g)))).join(', ');
  return { say, answer: groups.join(''), show: groups.join(' ') };
}

/** Drill levels. Each generator returns { say, answer, show }. The pl slot is the learner's Greek. */
export const NUMBER_LEVELS = [
  { id: 'n20', pl: '0 – 20', en: '0 – 20', gen: (r) => num(rnd(0, 20, r)) },
  { id: 'n99', pl: '21 – 99', en: '21 – 99', gen: (r) => num(rnd(21, 99, r)) },
  { id: 'n999', pl: '100 – 999', en: '100 – 999', gen: (r) => num(rnd(100, 999, r)) },
  { id: 'n1000', pl: '1.000 – 99.999', en: '1,000 – 99,999', gen: (r) => num(r() < 0.6 ? rnd(1000, 9999, r) : rnd(10000, 99999, r)) },
  { id: 'years', pl: 'Χρονολογίες', en: 'Years', gen: (r) => num(rnd(1940, 2035, r)) },
  { id: 'prices', pl: 'Τιμές (zł)', en: 'Prices (zł)', gen: (r) => price(rnd(1, 99, r), rnd(0, 19, r) * 5) },
  { id: 'phone', pl: 'Αριθμοί τηλεφώνου', en: 'Phone numbers', gen: (r) => phone(r) },
  { id: 'mix', pl: 'Ανάμεικτα', en: 'Mixed', gen: null },
];
