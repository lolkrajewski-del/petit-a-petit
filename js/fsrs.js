// FSRS-5 (Free Spaced Repetition Scheduler), the algorithm behind modern Anki.
// Formulas: https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm
// Papers: Ye, Su & Cao (2022) KDD; Su, Ye, Nie, Cao & Chen (2023) IEEE TKDE.
//
// A card's memory is modelled with three numbers:
//   S  stability      – days until recall probability drops to 90%
//   D  difficulty     – 1 (easy) … 10 (hard)
//   R  retrievability – probability of recalling it right now
// Reviews are scheduled for when R falls to the desired retention (default 90%),
// i.e. just before you would forget: that is where a successful recall
// strengthens memory the most.

export const DEFAULT_W = [
  0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192,
  1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621,
];

export const Rating = Object.freeze({ Again: 1, Hard: 2, Good: 3, Easy: 4 });
export const State = Object.freeze({ New: 0, Learning: 1, Review: 2, Relearning: 3 });

const DECAY = -0.5;
const FACTOR = 19 / 81; // chosen so that R(S, S) = 0.9
export const MINUTE = 60_000;
export const DAY = 86_400_000;
const ROLLOVER_HOUR = 4; // a new "study day" starts at 4 am local time

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

export function retrievability(elapsedDays, stability) {
  if (!(stability > 0)) return 0;
  return Math.pow(1 + (FACTOR * Math.max(0, elapsedDays)) / stability, DECAY);
}

/** Interval (in days, unrounded) after which recall probability equals `retention`. */
export function rawInterval(stability, retention = 0.9) {
  return (stability / FACTOR) * (Math.pow(retention, 1 / DECAY) - 1);
}

export function initStability(g, w = DEFAULT_W) {
  return Math.max(w[g - 1], 0.1);
}

export function initDifficulty(g, w = DEFAULT_W) {
  return w[4] - Math.exp(w[5] * (g - 1)) + 1;
}

export function nextDifficulty(d, g, w = DEFAULT_W) {
  const delta = -w[6] * (g - 3);
  const damped = d + (delta * (10 - d)) / 9; // linear damping
  const reverted = w[7] * initDifficulty(4, w) + (1 - w[7]) * damped; // mean reversion
  return clamp(reverted, 1, 10);
}

export function recallStability(d, s, r, g, w = DEFAULT_W) {
  const hard = g === Rating.Hard ? w[15] : 1;
  const easy = g === Rating.Easy ? w[16] : 1;
  const inc = Math.exp(w[8]) * (11 - d) * Math.pow(s, -w[9]) * (Math.exp(w[10] * (1 - r)) - 1) * hard * easy;
  return s * (1 + inc);
}

export function forgetStability(d, s, r, w = DEFAULT_W) {
  const sf = w[11] * Math.pow(d, -w[12]) * (Math.pow(s + 1, w[13]) - 1) * Math.exp(w[14] * (1 - r));
  return Math.min(sf, s); // forgetting can never make memory *more* stable
}

export function shortTermStability(s, g, w = DEFAULT_W) {
  return s * Math.exp(w[17] * (g - 3 + w[18]));
}

/** Timestamp of the start (4 am) of the study day containing `ts`. */
export function dayStart(ts) {
  const d = new Date(ts);
  if (d.getHours() < ROLLOVER_HOUR) d.setDate(d.getDate() - 1);
  d.setHours(ROLLOVER_HOUR, 0, 0, 0);
  return d.getTime();
}

export function createCard(id) {
  return { id, state: State.New, due: 0, s: 0, d: 0, reps: 0, lapses: 0, last: 0, step: 0, ivl: 0 };
}

function fuzzInterval(ivl, random) {
  if (ivl < 3) return ivl;
  const spread = Math.max(1, Math.round(ivl * 0.05));
  return ivl + Math.round((random() * 2 - 1) * spread);
}

/**
 * Apply a rating to a card and return the updated copy.
 * opts: { w, retention, learningSteps (min), relearningSteps (min), maxInterval (days), fuzz, random }
 */
export function review(card, g, now, opts = {}) {
  const {
    w = DEFAULT_W,
    retention = 0.9,
    learningSteps = [1, 10],
    relearningSteps = [10],
    maxInterval = 3650,
    fuzz = true,
    random = Math.random,
  } = opts;
  if (![1, 2, 3, 4].includes(g)) throw new Error(`Invalid rating ${g}`);

  const c = { ...card };
  const elapsedDays = c.last ? (now - c.last) / DAY : 0;

  // 1. Update the memory state (S, D)
  if (c.state === State.New) {
    c.s = initStability(g, w);
    c.d = clamp(initDifficulty(g, w), 1, 10);
  } else if (elapsedDays < 1) {
    // same-day review (learning steps, or an early review)
    c.s = shortTermStability(c.s, g, w);
    c.d = nextDifficulty(c.d, g, w);
  } else {
    const r = retrievability(elapsedDays, c.s);
    c.s = g === Rating.Again ? forgetStability(c.d, c.s, r, w) : recallStability(c.d, c.s, r, g, w);
    c.d = nextDifficulty(c.d, g, w);
  }
  c.s = clamp(c.s, 0.1, 36500);

  // 2. Decide when to show it next
  const graduate = () => {
    let ivl = Math.round(rawInterval(c.s, retention));
    if (fuzz) ivl = fuzzInterval(ivl, random);
    ivl = clamp(ivl, 1, maxInterval);
    c.state = State.Review;
    c.step = 0;
    c.ivl = ivl;
    c.due = dayStart(now) + ivl * DAY;
  };
  const stepTo = (state, steps, step, minutes) => {
    c.state = state;
    c.step = step;
    c.ivl = 0;
    c.due = now + minutes * MINUTE;
  };

  if (c.state === State.New || c.state === State.Learning || c.state === State.Relearning) {
    const relearn = c.state === State.Relearning;
    const steps = relearn ? relearningSteps : learningSteps;
    const st = relearn ? State.Relearning : State.Learning;
    const step = c.state === State.New ? 0 : c.step;
    if (g === Rating.Again) stepTo(st, steps, 0, steps[0] ?? 1);
    else if (g === Rating.Hard) {
      const mins = step === 0 && steps.length > 1 ? (steps[0] + steps[1]) / 2 : steps[step] ?? steps[0] ?? 1;
      stepTo(st, steps, step, mins);
    } else if (g === Rating.Good) {
      if (step + 1 < steps.length) stepTo(st, steps, step + 1, steps[step + 1]);
      else graduate();
    } else graduate();
  } else {
    // Review
    if (g === Rating.Again) {
      c.lapses += 1;
      if (relearningSteps.length) stepTo(State.Relearning, relearningSteps, 0, relearningSteps[0]);
      else graduate();
    } else graduate();
  }

  c.reps += 1;
  c.last = now;
  return c;
}

/** Current probability of recall for a card (1 for cards still in same-day learning). */
export function cardRetrievability(card, now) {
  if (card.state === State.New || !card.last) return 0;
  return retrievability((now - card.last) / DAY, card.s);
}
