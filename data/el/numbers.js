// Greek numbers in words, plus the levels of the listening drill.
// Rules: 13–19 are one word (δεκατρία, δεκαεπτά); tens and units are two words (είκοσι
// ένα); 100 is "εκατό" but 101 is "εκατόν ένα". 1, 3, 4, 13, 14… and the hundreds agree
// with the noun's gender. Counting uses the neuter (ένα, τρία, διακόσια), but thousands
// are feminine (η χιλιάδα): δύο χιλιάδες, τρεις χιλιάδες, διακόσιες χιλιάδες. 1000 itself
// is "χίλια".

const UNITS = [
  'μηδέν', 'ένα', 'δύο', 'τρία', 'τέσσερα', 'πέντε', 'έξι', 'επτά', 'οκτώ', 'εννέα',
  'δέκα', 'έντεκα', 'δώδεκα', 'δεκατρία', 'δεκατέσσερα', 'δεκαπέντε', 'δεκαέξι', 'δεκαεπτά', 'δεκαοκτώ', 'δεκαεννέα',
];
const TENS = ['', '', 'είκοσι', 'τριάντα', 'σαράντα', 'πενήντα', 'εξήντα', 'εβδομήντα', 'ογδόντα', 'ενενήντα'];
const HUNDREDS = ['', 'εκατό', 'διακόσια', 'τριακόσια', 'τετρακόσια', 'πεντακόσια', 'εξακόσια', 'επτακόσια', 'οκτακόσια', 'εννιακόσια'];

/** The feminine of the forms that agree (for "χιλιάδες"). */
const FEM = (w) =>
  w
    .replace(/^ένα$/, 'μία')
    .replace(/ ένα$/, ' μία')
    .replace(/δεκατρία$/, 'δεκατρείς')
    .replace(/τρία$/, 'τρεις')
    .replace(/τέσσερα$/, 'τέσσερις')
    .replace(/κόσια/, 'κόσιες');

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
  if (!r) return HUNDREDS[h];
  return `${h === 1 ? 'εκατόν' : HUNDREDS[h]} ${below100(r)}`;
}

export function numberToGreek(n) {
  n = Math.floor(Number(n));
  if (!Number.isFinite(n) || n < 0 || n >= 1e9) throw new RangeError(`Unsupported number ${n}`);
  if (n === 0) return 'μηδέν';
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor((n % 1e6) / 1000);
  const rest = n % 1000;
  const parts = [];
  if (millions) parts.push(millions === 1 ? 'ένα εκατομμύριο' : `${below1000(millions)} εκατομμύρια`);
  if (thousands) parts.push(thousands === 1 ? 'χίλια' : `${FEM(below1000(thousands))} χιλιάδες`);
  if (rest) parts.push(below1000(rest));
  return parts.join(' ');
}

const rnd = (lo, hi, random = Math.random) => lo + Math.floor(random() * (hi - lo + 1));

function num(n) {
  return { say: numberToGreek(n), answer: String(n), show: String(n) };
}

function price(euros, cents) {
  const e = `${numberToGreek(euros)} ευρώ`;
  const say = cents ? `${e} και ${numberToGreek(cents)} ${cents === 1 ? 'λεπτό' : 'λεπτά'}` : e;
  const show = cents ? `${euros},${String(cents).padStart(2, '0')} €` : `${euros} €`;
  const answer = cents ? `${euros},${String(cents).padStart(2, '0')}` : String(euros);
  return { say, answer, show };
}

/** Greek mobile numbers (69x xxx xxxx): the first group digit by digit, then a three-digit number and two pairs. */
function phone(r) {
  const first = `69${rnd(0, 9, r)}`;
  const mid = String(rnd(0, 999, r)).padStart(3, '0');
  const pairs = [0, 1].map(() => String(rnd(0, 99, r)).padStart(2, '0'));
  const digits = (s) => [...s].map((d) => UNITS[Number(d)]).join(' ');
  const group = (g) => (g[0] === '0' ? digits(g) : g.length === 3 ? below1000(Number(g)) : below100(Number(g)));
  const say = [digits(first), group(mid), ...pairs.map(group)].join(', ');
  return { say, answer: first + mid + pairs.join(''), show: `${first} ${mid} ${pairs.join('')}` };
}

/** Drill levels. Each generator returns { say, answer, show }. */
export const NUMBER_LEVELS = [
  { id: 'n20', pl: '0 – 20', en: '0 – 20', gen: (r) => num(rnd(0, 20, r)) },
  { id: 'n99', pl: '21 – 99', en: '21 – 99', gen: (r) => num(rnd(21, 99, r)) },
  { id: 'n999', pl: '100 – 999', en: '100 – 999', gen: (r) => num(rnd(100, 999, r)) },
  { id: 'n1000', pl: '1 000 – 99 999', en: '1,000 – 99,999', gen: (r) => num(r() < 0.6 ? rnd(1000, 9999, r) : rnd(10000, 99999, r)) },
  { id: 'years', pl: 'Lata', en: 'Years', gen: (r) => num(rnd(1940, 2035, r)) },
  { id: 'prices', pl: 'Ceny (€)', en: 'Prices (€)', gen: (r) => price(rnd(1, 99, r), rnd(0, 19, r) * 5) },
  { id: 'phone', pl: 'Numery telefonów', en: 'Phone numbers', gen: (r) => phone(r) },
  { id: 'mix', pl: 'Mieszane', en: 'Mixed', gen: null },
];
